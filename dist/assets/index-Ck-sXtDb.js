(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Aa="174",Ch=0,sl=1,Rh=2,Tc=1,Ac=2,Cn=3,$n=0,Fe=1,Ne=2,Pn=0,mi=1,Kn=2,rl=3,ol=4,Ph=5,ui=100,Ih=101,Lh=102,Dh=103,Uh=104,Nh=200,Fh=201,Bh=202,Oh=203,No=204,Fo=205,zh=206,kh=207,Vh=208,Hh=209,Gh=210,Wh=211,Xh=212,qh=213,Yh=214,Bo=0,Oo=1,zo=2,Yi=3,ko=4,Vo=5,Ho=6,Go=7,Cc=0,$h=1,Kh=2,Yn=0,Rc=1,Pc=2,Ic=3,Ca=4,Lc=5,Dc=6,Uc=7,al="attached",Zh="detached",Nc=300,$i=301,Ki=302,Wo=303,Xo=304,Nr=306,Ln=1e3,fi=1001,qo=1002,Je=1003,Jh=1004,Us=1005,xn=1006,$r=1007,pi=1008,Dn=1009,Fc=1010,Bc=1011,As=1012,Ra=1013,vi=1014,pn=1015,yn=1016,Pa=1017,Ia=1018,Zi=1020,Oc=35902,zc=1021,kc=1022,on=1023,Vc=1024,Hc=1025,Gi=1026,Ji=1027,La=1028,Da=1029,Gc=1030,Ua=1031,Na=1033,pr=33776,mr=33777,gr=33778,vr=33779,Yo=35840,$o=35841,Ko=35842,Zo=35843,Jo=36196,jo=37492,Qo=37496,ta=37808,ea=37809,na=37810,ia=37811,sa=37812,ra=37813,oa=37814,aa=37815,la=37816,ca=37817,ha=37818,ua=37819,da=37820,fa=37821,_r=36492,pa=36494,ma=36495,Wc=36283,ga=36284,va=36285,_a=36286,jh=2200,Qh=2201,tu=2202,Sr=2300,xa=2301,Kr=2302,ki=2400,Vi=2401,br=2402,Fa=2500,eu=2501,nu=3200,iu=3201,Xc=0,su=1,Xn="",Se="srgb",ji="srgb-linear",wr="linear",ie="srgb",Mi=7680,ll=519,ru=512,ou=513,au=514,qc=515,lu=516,cu=517,hu=518,uu=519,ya=35044,cl="300 es",Rn=2e3,Er=2001;class _i{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hl=1234567;const bs=Math.PI/180,Qi=180/Math.PI;function mn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[r&255]+Ie[r>>8&255]+Ie[r>>16&255]+Ie[r>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Vt(r,t,e){return Math.max(t,Math.min(e,r))}function Ba(r,t){return(r%t+t)%t}function du(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function fu(r,t,e){return r!==t?(e-r)/(t-r):0}function ws(r,t,e){return(1-e)*r+e*t}function pu(r,t,e,n){return ws(r,t,1-Math.exp(-e*n))}function mu(r,t=1){return t-Math.abs(Ba(r,t*2)-t)}function gu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function vu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function _u(r,t){return r+Math.floor(Math.random()*(t-r+1))}function xu(r,t){return r+Math.random()*(t-r)}function yu(r){return r*(.5-Math.random())}function Mu(r){r!==void 0&&(hl=r);let t=hl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Su(r){return r*bs}function bu(r){return r*Qi}function wu(r){return(r&r-1)===0&&r!==0}function Eu(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Tu(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Au(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function re(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Cs={DEG2RAD:bs,RAD2DEG:Qi,generateUUID:mn,clamp:Vt,euclideanModulo:Ba,mapLinear:du,inverseLerp:fu,lerp:ws,damp:pu,pingpong:mu,smoothstep:gu,smootherstep:vu,randInt:_u,randFloat:xu,randFloatSpread:yu,seededRandom:Mu,degToRad:Su,radToDeg:bu,isPowerOfTwo:wu,ceilPowerOfTwo:Eu,floorPowerOfTwo:Tu,setQuaternionFromProperEuler:Au,normalize:re,denormalize:fn};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,n,i,s,o,a,l,c){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=i[0],p=i[3],m=i[6],_=i[1],x=i[4],y=i[7],T=i[2],A=i[5],w=i[8];return s[0]=o*v+a*_+l*T,s[3]=o*p+a*x+l*A,s[6]=o*m+a*y+l*w,s[1]=c*v+h*_+u*T,s[4]=c*p+h*x+u*A,s[7]=c*m+h*y+u*w,s[2]=f*v+d*_+g*T,s[5]=f*p+d*x+g*A,s[8]=f*m+d*y+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zr.makeScale(t,e)),this}rotate(t){return this.premultiply(Zr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Zr=new Ot;function Yc(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Tr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Cu(){const r=Tr("canvas");return r.style.display="block",r}const ul={};function li(r){r in ul||(ul[r]=!0,console.warn(r))}function Ru(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Pu(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Iu(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const dl=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fl=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lu(){const r={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ie&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ie&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?wr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ji]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:dl,fromXYZ:fl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:dl,fromXYZ:fl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),r}const Zt=Lu();function In(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Wi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Si;class Du{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Si===void 0&&(Si=Tr("canvas")),Si.width=t.width,Si.height=t.height;const n=Si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Si}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Tr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=In(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Uu=0;class Oa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=mn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Jr(i[o].image)):s.push(Jr(i[o]))}else s=Jr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Jr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Du.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nu=0;class Be extends _i{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=fi,i=fi,s=xn,o=pi,a=on,l=Dn,c=Be.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=mn(),this.name="",this.source=new Oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ln:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ln:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Nc;Be.DEFAULT_ANISOTROPY=1;class Jt{constructor(t=0,e=0,n=0,i=1){Jt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(d+1)/2,T=(m+1)/2,A=(h+f)/4,w=(u+v)/4,C=(g+p)/4;return x>y&&x>T?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=A/n,s=w/n):y>T?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=A/i,s=C/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=w/s,i=C/s),this.set(n,i,s,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fu extends _i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Be(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Oa(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends Fu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class $c extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Je,this.minFilter=Je,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bu extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Je,this.minFilter=Je,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let p=1-a;const m=l*f+c*d+h*g+u*v,_=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const T=Math.sqrt(x),A=Math.atan2(T,m*_);p=Math.sin(p*A)/T,a=Math.sin(a*A)/T}const y=a*_;if(l=l*p+f*y,c=c*p+d*y,h=h*p+g*y,u=u*p+v*y,p===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jr.copy(this).projectOnVector(t),this.sub(jr)}reflect(t){return this.sub(jr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jr=new R,pl=new Oe;class Jn{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hn):hn.fromBufferAttribute(s,o),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ns.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ns.copy(n.boundingBox)),Ns.applyMatrix4(t.matrixWorld),this.union(Ns)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),Fs.subVectors(this.max,ls),bi.subVectors(t.a,ls),wi.subVectors(t.b,ls),Ei.subVectors(t.c,ls),Fn.subVectors(wi,bi),Bn.subVectors(Ei,wi),ei.subVectors(bi,Ei);let e=[0,-Fn.z,Fn.y,0,-Bn.z,Bn.y,0,-ei.z,ei.y,Fn.z,0,-Fn.x,Bn.z,0,-Bn.x,ei.z,0,-ei.x,-Fn.y,Fn.x,0,-Bn.y,Bn.x,0,-ei.y,ei.x,0];return!Qr(e,bi,wi,Ei,Fs)||(e=[1,0,0,0,1,0,0,0,1],!Qr(e,bi,wi,Ei,Fs))?!1:(Bs.crossVectors(Fn,Bn),e=[Bs.x,Bs.y,Bs.z],Qr(e,bi,wi,Ei,Fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bn=[new R,new R,new R,new R,new R,new R,new R,new R],hn=new R,Ns=new Jn,bi=new R,wi=new R,Ei=new R,Fn=new R,Bn=new R,ei=new R,ls=new R,Fs=new R,Bs=new R,ni=new R;function Qr(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ni.fromArray(r,s);const a=i.x*Math.abs(ni.x)+i.y*Math.abs(ni.y)+i.z*Math.abs(ni.z),l=t.dot(ni),c=e.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Ou=new Jn,cs=new R,to=new R;class Un{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ou.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(cs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(to.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(to)),this.expandByPoint(cs.copy(t.center).sub(to))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new R,eo=new R,Os=new R,On=new R,no=new R,zs=new R,io=new R;class Fr{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){eo.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),On.copy(this.origin).sub(eo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Os),a=On.dot(this.direction),l=-On.dot(Os),c=On.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(eo).addScaledVector(Os,f),d}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),i=wn.dot(wn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,i,s){no.subVectors(e,t),zs.subVectors(n,t),io.crossVectors(no,zs);let o=this.direction.dot(io),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,t);const l=a*this.direction.dot(zs.crossVectors(On,zs));if(l<0)return null;const c=a*this.direction.dot(no.cross(On));if(c<0||l+c>o)return null;const h=-a*On.dot(io);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zt{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,g,v,p){zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,g,v,p)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ti.setFromMatrixColumn(t,0).length(),s=1/Ti.setFromMatrixColumn(t,1).length(),o=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zu,t,ku)}lookAt(t,e,n){const i=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),zn.crossVectors(n,$e),zn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),zn.crossVectors(n,$e)),zn.normalize(),ks.crossVectors($e,zn),i[0]=zn.x,i[4]=ks.x,i[8]=$e.x,i[1]=zn.y,i[5]=ks.y,i[9]=$e.y,i[2]=zn.z,i[6]=ks.z,i[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],_=n[3],x=n[7],y=n[11],T=n[15],A=i[0],w=i[4],C=i[8],S=i[12],M=i[1],P=i[5],U=i[9],B=i[13],H=i[2],k=i[6],L=i[10],D=i[14],V=i[3],et=i[7],it=i[11],at=i[15];return s[0]=o*A+a*M+l*H+c*V,s[4]=o*w+a*P+l*k+c*et,s[8]=o*C+a*U+l*L+c*it,s[12]=o*S+a*B+l*D+c*at,s[1]=h*A+u*M+f*H+d*V,s[5]=h*w+u*P+f*k+d*et,s[9]=h*C+u*U+f*L+d*it,s[13]=h*S+u*B+f*D+d*at,s[2]=g*A+v*M+p*H+m*V,s[6]=g*w+v*P+p*k+m*et,s[10]=g*C+v*U+p*L+m*it,s[14]=g*S+v*B+p*D+m*at,s[3]=_*A+x*M+y*H+T*V,s[7]=_*w+x*P+y*k+T*et,s[11]=_*C+x*U+y*L+T*it,s[15]=_*S+x*B+y*D+T*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+v*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+p*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],_=u*p*c-v*f*c+v*l*d-a*p*d-u*l*m+a*f*m,x=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,y=h*v*c-g*u*c+g*a*d-o*v*d-h*a*m+o*u*m,T=g*u*l-h*v*l-g*a*f+o*v*f+h*a*p-o*u*p,A=e*_+n*x+i*y+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return t[0]=_*w,t[1]=(v*f*s-u*p*s-v*i*d+n*p*d+u*i*m-n*f*m)*w,t[2]=(a*p*s-v*l*s+v*i*c-n*p*c-a*i*m+n*l*m)*w,t[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*w,t[4]=x*w,t[5]=(h*p*s-g*f*s+g*i*d-e*p*d-h*i*m+e*f*m)*w,t[6]=(g*l*s-o*p*s-g*i*c+e*p*c+o*i*m-e*l*m)*w,t[7]=(o*f*s-h*l*s+h*i*c-e*f*c-o*i*d+e*l*d)*w,t[8]=y*w,t[9]=(g*u*s-h*v*s-g*n*d+e*v*d+h*n*m-e*u*m)*w,t[10]=(o*v*s-g*a*s+g*n*c-e*v*c-o*n*m+e*a*m)*w,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*w,t[12]=T*w,t[13]=(h*v*i-g*u*i+g*n*f-e*v*f-h*n*p+e*u*p)*w,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*p-e*a*p)*w,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,v=o*h,p=o*u,m=a*u,_=l*c,x=l*h,y=l*u,T=n.x,A=n.y,w=n.z;return i[0]=(1-(v+m))*T,i[1]=(d+y)*T,i[2]=(g-x)*T,i[3]=0,i[4]=(d-y)*A,i[5]=(1-(f+m))*A,i[6]=(p+_)*A,i[7]=0,i[8]=(g+x)*w,i[9]=(p-_)*w,i[10]=(1-(f+v))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ti.set(i[0],i[1],i[2]).length();const o=Ti.set(i[4],i[5],i[6]).length(),a=Ti.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],un.copy(this);const c=1/s,h=1/o,u=1/a;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,e.setFromRotationMatrix(un),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Rn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,g;if(a===Rn)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Er)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Rn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),f=(e+t)*c,d=(n+i)*h;let g,v;if(a===Rn)g=(o+s)*u,v=-2*u;else if(a===Er)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ti=new R,un=new zt,zu=new R(0,0,0),ku=new R(1,1,1),zn=new R,ks=new R,$e=new R,ml=new zt,gl=new Oe;class gn{constructor(t=0,e=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gl.setFromEuler(this),this.setFromQuaternion(gl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class Kc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vu=0;const vl=new R,Ai=new Oe,En=new zt,Vs=new R,hs=new R,Hu=new R,Gu=new Oe,_l=new R(1,0,0),xl=new R(0,1,0),yl=new R(0,0,1),Ml={type:"added"},Wu={type:"removed"},Ci={type:"childadded",child:null},so={type:"childremoved",child:null};class le extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=le.DEFAULT_UP.clone();const t=new R,e=new gn,n=new Oe,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new Ot}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(_l,t)}rotateY(t){return this.rotateOnAxis(xl,t)}rotateZ(t){return this.rotateOnAxis(yl,t)}translateOnAxis(t,e){return vl.copy(t).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_l,t)}translateY(t){return this.translateOnAxis(xl,t)}translateZ(t){return this.translateOnAxis(yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vs.copy(t):Vs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(hs,Vs,this.up):En.lookAt(Vs,hs,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),Ai.setFromRotationMatrix(En),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ml),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wu),so.child=t,this.dispatchEvent(so),so.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ml),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,Hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Gu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}le.DEFAULT_UP=new R(0,1,0);le.DEFAULT_MATRIX_AUTO_UPDATE=!0;le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new R,Tn=new R,ro=new R,An=new R,Ri=new R,Pi=new R,Sl=new R,oo=new R,ao=new R,lo=new R,co=new Jt,ho=new Jt,uo=new Jt;class rn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),dn.subVectors(t,e),i.cross(dn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){dn.subVectors(i,e),Tn.subVectors(n,e),ro.subVectors(t,e);const o=dn.dot(dn),a=dn.dot(Tn),l=dn.dot(ro),c=Tn.dot(Tn),h=Tn.dot(ro),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,An.x),l.addScaledVector(o,An.y),l.addScaledVector(a,An.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return co.setScalar(0),ho.setScalar(0),uo.setScalar(0),co.fromBufferAttribute(t,e),ho.fromBufferAttribute(t,n),uo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(co,s.x),o.addScaledVector(ho,s.y),o.addScaledVector(uo,s.z),o}static isFrontFacing(t,e,n,i){return dn.subVectors(n,e),Tn.subVectors(t,e),dn.cross(Tn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),dn.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Ri.subVectors(i,n),Pi.subVectors(s,n),oo.subVectors(t,n);const l=Ri.dot(oo),c=Pi.dot(oo);if(l<=0&&c<=0)return e.copy(n);ao.subVectors(t,i);const h=Ri.dot(ao),u=Pi.dot(ao);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ri,o);lo.subVectors(t,s);const d=Ri.dot(lo),g=Pi.dot(lo);if(g>=0&&d<=g)return e.copy(s);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Pi,a);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Sl.subVectors(s,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Sl,a);const m=1/(p+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(Ri,o).addScaledVector(Pi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Zc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function fo(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class q{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=Ba(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=fo(o,s,t+1/3),this.g=fo(o,s,t),this.b=fo(o,s,t-1/3)}return Zt.toWorkingColorSpace(this,i),this}setStyle(t,e=Se){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const n=Zc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return Zt.fromWorkingColorSpace(Le.copy(this),t),Math.round(Vt(Le.r*255,0,255))*65536+Math.round(Vt(Le.g*255,0,255))*256+Math.round(Vt(Le.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Le.copy(this),e);const n=Le.r,i=Le.g,s=Le.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=Se){Zt.fromWorkingColorSpace(Le.copy(this),t);const e=Le.r,n=Le.g,i=Le.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Hs);const n=ws(kn.h,Hs.h,e),i=ws(kn.s,Hs.s,e),s=ws(kn.l,Hs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new q;q.NAMES=Zc;let Xu=0;class jn extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=mi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=No,this.blendDst=Fo,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==No&&(n.blendSrc=this.blendSrc),this.blendDst!==Fo&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Zn extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new R,Gs=new pt;let qu=0;class Ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ya,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gs.fromBufferAttribute(this,e),Gs.applyMatrix3(t),this.setXY(e,Gs.x,Gs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ya&&(t.usage=this.usage),t}}class Br extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Jc extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ft extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Yu=0;const tn=new zt,po=new le,Ii=new R,Ke=new Jn,us=new Jn,Te=new R;class de extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yc(t)?Jc:Br)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ot().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return po.lookAt(t),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ke.setFromBufferAttribute(s),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];us.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors(Ke.min,us.min),Ke.expandByPoint(Te),Te.addVectors(Ke.max,us.max),Ke.expandByPoint(Te)):(Ke.expandByPoint(us.min),Ke.expandByPoint(us.max))}Ke.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Te.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Te));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Te.fromBufferAttribute(a,c),l&&(Ii.fromBufferAttribute(t,c),Te.add(Ii)),i=Math.max(i,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new R,l[C]=new R;const c=new R,h=new R,u=new R,f=new pt,d=new pt,g=new pt,v=new R,p=new R;function m(C,S,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(v),a[S].add(v),a[M].add(v),l[C].add(p),l[S].add(p),l[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,S=_.length;C<S;++C){const M=_[C],P=M.start,U=M.count;for(let B=P,H=P+U;B<H;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const x=new R,y=new R,T=new R,A=new R;function w(C){T.fromBufferAttribute(i,C),A.copy(T);const S=a[C];x.copy(S),x.sub(T.multiplyScalar(T.dot(S))).normalize(),y.crossVectors(A,S);const P=y.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,P)}for(let C=0,S=_.length;C<S;++C){const M=_[C],P=M.start,U=M.count;for(let B=P,H=P+U;B<H;B+=3)w(t.getX(B+0)),w(t.getX(B+1)),w(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new R,s=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Ae(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new de,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bl=new zt,ii=new Fr,Ws=new Un,wl=new R,Xs=new R,qs=new R,Ys=new R,mo=new R,$s=new R,El=new R,Ks=new R;class Z extends le{constructor(t=new de,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){$s.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(mo.fromBufferAttribute(u,t),o?$s.addScaledVector(mo,h):$s.addScaledVector(mo.sub(e),h))}e.add($s)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(s),ii.copy(t.ray).recast(t.near),!(Ws.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Ws,wl)===null||ii.origin.distanceToSquared(wl)>(t.far-t.near)**2))&&(bl.copy(s).invert(),ii.copy(t.ray).applyMatrix4(bl),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,T=x;y<T;y+=3){const A=a.getX(y),w=a.getX(y+1),C=a.getX(y+2);i=Zs(this,m,t,n,c,h,u,A,w,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const _=a.getX(p),x=a.getX(p+1),y=a.getX(p+2);i=Zs(this,o,t,n,c,h,u,_,x,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,T=x;y<T;y+=3){const A=y,w=y+1,C=y+2;i=Zs(this,m,t,n,c,h,u,A,w,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const _=p,x=p+1,y=p+2;i=Zs(this,o,t,n,c,h,u,_,x,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function $u(r,t,e,n,i,s,o,a){let l;if(t.side===Fe?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===$n,a),l===null)return null;Ks.copy(a),Ks.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Ks);return c<e.near||c>e.far?null:{distance:c,point:Ks.clone(),object:r}}function Zs(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Xs),r.getVertexPosition(l,qs),r.getVertexPosition(c,Ys);const h=$u(r,t,e,n,Xs,qs,Ys,El);if(h){const u=new R;rn.getBarycoord(El,Xs,qs,Ys,u),i&&(h.uv=rn.getInterpolatedAttribute(i,a,l,c,u,new pt)),s&&(h.uv1=rn.getInterpolatedAttribute(s,a,l,c,u,new pt)),o&&(h.normal=rn.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new R,materialIndex:0};rn.getNormal(Xs,qs,Ys,f.normal),h.face=f,h.barycoord=u}return h}class wt extends de{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function g(v,p,m,_,x,y,T,A,w,C,S){const M=y/w,P=T/C,U=y/2,B=T/2,H=A/2,k=w+1,L=C+1;let D=0,V=0;const et=new R;for(let it=0;it<L;it++){const at=it*P-B;for(let Dt=0;Dt<k;Dt++){const Yt=Dt*M-U;et[v]=Yt*_,et[p]=at*x,et[m]=H,c.push(et.x,et.y,et.z),et[v]=0,et[p]=0,et[m]=A>0?1:-1,h.push(et.x,et.y,et.z),u.push(Dt/w),u.push(1-it/C),D+=1}}for(let it=0;it<C;it++)for(let at=0;at<w;at++){const Dt=f+at+k*it,Yt=f+at+k*(it+1),$=f+(at+1)+k*(it+1),ot=f+(at+1)+k*it;l.push(Dt,Yt,ot),l.push(Yt,$,ot),V+=6}a.addGroup(d,V,S),d+=V,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ts(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function He(r){const t={};for(let e=0;e<r.length;e++){const n=ts(r[e]);for(const i in n)t[i]=n[i]}return t}function Ku(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function jc(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const es={clone:ts,merge:He};var Zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xe extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zu,this.fragmentShader=Ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=Ku(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Qc extends le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new R,Tl=new pt,Al=new pt;class We extends Qc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Qi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,Tl,Al),e.subVectors(Al,Tl)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(bs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Li=-90,Di=1;class ju extends le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new We(Li,Di,t,e);i.layers=this.layers,this.add(i);const s=new We(Li,Di,t,e);s.layers=this.layers,this.add(s);const o=new We(Li,Di,t,e);o.layers=this.layers,this.add(o);const a=new We(Li,Di,t,e);a.layers=this.layers,this.add(a);const l=new We(Li,Di,t,e);l.layers=this.layers,this.add(l);const c=new We(Li,Di,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class th extends Be{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:$i,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qu extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new th(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wt(5,5,5),s=new xe({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Pn});s.uniforms.tEquirect.value=e;const o=new Z(i,s),a=e.minFilter;return e.minFilter===pi&&(e.minFilter=xn),new ju(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class he extends le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const td={type:"move"};class go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(td)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class za{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new q(t),this.density=e}clone(){return new za(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class eh extends le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ed{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ya,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ve=new R;class Ar{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ar(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Cr extends jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ui;const ds=new R,Ni=new R,Fi=new R,Bi=new pt,fs=new pt,nh=new zt,Js=new R,ps=new R,js=new R,Cl=new pt,vo=new pt,Rl=new pt;class Ma extends le{constructor(t=new Cr){if(super(),this.isSprite=!0,this.type="Sprite",Ui===void 0){Ui=new de;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ed(e,5);Ui.setIndex([0,1,2,0,2,3]),Ui.setAttribute("position",new Ar(n,3,0,!1)),Ui.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=Ui,this.material=t,this.center=new pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ni.setFromMatrixScale(this.matrixWorld),nh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ni.multiplyScalar(-Fi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;Qs(Js.set(-.5,-.5,0),Fi,o,Ni,i,s),Qs(ps.set(.5,-.5,0),Fi,o,Ni,i,s),Qs(js.set(.5,.5,0),Fi,o,Ni,i,s),Cl.set(0,0),vo.set(1,0),Rl.set(1,1);let a=t.ray.intersectTriangle(Js,ps,js,!1,ds);if(a===null&&(Qs(ps.set(-.5,.5,0),Fi,o,Ni,i,s),vo.set(0,1),a=t.ray.intersectTriangle(Js,js,ps,!1,ds),a===null))return;const l=t.ray.origin.distanceTo(ds);l<t.near||l>t.far||e.push({distance:l,point:ds.clone(),uv:rn.getInterpolation(ds,Js,ps,js,Cl,vo,Rl,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Qs(r,t,e,n,i,s){Bi.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(fs.x=s*Bi.x-i*Bi.y,fs.y=i*Bi.x+s*Bi.y):fs.copy(Bi),r.copy(t),r.x+=fs.x,r.y+=fs.y,r.applyMatrix4(nh)}const Pl=new R,Il=new Jt,Ll=new Jt,nd=new R,Dl=new zt,tr=new R,_o=new Un,Ul=new zt,xo=new Fr;class ih extends Z{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=al,this.bindMatrix=new zt,this.bindMatrixInverse=new zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,tr),this.boundingBox.expandByPoint(tr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,tr),this.boundingSphere.expandByPoint(tr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(i),t.ray.intersectsSphere(_o)!==!1&&(Ul.copy(i).invert(),xo.copy(t.ray).applyMatrix4(Ul),!(this.boundingBox!==null&&xo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,xo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Jt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===al?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Il.fromBufferAttribute(i.attributes.skinIndex,t),Ll.fromBufferAttribute(i.attributes.skinWeight,t),Pl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Ll.getComponent(s);if(o!==0){const a=Il.getComponent(s);Dl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(nd.copy(Pl).applyMatrix4(Dl),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Ge extends le{constructor(){super(),this.isBone=!0,this.type="Bone"}}class sh extends Be{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Je,h=Je,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nl=new zt,id=new zt;class Or{constructor(t=[],e=[]){this.uuid=mn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:id;Nl.multiplyMatrices(a,e[s]),Nl.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Or(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new sh(e,t,t,on,pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ge),this.bones.push(o),this.boneInverses.push(new zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Fl extends Ae{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Oi=new zt,Bl=new zt,er=[],Ol=new Jn,sd=new zt,ms=new Z,gs=new Un;class Hn extends Z{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),Ol.copy(t.boundingBox).applyMatrix4(Oi),this.boundingBox.union(Ol)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),gs.copy(t.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),t.ray.intersectsSphere(gs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Oi),Bl.multiplyMatrices(n,Oi),ms.matrixWorld=Bl,ms.raycast(t,er);for(let o=0,a=er.length;o<a;o++){const l=er[o];l.instanceId=s,l.object=this,e.push(l)}er.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new sh(new Float32Array(i*this.count),i,this.count,La,pn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const yo=new R,rd=new R,od=new Ot;class Wn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=yo.subVectors(n,e).cross(rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(yo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||od.getNormalMatrix(t),i=this.coplanarPoint(yo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new Un,nr=new R;class ka{constructor(t=new Wn,e=new Wn,n=new Wn,i=new Wn,s=new Wn,o=new Wn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],v=i[10],p=i[11],m=i[12],_=i[13],x=i[14],y=i[15];if(n[0].setComponents(l-s,f-c,p-d,y-m).normalize(),n[1].setComponents(l+s,f+c,p+d,y+m).normalize(),n[2].setComponents(l+o,f+h,p+g,y+_).normalize(),n[3].setComponents(l-o,f-h,p-g,y-_).normalize(),n[4].setComponents(l-a,f-u,p-v,y-x).normalize(),e===Rn)n[5].setComponents(l+a,f+u,p+v,y+x).normalize();else if(e===Er)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(nr.x=i.normal.x>0?t.max.x:t.min.x,nr.y=i.normal.y>0?t.max.y:t.min.y,nr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class rh extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Rr=new R,Pr=new R,zl=new zt,vs=new Fr,ir=new Un,Mo=new R,kl=new R;class ad extends le{constructor(t=new de,e=new rh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Rr.fromBufferAttribute(e,i-1),Pr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Rr.distanceTo(Pr);t.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(i),ir.radius+=s,t.ray.intersectsSphere(ir)===!1)return;zl.copy(i).invert(),vs.copy(t.ray).applyMatrix4(zl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=c){const m=h.getX(v),_=h.getX(v+1),x=sr(this,t,vs,l,m,_,v);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(g-1),p=h.getX(d),m=sr(this,t,vs,l,v,p,g-1);m&&e.push(m)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=c){const m=sr(this,t,vs,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=sr(this,t,vs,l,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function sr(r,t,e,n,i,s,o){const a=r.geometry.attributes.position;if(Rr.fromBufferAttribute(a,i),Pr.fromBufferAttribute(a,s),e.distanceSqToSegment(Rr,Pr,Mo,kl)>n)return;Mo.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Mo);if(!(c<t.near||c>t.far))return{distance:c,point:kl.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}class Ir extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vl=new zt,Sa=new Fr,rr=new Un,or=new R;class ba extends le{constructor(t=new de,e=new Ir){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(i),rr.radius+=s,t.ray.intersectsSphere(rr)===!1)return;Vl.copy(i).invert(),Sa.copy(t.ray).applyMatrix4(Vl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const p=c.getX(g);or.fromBufferAttribute(u,p),Hl(or,p,l,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)or.fromBufferAttribute(u,g),Hl(or,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Hl(r,t,e,n,i,s,o){const a=Sa.distanceSqToPoint(r);if(a<e){const l=new R;Sa.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class sn extends Be{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oh extends Be{constructor(t,e,n,i,s,o,a,l,c,h=Gi){if(h!==Gi&&h!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gi&&(n=vi),n===void 0&&h===Ji&&(n=Zi),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Je,this.minFilter=l!==void 0?l:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Oa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new pt:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,i=[],s=[],o=[],a=new R,l=new zt;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new R)}s[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Vt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Vt(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ah extends Nn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ld extends ah{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Va(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const ar=new R,So=new Va,bo=new Va,wo=new Va;class Ha extends Nn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(ar.subVectors(i[0],i[1]).add(i[0]),c=ar);const u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(ar.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ar),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),So.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,p),bo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,p),wo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(So.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),bo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),wo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(So.calc(l),bo.calc(l),wo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Gl(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function cd(r,t){const e=1-r;return e*e*t}function hd(r,t){return 2*(1-r)*r*t}function ud(r,t){return r*r*t}function Es(r,t,e,n){return cd(r,t)+hd(r,e)+ud(r,n)}function dd(r,t){const e=1-r;return e*e*e*t}function fd(r,t){const e=1-r;return 3*e*e*r*t}function pd(r,t){return 3*(1-r)*r*r*t}function md(r,t){return r*r*r*t}function Ts(r,t,e,n,i){return dd(r,t)+fd(r,e)+pd(r,n)+md(r,i)}class gd extends Nn{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ts(t,i.x,s.x,o.x,a.x),Ts(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vd extends Nn{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ts(t,i.x,s.x,o.x,a.x),Ts(t,i.y,s.y,o.y,a.y),Ts(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _d extends Nn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xd extends Nn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yd extends Nn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Es(t,i.x,s.x,o.x),Es(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lh extends Nn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Es(t,i.x,s.x,o.x),Es(t,i.y,s.y,o.y),Es(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Md extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Gl(a,l.x,c.x,h.x,u.x),Gl(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new pt().fromArray(i))}return this}}var Sd=Object.freeze({__proto__:null,ArcCurve:ld,CatmullRomCurve3:Ha,CubicBezierCurve:gd,CubicBezierCurve3:vd,EllipseCurve:ah,LineCurve:_d,LineCurve3:xd,QuadraticBezierCurve:yd,QuadraticBezierCurve3:lh,SplineCurve:Md});class se extends de{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const v=[],p=n/2;let m=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(d,2));function _(){const y=new R,T=new R;let A=0;const w=(e-t)/n;for(let C=0;C<=s;C++){const S=[],M=C/s,P=M*(e-t)+t;for(let U=0;U<=i;U++){const B=U/i,H=B*l+a,k=Math.sin(H),L=Math.cos(H);T.x=P*k,T.y=-M*n+p,T.z=P*L,u.push(T.x,T.y,T.z),y.set(k,w,L).normalize(),f.push(y.x,y.y,y.z),d.push(B,1-M),S.push(g++)}v.push(S)}for(let C=0;C<i;C++)for(let S=0;S<s;S++){const M=v[S][C],P=v[S+1][C],U=v[S+1][C+1],B=v[S][C+1];(t>0||S!==0)&&(h.push(M,P,B),A+=3),(e>0||S!==s-1)&&(h.push(P,U,B),A+=3)}c.addGroup(m,A,0),m+=A}function x(y){const T=g,A=new pt,w=new R;let C=0;const S=y===!0?t:e,M=y===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;const P=g;for(let U=0;U<=i;U++){const H=U/i*l+a,k=Math.cos(H),L=Math.sin(H);w.x=S*L,w.y=p*M,w.z=S*k,u.push(w.x,w.y,w.z),f.push(0,M,0),A.x=k*.5+.5,A.y=L*.5*M+.5,d.push(A.x,A.y),g++}for(let U=0;U<i;U++){const B=T+U,H=P+U;y===!0?h.push(H,H+1,B):h.push(H+1,H,B),C+=3}c.addGroup(m,C,y===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new se(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qn extends se{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new qn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zr extends de{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(s.slice(),3)),this.setAttribute("uv",new Ft(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const x=new R,y=new R,T=new R;for(let A=0;A<e.length;A+=3)d(e[A+0],x),d(e[A+1],y),d(e[A+2],T),l(x,y,T,_)}function l(_,x,y,T){const A=T+1,w=[];for(let C=0;C<=A;C++){w[C]=[];const S=_.clone().lerp(y,C/A),M=x.clone().lerp(y,C/A),P=A-C;for(let U=0;U<=P;U++)U===0&&C===A?w[C][U]=S:w[C][U]=S.clone().lerp(M,U/P)}for(let C=0;C<A;C++)for(let S=0;S<2*(A-C)-1;S++){const M=Math.floor(S/2);S%2===0?(f(w[C][M+1]),f(w[C+1][M]),f(w[C][M])):(f(w[C][M+1]),f(w[C+1][M+1]),f(w[C+1][M]))}}function c(_){const x=new R;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(_),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function h(){const _=new R;for(let x=0;x<s.length;x+=3){_.x=s[x+0],_.y=s[x+1],_.z=s[x+2];const y=p(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;o.push(y,1-T)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){const x=o[_+0],y=o[_+2],T=o[_+4],A=Math.max(x,y,T),w=Math.min(x,y,T);A>.9&&w<.1&&(x<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,x){const y=_*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){const _=new R,x=new R,y=new R,T=new R,A=new pt,w=new pt,C=new pt;for(let S=0,M=0;S<s.length;S+=9,M+=6){_.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),A.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),T.copy(_).add(x).add(y).divideScalar(3);const P=p(T);v(A,M+0,_,P),v(w,M+2,x,P),v(C,M+4,y,P)}}function v(_,x,y,T){T<0&&_.x===1&&(o[x]=_.x-1),y.x===0&&y.z===0&&(o[x]=T/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zr(t.vertices,t.indices,t.radius,t.details)}}class kr extends zr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new kr(t.radius,t.detail)}}class Ga extends zr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ga(t.radius,t.detail)}}class Re extends de{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const _=m*f-o;for(let x=0;x<c;x++){const y=x*u-s;g.push(y,-_,0),v.push(0,0,1),p.push(x/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){const x=_+c*m,y=_+c*(m+1),T=_+1+c*(m+1),A=_+1+c*m;d.push(x,y,A),d.push(y,T,A)}this.setIndex(d),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.width,t.height,t.widthSegments,t.heightSegments)}}class xi extends de{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new R,f=new R,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const _=[],x=m/n;let y=0;m===0&&o===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){const A=T/e;u.x=-t*Math.cos(i+A*s)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+A*s)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(A+y,1-x),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const x=h[m][_+1],y=h[m][_],T=h[m+1][_],A=h[m+1][_+1];(m!==0||o>0)&&d.push(x,y,A),(m!==n-1||l<Math.PI)&&d.push(y,T,A)}this.setIndex(d),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Lr extends de{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new R,u=new R,f=new R;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const v=g/i*s,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const v=(i+1)*d+g-1,p=(i+1)*(d-1)+g-1,m=(i+1)*(d-1)+g,_=(i+1)*d+g;o.push(v,p,_),o.push(p,m,_)}this.setIndex(o),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Wa extends de{constructor(t=new lh(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,l=new R,c=new pt;let h=new R;const u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(d,2));function v(){for(let x=0;x<e;x++)p(x);p(s===!1?e:0),_(),m()}function p(x){h=t.getPointAt(x/e,h);const y=o.normals[x],T=o.binormals[x];for(let A=0;A<=i;A++){const w=A/i*Math.PI*2,C=Math.sin(w),S=-Math.cos(w);l.x=S*y.x+C*T.x,l.y=S*y.y+C*T.y,l.z=S*y.z+C*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let y=1;y<=i;y++){const T=(i+1)*(x-1)+(y-1),A=(i+1)*x+(y-1),w=(i+1)*x+y,C=(i+1)*(x-1)+y;g.push(T,A,C),g.push(A,w,C)}}function _(){for(let x=0;x<=e;x++)for(let y=0;y<=i;y++)c.x=x/e,c.y=y/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Wa(new Sd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class bd extends xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class gt extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wd extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ed extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function lr(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Td(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ad(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Wl(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function ch(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class Vr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Cd extends Vr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ki,endingEnd:ki}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vi:s=t,a=2*e-n;break;case br:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vi:o=t,l=2*n-e;break;case br:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-d)*p+(1.5+d)*v+.5*g,y=d*p-d*v;for(let T=0;T!==a;++T)s[T]=m*o[h+T]+_*o[c+T]+x*o[l+T]+y*o[u+T];return s}}class hh extends Vr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}}class Rd extends Vr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Mn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case xa:e=this.InterpolantFactoryMethodLinear;break;case Kr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return Kr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Td(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Kr,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=xa;class is extends Mn{constructor(t,e,n){super(t,e,n)}}is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Sr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;class uh extends Mn{}uh.prototype.ValueTypeName="color";class Dr extends Mn{}Dr.prototype.ValueTypeName="number";class Pd extends Vr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Oe.slerpFlat(s,0,o,c-a,o,c,l);return s}}class Ps extends Mn{InterpolantFactoryMethodLinear(t){return new Pd(this.times,this.values,this.getValueSize(),t)}}Ps.prototype.ValueTypeName="quaternion";Ps.prototype.InterpolantFactoryMethodSmooth=void 0;class ss extends Mn{constructor(t,e,n){super(t,e,n)}}ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Sr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;class gi extends Mn{}gi.prototype.ValueTypeName="vector";class Xi{constructor(t="",e=-1,n=[],i=Fa){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=mn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Ld(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(Mn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=Ad(l);l=Wl(l,1,h),c=Wl(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Dr(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,v){if(d.length!==0){const p=[],m=[];ch(d,p,m,g),p.length!==0&&v.push(new u(f,p,m))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(const v in d){const p=[],m=[];for(let _=0;_!==f[g].morphTargets.length;++_){const x=f[g];p.push(x.time),m.push(x.morphTarget===v?1:0)}i.push(new Dr(".morphTargetInfluence["+v+"]",p,m))}l=d.length*o}else{const d=".bones["+e[u].name+"]";n(gi,d+".position",f,"pos",i),n(Ps,d+".quaternion",f,"rot",i),n(gi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Id(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Dr;case"vector":case"vector2":case"vector3":case"vector4":return gi;case"color":return uh;case"quaternion":return Ps;case"bool":case"boolean":return is;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Ld(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Id(r.type);if(r.times===void 0){const e=[],n=[];ch(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}class Hr extends le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new q(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Dd extends Hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Eo=new zt,Xl=new R,ql=new R;class Xa{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Xl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xl),ql.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ql),e.updateMatrixWorld(),Eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Eo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ud extends Xa{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Qi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Nd extends Hr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Ud}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Yl=new zt,_s=new R,To=new R;class Fd extends Xa{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new Jt(2,1,1,1),new Jt(0,1,1,1),new Jt(3,1,1,1),new Jt(1,1,1,1),new Jt(3,0,1,1),new Jt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),n.position.copy(_s),To.copy(n.position),To.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(To),n.updateMatrixWorld(),i.makeTranslation(-_s.x,-_s.y,-_s.z),Yl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yl)}}class $l extends Hr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Fd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class qa extends Qc{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Bd extends Xa{constructor(){super(new qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Od extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.shadow=new Bd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class zd extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class kd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Kl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Kl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Kl(){return performance.now()}class Vd{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,o;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,s=t*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-s,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,o=i;s!==o;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){Oe.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){const o=this._workIndex*s;Oe.multiplyQuaternionsFlat(t,o,t,e,t,n),Oe.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,s){for(let o=0;o!==s;++o){const a=e+o;t[a]=t[a]+t[n+o]*i}}}const Ya="\\[\\]\\.:\\/",Hd=new RegExp("["+Ya+"]","g"),$a="[^"+Ya+"]",Gd="[^"+Ya.replace("\\.","")+"]",Wd=/((?:WC+[\/:])*)/.source.replace("WC",$a),Xd=/(WCOD+)?/.source.replace("WCOD",Gd),qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$a),Yd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$a),$d=new RegExp("^"+Wd+Xd+qd+Yd+"$"),Kd=["material","materials","bones","map"];class Zd{constructor(t,e,n){const i=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class oe{constructor(t,e,n){this.path=e,this.parsedPath=n||oe.parseTrackName(e),this.node=oe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new oe.Composite(t,e,n):new oe(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hd,"")}static parseTrackName(t){const e=$d.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Kd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=oe.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}oe.Composite=Zd;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Jd{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const s=e.tracks,o=s.length,a=new Array(o),l={endingStart:ki,endingEnd:ki};for(let c=0;c!==o;++c){const h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Qh,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,s=t._clip.duration,o=s/i,a=i/s;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const s=this._startTime;if(s!==null){const l=(t-s)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case eu:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Fa:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,s=this._loopCount;const o=n===tu;if(t===0)return s===-1?i:o&&(s&1)===1?e-i:i;if(n===jh){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){const a=Math.floor(i/e);i-=e*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=Vi,i.endingEnd=Vi):(t?i.endingStart=this.zeroSlopeAtStart?Vi:ki:i.endingStart=br,e?i.endingEnd=this.zeroSlopeAtEnd?Vi:ki:i.endingEnd=br)}_scheduleFading(t,e,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=e,a[1]=s+t,l[1]=n,this}}const jd=new Float32Array(1);class dh extends _i{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const f=i[u],d=f.name;let g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}const v=e&&e._propertyBindings[u].binding.parsedPath;g=new Vd(oe.create(n,d,v),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,s=this._actionsByClip;let o=s[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const s=t._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new hh(new Float32Array(2),new Float32Array(2),1,jd),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){const i=e||this._root,s=i.uuid;let o=typeof t=="string"?Xi.findByName(i,t):t;const a=o!==null?o.uuid:t,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Fa),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new Jd(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(t,e){const n=e||this._root,i=n.uuid,s=typeof t=="string"?Xi.findByName(n,t):t,o=s?s.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,s,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function Zl(r,t,e,n){const i=Qd(n);switch(e){case zc:return r*t;case Vc:return r*t;case Hc:return r*t*2;case La:return r*t/i.components*i.byteLength;case Da:return r*t/i.components*i.byteLength;case Gc:return r*t*2/i.components*i.byteLength;case Ua:return r*t*2/i.components*i.byteLength;case kc:return r*t*3/i.components*i.byteLength;case on:return r*t*4/i.components*i.byteLength;case Na:return r*t*4/i.components*i.byteLength;case pr:case mr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case gr:case vr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case $o:case Zo:return Math.max(r,16)*Math.max(t,8)/4;case Yo:case Ko:return Math.max(r,8)*Math.max(t,8)/2;case Jo:case jo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Qo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ea:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case na:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ia:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case sa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ra:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case oa:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case aa:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case la:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ca:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case ha:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ua:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case da:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case fa:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case _r:case pa:case ma:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Wc:case ga:return Math.ceil(r/4)*Math.ceil(t/4)*8;case va:case _a:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qd(r){switch(r){case Dn:case Fc:return{byteLength:1,components:1};case As:case Bc:case yn:return{byteLength:2,components:1};case Pa:case Ia:return{byteLength:2,components:4};case vi:case Ra:case pn:return{byteLength:4,components:1};case Oc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Aa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Aa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fh(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function tf(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nf=`#ifdef USE_ALPHAHASH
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
#endif`,sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lf=`#ifdef USE_AOMAP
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
#endif`,cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hf=`#ifdef USE_BATCHING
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
#endif`,uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mf=`#ifdef USE_IRIDESCENCE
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
#endif`,gf=`#ifdef USE_BUMPMAP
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ef=`#define PI 3.141592653589793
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
} // validated`,Tf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Af=`vec3 transformedNormal = objectNormal;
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
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,If=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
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
}`,Wf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yf=`uniform bool receiveShadow;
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
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qf=`PhysicalMaterial material;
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
#endif`,tp=`struct PhysicalMaterial {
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
}`,ep=`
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,up=`#if defined( USE_POINTS_UV )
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
#endif`,dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`#ifdef USE_MORPHTARGETS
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
#endif`,_p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wp=`#ifdef USE_NORMALMAP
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
#endif`,Ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nm=`uniform sampler2D t2D;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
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
}`,lm=`#if DEPTH_PACKING == 3200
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
}`,cm=`#define DISTANCE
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
}`,hm=`#define DISTANCE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`uniform float scale;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 diffuse;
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
}`,vm=`#define LAMBERT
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
}`,_m=`#define LAMBERT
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
}`,xm=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,Mm=`#define NORMAL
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
}`,Sm=`#define NORMAL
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
}`,bm=`#define PHONG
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
}`,wm=`#define PHONG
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
}`,Em=`#define STANDARD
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
}`,Tm=`#define STANDARD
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
}`,Am=`#define TOON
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
}`,Cm=`#define TOON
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
}`,Rm=`uniform float size;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Lm=`uniform vec3 color;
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
}`,Dm=`uniform float rotation;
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
}`,Um=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:ef,alphahash_pars_fragment:nf,alphamap_fragment:sf,alphamap_pars_fragment:rf,alphatest_fragment:of,alphatest_pars_fragment:af,aomap_fragment:lf,aomap_pars_fragment:cf,batching_pars_vertex:hf,batching_vertex:uf,begin_vertex:df,beginnormal_vertex:ff,bsdfs:pf,iridescence_fragment:mf,bumpmap_pars_fragment:gf,clipping_planes_fragment:vf,clipping_planes_pars_fragment:_f,clipping_planes_pars_vertex:xf,clipping_planes_vertex:yf,color_fragment:Mf,color_pars_fragment:Sf,color_pars_vertex:bf,color_vertex:wf,common:Ef,cube_uv_reflection_fragment:Tf,defaultnormal_vertex:Af,displacementmap_pars_vertex:Cf,displacementmap_vertex:Rf,emissivemap_fragment:Pf,emissivemap_pars_fragment:If,colorspace_fragment:Lf,colorspace_pars_fragment:Df,envmap_fragment:Uf,envmap_common_pars_fragment:Nf,envmap_pars_fragment:Ff,envmap_pars_vertex:Bf,envmap_physical_pars_fragment:$f,envmap_vertex:Of,fog_vertex:zf,fog_pars_vertex:kf,fog_fragment:Vf,fog_pars_fragment:Hf,gradientmap_pars_fragment:Gf,lightmap_pars_fragment:Wf,lights_lambert_fragment:Xf,lights_lambert_pars_fragment:qf,lights_pars_begin:Yf,lights_toon_fragment:Kf,lights_toon_pars_fragment:Zf,lights_phong_fragment:Jf,lights_phong_pars_fragment:jf,lights_physical_fragment:Qf,lights_physical_pars_fragment:tp,lights_fragment_begin:ep,lights_fragment_maps:np,lights_fragment_end:ip,logdepthbuf_fragment:sp,logdepthbuf_pars_fragment:rp,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:ap,map_fragment:lp,map_pars_fragment:cp,map_particle_fragment:hp,map_particle_pars_fragment:up,metalnessmap_fragment:dp,metalnessmap_pars_fragment:fp,morphinstance_vertex:pp,morphcolor_vertex:mp,morphnormal_vertex:gp,morphtarget_pars_vertex:vp,morphtarget_vertex:_p,normal_fragment_begin:xp,normal_fragment_maps:yp,normal_pars_fragment:Mp,normal_pars_vertex:Sp,normal_vertex:bp,normalmap_pars_fragment:wp,clearcoat_normal_fragment_begin:Ep,clearcoat_normal_fragment_maps:Tp,clearcoat_pars_fragment:Ap,iridescence_pars_fragment:Cp,opaque_fragment:Rp,packing:Pp,premultiplied_alpha_fragment:Ip,project_vertex:Lp,dithering_fragment:Dp,dithering_pars_fragment:Up,roughnessmap_fragment:Np,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:Op,shadowmap_vertex:zp,shadowmask_pars_fragment:kp,skinbase_vertex:Vp,skinning_pars_vertex:Hp,skinning_vertex:Gp,skinnormal_vertex:Wp,specularmap_fragment:Xp,specularmap_pars_fragment:qp,tonemapping_fragment:Yp,tonemapping_pars_fragment:$p,transmission_fragment:Kp,transmission_pars_fragment:Zp,uv_pars_fragment:Jp,uv_pars_vertex:jp,uv_vertex:Qp,worldpos_vertex:tm,background_vert:em,background_frag:nm,backgroundCube_vert:im,backgroundCube_frag:sm,cube_vert:rm,cube_frag:om,depth_vert:am,depth_frag:lm,distanceRGBA_vert:cm,distanceRGBA_frag:hm,equirect_vert:um,equirect_frag:dm,linedashed_vert:fm,linedashed_frag:pm,meshbasic_vert:mm,meshbasic_frag:gm,meshlambert_vert:vm,meshlambert_frag:_m,meshmatcap_vert:xm,meshmatcap_frag:ym,meshnormal_vert:Mm,meshnormal_frag:Sm,meshphong_vert:bm,meshphong_frag:wm,meshphysical_vert:Em,meshphysical_frag:Tm,meshtoon_vert:Am,meshtoon_frag:Cm,points_vert:Rm,points_frag:Pm,shadow_vert:Im,shadow_frag:Lm,sprite_vert:Dm,sprite_frag:Um},dt={common:{diffuse:{value:new q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new q(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},vn={basic:{uniforms:He([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:He([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new q(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:He([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:He([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:He([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new q(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:He([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:He([dt.points,dt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:He([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:He([dt.common,dt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:He([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:He([dt.sprite,dt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:He([dt.common,dt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:He([dt.lights,dt.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};vn.physical={uniforms:He([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const cr={r:0,b:0,g:0},ri=new gn,Nm=new zt;function Fm(r,t,e,n,i,s,o){const a=new q(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const T=g(x);T===null?m(a,l):T&&T.isColor&&(m(T,1),y=!0);const A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(x,y){const T=g(y);T&&(T.isCubeTexture||T.mapping===Nr)?(h===void 0&&(h=new Z(new wt(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:ts(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ri.copy(y.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(ri)),h.material.toneMapped=Zt.getTransfer(T.colorSpace)!==ie,(u!==T||f!==T.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Z(new Re(2,2),new xe({name:"BackgroundMaterial",uniforms:ts(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(T.colorSpace)!==ie,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,y){x.getRGB(cr,jc(r)),n.buffers.color.setClear(cr.r,cr.g,cr.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(a,l)},render:v,addToRenderList:p,dispose:_}}function Bm(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,o=!1;function a(M,P,U,B,H){let k=!1;const L=u(B,U,P);s!==L&&(s=L,c(s.object)),k=d(M,B,U,H),k&&g(M,B,U,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(M,P,U,B),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,P,U){const B=U.wireframe===!0;let H=n[M.id];H===void 0&&(H={},n[M.id]=H);let k=H[P.id];k===void 0&&(k={},H[P.id]=k);let L=k[B];return L===void 0&&(L=f(l()),k[B]=L),L}function f(M){const P=[],U=[],B=[];for(let H=0;H<e;H++)P[H]=0,U[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:B,object:M,attributes:{},index:null}}function d(M,P,U,B){const H=s.attributes,k=P.attributes;let L=0;const D=U.getAttributes();for(const V in D)if(D[V].location>=0){const it=H[V];let at=k[V];if(at===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),it===void 0||it.attribute!==at||at&&it.data!==at.data)return!0;L++}return s.attributesNum!==L||s.index!==B}function g(M,P,U,B){const H={},k=P.attributes;let L=0;const D=U.getAttributes();for(const V in D)if(D[V].location>=0){let it=k[V];it===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(it=M.instanceColor));const at={};at.attribute=it,it&&it.data&&(at.data=it.data),H[V]=at,L++}s.attributes=H,s.attributesNum=L,s.index=B}function v(){const M=s.newAttributes;for(let P=0,U=M.length;P<U;P++)M[P]=0}function p(M){m(M,0)}function m(M,P){const U=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;U[M]=1,B[M]===0&&(r.enableVertexAttribArray(M),B[M]=1),H[M]!==P&&(r.vertexAttribDivisor(M,P),H[M]=P)}function _(){const M=s.newAttributes,P=s.enabledAttributes;for(let U=0,B=P.length;U<B;U++)P[U]!==M[U]&&(r.disableVertexAttribArray(U),P[U]=0)}function x(M,P,U,B,H,k,L){L===!0?r.vertexAttribIPointer(M,P,U,H,k):r.vertexAttribPointer(M,P,U,B,H,k)}function y(M,P,U,B){v();const H=B.attributes,k=U.getAttributes(),L=P.defaultAttributeValues;for(const D in k){const V=k[D];if(V.location>=0){let et=H[D];if(et===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),et!==void 0){const it=et.normalized,at=et.itemSize,Dt=t.get(et);if(Dt===void 0)continue;const Yt=Dt.buffer,$=Dt.type,ot=Dt.bytesPerElement,vt=$===r.INT||$===r.UNSIGNED_INT||et.gpuType===Ra;if(et.isInterleavedBufferAttribute){const lt=et.data,Et=lt.stride,$t=et.offset;if(lt.isInstancedInterleavedBuffer){for(let It=0;It<V.locationSize;It++)m(V.location+It,lt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let It=0;It<V.locationSize;It++)p(V.location+It);r.bindBuffer(r.ARRAY_BUFFER,Yt);for(let It=0;It<V.locationSize;It++)x(V.location+It,at/V.locationSize,$,it,Et*ot,($t+at/V.locationSize*It)*ot,vt)}else{if(et.isInstancedBufferAttribute){for(let lt=0;lt<V.locationSize;lt++)m(V.location+lt,et.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let lt=0;lt<V.locationSize;lt++)p(V.location+lt);r.bindBuffer(r.ARRAY_BUFFER,Yt);for(let lt=0;lt<V.locationSize;lt++)x(V.location+lt,at/V.locationSize,$,it,at*ot,at/V.locationSize*lt*ot,vt)}}else if(L!==void 0){const it=L[D];if(it!==void 0)switch(it.length){case 2:r.vertexAttrib2fv(V.location,it);break;case 3:r.vertexAttrib3fv(V.location,it);break;case 4:r.vertexAttrib4fv(V.location,it);break;default:r.vertexAttrib1fv(V.location,it)}}}}_()}function T(){C();for(const M in n){const P=n[M];for(const U in P){const B=P[U];for(const H in B)h(B[H].object),delete B[H];delete P[U]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const U in P){const B=P[U];for(const H in B)h(B[H].object),delete B[H];delete P[U]}delete n[M.id]}function w(M){for(const P in n){const U=n[P];if(U[M.id]===void 0)continue;const B=U[M.id];for(const H in B)h(B[H].object),delete B[H];delete U[M.id]}}function C(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Om(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zm(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==on&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const C=w===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Dn&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==pn&&!C)}function l(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),x=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:T,maxSamples:A}}function km(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Wn,a=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=r.get(u);if(!i||g===null||g.length===0||s&&!p)s?h(null):c();else{const _=s?0:n,x=_*4;let y=m.clippingState||null;l.value=y,y=h(g,f,x,d);for(let T=0;T!==x;++T)y[T]=e[T];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,y=d;x!==v;++x,y+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Vm(r){let t=new WeakMap;function e(o,a){return a===Wo?o.mapping=$i:a===Xo&&(o.mapping=Ki),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Wo||a===Xo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Qu(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Hi=4,Jl=[.125,.215,.35,.446,.526,.582],di=20,Ao=new qa,jl=new q;let Co=null,Ro=0,Po=0,Io=!1;const ci=(1+Math.sqrt(5))/2,zi=1/ci,Ql=[new R(-ci,zi,0),new R(ci,zi,0),new R(-zi,0,ci),new R(zi,0,ci),new R(0,ci,-zi),new R(0,ci,zi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Hm=new R;class wa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:o=256,position:a=Hm}=s;Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Co,Ro,Po),this._renderer.xr.enabled=Io,t.scissorTest=!1,hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:yn,format:on,colorSpace:ji,depthBuffer:!1},i=tc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gm(s)),this._blurMaterial=Wm(s,t,e)}return i}_compileMaterial(t){const e=new Z(this._lodPlanes[0],t);this._renderer.compile(e,Ao)}_sceneToCubeUV(t,e,n,i,s){const l=new We(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(jl),u.toneMapping=Yn,u.autoClear=!1;const g=new Zn({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),v=new Z(new wt,g);let p=!1;const m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,p=!0):(g.color.copy(jl),p=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));const y=this._cubeSize;hr(i,x*y,_>2?y:0,y,y),u.setRenderTarget(i),p&&u.render(v,l),u.render(t,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===$i||t.mapping===Ki;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ec());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Z(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;hr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ao)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ql[(i-s-1)%Ql.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Z(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*di-1),v=s/g,p=isFinite(s)?1+Math.floor(h*v):di;p>di&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${di}`);const m=[];let _=0;for(let w=0;w<di;++w){const C=w/v,S=Math.exp(-C*C/2);m.push(S),w===0?_+=S:w<p&&(_+=2*S)}for(let w=0;w<m.length;w++)m[w]=m[w]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const y=this._sizeLods[i],T=3*y*(i>x-Hi?i-x+Hi:0),A=4*(this._cubeSize-y);hr(e,T,A,3*y,2*y),l.setRenderTarget(e),l.render(u,Ao)}}function Gm(r){const t=[],e=[],n=[];let i=r;const s=r-Hi+1+Jl.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Hi?l=Jl[o-r+Hi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,p=2,m=1,_=new Float32Array(v*g*d),x=new Float32Array(p*g*d),y=new Float32Array(m*g*d);for(let A=0;A<d;A++){const w=A%3*2/3-1,C=A>2?0:-1,S=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];_.set(S,v*g*A),x.set(f,p*g*A);const M=[A,A,A,A,A,A];y.set(M,m*g*A)}const T=new de;T.setAttribute("position",new Ae(_,v)),T.setAttribute("uv",new Ae(x,p)),T.setAttribute("faceIndex",new Ae(y,m)),t.push(T),i>Hi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tc(r,t,e){const n=new an(r,t,e);return n.texture.mapping=Nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Wm(r,t,e){const n=new Float32Array(di),i=new R(0,1,0);return new xe({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function ec(){return new xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function nc(){return new xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Ka(){return`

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
	`}function Xm(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Wo||l===Xo,h=l===$i||l===Ki;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new wa(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new wa(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function qm(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&li("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ym(r,t,e,n){const i={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],r.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let x=0,y=_.length;x<y;x+=3){const T=_[x+0],A=_[x+1],w=_[x+2];f.push(T,A,A,w,w,T)}}else if(g!==void 0){const _=g.array;v=g.version;for(let x=0,y=_.length/3-1;x<y;x+=3){const T=x+0,A=x+1,w=x+2;f.push(T,A,A,w,w,T)}}else return;const p=new(Yc(f)?Jc:Br)(f,1);p.version=v;const m=s.get(u);m&&t.remove(m),s.set(u,p)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function $m(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,g);let m=0;for(let _=0;_<g;_++)m+=d[_]*v[_];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Km(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Zm(r,t,e){const n=new WeakMap,i=new Jt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),p===!0&&(y=3);let T=a.attributes.position.count*y,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const w=new Float32Array(T*A*4*u),C=new $c(w,T,A,u);C.type=pn,C.needsUpdate=!0;const S=y*4;for(let P=0;P<u;P++){const U=m[P],B=_[P],H=x[P],k=T*A*4*P;for(let L=0;L<U.count;L++){const D=L*S;g===!0&&(i.fromBufferAttribute(U,L),w[k+D+0]=i.x,w[k+D+1]=i.y,w[k+D+2]=i.z,w[k+D+3]=0),v===!0&&(i.fromBufferAttribute(B,L),w[k+D+4]=i.x,w[k+D+5]=i.y,w[k+D+6]=i.z,w[k+D+7]=0),p===!0&&(i.fromBufferAttribute(H,L),w[k+D+8]=i.x,w[k+D+9]=i.y,w[k+D+10]=i.z,w[k+D+11]=H.itemSize===4?i.w:1)}}f={count:u,texture:C,size:new pt(T,A)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Jm(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const ph=new Be,ic=new oh(1,1),mh=new $c,gh=new Bu,vh=new th,sc=[],rc=[],oc=new Float32Array(16),ac=new Float32Array(9),lc=new Float32Array(4);function rs(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=sc[i];if(s===void 0&&(s=new Float32Array(i),sc[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function we(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ee(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Gr(r,t){let e=rc[t];e===void 0&&(e=new Int32Array(t),rc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function jm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Qm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2fv(this.addr,t),Ee(e,t)}}function t0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;r.uniform3fv(this.addr,t),Ee(e,t)}}function e0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4fv(this.addr,t),Ee(e,t)}}function n0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;lc.set(n),r.uniformMatrix2fv(this.addr,!1,lc),Ee(e,n)}}function i0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;ac.set(n),r.uniformMatrix3fv(this.addr,!1,ac),Ee(e,n)}}function s0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;oc.set(n),r.uniformMatrix4fv(this.addr,!1,oc),Ee(e,n)}}function r0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function o0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2iv(this.addr,t),Ee(e,t)}}function a0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;r.uniform3iv(this.addr,t),Ee(e,t)}}function l0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4iv(this.addr,t),Ee(e,t)}}function c0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function h0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2uiv(this.addr,t),Ee(e,t)}}function u0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;r.uniform3uiv(this.addr,t),Ee(e,t)}}function d0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4uiv(this.addr,t),Ee(e,t)}}function f0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(ic.compareFunction=qc,s=ic):s=ph,e.setTexture2D(t||s,i)}function p0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gh,i)}function m0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||vh,i)}function g0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mh,i)}function v0(r){switch(r){case 5126:return jm;case 35664:return Qm;case 35665:return t0;case 35666:return e0;case 35674:return n0;case 35675:return i0;case 35676:return s0;case 5124:case 35670:return r0;case 35667:case 35671:return o0;case 35668:case 35672:return a0;case 35669:case 35673:return l0;case 5125:return c0;case 36294:return h0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}function _0(r,t){r.uniform1fv(this.addr,t)}function x0(r,t){const e=rs(t,this.size,2);r.uniform2fv(this.addr,e)}function y0(r,t){const e=rs(t,this.size,3);r.uniform3fv(this.addr,e)}function M0(r,t){const e=rs(t,this.size,4);r.uniform4fv(this.addr,e)}function S0(r,t){const e=rs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function b0(r,t){const e=rs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function w0(r,t){const e=rs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function E0(r,t){r.uniform1iv(this.addr,t)}function T0(r,t){r.uniform2iv(this.addr,t)}function A0(r,t){r.uniform3iv(this.addr,t)}function C0(r,t){r.uniform4iv(this.addr,t)}function R0(r,t){r.uniform1uiv(this.addr,t)}function P0(r,t){r.uniform2uiv(this.addr,t)}function I0(r,t){r.uniform3uiv(this.addr,t)}function L0(r,t){r.uniform4uiv(this.addr,t)}function D0(r,t,e){const n=this.cache,i=t.length,s=Gr(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||ph,s[o])}function U0(r,t,e){const n=this.cache,i=t.length,s=Gr(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||gh,s[o])}function N0(r,t,e){const n=this.cache,i=t.length,s=Gr(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||vh,s[o])}function F0(r,t,e){const n=this.cache,i=t.length,s=Gr(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||mh,s[o])}function B0(r){switch(r){case 5126:return _0;case 35664:return x0;case 35665:return y0;case 35666:return M0;case 35674:return S0;case 35675:return b0;case 35676:return w0;case 5124:case 35670:return E0;case 35667:case 35671:return T0;case 35668:case 35672:return A0;case 35669:case 35673:return C0;case 5125:return R0;case 36294:return P0;case 36295:return I0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return F0}}class O0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v0(e.type)}}class z0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B0(e.type)}}class k0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Lo=/(\w+)(\])?(\[|\.)?/g;function cc(r,t){r.seq.push(t),r.map[t.id]=t}function V0(r,t,e){const n=r.name,i=n.length;for(Lo.lastIndex=0;;){const s=Lo.exec(n),o=Lo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){cc(e,c===void 0?new O0(a,r,t):new z0(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new k0(a),cc(e,u)),e=u}}}class xr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);V0(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function hc(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const H0=37297;let G0=0;function W0(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const uc=new Ot;function X0(r){Zt._getMatrix(uc,Zt.workingColorSpace,r);const t=`mat3( ${uc.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(r)){case wr:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function dc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+W0(r.getShaderSource(t),o)}else return i}function q0(r,t){const e=X0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Y0(r,t){let e;switch(t){case Rc:e="Linear";break;case Pc:e="Reinhard";break;case Ic:e="Cineon";break;case Ca:e="ACESFilmic";break;case Dc:e="AgX";break;case Uc:e="Neutral";break;case Lc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ur=new R;function $0(){Zt.getLuminanceCoefficients(ur);const r=ur.x.toFixed(4),t=ur.y.toFixed(4),e=ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function Z0(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function J0(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ss(r){return r!==""}function fc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const j0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ea(r){return r.replace(j0,tg)}const Q0=new Map;function tg(r,t){let e=kt[t];if(e===void 0){const n=Q0.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ea(e)}const eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mc(r){return r.replace(eg,ng)}function ng(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function gc(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ig(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Tc?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ac?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function sg(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case $i:case Ki:t="ENVMAP_TYPE_CUBE";break;case Nr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rg(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ki:t="ENVMAP_MODE_REFRACTION";break}return t}function og(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Cc:t="ENVMAP_BLENDING_MULTIPLY";break;case $h:t="ENVMAP_BLENDING_MIX";break;case Kh:t="ENVMAP_BLENDING_ADD";break}return t}function ag(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lg(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=ig(e),c=sg(e),h=rg(e),u=og(e),f=ag(e),d=K0(e),g=Z0(s),v=i.createProgram();let p,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ss).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ss).join(`
`),m.length>0&&(m+=`
`)):(p=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),m=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?kt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?Y0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,q0("linearToOutputTexel",e.outputColorSpace),$0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ss).join(`
`)),o=Ea(o),o=fc(o,e),o=pc(o,e),a=Ea(a),a=fc(a,e),a=pc(a,e),o=mc(o),a=mc(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=_+p+o,y=_+m+a,T=hc(i,i.VERTEX_SHADER,x),A=hc(i,i.FRAGMENT_SHADER,y);i.attachShader(v,T),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function w(P){if(r.debug.checkShaderErrors){const U=i.getProgramInfoLog(v).trim(),B=i.getShaderInfoLog(T).trim(),H=i.getShaderInfoLog(A).trim();let k=!0,L=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,T,A);else{const D=dc(i,T,"vertex"),V=dc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+D+`
`+V)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(B===""||H==="")&&(L=!1);L&&(P.diagnostics={runnable:k,programLog:U,vertexShader:{log:B,prefix:p},fragmentShader:{log:H,prefix:m}})}i.deleteShader(T),i.deleteShader(A),C=new xr(i,v),S=J0(i,v)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,H0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}let cg=0;class hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ug(t),e.set(t,n)),n}}class ug{constructor(t){this.id=cg++,this.code=t,this.usedTimes=0}}function dg(r,t,e,n,i,s,o){const a=new Kc,l=new hg,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,M,P,U,B){const H=U.fog,k=B.geometry,L=S.isMeshStandardMaterial?U.environment:null,D=(S.isMeshStandardMaterial?e:t).get(S.envMap||L),V=D&&D.mapping===Nr?D.image.height:null,et=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const it=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,at=it!==void 0?it.length:0;let Dt=0;k.morphAttributes.position!==void 0&&(Dt=1),k.morphAttributes.normal!==void 0&&(Dt=2),k.morphAttributes.color!==void 0&&(Dt=3);let Yt,$,ot,vt;if(et){const ne=vn[et];Yt=ne.vertexShader,$=ne.fragmentShader}else Yt=S.vertexShader,$=S.fragmentShader,l.update(S),ot=l.getVertexShaderID(S),vt=l.getFragmentShaderID(S);const lt=r.getRenderTarget(),Et=r.state.buffers.depth.getReversed(),$t=B.isInstancedMesh===!0,It=B.isBatchedMesh===!0,ue=!!S.map,fe=!!S.matcap,Gt=!!D,N=!!S.aoMap,ze=!!S.lightMap,Wt=!!S.bumpMap,Ht=!!S.normalMap,Ct=!!S.displacementMap,ce=!!S.emissiveMap,Tt=!!S.metalnessMap,I=!!S.roughnessMap,b=S.anisotropy>0,G=S.clearcoat>0,tt=S.dispersion>0,nt=S.iridescence>0,J=S.sheen>0,At=S.transmission>0,ct=b&&!!S.anisotropyMap,xt=G&&!!S.clearcoatMap,Xt=G&&!!S.clearcoatNormalMap,st=G&&!!S.clearcoatRoughnessMap,_t=nt&&!!S.iridescenceMap,Lt=nt&&!!S.iridescenceThicknessMap,K=J&&!!S.sheenColorMap,j=J&&!!S.sheenRoughnessMap,Mt=!!S.specularMap,bt=!!S.specularColorMap,qt=!!S.specularIntensityMap,F=At&&!!S.transmissionMap,ht=At&&!!S.thicknessMap,Y=!!S.gradientMap,Q=!!S.alphaMap,ft=S.alphaTest>0,ut=!!S.alphaHash,Bt=!!S.extensions;let me=Yn;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(me=r.toneMapping);const Pe={shaderID:et,shaderType:S.type,shaderName:S.name,vertexShader:Yt,fragmentShader:$,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:vt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:It,batchingColor:It&&B._colorsTexture!==null,instancing:$t,instancingColor:$t&&B.instanceColor!==null,instancingMorph:$t&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?r.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ji,alphaToCoverage:!!S.alphaToCoverage,map:ue,matcap:fe,envMap:Gt,envMapMode:Gt&&D.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:ze,bumpMap:Wt,normalMap:Ht,displacementMap:f&&Ct,emissiveMap:ce,normalMapObjectSpace:Ht&&S.normalMapType===su,normalMapTangentSpace:Ht&&S.normalMapType===Xc,metalnessMap:Tt,roughnessMap:I,anisotropy:b,anisotropyMap:ct,clearcoat:G,clearcoatMap:xt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:st,dispersion:tt,iridescence:nt,iridescenceMap:_t,iridescenceThicknessMap:Lt,sheen:J,sheenColorMap:K,sheenRoughnessMap:j,specularMap:Mt,specularColorMap:bt,specularIntensityMap:qt,transmission:At,transmissionMap:F,thicknessMap:ht,gradientMap:Y,opaque:S.transparent===!1&&S.blending===mi&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:ft,alphaHash:ut,combine:S.combine,mapUv:ue&&v(S.map.channel),aoMapUv:N&&v(S.aoMap.channel),lightMapUv:ze&&v(S.lightMap.channel),bumpMapUv:Wt&&v(S.bumpMap.channel),normalMapUv:Ht&&v(S.normalMap.channel),displacementMapUv:Ct&&v(S.displacementMap.channel),emissiveMapUv:ce&&v(S.emissiveMap.channel),metalnessMapUv:Tt&&v(S.metalnessMap.channel),roughnessMapUv:I&&v(S.roughnessMap.channel),anisotropyMapUv:ct&&v(S.anisotropyMap.channel),clearcoatMapUv:xt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:K&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:j&&v(S.sheenRoughnessMap.channel),specularMapUv:Mt&&v(S.specularMap.channel),specularColorMapUv:bt&&v(S.specularColorMap.channel),specularIntensityMapUv:qt&&v(S.specularIntensityMap.channel),transmissionMapUv:F&&v(S.transmissionMap.channel),thicknessMapUv:ht&&v(S.thicknessMap.channel),alphaMapUv:Q&&v(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ht||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(ue||Q),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:B.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Dt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:me,decodeVideoTexture:ue&&S.map.isVideoTexture===!0&&Zt.getTransfer(S.map.colorSpace)===ie,decodeVideoTextureEmissive:ce&&S.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(S.emissiveMap.colorSpace)===ie,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ne,flipSided:S.side===Fe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function m(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(_(M,S),x(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const M=g[S.type];let P;if(M){const U=vn[M];P=es.clone(U.uniforms)}else P=S.uniforms;return P}function T(S,M){let P;for(let U=0,B=h.length;U<B;U++){const H=h[U];if(H.cacheKey===M){P=H,++P.usedTimes;break}}return P===void 0&&(P=new lg(r,M,S,s),h.push(P)),P}function A(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:T,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:C}}function fg(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function pg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function vc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function _c(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,v,p){let m=r[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},r[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,f,d,g,v,p){const m=o(u,f,d,g,v,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(u,f,d,g,v,p){const m=o(u,f,d,g,v,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||pg),n.length>1&&n.sort(f||vc),i.length>1&&i.sort(f||vc)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function mg(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new _c,r.set(n,[o])):i>=s.length?(o=new _c,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function gg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new q};break;case"SpotLight":e={position:new R,direction:new R,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new q,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new q,groundColor:new q};break;case"RectAreaLight":e={color:new q,position:new R,halfWidth:new R,halfHeight:new R};break}return r[t.id]=e,e}}}function vg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let _g=0;function xg(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function yg(r){const t=new gg,e=vg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,s=new zt,o=new zt;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,_=0,x=0,y=0,T=0,A=0,w=0;c.sort(xg);for(let S=0,M=c.length;S<M;S++){const P=c[S],U=P.color,B=P.intensity,H=P.distance,k=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*B,u+=U.g*B,f+=U.b*B;else if(P.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(P.sh.coefficients[L],B);w++}else if(P.isDirectionalLight){const L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const D=P.shadow,V=e.get(P);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=P.shadow.matrix,_++}n.directional[d]=L,d++}else if(P.isSpotLight){const L=t.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(U).multiplyScalar(B),L.distance=H,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,n.spot[v]=L;const D=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,D.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=D.matrix,P.castShadow){const V=e.get(P);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=k,y++}v++}else if(P.isRectAreaLight){const L=t.get(P);L.color.copy(U).multiplyScalar(B),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=L,p++}else if(P.isPointLight){const L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){const D=P.shadow,V=e.get(P);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,V.shadowCameraNear=D.camera.near,V.shadowCameraFar=D.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=P.shadow.matrix,x++}n.point[g]=L,g++}else if(P.isHemisphereLight){const L=t.get(P);L.skyColor.copy(P.color).multiplyScalar(B),L.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[m]=L,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==_||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==T||C.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=_,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=T,C.numLightProbes=w,n.version=_g++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const p=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){const x=c[m];if(x.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),u++}else if(x.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),d++}else if(x.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),o.identity(),s.copy(x.matrixWorld),s.premultiply(p),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function xc(r){const t=new yg(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Mg(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new xc(r),t.set(i,[a])):s>=o.length?(a=new xc(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`;function wg(r,t,e){let n=new ka;const i=new pt,s=new pt,o=new Jt,a=new wd({depthPacking:iu}),l=new Ed,c={},h=e.maxTextureSize,u={[$n]:Fe,[Fe]:$n,[Ne]:Ne},f=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Sg,fragmentShader:bg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new de;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Z(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tc;let m=this.type;this.render=function(A,w,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const S=r.getRenderTarget(),M=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),U=r.state;U.setBlending(Pn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const B=m!==Cn&&this.type===Cn,H=m===Cn&&this.type!==Cn;for(let k=0,L=A.length;k<L;k++){const D=A[k],V=D.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const et=V.getFrameExtents();if(i.multiply(et),s.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/et.x),i.x=s.x*et.x,V.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/et.y),i.y=s.y*et.y,V.mapSize.y=s.y)),V.map===null||B===!0||H===!0){const at=this.type!==Cn?{minFilter:Je,magFilter:Je}:{};V.map!==null&&V.map.dispose(),V.map=new an(i.x,i.y,at),V.map.texture.name=D.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const it=V.getViewportCount();for(let at=0;at<it;at++){const Dt=V.getViewport(at);o.set(s.x*Dt.x,s.y*Dt.y,s.x*Dt.z,s.y*Dt.w),U.viewport(o),V.updateMatrices(D,at),n=V.getFrustum(),y(w,C,V.camera,D,this.type)}V.isPointLightShadow!==!0&&this.type===Cn&&_(V,C),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(S,M,P)};function _(A,w){const C=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new an(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(w,null,C,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(w,null,C,d,v,null)}function x(A,w,C,S){let M=null;const P=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?l:a,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const U=M.uuid,B=w.uuid;let H=c[U];H===void 0&&(H={},c[U]=H);let k=H[B];k===void 0&&(k=M.clone(),H[B]=k,w.addEventListener("dispose",T)),M=k}if(M.visible=w.visible,M.wireframe=w.wireframe,S===Cn?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=r.properties.get(M);U.light=C}return M}function y(A,w,C,S,M){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Cn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const B=t.update(A),H=A.material;if(Array.isArray(H)){const k=B.groups;for(let L=0,D=k.length;L<D;L++){const V=k[L],et=H[V.materialIndex];if(et&&et.visible){const it=x(A,et,S,M);A.onBeforeShadow(r,A,w,C,B,it,V),r.renderBufferDirect(C,null,B,it,A,V),A.onAfterShadow(r,A,w,C,B,it,V)}}}else if(H.visible){const k=x(A,H,S,M);A.onBeforeShadow(r,A,w,C,B,k,null),r.renderBufferDirect(C,null,B,k,A,null),A.onAfterShadow(r,A,w,C,B,k,null)}}const U=A.children;for(let B=0,H=U.length;B<H;B++)y(U[B],w,C,S,M)}function T(A){A.target.removeEventListener("dispose",T);for(const C in c){const S=c[C],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Eg={[Bo]:Oo,[zo]:Ho,[ko]:Go,[Yi]:Vo,[Oo]:Bo,[Ho]:zo,[Go]:ko,[Vo]:Yi};function Tg(r,t){function e(){let F=!1;const ht=new Jt;let Y=null;const Q=new Jt(0,0,0,0);return{setMask:function(ft){Y!==ft&&!F&&(r.colorMask(ft,ft,ft,ft),Y=ft)},setLocked:function(ft){F=ft},setClear:function(ft,ut,Bt,me,Pe){Pe===!0&&(ft*=me,ut*=me,Bt*=me),ht.set(ft,ut,Bt,me),Q.equals(ht)===!1&&(r.clearColor(ft,ut,Bt,me),Q.copy(ht))},reset:function(){F=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let F=!1,ht=!1,Y=null,Q=null,ft=null;return{setReversed:function(ut){if(ht!==ut){const Bt=t.get("EXT_clip_control");ht?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const me=ft;ft=null,this.setClear(me)}ht=ut},getReversed:function(){return ht},setTest:function(ut){ut?lt(r.DEPTH_TEST):Et(r.DEPTH_TEST)},setMask:function(ut){Y!==ut&&!F&&(r.depthMask(ut),Y=ut)},setFunc:function(ut){if(ht&&(ut=Eg[ut]),Q!==ut){switch(ut){case Bo:r.depthFunc(r.NEVER);break;case Oo:r.depthFunc(r.ALWAYS);break;case zo:r.depthFunc(r.LESS);break;case Yi:r.depthFunc(r.LEQUAL);break;case ko:r.depthFunc(r.EQUAL);break;case Vo:r.depthFunc(r.GEQUAL);break;case Ho:r.depthFunc(r.GREATER);break;case Go:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Q=ut}},setLocked:function(ut){F=ut},setClear:function(ut){ft!==ut&&(ht&&(ut=1-ut),r.clearDepth(ut),ft=ut)},reset:function(){F=!1,Y=null,Q=null,ft=null,ht=!1}}}function i(){let F=!1,ht=null,Y=null,Q=null,ft=null,ut=null,Bt=null,me=null,Pe=null;return{setTest:function(ne){F||(ne?lt(r.STENCIL_TEST):Et(r.STENCIL_TEST))},setMask:function(ne){ht!==ne&&!F&&(r.stencilMask(ne),ht=ne)},setFunc:function(ne,ln,Sn){(Y!==ne||Q!==ln||ft!==Sn)&&(r.stencilFunc(ne,ln,Sn),Y=ne,Q=ln,ft=Sn)},setOp:function(ne,ln,Sn){(ut!==ne||Bt!==ln||me!==Sn)&&(r.stencilOp(ne,ln,Sn),ut=ne,Bt=ln,me=Sn)},setLocked:function(ne){F=ne},setClear:function(ne){Pe!==ne&&(r.clearStencil(ne),Pe=ne)},reset:function(){F=!1,ht=null,Y=null,Q=null,ft=null,ut=null,Bt=null,me=null,Pe=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,_=null,x=null,y=null,T=null,A=null,w=new q(0,0,0),C=0,S=!1,M=null,P=null,U=null,B=null,H=null;const k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,D=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(V)[1]),L=D>=1):V.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),L=D>=2);let et=null,it={};const at=r.getParameter(r.SCISSOR_BOX),Dt=r.getParameter(r.VIEWPORT),Yt=new Jt().fromArray(at),$=new Jt().fromArray(Dt);function ot(F,ht,Y,Q){const ft=new Uint8Array(4),ut=r.createTexture();r.bindTexture(F,ut),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Bt=0;Bt<Y;Bt++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ht,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,ft):r.texImage2D(ht+Bt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ft);return ut}const vt={};vt[r.TEXTURE_2D]=ot(r.TEXTURE_2D,r.TEXTURE_2D,1),vt[r.TEXTURE_CUBE_MAP]=ot(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[r.TEXTURE_2D_ARRAY]=ot(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),vt[r.TEXTURE_3D]=ot(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(r.DEPTH_TEST),o.setFunc(Yi),Wt(!1),Ht(sl),lt(r.CULL_FACE),N(Pn);function lt(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Et(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function $t(F,ht){return u[F]!==ht?(r.bindFramebuffer(F,ht),u[F]=ht,F===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ht),F===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ht),!0):!1}function It(F,ht){let Y=d,Q=!1;if(F){Y=f.get(ht),Y===void 0&&(Y=[],f.set(ht,Y));const ft=F.textures;if(Y.length!==ft.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let ut=0,Bt=ft.length;ut<Bt;ut++)Y[ut]=r.COLOR_ATTACHMENT0+ut;Y.length=ft.length,Q=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,Q=!0);Q&&r.drawBuffers(Y)}function ue(F){return g!==F?(r.useProgram(F),g=F,!0):!1}const fe={[ui]:r.FUNC_ADD,[Ih]:r.FUNC_SUBTRACT,[Lh]:r.FUNC_REVERSE_SUBTRACT};fe[Dh]=r.MIN,fe[Uh]=r.MAX;const Gt={[Nh]:r.ZERO,[Fh]:r.ONE,[Bh]:r.SRC_COLOR,[No]:r.SRC_ALPHA,[Gh]:r.SRC_ALPHA_SATURATE,[Vh]:r.DST_COLOR,[zh]:r.DST_ALPHA,[Oh]:r.ONE_MINUS_SRC_COLOR,[Fo]:r.ONE_MINUS_SRC_ALPHA,[Hh]:r.ONE_MINUS_DST_COLOR,[kh]:r.ONE_MINUS_DST_ALPHA,[Wh]:r.CONSTANT_COLOR,[Xh]:r.ONE_MINUS_CONSTANT_COLOR,[qh]:r.CONSTANT_ALPHA,[Yh]:r.ONE_MINUS_CONSTANT_ALPHA};function N(F,ht,Y,Q,ft,ut,Bt,me,Pe,ne){if(F===Pn){v===!0&&(Et(r.BLEND),v=!1);return}if(v===!1&&(lt(r.BLEND),v=!0),F!==Ph){if(F!==p||ne!==S){if((m!==ui||y!==ui)&&(r.blendEquation(r.FUNC_ADD),m=ui,y=ui),ne)switch(F){case mi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Kn:r.blendFunc(r.ONE,r.ONE);break;case rl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ol:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case mi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Kn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case rl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ol:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,x=null,T=null,A=null,w.set(0,0,0),C=0,p=F,S=ne}return}ft=ft||ht,ut=ut||Y,Bt=Bt||Q,(ht!==m||ft!==y)&&(r.blendEquationSeparate(fe[ht],fe[ft]),m=ht,y=ft),(Y!==_||Q!==x||ut!==T||Bt!==A)&&(r.blendFuncSeparate(Gt[Y],Gt[Q],Gt[ut],Gt[Bt]),_=Y,x=Q,T=ut,A=Bt),(me.equals(w)===!1||Pe!==C)&&(r.blendColor(me.r,me.g,me.b,Pe),w.copy(me),C=Pe),p=F,S=!1}function ze(F,ht){F.side===Ne?Et(r.CULL_FACE):lt(r.CULL_FACE);let Y=F.side===Fe;ht&&(Y=!Y),Wt(Y),F.blending===mi&&F.transparent===!1?N(Pn):N(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Q=F.stencilWrite;a.setTest(Q),Q&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ce(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(r.SAMPLE_ALPHA_TO_COVERAGE):Et(r.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(F){M!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),M=F)}function Ht(F){F!==Ch?(lt(r.CULL_FACE),F!==P&&(F===sl?r.cullFace(r.BACK):F===Rh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Et(r.CULL_FACE),P=F}function Ct(F){F!==U&&(L&&r.lineWidth(F),U=F)}function ce(F,ht,Y){F?(lt(r.POLYGON_OFFSET_FILL),(B!==ht||H!==Y)&&(r.polygonOffset(ht,Y),B=ht,H=Y)):Et(r.POLYGON_OFFSET_FILL)}function Tt(F){F?lt(r.SCISSOR_TEST):Et(r.SCISSOR_TEST)}function I(F){F===void 0&&(F=r.TEXTURE0+k-1),et!==F&&(r.activeTexture(F),et=F)}function b(F,ht,Y){Y===void 0&&(et===null?Y=r.TEXTURE0+k-1:Y=et);let Q=it[Y];Q===void 0&&(Q={type:void 0,texture:void 0},it[Y]=Q),(Q.type!==F||Q.texture!==ht)&&(et!==Y&&(r.activeTexture(Y),et=Y),r.bindTexture(F,ht||vt[F]),Q.type=F,Q.texture=ht)}function G(){const F=it[et];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function tt(){try{r.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{r.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{r.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{r.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{r.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{r.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xt(){try{r.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{r.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{r.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{r.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(F){Yt.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Yt.copy(F))}function j(F){$.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),$.copy(F))}function Mt(F,ht){let Y=c.get(ht);Y===void 0&&(Y=new WeakMap,c.set(ht,Y));let Q=Y.get(F);Q===void 0&&(Q=r.getUniformBlockIndex(ht,F.name),Y.set(F,Q))}function bt(F,ht){const Q=c.get(ht).get(F);l.get(ht)!==Q&&(r.uniformBlockBinding(ht,Q,F.__bindingPointIndex),l.set(ht,Q))}function qt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},et=null,it={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,_=null,x=null,y=null,T=null,A=null,w=new q(0,0,0),C=0,S=!1,M=null,P=null,U=null,B=null,H=null,Yt.set(0,0,r.canvas.width,r.canvas.height),$.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:lt,disable:Et,bindFramebuffer:$t,drawBuffers:It,useProgram:ue,setBlending:N,setMaterial:ze,setFlipSided:Wt,setCullFace:Ht,setLineWidth:Ct,setPolygonOffset:ce,setScissorTest:Tt,activeTexture:I,bindTexture:b,unbindTexture:G,compressedTexImage2D:tt,compressedTexImage3D:nt,texImage2D:_t,texImage3D:Lt,updateUBOMapping:Mt,uniformBlockBinding:bt,texStorage2D:Xt,texStorage3D:st,texSubImage2D:J,texSubImage3D:At,compressedTexSubImage2D:ct,compressedTexSubImage3D:xt,scissor:K,viewport:j,reset:qt}}function Ag(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return d?new OffscreenCanvas(I,b):Tr("canvas")}function v(I,b,G){let tt=1;const nt=Tt(I);if((nt.width>G||nt.height>G)&&(tt=G/Math.max(nt.width,nt.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const J=Math.floor(tt*nt.width),At=Math.floor(tt*nt.height);u===void 0&&(u=g(J,At));const ct=b?g(J,At):u;return ct.width=J,ct.height=At,ct.getContext("2d").drawImage(I,0,0,J,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+At+")."),ct}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){r.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(I,b,G,tt,nt=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=b;if(b===r.RED&&(G===r.FLOAT&&(J=r.R32F),G===r.HALF_FLOAT&&(J=r.R16F),G===r.UNSIGNED_BYTE&&(J=r.R8)),b===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(J=r.R8UI),G===r.UNSIGNED_SHORT&&(J=r.R16UI),G===r.UNSIGNED_INT&&(J=r.R32UI),G===r.BYTE&&(J=r.R8I),G===r.SHORT&&(J=r.R16I),G===r.INT&&(J=r.R32I)),b===r.RG&&(G===r.FLOAT&&(J=r.RG32F),G===r.HALF_FLOAT&&(J=r.RG16F),G===r.UNSIGNED_BYTE&&(J=r.RG8)),b===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(J=r.RG8UI),G===r.UNSIGNED_SHORT&&(J=r.RG16UI),G===r.UNSIGNED_INT&&(J=r.RG32UI),G===r.BYTE&&(J=r.RG8I),G===r.SHORT&&(J=r.RG16I),G===r.INT&&(J=r.RG32I)),b===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(J=r.RGB8UI),G===r.UNSIGNED_SHORT&&(J=r.RGB16UI),G===r.UNSIGNED_INT&&(J=r.RGB32UI),G===r.BYTE&&(J=r.RGB8I),G===r.SHORT&&(J=r.RGB16I),G===r.INT&&(J=r.RGB32I)),b===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),G===r.UNSIGNED_INT&&(J=r.RGBA32UI),G===r.BYTE&&(J=r.RGBA8I),G===r.SHORT&&(J=r.RGBA16I),G===r.INT&&(J=r.RGBA32I)),b===r.RGB&&G===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),b===r.RGBA){const At=nt?wr:Zt.getTransfer(tt);G===r.FLOAT&&(J=r.RGBA32F),G===r.HALF_FLOAT&&(J=r.RGBA16F),G===r.UNSIGNED_BYTE&&(J=At===ie?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(I,b){let G;return I?b===null||b===vi||b===Zi?G=r.DEPTH24_STENCIL8:b===pn?G=r.DEPTH32F_STENCIL8:b===As&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===vi||b===Zi?G=r.DEPTH_COMPONENT24:b===pn?G=r.DEPTH_COMPONENT32F:b===As&&(G=r.DEPTH_COMPONENT16),G}function T(I,b){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Je&&I.minFilter!==xn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function A(I){const b=I.target;b.removeEventListener("dispose",A),C(b),b.isVideoTexture&&h.delete(b)}function w(I){const b=I.target;b.removeEventListener("dispose",w),M(b)}function C(I){const b=n.get(I);if(b.__webglInit===void 0)return;const G=I.source,tt=f.get(G);if(tt){const nt=tt[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(I),Object.keys(tt).length===0&&f.delete(G)}n.remove(I)}function S(I){const b=n.get(I);r.deleteTexture(b.__webglTexture);const G=I.source,tt=f.get(G);delete tt[b.__cacheKey],o.memory.textures--}function M(I){const b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let nt=0;nt<b.__webglFramebuffer[tt].length;nt++)r.deleteFramebuffer(b.__webglFramebuffer[tt][nt]);else r.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)r.deleteFramebuffer(b.__webglFramebuffer[tt]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=I.textures;for(let tt=0,nt=G.length;tt<nt;tt++){const J=n.get(G[tt]);J.__webglTexture&&(r.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(G[tt])}n.remove(I)}let P=0;function U(){P=0}function B(){const I=P;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),P+=1,I}function H(I){const b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function k(I,b){const G=n.get(I);if(I.isVideoTexture&&Ct(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){const tt=I.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,I,b);return}}e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+b)}function L(I,b){const G=n.get(I);if(I.version>0&&G.__version!==I.version){$(G,I,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+b)}function D(I,b){const G=n.get(I);if(I.version>0&&G.__version!==I.version){$(G,I,b);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+b)}function V(I,b){const G=n.get(I);if(I.version>0&&G.__version!==I.version){ot(G,I,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+b)}const et={[Ln]:r.REPEAT,[fi]:r.CLAMP_TO_EDGE,[qo]:r.MIRRORED_REPEAT},it={[Je]:r.NEAREST,[Jh]:r.NEAREST_MIPMAP_NEAREST,[Us]:r.NEAREST_MIPMAP_LINEAR,[xn]:r.LINEAR,[$r]:r.LINEAR_MIPMAP_NEAREST,[pi]:r.LINEAR_MIPMAP_LINEAR},at={[ru]:r.NEVER,[uu]:r.ALWAYS,[ou]:r.LESS,[qc]:r.LEQUAL,[au]:r.EQUAL,[hu]:r.GEQUAL,[lu]:r.GREATER,[cu]:r.NOTEQUAL};function Dt(I,b){if(b.type===pn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===xn||b.magFilter===$r||b.magFilter===Us||b.magFilter===pi||b.minFilter===xn||b.minFilter===$r||b.minFilter===Us||b.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,et[b.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,et[b.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,et[b.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,it[b.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,it[b.minFilter]),b.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,at[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Je||b.minFilter!==Us&&b.minFilter!==pi||b.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Yt(I,b){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",A));const tt=b.source;let nt=f.get(tt);nt===void 0&&(nt={},f.set(tt,nt));const J=H(b);if(J!==I.__cacheKey){nt[J]===void 0&&(nt[J]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[J].usedTimes++;const At=nt[I.__cacheKey];At!==void 0&&(nt[I.__cacheKey].usedTimes--,At.usedTimes===0&&S(b)),I.__cacheKey=J,I.__webglTexture=nt[J].texture}return G}function $(I,b,G){let tt=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=r.TEXTURE_3D);const nt=Yt(I,b),J=b.source;e.bindTexture(tt,I.__webglTexture,r.TEXTURE0+G);const At=n.get(J);if(J.version!==At.__version||nt===!0){e.activeTexture(r.TEXTURE0+G);const ct=Zt.getPrimaries(Zt.workingColorSpace),xt=b.colorSpace===Xn?null:Zt.getPrimaries(b.colorSpace),Xt=b.colorSpace===Xn||ct===xt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let st=v(b.image,!1,i.maxTextureSize);st=ce(b,st);const _t=s.convert(b.format,b.colorSpace),Lt=s.convert(b.type);let K=x(b.internalFormat,_t,Lt,b.colorSpace,b.isVideoTexture);Dt(tt,b);let j;const Mt=b.mipmaps,bt=b.isVideoTexture!==!0,qt=At.__version===void 0||nt===!0,F=J.dataReady,ht=T(b,st);if(b.isDepthTexture)K=y(b.format===Ji,b.type),qt&&(bt?e.texStorage2D(r.TEXTURE_2D,1,K,st.width,st.height):e.texImage2D(r.TEXTURE_2D,0,K,st.width,st.height,0,_t,Lt,null));else if(b.isDataTexture)if(Mt.length>0){bt&&qt&&e.texStorage2D(r.TEXTURE_2D,ht,K,Mt[0].width,Mt[0].height);for(let Y=0,Q=Mt.length;Y<Q;Y++)j=Mt[Y],bt?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,j.width,j.height,_t,Lt,j.data):e.texImage2D(r.TEXTURE_2D,Y,K,j.width,j.height,0,_t,Lt,j.data);b.generateMipmaps=!1}else bt?(qt&&e.texStorage2D(r.TEXTURE_2D,ht,K,st.width,st.height),F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,st.width,st.height,_t,Lt,st.data)):e.texImage2D(r.TEXTURE_2D,0,K,st.width,st.height,0,_t,Lt,st.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){bt&&qt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,K,Mt[0].width,Mt[0].height,st.depth);for(let Y=0,Q=Mt.length;Y<Q;Y++)if(j=Mt[Y],b.format!==on)if(_t!==null)if(bt){if(F)if(b.layerUpdates.size>0){const ft=Zl(j.width,j.height,b.format,b.type);for(const ut of b.layerUpdates){const Bt=j.data.subarray(ut*ft/j.data.BYTES_PER_ELEMENT,(ut+1)*ft/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,ut,j.width,j.height,1,_t,Bt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,j.width,j.height,st.depth,_t,j.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,K,j.width,j.height,st.depth,0,j.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?F&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,j.width,j.height,st.depth,_t,Lt,j.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Y,K,j.width,j.height,st.depth,0,_t,Lt,j.data)}else{bt&&qt&&e.texStorage2D(r.TEXTURE_2D,ht,K,Mt[0].width,Mt[0].height);for(let Y=0,Q=Mt.length;Y<Q;Y++)j=Mt[Y],b.format!==on?_t!==null?bt?F&&e.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,j.width,j.height,_t,j.data):e.compressedTexImage2D(r.TEXTURE_2D,Y,K,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,j.width,j.height,_t,Lt,j.data):e.texImage2D(r.TEXTURE_2D,Y,K,j.width,j.height,0,_t,Lt,j.data)}else if(b.isDataArrayTexture)if(bt){if(qt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,K,st.width,st.height,st.depth),F)if(b.layerUpdates.size>0){const Y=Zl(st.width,st.height,b.format,b.type);for(const Q of b.layerUpdates){const ft=st.data.subarray(Q*Y/st.data.BYTES_PER_ELEMENT,(Q+1)*Y/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,st.width,st.height,1,_t,Lt,ft)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,Lt,st.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,K,st.width,st.height,st.depth,0,_t,Lt,st.data);else if(b.isData3DTexture)bt?(qt&&e.texStorage3D(r.TEXTURE_3D,ht,K,st.width,st.height,st.depth),F&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,Lt,st.data)):e.texImage3D(r.TEXTURE_3D,0,K,st.width,st.height,st.depth,0,_t,Lt,st.data);else if(b.isFramebufferTexture){if(qt)if(bt)e.texStorage2D(r.TEXTURE_2D,ht,K,st.width,st.height);else{let Y=st.width,Q=st.height;for(let ft=0;ft<ht;ft++)e.texImage2D(r.TEXTURE_2D,ft,K,Y,Q,0,_t,Lt,null),Y>>=1,Q>>=1}}else if(Mt.length>0){if(bt&&qt){const Y=Tt(Mt[0]);e.texStorage2D(r.TEXTURE_2D,ht,K,Y.width,Y.height)}for(let Y=0,Q=Mt.length;Y<Q;Y++)j=Mt[Y],bt?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,_t,Lt,j):e.texImage2D(r.TEXTURE_2D,Y,K,_t,Lt,j);b.generateMipmaps=!1}else if(bt){if(qt){const Y=Tt(st);e.texStorage2D(r.TEXTURE_2D,ht,K,Y.width,Y.height)}F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,_t,Lt,st)}else e.texImage2D(r.TEXTURE_2D,0,K,_t,Lt,st);p(b)&&m(tt),At.__version=J.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ot(I,b,G){if(b.image.length!==6)return;const tt=Yt(I,b),nt=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+G);const J=n.get(nt);if(nt.version!==J.__version||tt===!0){e.activeTexture(r.TEXTURE0+G);const At=Zt.getPrimaries(Zt.workingColorSpace),ct=b.colorSpace===Xn?null:Zt.getPrimaries(b.colorSpace),xt=b.colorSpace===Xn||At===ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Xt=b.isCompressedTexture||b.image[0].isCompressedTexture,st=b.image[0]&&b.image[0].isDataTexture,_t=[];for(let Q=0;Q<6;Q++)!Xt&&!st?_t[Q]=v(b.image[Q],!0,i.maxCubemapSize):_t[Q]=st?b.image[Q].image:b.image[Q],_t[Q]=ce(b,_t[Q]);const Lt=_t[0],K=s.convert(b.format,b.colorSpace),j=s.convert(b.type),Mt=x(b.internalFormat,K,j,b.colorSpace),bt=b.isVideoTexture!==!0,qt=J.__version===void 0||tt===!0,F=nt.dataReady;let ht=T(b,Lt);Dt(r.TEXTURE_CUBE_MAP,b);let Y;if(Xt){bt&&qt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,Mt,Lt.width,Lt.height);for(let Q=0;Q<6;Q++){Y=_t[Q].mipmaps;for(let ft=0;ft<Y.length;ft++){const ut=Y[ft];b.format!==on?K!==null?bt?F&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,0,0,ut.width,ut.height,K,ut.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,Mt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,0,0,ut.width,ut.height,K,j,ut.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,Mt,ut.width,ut.height,0,K,j,ut.data)}}}else{if(Y=b.mipmaps,bt&&qt){Y.length>0&&ht++;const Q=Tt(_t[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,Mt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(st){bt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_t[Q].width,_t[Q].height,K,j,_t[Q].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Mt,_t[Q].width,_t[Q].height,0,K,j,_t[Q].data);for(let ft=0;ft<Y.length;ft++){const Bt=Y[ft].image[Q].image;bt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,0,0,Bt.width,Bt.height,K,j,Bt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,Mt,Bt.width,Bt.height,0,K,j,Bt.data)}}else{bt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,K,j,_t[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Mt,K,j,_t[Q]);for(let ft=0;ft<Y.length;ft++){const ut=Y[ft];bt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,0,0,K,j,ut.image[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,Mt,K,j,ut.image[Q])}}}p(b)&&m(r.TEXTURE_CUBE_MAP),J.__version=nt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function vt(I,b,G,tt,nt,J){const At=s.convert(G.format,G.colorSpace),ct=s.convert(G.type),xt=x(G.internalFormat,At,ct,G.colorSpace),Xt=n.get(b),st=n.get(G);if(st.__renderTarget=b,!Xt.__hasExternalTextures){const _t=Math.max(1,b.width>>J),Lt=Math.max(1,b.height>>J);nt===r.TEXTURE_3D||nt===r.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,xt,_t,Lt,b.depth,0,At,ct,null):e.texImage2D(nt,J,xt,_t,Lt,0,At,ct,null)}e.bindFramebuffer(r.FRAMEBUFFER,I),Ht(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,tt,nt,st.__webglTexture,0,Wt(b)):(nt===r.TEXTURE_2D||nt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,tt,nt,st.__webglTexture,J),e.bindFramebuffer(r.FRAMEBUFFER,null)}function lt(I,b,G){if(r.bindRenderbuffer(r.RENDERBUFFER,I),b.depthBuffer){const tt=b.depthTexture,nt=tt&&tt.isDepthTexture?tt.type:null,J=y(b.stencilBuffer,nt),At=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=Wt(b);Ht(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ct,J,b.width,b.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,ct,J,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,J,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,At,r.RENDERBUFFER,I)}else{const tt=b.textures;for(let nt=0;nt<tt.length;nt++){const J=tt[nt],At=s.convert(J.format,J.colorSpace),ct=s.convert(J.type),xt=x(J.internalFormat,At,ct,J.colorSpace),Xt=Wt(b);G&&Ht(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Xt,xt,b.width,b.height):Ht(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Xt,xt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,xt,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Et(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(b.depthTexture);tt.__renderTarget=b,(!tt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),k(b.depthTexture,0);const nt=tt.__webglTexture,J=Wt(b);if(b.depthTexture.format===Gi)Ht(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0);else if(b.depthTexture.format===Ji)Ht(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function $t(I){const b=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){const tt=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){const nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",nt)};tt.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=tt}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Et(b.__webglFramebuffer,I)}else if(G){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=r.createRenderbuffer(),lt(b.__webglDepthbuffer[tt],I,!1);else{const nt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[tt];r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,J)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),lt(b.__webglDepthbuffer,I,!1);else{const tt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,nt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function It(I,b,G){const tt=n.get(I);b!==void 0&&vt(tt.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&$t(I)}function ue(I){const b=I.texture,G=n.get(I),tt=n.get(b);I.addEventListener("dispose",w);const nt=I.textures,J=I.isWebGLCubeRenderTarget===!0,At=nt.length>1;if(At||(tt.__webglTexture===void 0&&(tt.__webglTexture=r.createTexture()),tt.__version=b.version,o.memory.textures++),J){G.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[ct]=[];for(let xt=0;xt<b.mipmaps.length;xt++)G.__webglFramebuffer[ct][xt]=r.createFramebuffer()}else G.__webglFramebuffer[ct]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let ct=0;ct<b.mipmaps.length;ct++)G.__webglFramebuffer[ct]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(At)for(let ct=0,xt=nt.length;ct<xt;ct++){const Xt=n.get(nt[ct]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&Ht(I)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ct=0;ct<nt.length;ct++){const xt=nt[ct];G.__webglColorRenderbuffer[ct]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[ct]);const Xt=s.convert(xt.format,xt.colorSpace),st=s.convert(xt.type),_t=x(xt.internalFormat,Xt,st,xt.colorSpace,I.isXRRenderTarget===!0),Lt=Wt(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt,_t,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.RENDERBUFFER,G.__webglColorRenderbuffer[ct])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),lt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(J){e.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture),Dt(r.TEXTURE_CUBE_MAP,b);for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0)for(let xt=0;xt<b.mipmaps.length;xt++)vt(G.__webglFramebuffer[ct][xt],I,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt);else vt(G.__webglFramebuffer[ct],I,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);p(b)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ct=0,xt=nt.length;ct<xt;ct++){const Xt=nt[ct],st=n.get(Xt);e.bindTexture(r.TEXTURE_2D,st.__webglTexture),Dt(r.TEXTURE_2D,Xt),vt(G.__webglFramebuffer,I,Xt,r.COLOR_ATTACHMENT0+ct,r.TEXTURE_2D,0),p(Xt)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let ct=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ct=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ct,tt.__webglTexture),Dt(ct,b),b.mipmaps&&b.mipmaps.length>0)for(let xt=0;xt<b.mipmaps.length;xt++)vt(G.__webglFramebuffer[xt],I,b,r.COLOR_ATTACHMENT0,ct,xt);else vt(G.__webglFramebuffer,I,b,r.COLOR_ATTACHMENT0,ct,0);p(b)&&m(ct),e.unbindTexture()}I.depthBuffer&&$t(I)}function fe(I){const b=I.textures;for(let G=0,tt=b.length;G<tt;G++){const nt=b[G];if(p(nt)){const J=_(I),At=n.get(nt).__webglTexture;e.bindTexture(J,At),m(J),e.unbindTexture()}}}const Gt=[],N=[];function ze(I){if(I.samples>0){if(Ht(I)===!1){const b=I.textures,G=I.width,tt=I.height;let nt=r.COLOR_BUFFER_BIT;const J=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,At=n.get(I),ct=b.length>1;if(ct)for(let xt=0;xt<b.length;xt++)e.bindFramebuffer(r.FRAMEBUFFER,At.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,At.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let xt=0;xt<b.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=r.STENCIL_BUFFER_BIT)),ct){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,At.__webglColorRenderbuffer[xt]);const Xt=n.get(b[xt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Xt,0)}r.blitFramebuffer(0,0,G,tt,0,0,G,tt,nt,r.NEAREST),l===!0&&(Gt.length=0,N.length=0,Gt.push(r.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Gt.push(J),N.push(J),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,N)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ct)for(let xt=0;xt<b.length;xt++){e.bindFramebuffer(r.FRAMEBUFFER,At.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,At.__webglColorRenderbuffer[xt]);const Xt=n.get(b[xt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,At.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,Xt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const b=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Wt(I){return Math.min(i.maxSamples,I.samples)}function Ht(I){const b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(I){const b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function ce(I,b){const G=I.colorSpace,tt=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==ji&&G!==Xn&&(Zt.getTransfer(G)===ie?(tt!==on||nt!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Tt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=L,this.setTexture3D=D,this.setTextureCube=V,this.rebindTextures=It,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ht}function Cg(r,t){function e(n,i=Xn){let s;const o=Zt.getTransfer(i);if(n===Dn)return r.UNSIGNED_BYTE;if(n===Pa)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return r.BYTE;if(n===Bc)return r.SHORT;if(n===As)return r.UNSIGNED_SHORT;if(n===Ra)return r.INT;if(n===vi)return r.UNSIGNED_INT;if(n===pn)return r.FLOAT;if(n===yn)return r.HALF_FLOAT;if(n===zc)return r.ALPHA;if(n===kc)return r.RGB;if(n===on)return r.RGBA;if(n===Vc)return r.LUMINANCE;if(n===Hc)return r.LUMINANCE_ALPHA;if(n===Gi)return r.DEPTH_COMPONENT;if(n===Ji)return r.DEPTH_STENCIL;if(n===La)return r.RED;if(n===Da)return r.RED_INTEGER;if(n===Gc)return r.RG;if(n===Ua)return r.RG_INTEGER;if(n===Na)return r.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===vr)if(o===ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===pr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===pr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===$o||n===Ko||n===Zo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Yo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$o)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ko)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jo||n===jo||n===Qo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Jo||n===jo)return o===ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ta)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ea)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===na)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ia)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ra)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===aa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===la)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ca)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ha)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ua)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===da)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_r||n===pa||n===ma)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===_r)return o===ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ma)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===ga||n===va||n===_a)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===_r)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ga)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_a)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const Rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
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

}`;class Ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Be,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new xe({vertexShader:Rg,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Z(new Re(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lg extends _i{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=new Ig,p=e.getContextAttributes();let m=null,_=null;const x=[],y=[],T=new pt;let A=null;const w=new We;w.viewport=new Jt;const C=new We;C.viewport=new Jt;const S=[w,C],M=new zd;let P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ot=x[$];return ot===void 0&&(ot=new go,x[$]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function($){let ot=x[$];return ot===void 0&&(ot=new go,x[$]=ot),ot.getGripSpace()},this.getHand=function($){let ot=x[$];return ot===void 0&&(ot=new go,x[$]=ot),ot.getHandSpace()};function B($){const ot=y.indexOf($.inputSource);if(ot===-1)return;const vt=x[ot];vt!==void 0&&(vt.update($.inputSource,$.frame,c||o),vt.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",k);for(let $=0;$<x.length;$++){const ot=y[$];ot!==null&&(y[$]=null,x[$].disconnect(ot))}P=null,U=null,v.reset(),t.setRenderTarget(m),d=null,f=null,u=null,i=null,_=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",H),i.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,lt=null,Et=null;p.depth&&(Et=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=p.stencil?Ji:Gi,lt=p.stencil?Zi:vi);const $t={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:s};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer($t),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new an(f.textureWidth,f.textureHeight,{format:on,type:Dn,depthTexture:new oh(f.textureWidth,f.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const vt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new an(d.framebufferWidth,d.framebufferHeight,{format:on,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Yt.setContext(i),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k($){for(let ot=0;ot<$.removed.length;ot++){const vt=$.removed[ot],lt=y.indexOf(vt);lt>=0&&(y[lt]=null,x[lt].disconnect(vt))}for(let ot=0;ot<$.added.length;ot++){const vt=$.added[ot];let lt=y.indexOf(vt);if(lt===-1){for(let $t=0;$t<x.length;$t++)if($t>=y.length){y.push(vt),lt=$t;break}else if(y[$t]===null){y[$t]=vt,lt=$t;break}if(lt===-1)break}const Et=x[lt];Et&&Et.connect(vt)}}const L=new R,D=new R;function V($,ot,vt){L.setFromMatrixPosition(ot.matrixWorld),D.setFromMatrixPosition(vt.matrixWorld);const lt=L.distanceTo(D),Et=ot.projectionMatrix.elements,$t=vt.projectionMatrix.elements,It=Et[14]/(Et[10]-1),ue=Et[14]/(Et[10]+1),fe=(Et[9]+1)/Et[5],Gt=(Et[9]-1)/Et[5],N=(Et[8]-1)/Et[0],ze=($t[8]+1)/$t[0],Wt=It*N,Ht=It*ze,Ct=lt/(-N+ze),ce=Ct*-N;if(ot.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ce),$.translateZ(Ct),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Et[10]===-1)$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Tt=It+Ct,I=ue+Ct,b=Wt-ce,G=Ht+(lt-ce),tt=fe*ue/I*Tt,nt=Gt*ue/I*Tt;$.projectionMatrix.makePerspective(b,G,tt,nt,Tt,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function et($,ot){ot===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ot.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ot=$.near,vt=$.far;v.texture!==null&&(v.depthNear>0&&(ot=v.depthNear),v.depthFar>0&&(vt=v.depthFar)),M.near=C.near=w.near=ot,M.far=C.far=w.far=vt,(P!==M.near||U!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,U=M.far),w.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,M.layers.mask=w.layers.mask|C.layers.mask;const lt=$.parent,Et=M.cameras;et(M,lt);for(let $t=0;$t<Et.length;$t++)et(Et[$t],lt);Et.length===2?V(M,w,C):M.projectionMatrix.copy(w.projectionMatrix),it($,M,lt)};function it($,ot,vt){vt===null?$.matrix.copy(ot.matrixWorld):($.matrix.copy(vt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ot.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Qi*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let at=null;function Dt($,ot){if(h=ot.getViewerPose(c||o),g=ot,h!==null){const vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let lt=!1;vt.length!==M.cameras.length&&(M.cameras.length=0,lt=!0);for(let It=0;It<vt.length;It++){const ue=vt[It];let fe=null;if(d!==null)fe=d.getViewport(ue);else{const N=u.getViewSubImage(f,ue);fe=N.viewport,It===0&&(t.setRenderTargetTextures(_,N.colorTexture,f.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(_))}let Gt=S[It];Gt===void 0&&(Gt=new We,Gt.layers.enable(It),Gt.viewport=new Jt,S[It]=Gt),Gt.matrix.fromArray(ue.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(ue.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(fe.x,fe.y,fe.width,fe.height),It===0&&(M.matrix.copy(Gt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),lt===!0&&M.cameras.push(Gt)}const Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const It=u.getDepthInformation(vt[0]);It&&It.isValid&&It.texture&&v.init(t,It,i.renderState)}}for(let vt=0;vt<x.length;vt++){const lt=y[vt],Et=x[vt];lt!==null&&Et!==void 0&&Et.update(lt,ot,c||o)}at&&at($,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}const Yt=new fh;Yt.setAnimationLoop(Dt),this.setAnimationLoop=function($){at=$},this.dispose=function(){}}}const oi=new gn,Dg=new zt;function Ug(r,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,jc(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,_,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Fe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Fe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=t.get(m),x=_.envMap,y=_.envMapRotation;x&&(p.envMap.value=x,oi.copy(y),oi.x*=-1,oi.y*=-1,oi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),p.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(oi)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fe&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ng(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){const y=x.program;n.uniformBlockBinding(_,y)}function c(_,x){let y=i[_.id];y===void 0&&(g(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",p));const T=x.program;n.updateUBOMapping(_,T);const A=t.render.frame;s[_.id]!==A&&(f(_),s[_.id]=A)}function h(_){const x=u();_.__bindingPointIndex=x;const y=r.createBuffer(),T=_.__size,A=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,T,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const x=i[_.id],y=_.uniforms,T=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let A=0,w=y.length;A<w;A++){const C=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,M=C.length;S<M;S++){const P=C[S];if(d(P,A,S,T)===!0){const U=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let k=0;k<B.length;k++){const L=B[k],D=v(L);typeof L=="number"||typeof L=="boolean"?(P.__data[0]=L,r.bufferSubData(r.UNIFORM_BUFFER,U+H,P.__data)):L.isMatrix3?(P.__data[0]=L.elements[0],P.__data[1]=L.elements[1],P.__data[2]=L.elements[2],P.__data[3]=0,P.__data[4]=L.elements[3],P.__data[5]=L.elements[4],P.__data[6]=L.elements[5],P.__data[7]=0,P.__data[8]=L.elements[6],P.__data[9]=L.elements[7],P.__data[10]=L.elements[8],P.__data[11]=0):(L.toArray(P.__data,H),H+=D.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(_,x,y,T){const A=_.value,w=x+"_"+y;if(T[w]===void 0)return typeof A=="number"||typeof A=="boolean"?T[w]=A:T[w]=A.clone(),!0;{const C=T[w];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return T[w]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(_){const x=_.uniforms;let y=0;const T=16;for(let w=0,C=x.length;w<C;w++){const S=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,P=S.length;M<P;M++){const U=S[M],B=Array.isArray(U.value)?U.value:[U.value];for(let H=0,k=B.length;H<k;H++){const L=B[H],D=v(L),V=y%T,et=V%D.boundary,it=V+et;y+=et,it!==0&&T-it<D.storage&&(y+=T-it),U.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=D.storage}}}const A=y%T;return A>0&&(y+=T-A),_.__size=y,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function p(_){const x=_.target;x.removeEventListener("dispose",p);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function m(){for(const _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}class Fg{constructor(t={}){const{canvas:e=Cu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const _=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=Yn,this.toneMappingExposure=1;const y=this;let T=!1,A=0,w=0,C=null,S=-1,M=null;const P=new Jt,U=new Jt;let B=null;const H=new q(0);let k=0,L=e.width,D=e.height,V=1,et=null,it=null;const at=new Jt(0,0,L,D),Dt=new Jt(0,0,L,D);let Yt=!1;const $=new ka;let ot=!1,vt=!1;this.transmissionResolutionScale=1;const lt=new zt,Et=new zt,$t=new R,It=new Jt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function Gt(){return C===null?V:1}let N=n;function ze(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Aa}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),N===null){const O="webgl2";if(N=ze(O,E),N===null)throw ze(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Wt,Ht,Ct,ce,Tt,I,b,G,tt,nt,J,At,ct,xt,Xt,st,_t,Lt,K,j,Mt,bt,qt,F;function ht(){Wt=new qm(N),Wt.init(),bt=new Cg(N,Wt),Ht=new zm(N,Wt,t,bt),Ct=new Tg(N,Wt),Ht.reverseDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),ce=new Km(N),Tt=new fg,I=new Ag(N,Wt,Ct,Tt,Ht,bt,ce),b=new Vm(y),G=new Xm(y),tt=new tf(N),qt=new Bm(N,tt),nt=new Ym(N,tt,ce,qt),J=new Jm(N,nt,tt,ce),K=new Zm(N,Ht,I),st=new km(Tt),At=new dg(y,b,G,Wt,Ht,qt,st),ct=new Ug(y,Tt),xt=new mg,Xt=new Mg(Wt),Lt=new Fm(y,b,G,Ct,J,d,l),_t=new wg(y,J,Ht),F=new Ng(N,ce,Ht,Ct),j=new Om(N,Wt,ce),Mt=new $m(N,Wt,ce),ce.programs=At.programs,y.capabilities=Ht,y.extensions=Wt,y.properties=Tt,y.renderLists=xt,y.shadowMap=_t,y.state=Ct,y.info=ce}ht();const Y=new Lg(y,N);this.xr=Y,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=Wt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Wt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(L,D,!1))},this.getSize=function(E){return E.set(L,D)},this.setSize=function(E,O,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=E,D=O,e.width=Math.floor(E*V),e.height=Math.floor(O*V),W===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(L*V,D*V).floor()},this.setDrawingBufferSize=function(E,O,W){L=E,D=O,V=W,e.width=Math.floor(E*W),e.height=Math.floor(O*W),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(at)},this.setViewport=function(E,O,W,X){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,O,W,X),Ct.viewport(P.copy(at).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(Dt)},this.setScissor=function(E,O,W,X){E.isVector4?Dt.set(E.x,E.y,E.z,E.w):Dt.set(E,O,W,X),Ct.scissor(U.copy(Dt).multiplyScalar(V).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(E){Ct.setScissorTest(Yt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){it=E},this.getClearColor=function(E){return E.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,W=!0){let X=0;if(E){let z=!1;if(C!==null){const rt=C.texture.format;z=rt===Na||rt===Ua||rt===Da}if(z){const rt=C.texture.type,mt=rt===Dn||rt===vi||rt===As||rt===Zi||rt===Pa||rt===Ia,yt=Lt.getClearColor(),St=Lt.getClearAlpha(),Ut=yt.r,Nt=yt.g,Rt=yt.b;mt?(g[0]=Ut,g[1]=Nt,g[2]=Rt,g[3]=St,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Ut,v[1]=Nt,v[2]=Rt,v[3]=St,N.clearBufferiv(N.COLOR,0,v))}else X|=N.COLOR_BUFFER_BIT}O&&(X|=N.DEPTH_BUFFER_BIT),W&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Lt.dispose(),xt.dispose(),Xt.dispose(),Tt.dispose(),b.dispose(),G.dispose(),J.dispose(),qt.dispose(),F.dispose(),At.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Ja),Y.removeEventListener("sessionend",ja),Qn.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=ce.autoReset,O=_t.enabled,W=_t.autoUpdate,X=_t.needsUpdate,z=_t.type;ht(),ce.autoReset=E,_t.enabled=O,_t.autoUpdate=W,_t.needsUpdate=X,_t.type=z}function ut(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Bt(E){const O=E.target;O.removeEventListener("dispose",Bt),me(O)}function me(E){Pe(E),Tt.remove(E)}function Pe(E){const O=Tt.get(E).programs;O!==void 0&&(O.forEach(function(W){At.releaseProgram(W)}),E.isShaderMaterial&&At.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,W,X,z,rt){O===null&&(O=ue);const mt=z.isMesh&&z.matrixWorld.determinant()<0,yt=Sh(E,O,W,X,z);Ct.setMaterial(X,mt);let St=W.index,Ut=1;if(X.wireframe===!0){if(St=nt.getWireframeAttribute(W),St===void 0)return;Ut=2}const Nt=W.drawRange,Rt=W.attributes.position;let Kt=Nt.start*Ut,te=(Nt.start+Nt.count)*Ut;rt!==null&&(Kt=Math.max(Kt,rt.start*Ut),te=Math.min(te,(rt.start+rt.count)*Ut)),St!==null?(Kt=Math.max(Kt,0),te=Math.min(te,St.count)):Rt!=null&&(Kt=Math.max(Kt,0),te=Math.min(te,Rt.count));const ye=te-Kt;if(ye<0||ye===1/0)return;qt.setup(z,X,yt,W,St);let ge,jt=j;if(St!==null&&(ge=tt.get(St),jt=Mt,jt.setIndex(ge)),z.isMesh)X.wireframe===!0?(Ct.setLineWidth(X.wireframeLinewidth*Gt()),jt.setMode(N.LINES)):jt.setMode(N.TRIANGLES);else if(z.isLine){let Pt=X.linewidth;Pt===void 0&&(Pt=1),Ct.setLineWidth(Pt*Gt()),z.isLineSegments?jt.setMode(N.LINES):z.isLineLoop?jt.setMode(N.LINE_LOOP):jt.setMode(N.LINE_STRIP)}else z.isPoints?jt.setMode(N.POINTS):z.isSprite&&jt.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)li("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),jt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))jt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Pt=z._multiDrawStarts,Ce=z._multiDrawCounts,ee=z._multiDrawCount,cn=St?tt.get(St).bytesPerElement:1,yi=Tt.get(X).currentProgram.getUniforms();for(let Ye=0;Ye<ee;Ye++)yi.setValue(N,"_gl_DrawID",Ye),jt.render(Pt[Ye]/cn,Ce[Ye])}else if(z.isInstancedMesh)jt.renderInstances(Kt,ye,z.count);else if(W.isInstancedBufferGeometry){const Pt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ce=Math.min(W.instanceCount,Pt);jt.renderInstances(Kt,ye,Ce)}else jt.render(Kt,ye)};function ne(E,O,W){E.transparent===!0&&E.side===Ne&&E.forceSinglePass===!1?(E.side=Fe,E.needsUpdate=!0,Ds(E,O,W),E.side=$n,E.needsUpdate=!0,Ds(E,O,W),E.side=Ne):Ds(E,O,W)}this.compile=function(E,O,W=null){W===null&&(W=E),m=Xt.get(W),m.init(O),x.push(m),W.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),E!==W&&E.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();const X=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const rt=z.material;if(rt)if(Array.isArray(rt))for(let mt=0;mt<rt.length;mt++){const yt=rt[mt];ne(yt,W,z),X.add(yt)}else ne(rt,W,z),X.add(rt)}),m=x.pop(),X},this.compileAsync=function(E,O,W=null){const X=this.compile(E,O,W);return new Promise(z=>{function rt(){if(X.forEach(function(mt){Tt.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){z(E);return}setTimeout(rt,10)}Wt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ln=null;function Sn(E){ln&&ln(E)}function Ja(){Qn.stop()}function ja(){Qn.start()}const Qn=new fh;Qn.setAnimationLoop(Sn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(E){ln=E,Y.setAnimationLoop(E),E===null?Qn.stop():Qn.start()},Y.addEventListener("sessionstart",Ja),Y.addEventListener("sessionend",ja),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,O,C),m=Xt.get(E,x.length),m.init(O),x.push(m),Et.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$.setFromProjectionMatrix(Et),vt=this.localClippingEnabled,ot=st.init(this.clippingPlanes,vt),p=xt.get(E,_.length),p.init(),_.push(p),Y.enabled===!0&&Y.isPresenting===!0){const rt=y.xr.getDepthSensingMesh();rt!==null&&qr(rt,O,-1/0,y.sortObjects)}qr(E,O,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(et,it),fe=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,fe&&Lt.addToRenderList(p,E),this.info.render.frame++,ot===!0&&st.beginShadows();const W=m.state.shadowsArray;_t.render(W,E,O),ot===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=p.opaque,z=p.transmissive;if(m.setupLights(),O.isArrayCamera){const rt=O.cameras;if(z.length>0)for(let mt=0,yt=rt.length;mt<yt;mt++){const St=rt[mt];tl(X,z,E,St)}fe&&Lt.render(E);for(let mt=0,yt=rt.length;mt<yt;mt++){const St=rt[mt];Qa(p,E,St,St.viewport)}}else z.length>0&&tl(X,z,E,O),fe&&Lt.render(E),Qa(p,E,O);C!==null&&w===0&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(y,E,O),qt.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(m=x[x.length-1],ot===!0&&st.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function qr(E,O,W,X){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){X&&It.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Et);const mt=J.update(E),yt=E.material;yt.visible&&p.push(E,mt,yt,W,It.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){const mt=J.update(E),yt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),It.copy(E.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),It.copy(mt.boundingSphere.center)),It.applyMatrix4(E.matrixWorld).applyMatrix4(Et)),Array.isArray(yt)){const St=mt.groups;for(let Ut=0,Nt=St.length;Ut<Nt;Ut++){const Rt=St[Ut],Kt=yt[Rt.materialIndex];Kt&&Kt.visible&&p.push(E,mt,Kt,W,It.z,Rt)}}else yt.visible&&p.push(E,mt,yt,W,It.z,null)}}const rt=E.children;for(let mt=0,yt=rt.length;mt<yt;mt++)qr(rt[mt],O,W,X)}function Qa(E,O,W,X){const z=E.opaque,rt=E.transmissive,mt=E.transparent;m.setupLightsView(W),ot===!0&&st.setGlobalState(y.clippingPlanes,W),X&&Ct.viewport(P.copy(X)),z.length>0&&Ls(z,O,W),rt.length>0&&Ls(rt,O,W),mt.length>0&&Ls(mt,O,W),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function tl(E,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new an(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?yn:Dn,minFilter:pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const rt=m.state.transmissionRenderTarget[X.id],mt=X.viewport||P;rt.setSize(mt.z*y.transmissionResolutionScale,mt.w*y.transmissionResolutionScale);const yt=y.getRenderTarget();y.setRenderTarget(rt),y.getClearColor(H),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),fe&&Lt.render(W);const St=y.toneMapping;y.toneMapping=Yn;const Ut=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),ot===!0&&st.setGlobalState(y.clippingPlanes,X),Ls(E,W,X),I.updateMultisampleRenderTarget(rt),I.updateRenderTargetMipmap(rt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Rt=0,Kt=O.length;Rt<Kt;Rt++){const te=O[Rt],ye=te.object,ge=te.geometry,jt=te.material,Pt=te.group;if(jt.side===Ne&&ye.layers.test(X.layers)){const Ce=jt.side;jt.side=Fe,jt.needsUpdate=!0,el(ye,W,X,ge,jt,Pt),jt.side=Ce,jt.needsUpdate=!0,Nt=!0}}Nt===!0&&(I.updateMultisampleRenderTarget(rt),I.updateRenderTargetMipmap(rt))}y.setRenderTarget(yt),y.setClearColor(H,k),Ut!==void 0&&(X.viewport=Ut),y.toneMapping=St}function Ls(E,O,W){const X=O.isScene===!0?O.overrideMaterial:null;for(let z=0,rt=E.length;z<rt;z++){const mt=E[z],yt=mt.object,St=mt.geometry,Ut=X===null?mt.material:X,Nt=mt.group;yt.layers.test(W.layers)&&el(yt,O,W,St,Ut,Nt)}}function el(E,O,W,X,z,rt){E.onBeforeRender(y,O,W,X,z,rt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(y,O,W,X,E,rt),z.transparent===!0&&z.side===Ne&&z.forceSinglePass===!1?(z.side=Fe,z.needsUpdate=!0,y.renderBufferDirect(W,O,X,z,E,rt),z.side=$n,z.needsUpdate=!0,y.renderBufferDirect(W,O,X,z,E,rt),z.side=Ne):y.renderBufferDirect(W,O,X,z,E,rt),E.onAfterRender(y,O,W,X,z,rt)}function Ds(E,O,W){O.isScene!==!0&&(O=ue);const X=Tt.get(E),z=m.state.lights,rt=m.state.shadowsArray,mt=z.state.version,yt=At.getParameters(E,z.state,rt,O,W),St=At.getProgramCacheKey(yt);let Ut=X.programs;X.environment=E.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(E.isMeshStandardMaterial?G:b).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ut===void 0&&(E.addEventListener("dispose",Bt),Ut=new Map,X.programs=Ut);let Nt=Ut.get(St);if(Nt!==void 0){if(X.currentProgram===Nt&&X.lightsStateVersion===mt)return il(E,yt),Nt}else yt.uniforms=At.getUniforms(E),E.onBeforeCompile(yt,y),Nt=At.acquireProgram(yt,St),Ut.set(St,Nt),X.uniforms=yt.uniforms;const Rt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Rt.clippingPlanes=st.uniform),il(E,yt),X.needsLights=wh(E),X.lightsStateVersion=mt,X.needsLights&&(Rt.ambientLightColor.value=z.state.ambient,Rt.lightProbe.value=z.state.probe,Rt.directionalLights.value=z.state.directional,Rt.directionalLightShadows.value=z.state.directionalShadow,Rt.spotLights.value=z.state.spot,Rt.spotLightShadows.value=z.state.spotShadow,Rt.rectAreaLights.value=z.state.rectArea,Rt.ltc_1.value=z.state.rectAreaLTC1,Rt.ltc_2.value=z.state.rectAreaLTC2,Rt.pointLights.value=z.state.point,Rt.pointLightShadows.value=z.state.pointShadow,Rt.hemisphereLights.value=z.state.hemi,Rt.directionalShadowMap.value=z.state.directionalShadowMap,Rt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Rt.spotShadowMap.value=z.state.spotShadowMap,Rt.spotLightMatrix.value=z.state.spotLightMatrix,Rt.spotLightMap.value=z.state.spotLightMap,Rt.pointShadowMap.value=z.state.pointShadowMap,Rt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Nt,X.uniformsList=null,Nt}function nl(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=xr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function il(E,O){const W=Tt.get(E);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Sh(E,O,W,X,z){O.isScene!==!0&&(O=ue),I.resetTextureUnits();const rt=O.fog,mt=X.isMeshStandardMaterial?O.environment:null,yt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ji,St=(X.isMeshStandardMaterial?G:b).get(X.envMap||mt),Ut=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Nt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Rt=!!W.morphAttributes.position,Kt=!!W.morphAttributes.normal,te=!!W.morphAttributes.color;let ye=Yn;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ye=y.toneMapping);const ge=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,jt=ge!==void 0?ge.length:0,Pt=Tt.get(X),Ce=m.state.lights;if(ot===!0&&(vt===!0||E!==M)){const ke=E===M&&X.id===S;st.setState(X,E,ke)}let ee=!1;X.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Ce.state.version||Pt.outputColorSpace!==yt||z.isBatchedMesh&&Pt.batching===!1||!z.isBatchedMesh&&Pt.batching===!0||z.isBatchedMesh&&Pt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Pt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Pt.instancing===!1||!z.isInstancedMesh&&Pt.instancing===!0||z.isSkinnedMesh&&Pt.skinning===!1||!z.isSkinnedMesh&&Pt.skinning===!0||z.isInstancedMesh&&Pt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Pt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Pt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Pt.instancingMorph===!1&&z.morphTexture!==null||Pt.envMap!==St||X.fog===!0&&Pt.fog!==rt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==st.numPlanes||Pt.numIntersection!==st.numIntersection)||Pt.vertexAlphas!==Ut||Pt.vertexTangents!==Nt||Pt.morphTargets!==Rt||Pt.morphNormals!==Kt||Pt.morphColors!==te||Pt.toneMapping!==ye||Pt.morphTargetsCount!==jt)&&(ee=!0):(ee=!0,Pt.__version=X.version);let cn=Pt.currentProgram;ee===!0&&(cn=Ds(X,O,z));let yi=!1,Ye=!1,as=!1;const pe=cn.getUniforms(),je=Pt.uniforms;if(Ct.useProgram(cn.program)&&(yi=!0,Ye=!0,as=!0),X.id!==S&&(S=X.id,Ye=!0),yi||M!==E){Ct.buffers.depth.getReversed()?(lt.copy(E.projectionMatrix),Pu(lt),Iu(lt),pe.setValue(N,"projectionMatrix",lt)):pe.setValue(N,"projectionMatrix",E.projectionMatrix),pe.setValue(N,"viewMatrix",E.matrixWorldInverse);const Xe=pe.map.cameraPosition;Xe!==void 0&&Xe.setValue(N,$t.setFromMatrixPosition(E.matrixWorld)),Ht.logarithmicDepthBuffer&&pe.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pe.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Ye=!0,as=!0)}if(z.isSkinnedMesh){pe.setOptional(N,z,"bindMatrix"),pe.setOptional(N,z,"bindMatrixInverse");const ke=z.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),pe.setValue(N,"boneTexture",ke.boneTexture,I))}z.isBatchedMesh&&(pe.setOptional(N,z,"batchingTexture"),pe.setValue(N,"batchingTexture",z._matricesTexture,I),pe.setOptional(N,z,"batchingIdTexture"),pe.setValue(N,"batchingIdTexture",z._indirectTexture,I),pe.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&pe.setValue(N,"batchingColorTexture",z._colorsTexture,I));const Qe=W.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&K.update(z,W,cn),(Ye||Pt.receiveShadow!==z.receiveShadow)&&(Pt.receiveShadow=z.receiveShadow,pe.setValue(N,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(je.envMap.value=St,je.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(je.envMapIntensity.value=O.environmentIntensity),Ye&&(pe.setValue(N,"toneMappingExposure",y.toneMappingExposure),Pt.needsLights&&bh(je,as),rt&&X.fog===!0&&ct.refreshFogUniforms(je,rt),ct.refreshMaterialUniforms(je,X,V,D,m.state.transmissionRenderTarget[E.id]),xr.upload(N,nl(Pt),je,I)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(xr.upload(N,nl(Pt),je,I),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pe.setValue(N,"center",z.center),pe.setValue(N,"modelViewMatrix",z.modelViewMatrix),pe.setValue(N,"normalMatrix",z.normalMatrix),pe.setValue(N,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const ke=X.uniformsGroups;for(let Xe=0,Yr=ke.length;Xe<Yr;Xe++){const ti=ke[Xe];F.update(ti,cn),F.bind(ti,cn)}}return cn}function bh(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function wh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,O,W){Tt.get(E.texture).__webglTexture=O,Tt.get(E.depthTexture).__webglTexture=W;const X=Tt.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){const W=Tt.get(E);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};const Eh=N.createFramebuffer();this.setRenderTarget=function(E,O=0,W=0){C=E,A=O,w=W;let X=!0,z=null,rt=!1,mt=!1;if(E){const St=Tt.get(E);if(St.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(St.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(St.__hasExternalTextures)I.rebindTextures(E,Tt.get(E.texture).__webglTexture,Tt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Rt=E.depthTexture;if(St.__boundDepthTexture!==Rt){if(Rt!==null&&Tt.has(Rt)&&(E.width!==Rt.image.width||E.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}const Ut=E.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(mt=!0);const Nt=Tt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[O])?z=Nt[O][W]:z=Nt[O],rt=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?z=Tt.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?z=Nt[W]:z=Nt,P.copy(E.viewport),U.copy(E.scissor),B=E.scissorTest}else P.copy(at).multiplyScalar(V).floor(),U.copy(Dt).multiplyScalar(V).floor(),B=Yt;if(W!==0&&(z=Eh),Ct.bindFramebuffer(N.FRAMEBUFFER,z)&&X&&Ct.drawBuffers(E,z),Ct.viewport(P),Ct.scissor(U),Ct.setScissorTest(B),rt){const St=Tt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,St.__webglTexture,W)}else if(mt){const St=Tt.get(E.texture),Ut=O;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.__webglTexture,W,Ut)}else if(E!==null&&W!==0){const St=Tt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,St.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(E,O,W,X,z,rt,mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){Ct.bindFramebuffer(N.FRAMEBUFFER,yt);try{const St=E.texture,Ut=St.format,Nt=St.type;if(!Ht.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-X&&W>=0&&W<=E.height-z&&N.readPixels(O,W,X,z,bt.convert(Ut),bt.convert(Nt),rt)}finally{const St=C!==null?Tt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(E,O,W,X,z,rt,mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){const St=E.texture,Ut=St.format,Nt=St.type;if(!Ht.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-X&&W>=0&&W<=E.height-z){Ct.bindFramebuffer(N.FRAMEBUFFER,yt);const Rt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Rt),N.bufferData(N.PIXEL_PACK_BUFFER,rt.byteLength,N.STREAM_READ),N.readPixels(O,W,X,z,bt.convert(Ut),bt.convert(Nt),0);const Kt=C!==null?Tt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,Kt);const te=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ru(N,te,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Rt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,rt),N.deleteBuffer(Rt),N.deleteSync(te),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,W=0){E.isTexture!==!0&&(li("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-W),z=Math.floor(E.image.width*X),rt=Math.floor(E.image.height*X),mt=O!==null?O.x:0,yt=O!==null?O.y:0;I.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,mt,yt,z,rt),Ct.unbindTexture()};const Th=N.createFramebuffer(),Ah=N.createFramebuffer();this.copyTextureToTexture=function(E,O,W=null,X=null,z=0,rt=null){E.isTexture!==!0&&(li("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],O=arguments[2],rt=arguments[3]||0,W=null),rt===null&&(z!==0?(li("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=z,z=0):rt=0);let mt,yt,St,Ut,Nt,Rt,Kt,te,ye;const ge=E.isCompressedTexture?E.mipmaps[rt]:E.image;if(W!==null)mt=W.max.x-W.min.x,yt=W.max.y-W.min.y,St=W.isBox3?W.max.z-W.min.z:1,Ut=W.min.x,Nt=W.min.y,Rt=W.isBox3?W.min.z:0;else{const Qe=Math.pow(2,-z);mt=Math.floor(ge.width*Qe),yt=Math.floor(ge.height*Qe),E.isDataArrayTexture?St=ge.depth:E.isData3DTexture?St=Math.floor(ge.depth*Qe):St=1,Ut=0,Nt=0,Rt=0}X!==null?(Kt=X.x,te=X.y,ye=X.z):(Kt=0,te=0,ye=0);const jt=bt.convert(O.format),Pt=bt.convert(O.type);let Ce;O.isData3DTexture?(I.setTexture3D(O,0),Ce=N.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),Ce=N.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),Ce=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment);const ee=N.getParameter(N.UNPACK_ROW_LENGTH),cn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),yi=N.getParameter(N.UNPACK_SKIP_PIXELS),Ye=N.getParameter(N.UNPACK_SKIP_ROWS),as=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ge.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ge.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ut),N.pixelStorei(N.UNPACK_SKIP_ROWS,Nt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Rt);const pe=E.isDataArrayTexture||E.isData3DTexture,je=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const Qe=Tt.get(E),ke=Tt.get(O),Xe=Tt.get(Qe.__renderTarget),Yr=Tt.get(ke.__renderTarget);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,Xe.__webglFramebuffer),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,Yr.__webglFramebuffer);for(let ti=0;ti<St;ti++)pe&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(E).__webglTexture,z,Rt+ti),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(O).__webglTexture,rt,ye+ti)),N.blitFramebuffer(Ut,Nt,mt,yt,Kt,te,mt,yt,N.DEPTH_BUFFER_BIT,N.NEAREST);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||Tt.has(E)){const Qe=Tt.get(E),ke=Tt.get(O);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,Th),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ah);for(let Xe=0;Xe<St;Xe++)pe?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qe.__webglTexture,z,Rt+Xe):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Qe.__webglTexture,z),je?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.__webglTexture,rt,ye+Xe):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ke.__webglTexture,rt),z!==0?N.blitFramebuffer(Ut,Nt,mt,yt,Kt,te,mt,yt,N.COLOR_BUFFER_BIT,N.NEAREST):je?N.copyTexSubImage3D(Ce,rt,Kt,te,ye+Xe,Ut,Nt,mt,yt):N.copyTexSubImage2D(Ce,rt,Kt,te,Ut,Nt,mt,yt);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else je?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Ce,rt,Kt,te,ye,mt,yt,St,jt,Pt,ge.data):O.isCompressedArrayTexture?N.compressedTexSubImage3D(Ce,rt,Kt,te,ye,mt,yt,St,jt,ge.data):N.texSubImage3D(Ce,rt,Kt,te,ye,mt,yt,St,jt,Pt,ge):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,rt,Kt,te,mt,yt,jt,Pt,ge.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,rt,Kt,te,ge.width,ge.height,jt,ge.data):N.texSubImage2D(N.TEXTURE_2D,rt,Kt,te,mt,yt,jt,Pt,ge);N.pixelStorei(N.UNPACK_ROW_LENGTH,ee),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,cn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,yi),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ye),N.pixelStorei(N.UNPACK_SKIP_IMAGES,as),rt===0&&O.generateMipmaps&&N.generateMipmap(Ce),Ct.unbindTexture()},this.copyTextureToTexture3D=function(E,O,W=null,X=null,z=0){return E.isTexture!==!0&&(li("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],O=arguments[3],z=arguments[4]||0),li('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,W,X,z)},this.initRenderTarget=function(E){Tt.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),Ct.unbindTexture()},this.resetState=function(){A=0,w=0,C=null,Ct.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}const nn=900,_n=nn/2,Ze=0,Bg={mountains:{id:"mountains",label:"WESTERN GHATS",subtitle:"MUNNAR TEA HILLS"},offroad:{id:"offroad",label:"LATERITE FOREST",subtitle:"OFF-ROAD TRAIL"},town:{id:"town",label:"KERALA VILLAGE",subtitle:"MARKET & JUNCTION"},coast:{id:"coast",label:"MALABAR COAST",subtitle:"PALM BEACH HIGHWAY"}},qe=[{id:"camp_overlook",type:"camp",name:"Hilltop Ridge Camp",x:13.5,z:14,radius:11,description:"Scenic camping clearing overlooking the Arabian Coast."},{id:"camp_munnar",type:"camp",name:"Munnar Mist Viewpoint",x:-165,z:-125,radius:13,description:"High-altitude tea estate camp above the clouds."},{id:"camp_beach",type:"camp",name:"Kovalam Palm Camp",x:175,z:-48,radius:12,description:"Peaceful sandy cove beside swaying coconut palms."},{id:"market_village",type:"market",name:"Village Market & Chaya Kada",x:34,z:138,radius:15,description:"Sell hunted meat for ₹, buy sadya meals & camping rations."},{id:"garage_malabar",type:"garage",name:"Malabar Auto Garage",x:78,z:132,radius:15,description:"Unlock & switch between Bike, Auto, Jeep, Van & KSRTC Bus."},{id:"view_river",type:"viewpoint",name:"Periyar River Crossing",x:-18,z:-115,radius:18,description:"Shallow forest river ford — great spot for 4x4 crossing."}],Og=[{id:"main_trail",kind:"laterite",width:6.4,points:[[18,128],[10,92],[4,62],[0,38],[-2,16],[-5,-14],[-12,-52],[-22,-88],[-18,-120],[-4,-158],[34,-182],[88,-172],[148,-145],[172,-102]]},{id:"ghat_hairpin",kind:"laterite",width:5.8,points:[[-12,-52],[-52,-46],[-92,-32],[-124,-14],[-105,-52],[-74,-76],[-115,-96],[-158,-86],[-172,-118],[-165,-130]]},{id:"village_street",kind:"asphalt",width:8.6,points:[[-55,138],[-10,140],[18,140],[48,140],[82,140],[126,138],[164,124]]},{id:"coastal_highway",kind:"coastal",width:8,points:[[158,220],[166,175],[164,124],[174,72],[172,20],[176,-34],[174,-84],[172,-102],[170,-168],[158,-225]]},{id:"ridge_to_coast",kind:"laterite",width:5.6,points:[[4,62],[48,60],[96,62],[138,66],[174,72]]}],Do={x:.4,z:34,heading:.08},Rs=[{id:"commuter_150",name:"150cc Commuter Bike",shortLabel:"150CC BIKE",archetype:"bike",price:0,cargoCapacity:4,description:"Agile Kerala hill-road classic. Great fuel efficiency, tight hairpin leaning, light cargo.",plateNumber:"KL 06 B 1502",maxSpeedKmh:98,reverseSpeedKmh:12,engineForce:22,brakeForce:34,drag:.42,mass:145,steerAngle:.62,steerRate:6.5,gripRoad:9.2,gripOffroad:6.4,gripSand:4.5,offroadSpeedMult:.82,suspensionHeight:.08,suspensionStiffness:18,suspensionDamping:5.2,bodyRollFactor:-.44,bodyPitchFactor:.06,wheelRadius:.34,wheelCount:2,cameraDistance:5.6,cameraHeight:2.35,cameraLookHeight:1.15,headlightIntensity:18,engineBaseFreq:72},{id:"auto_rickshaw",name:"Malabar Auto-Rickshaw",shortLabel:"AUTO 3W",archetype:"auto",price:8e3,cargoCapacity:8,description:"Iconic yellow-black 3-wheeler. Unbeatable turning radius in narrow town streets and extra loot space.",plateNumber:"KL 11 R 4820",maxSpeedKmh:72,reverseSpeedKmh:16,engineForce:17,brakeForce:28,drag:.5,mass:380,steerAngle:.72,steerRate:5.8,gripRoad:7.4,gripOffroad:5.4,gripSand:3.8,offroadSpeedMult:.74,suspensionHeight:.1,suspensionStiffness:15,suspensionDamping:4.8,bodyRollFactor:.28,bodyPitchFactor:.07,wheelRadius:.24,wheelCount:3,cameraDistance:6.4,cameraHeight:2.9,cameraLookHeight:1.35,headlightIntensity:20,engineBaseFreq:60},{id:"offroad_jeep",name:"Wayanad 4x4 Jeep",shortLabel:"4X4 JEEP",archetype:"jeep",price:2e4,cargoCapacity:14,description:"Rugged plantation 4x4 with high ground clearance, superior red-laterite & river-crossing grip.",plateNumber:"KL 12 J 9001",maxSpeedKmh:112,reverseSpeedKmh:24,engineForce:24,brakeForce:32,drag:.36,mass:1480,steerAngle:.52,steerRate:4.6,gripRoad:8.8,gripOffroad:9,gripSand:7.6,offroadSpeedMult:.98,suspensionHeight:.14,suspensionStiffness:13,suspensionDamping:4.2,bodyRollFactor:.22,bodyPitchFactor:.055,wheelRadius:.44,wheelCount:4,cameraDistance:7.8,cameraHeight:3.25,cameraLookHeight:1.4,headlightIntensity:30,engineBaseFreq:48},{id:"cargo_van",name:"Highrange Expedition Van",shortLabel:"CARGO VAN",archetype:"van",price:32e3,cargoCapacity:24,description:"Spacious overland van ideal for bulk hunting hauls, group camping gear, and market runs.",plateNumber:"KL 05 V 3317",maxSpeedKmh:102,reverseSpeedKmh:20,engineForce:20,brakeForce:30,drag:.4,mass:2100,steerAngle:.48,steerRate:4,gripRoad:8.5,gripOffroad:6.8,gripSand:5.2,offroadSpeedMult:.85,suspensionHeight:.12,suspensionStiffness:12,suspensionDamping:4.4,bodyRollFactor:.25,bodyPitchFactor:.05,wheelRadius:.4,wheelCount:4,cameraDistance:8.8,cameraHeight:3.7,cameraLookHeight:1.65,headlightIntensity:28,engineBaseFreq:44},{id:"ksrtc_bus",name:"Classic Kerala Bus (KSRTC)",shortLabel:"KSRTC BUS",archetype:"bus",price:45e3,cargoCapacity:40,description:"The legend of the Western Ghats! Heavy red-and-cream diesel coach with massive presence & horn.",plateNumber:"KL 15 A 7742",maxSpeedKmh:88,reverseSpeedKmh:15,engineForce:15,brakeForce:26,drag:.34,mass:8500,steerAngle:.44,steerRate:3,gripRoad:8.2,gripOffroad:5.8,gripSand:4.1,offroadSpeedMult:.72,suspensionHeight:.16,suspensionStiffness:10,suspensionDamping:4.8,bodyRollFactor:.18,bodyPitchFactor:.04,wheelRadius:.56,wheelCount:4,cameraDistance:13.5,cameraHeight:5.1,cameraLookHeight:2.2,headlightIntensity:42,engineBaseFreq:34}];function Wr(r){return Rs.find(t=>t.id===r)??Rs[0]}class zg{listeners=new Map;on(t,e){return this.listeners.has(t)||this.listeners.set(t,new Set),this.listeners.get(t).add(e),()=>this.off(t,e)}off(t,e){this.listeners.get(t)?.delete(e)}emit(t,e){const n=this.listeners.get(t);if(n)for(const i of n)i(e)}}class kg{constructor(t){this.domElement=t,window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),t.addEventListener("mousedown",this.handleMouseDown),window.addEventListener("mouseup",this.handleMouseUp),window.addEventListener("mousemove",this.handleMouseMove),t.addEventListener("wheel",this.handleWheel,{passive:!0}),t.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",this.handlePointerLockChange)}keys=new Set;keyDownHandlers=new Map;mouseYawDelta=0;mousePitchDelta=0;isPointerDragging=!1;isPointerLocked=!1;wheelDelta=0;lastMouseX=0;lastMouseY=0;pointerDownPos={x:0,y:0};onPrimaryClick;enabled=!0;handleKeyDown=t=>{if(t.target instanceof HTMLInputElement||t.target instanceof HTMLTextAreaElement)return;["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault();const e=this.keys.has(t.code);if(this.keys.add(t.code),!e){const n=this.keyDownHandlers.get(t.code);n&&n.forEach(i=>i())}};handleKeyUp=t=>{this.keys.delete(t.code)};handleBlur=()=>{this.keys.clear(),this.isPointerDragging=!1};handleMouseDown=t=>{this.pointerDownPos={x:t.clientX,y:t.clientY},this.lastMouseX=t.clientX,this.lastMouseY=t.clientY,this.isPointerDragging=!0};handleMouseUp=t=>{const e=Math.hypot(t.clientX-this.pointerDownPos.x,t.clientY-this.pointerDownPos.y);this.isPointerDragging&&e<6&&t.button===0&&t.target===this.domElement&&this.onPrimaryClick?.(),this.isPointerDragging=!1};handleMouseMove=t=>{if(this.enabled){if(this.isPointerLocked)this.mouseYawDelta+=t.movementX*.0028,this.mousePitchDelta+=t.movementY*.0024;else if(this.isPointerDragging){const e=t.clientX-this.lastMouseX,n=t.clientY-this.lastMouseY;this.mouseYawDelta+=e*.0052,this.mousePitchDelta+=n*.004,this.lastMouseX=t.clientX,this.lastMouseY=t.clientY}}};handleWheel=t=>{this.wheelDelta+=Math.sign(t.deltaY)};handlePointerLockChange=()=>{this.isPointerLocked=document.pointerLockElement===this.domElement};onKey(t,e){this.keyDownHandlers.has(t)||this.keyDownHandlers.set(t,[]),this.keyDownHandlers.get(t).push(e)}setVirtualKey(t,e){e?this.keys.add(t):this.keys.delete(t)}isDown(t){return this.enabled?this.keys.has(t):!1}getThrottle(){if(!this.enabled)return 0;let t=0;return(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t-=1),t}getSteer(){if(!this.enabled)return 0;let t=0;return(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t+=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t-=1),t}consumeMouse(){const t={yaw:this.mouseYawDelta,pitch:this.mousePitchDelta,wheel:this.wheelDelta};return this.mouseYawDelta=0,this.mousePitchDelta=0,this.wheelDelta=0,t}}function ae(r,t,e){return r<t?t:r>e?e:r}function _e(r,t,e){return r+(t-r)*e}function Qt(r,t,e){const n=ae((e-r)/(t-r),0,1);return n*n*(3-2*n)}function ve(r,t,e,n){return _e(r,t,1-Math.exp(-e*n))}function Vg(r,t,e){let n=(t-r+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),r+n*e}function Is(r){let t=r>>>0;return()=>{t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function dr(r,t){let e=r*374761393+t*668265263;return e=(e^e>>13)*1274126177,((e^e>>16)>>>0)/4294967295}function Hg(r,t){const e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n,o=i*i*(3-2*i),a=s*s*(3-2*s),l=dr(e,n),c=dr(e+1,n),h=dr(e,n+1),u=dr(e+1,n+1);return _e(_e(l,c,o),_e(h,u,o),a)}function xs(r,t,e=4){let n=0,i=.5,s=1,o=0;for(let a=0;a<e;a++)n+=i*Hg(r*s,t*s),o+=i,i*=.5,s*=2.02;return n/o}function qi(r,t,e,n){return Math.hypot(r-e,t-n)}class Gg{ctx=null;masterGain=null;engineOsc=null;engineOsc2=null;engineGain=null;ambientGain=null;cricketTimer=0;muted=!1;unlocked=!1;unlock(){if(!this.unlocked)try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.34,this.masterGain.connect(this.ctx.destination),this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0;const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=260,this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.value=60,this.engineOsc.connect(e),this.engineOsc2=this.ctx.createOscillator(),this.engineOsc2.type="triangle",this.engineOsc2.frequency.value=120,this.engineOsc2.connect(e),e.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOsc.start(),this.engineOsc2.start();const n=this.ctx.sampleRate*2,i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),s=i.getChannelData(0);for(let l=0;l<n;l++)s[l]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=i,o.loop=!0;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=420,this.ambientGain=this.ctx.createGain(),this.ambientGain.gain.value=.06,o.connect(a),a.connect(this.ambientGain),this.ambientGain.connect(this.masterGain),o.start(),this.unlocked=!0}catch{}}setMuted(t){this.muted=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?0:.34,this.ctx.currentTime,.05)}isMuted(){return this.muted}update(t,e,n,i,s){if(!this.ctx||!this.engineOsc||!this.engineOsc2||!this.engineGain||!this.ambientGain||this.ctx.state==="suspended")return;const o=this.ctx.currentTime,a=ae(Math.abs(e),0,1.3),l=n*(.95+a*2.15);this.engineOsc.frequency.setTargetAtTime(l,o,.06),this.engineOsc2.frequency.setTargetAtTime(l*1.98,o,.06),this.engineGain.gain.setTargetAtTime(.035+a*.095,o,.08),this.ambientGain.gain.setTargetAtTime(.05+s*.14,o,.3),i>.35&&!this.muted&&(this.cricketTimer-=t,this.cricketTimer<=0&&(this.cricketTimer=1.6+Math.random()*2.8,this.playCricket()))}playCricket(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.value=3950+Math.random()*400,n.gain.setValueAtTime(0,t);for(let i=0;i<3;i++){const s=t+i*.075;n.gain.linearRampToValueAtTime(.018,s+.015),n.gain.linearRampToValueAtTime(0,s+.055)}e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.25)}playHorn(t){if(this.unlock(),!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,n=t==="bus"?[185,232]:t==="jeep"?[340,415]:t==="auto"?[480]:[435,520],i=t==="bus"?.52:.28;for(const s of n){const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=t==="bus"?"sawtooth":"square",o.frequency.value=s,a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.11,e+.02),a.gain.setValueAtTime(.11,e+i-.04),a.gain.exponentialRampToValueAtTime(.001,e+i);const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=t==="bus"?900:1400,o.connect(l),l.connect(a),a.connect(this.masterGain),o.start(e),o.stop(e+i+.02)}}playRifleShot(){if(this.unlock(),!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=Math.floor(this.ctx.sampleRate*.28),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let c=0;c<e;c++)i[c]=(Math.random()*2-1)*Math.exp(-c/(this.ctx.sampleRate*.045));const s=this.ctx.createBufferSource();s.buffer=n;const o=this.ctx.createGain();o.gain.value=.55,s.connect(o),o.connect(this.masterGain),s.start(t);const a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(160,t),a.frequency.exponentialRampToValueAtTime(34,t+.18),l.gain.setValueAtTime(.45,t),l.gain.exponentialRampToValueAtTime(.001,t+.2),a.connect(l),l.connect(this.masterGain),a.start(t),a.stop(t+.22)}playCoin(){if(this.unlock(),!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;[880,1175].forEach((e,n)=>{const i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="sine",i.frequency.value=e;const o=t+n*.08;s.gain.setValueAtTime(.001,o),s.gain.linearRampToValueAtTime(.16,o+.015),s.gain.exponentialRampToValueAtTime(.001,o+.26),i.connect(s),s.connect(this.masterGain),i.start(o),i.stop(o+.28)})}playCampChime(){if(this.unlock(),!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;[440,554,659].forEach((e,n)=>{const i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="triangle",i.frequency.value=e;const o=t+n*.09;s.gain.setValueAtTime(.001,o),s.gain.linearRampToValueAtTime(.12,o+.02),s.gain.exponentialRampToValueAtTime(.001,o+.45),i.connect(s),s.connect(this.masterGain),i.start(o),i.stop(o+.48)})}}function fr(r,t,e,n){const i=(r%e+e)%e,s=(t%e+e)%e;let o=Math.imul(i,374761393)+Math.imul(s,668265263)+Math.imul(n,1442695041);return o=(o^o>>>13)>>>0,o=Math.imul(o,1274126177)>>>0,((o^o>>>16)>>>0)/4294967295}function Wg(r,t,e,n=101){const i=r*e,s=t*e,o=Math.floor(i),a=Math.floor(s),l=i-o,c=s-a,h=l*l*(3-2*l),u=c*c*(3-2*c),f=fr(o,a,e,n),d=fr(o+1,a,e,n),g=fr(o,a+1,e,n),v=fr(o+1,a+1,e,n);return f+(d-f)*h+(g-f)*u+(f-d-g+v)*h*u}function yc(r,t,e=4,n=4,i=101){let s=0,o=.5,a=0,l=e;for(let c=0;c<n;c++)s+=Wg(r,t,l,i+c*37)*o,a+=o,o*=.5,l*=2;return s/a}function ys(r,t=2.6){const e=r.width,n=r.height,s=r.getContext("2d").getImageData(0,0,e,n).data,o=document.createElement("canvas");o.width=e,o.height=n;const a=o.getContext("2d"),l=a.createImageData(e,n),c=(u,f)=>{const d=(u%e+e)%e,g=(f%n+n)%n;return s[(g*e+d)*4]/255};for(let u=0;u<n;u++)for(let f=0;f<e;f++){const d=c(f-1,u-1),g=c(f,u-1),v=c(f+1,u-1),p=c(f-1,u),m=c(f+1,u),_=c(f-1,u+1),x=c(f,u+1),y=c(f+1,u+1),T=v+2*m+y-(d+2*p+_),A=_+2*x+y-(d+2*g+v);let w=-T*t,C=-A*t,S=1;const M=Math.hypot(w,C,S)||1;w/=M,C/=M,S/=M;const P=(u*e+f)*4;l.data[P]=Math.round((w*.5+.5)*255),l.data[P+1]=Math.round((C*.5+.5)*255),l.data[P+2]=Math.round((S*.5+.5)*255),l.data[P+3]=255}a.putImageData(l,0,0);const h=new sn(o);return h.wrapS=Ln,h.wrapT=Ln,h.needsUpdate=!0,h}function Mc(r,t=.65){const e=r.width,n=r.height,i=r.getContext("2d").getImageData(0,0,e,n).data,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d"),a=o.createImageData(e,n);for(let c=0;c<i.length;c+=4){const h=i[c]/255,u=Math.max(.28,Math.min(1,1-(1-h)*t)),f=Math.round(u*255);a.data[c]=f,a.data[c+1]=f,a.data[c+2]=f,a.data[c+3]=255}o.putImageData(a,0,0);const l=new sn(s);return l.wrapS=Ln,l.wrapT=Ln,l.needsUpdate=!0,l}function be(r,t){const e=document.createElement("canvas");e.width=r,e.height=t;const n=e.getContext("2d");return[e,n]}function en(r,t=1,e=1,n=!0){const i=new sn(r);return i.wrapS=Ln,i.wrapT=Ln,i.repeat.set(t,e),n&&(i.colorSpace=Se),i.needsUpdate=!0,i}function Xg(){const r=Is(4042),[t,e]=be(512,512),n=e.createLinearGradient(0,0,512,0);n.addColorStop(0,"#44592c"),n.addColorStop(.11,"#5a6330"),n.addColorStop(.22,"#8b5733"),n.addColorStop(.32,"#9c6239"),n.addColorStop(.5,"#7c5332"),n.addColorStop(.68,"#9d6238"),n.addColorStop(.78,"#875530"),n.addColorStop(.89,"#566130"),n.addColorStop(1,"#405629"),e.fillStyle=n,e.fillRect(0,0,512,512),e.fillStyle="rgba(72, 92, 42, 0.25)",e.fillRect(228,0,56,512);for(let K=0;K<4800;K++){const j=r()*512,Mt=r()*512;if(j<85||j>427)e.fillStyle=r()>.5?"rgba(65,102,38,0.45)":"rgba(92,124,48,0.38)",e.fillRect(j,Mt,2+r()*5,2+r()*6);else{const qt=r()>.55;e.fillStyle=qt?"rgba(64,34,18,0.28)":"rgba(176,120,76,0.24)";const F=1+r()*3.5;e.beginPath(),e.arc(j,Mt,F,0,Math.PI*2),e.fill()}}for(let K=0;K<12;K++){const j=(r()>.5?160:352)+(r()-.5)*28,Mt=r()*512,bt=e.createRadialGradient(j,Mt,2,j,Mt,26+r()*20);bt.addColorStop(0,"rgba(110, 96, 82, 0.48)"),bt.addColorStop(1,"rgba(110, 96, 82, 0)"),e.fillStyle=bt,e.beginPath(),e.ellipse(j,Mt,16+r()*14,30+r()*28,0,0,Math.PI*2),e.fill()}const i=en(t,1,1),[s,o]=be(512,512);o.fillStyle="#36383b",o.fillRect(0,0,512,512),o.fillStyle="#7e5235",o.fillRect(0,0,26,512),o.fillRect(486,0,26,512);for(let K=0;K<5e3;K++){const j=r()*512,Mt=r()*512,bt=40+Math.floor(r()*34);o.fillStyle=`rgba(${bt},${bt},${bt+3},0.35)`,o.fillRect(j,Mt,2,2)}o.fillStyle="rgba(235, 232, 222, 0.78)",o.fillRect(36,0,8,512),o.fillRect(468,0,8,512),o.fillStyle="rgba(240, 198, 72, 0.85)";for(let K=16;K<512;K+=110)o.fillRect(251,K,10,56);const a=en(s,1,1),[l,c]=be(512,512);c.fillStyle="#474a4f",c.fillRect(0,0,512,512),c.fillStyle="#cdb78c",c.fillRect(0,0,32,512),c.fillRect(480,0,32,512);for(let K=0;K<4e3;K++){const j=r()*512,Mt=r()*512,bt=j<68||j>444;c.fillStyle=bt?"rgba(218,196,150,0.32)":"rgba(92,96,102,0.28)",c.fillRect(j,Mt,2,3)}c.fillStyle="rgba(245,245,242,0.85)",c.fillRect(42,0,9,512),c.fillRect(461,0,9,512);for(let K=20;K<512;K+=120)c.fillRect(251,K,9,60);const h=en(l,1,1),[u,f]=be(256,256);f.fillStyle="#808080",f.fillRect(0,0,256,256);for(let K=0;K<3e3;K++){const j=90+Math.floor(r()*80);f.fillStyle=`rgb(${j},${j},${j})`,f.fillRect(r()*256,r()*256,2,2)}const d=en(u,1,1,!1),[g,v]=be(256,256);v.fillStyle="#2d5924",v.fillRect(0,0,256,256);for(let K=0;K<2e3;K++){const j=88+Math.floor(r()*72),Mt=42+Math.floor(r()*44),bt=22+Math.floor(r()*24);v.fillStyle=`rgba(${Mt},${j},${bt},0.65)`,v.beginPath(),v.ellipse(r()*256,r()*256,2+r()*4,1+r()*2.5,r()*Math.PI,0,Math.PI*2),v.fill()}const p=en(g,2,2),m=ys(g,1.8),[_,x]=be(128,256);x.fillStyle="#5a4a3a",x.fillRect(0,0,128,256);for(let K=0;K<256;K+=10)x.fillStyle=K%20===0?"rgba(40,30,22,0.45)":"rgba(130,115,98,0.28)",x.fillRect(0,K,128,4);for(let K=0;K<400;K++)x.fillStyle=r()>.5?"rgba(72,82,58,0.2)":"rgba(35,28,20,0.25)",x.fillRect(r()*128,r()*256,2,8);const y=en(_,1,4),T=ys(_,2.5),[A,w]=be(128,256);w.clearRect(0,0,128,256),w.strokeStyle="#58782d",w.lineWidth=6,w.beginPath(),w.moveTo(64,256),w.lineTo(64,8),w.stroke();for(let K=18;K<248;K+=9){const j=Math.sin(K/256*Math.PI)*56+6;w.strokeStyle=K%18===0?"#3e6e24":"#4f822b",w.lineWidth=4,w.beginPath(),w.moveTo(64,K),w.lineTo(64-j,K-14),w.moveTo(64,K),w.lineTo(64+j,K-14),w.stroke()}const C=new sn(A);C.colorSpace=Se;const[S,M]=be(256,256);M.fillStyle="#9c4228",M.fillRect(0,0,256,256);for(let K=0;K<256;K+=24){M.fillStyle="rgba(52,18,8,0.4)",M.fillRect(0,K,256,4);for(let j=0;j<256;j+=24){const Mt=140+Math.floor(r()*38);M.fillStyle=`rgba(${Mt}, ${58+Math.floor(r()*20)}, 32, 0.55)`,M.fillRect(j+2,K+4,20,18)}}const P=en(S,2,2),[U,B]=be(128,128),H=B.createRadialGradient(64,64,2,64,64,62);H.addColorStop(0,"rgba(255,255,240,1)"),H.addColorStop(.3,"rgba(255,180,70,0.8)"),H.addColorStop(.7,"rgba(255,110,20,0.22)"),H.addColorStop(1,"rgba(255,90,0,0)"),B.fillStyle=H,B.fillRect(0,0,128,128);const k=new sn(U);k.colorSpace=Se;const[L,D]=be(128,128),V=D.createRadialGradient(64,64,6,64,64,60);V.addColorStop(0,"rgba(220,224,228,0.55)"),V.addColorStop(.6,"rgba(180,186,192,0.2)"),V.addColorStop(1,"rgba(180,186,192,0)"),D.fillStyle=V,D.fillRect(0,0,128,128);const et=new sn(L),[it,at]=be(1024,384);at.fillStyle="#f2e4c4",at.fillRect(0,0,1024,384),at.fillStyle="#b91c1c",at.fillRect(0,204,1024,180),at.fillStyle="#f59e0b",at.fillRect(0,192,1024,16),at.fillStyle="#7f1d1d",at.fillRect(0,336,1024,48),at.fillStyle="#1b2730";for(let K=0;K<6;K++)at.fillRect(48+K*154,48,128,118),at.fillStyle="rgba(140,185,210,0.16)",at.fillRect(54+K*154,54,42,106),at.fillStyle="#1b2730";at.fillStyle="#fff5df",at.font="bold 46px Rajdhani, Arial, sans-serif",at.fillText("K.S.R.T.C  •  SUPER FAST",250,274),at.fillStyle="#fde68a",at.font="bold 24px Inter, Arial, sans-serif",at.fillText("MUNNAR  ⇄  KOCHI  ⇄  KOVALAM",300,314);const Dt=new sn(it);Dt.colorSpace=Se;const[Yt,$]=be(512,512),ot=$.createLinearGradient(0,0,512,0);ot.addColorStop(0,"#c8c8c8"),ot.addColorStop(.18,"#a0a0a0"),ot.addColorStop(.31,"#2a2a2a"),ot.addColorStop(.5,"#b8b8b8"),ot.addColorStop(.69,"#2a2a2a"),ot.addColorStop(.82,"#a0a0a0"),ot.addColorStop(1,"#c8c8c8"),$.fillStyle=ot,$.fillRect(0,0,512,512);for(let K=0;K<4200;K++){const j=r()*512,Mt=r()*512,bt=135+Math.floor(r()*115);$.fillStyle=`rgba(${bt},${bt},${bt},0.48)`;const qt=1.5+r()*4.5;$.beginPath(),$.arc(j,Mt,qt,0,Math.PI*2),$.fill()}const vt=en(Yt,1,1,!1),[lt,Et]=be(512,512);Et.fillStyle="#8a8a8a",Et.fillRect(0,0,512,512);for(let K=0;K<5200;K++){const j=60+Math.floor(r()*145);Et.fillStyle=`rgba(${j},${j},${j},0.42)`,Et.fillRect(r()*512,r()*512,2+r()*3,2+r()*3)}const $t=en(lt,1,1,!1),[It,ue]=be(256,256);ue.fillStyle="#383838",ue.fillRect(0,0,256,256);for(let K=0;K<256;K+=24)for(let j=0;j<256;j+=24){const Mt=ue.createLinearGradient(j,K,j+24,K);Mt.addColorStop(0,"#2a2a2a"),Mt.addColorStop(.5,"#f0f0f0"),Mt.addColorStop(1,"#2a2a2a"),ue.fillStyle=Mt,ue.fillRect(j+1,K+3,22,18)}const fe=en(It,2,2,!1),Gt=ys(Yt,3.2),N=ys(lt,2),ze=ys(It,3);ze.repeat.set(2,2);const Wt=Mc(Yt,.7),Ht=Mc(It,.65);Ht.repeat.set(2,2);const[Ct,ce]=be(512,512),Tt=ce.createImageData(512,512);for(let K=0;K<512;K++)for(let j=0;j<512;j++){const Mt=j/512,bt=K/512,qt=yc(Mt,bt,6,4,707),F=Math.exp(-Math.pow((Mt-.31)/.055,2)),ht=Math.exp(-Math.pow((Mt-.69)/.055,2)),Y=Math.max(F,ht)*(qt>.48?.68:.15),Q=Math.max(.18,Math.min(.96,.88-Y+(qt-.5)*.14)),ft=Math.round(Q*255),ut=(K*512+j)*4;Tt.data[ut]=ft,Tt.data[ut+1]=ft,Tt.data[ut+2]=ft,Tt.data[ut+3]=255}ce.putImageData(Tt,0,0);const I=en(Ct,1,1,!1),[b,G]=be(512,512),tt=G.createImageData(512,512);for(let K=0;K<512;K++)for(let j=0;j<512;j++){const Mt=j/512,bt=K/512,qt=yc(Mt,bt,8,3,808),F=1-Math.abs(Mt-.5)*2,ht=Math.max(.35,Math.min(.85,.72-F*.18+(qt-.5)*.12)),Y=Math.round(ht*255),Q=(K*512+j)*4;tt.data[Q]=Y,tt.data[Q+1]=Y,tt.data[Q+2]=Y,tt.data[Q+3]=255}G.putImageData(tt,0,0);const nt=en(b,1,1,!1),[J,At]=be(128,128),ct=At.createRadialGradient(64,64,8,64,64,60);ct.addColorStop(0,"rgba(0,0,0,0.62)"),ct.addColorStop(.55,"rgba(0,0,0,0.28)"),ct.addColorStop(1,"rgba(0,0,0,0)"),At.fillStyle=ct,At.fillRect(0,0,128,128);const xt=new sn(J),[Xt,st]=be(64,128),_t=st.createLinearGradient(0,128,0,0);_t.addColorStop(0,"#2d4c1e"),_t.addColorStop(.5,"#476b2c"),_t.addColorStop(1,"#6b8e23"),st.fillStyle=_t,st.beginPath(),st.moveTo(32,128),st.quadraticCurveTo(0,64,32,0),st.quadraticCurveTo(64,64,32,128),st.fill();const Lt=new sn(Xt);return Lt.colorSpace=Se,{lateriteRoad:i,asphaltRoad:a,coastalRoad:h,teaFoliage:p,bark:y,palmFrond:C,terracottaRoof:P,glowSprite:k,smokeSprite:et,busLivery:Dt,roadBump:d,lateriteHeight:vt,asphaltHeight:$t,terracottaHeight:fe,lateriteNormal:Gt,asphaltNormal:N,terracottaNormal:ze,barkNormal:T,teaFoliageNormal:m,lateriteRoughness:I,asphaltRoughness:nt,lateriteAO:Wt,terracottaAO:Ht,contactShadow:xt,grassBlade:Lt}}function qg(r){const[t,e]=be(256,80);e.fillStyle="#f4f4f0",e.fillRect(0,0,256,80),e.strokeStyle="#1a1a1a",e.lineWidth=6,e.strokeRect(4,4,248,72),e.fillStyle="#111827",e.font="bold 34px Inter, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(r,128,42);const n=new sn(t);return n.colorSpace=Se,n}class Yg{constructor(t,e){this.renderer=t,this.scene=e,this.pmrem=new wa(t),this.pmrem.compileEquirectangularShader(),this.envScene=new eh,this.mat=new xe({side:Fe,uniforms:{uZenith:{value:new q("#6f96b3")},uHorizon:{value:new q("#f7d09e")},uGroundBounce:{value:new q("#4a5c30")},uSunColor:{value:new q("#ffc97f")},uSunDir:{value:new R(-.6,.25,-.7).normalize()}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uZenith;
        uniform vec3 uHorizon;
        uniform vec3 uGroundBounce;
        uniform vec3 uSunColor;
        uniform vec3 uSunDir;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          vec3 col;
          if (d.y >= 0.0) {
            col = mix(uHorizon, uZenith, pow(d.y, 0.55));
            float sun = max(dot(d, normalize(uSunDir)), 0.0);
            col += uSunColor * pow(sun, 18.0) * 1.15;
            col += uSunColor * smoothstep(0.992, 0.999, sun) * 2.2;
          } else {
            // Lush Kerala green/laterite bounced ground light for undersides of chrome/vehicles!
            col = mix(uHorizon * 0.72, uGroundBounce, pow(-d.y, 0.45));
          }
          gl_FragColor = vec4(col, 1.0);
        }
      `});const n=new Z(new xi(20,24,14),this.mat);this.envScene.add(n)}pmrem;envScene;mat;currentRT=null;lastSignature="";update(t,e,n,i,s,o,a=!1){const l=`${Math.round(t.r*20)}_${Math.round(e.r*20)}_${Math.round(s.y*12)}_${Math.round(o*10)}`;if(!a&&l===this.lastSignature)return;this.lastSignature=l,this.mat.uniforms.uZenith.value.copy(t),this.mat.uniforms.uHorizon.value.copy(e),this.mat.uniforms.uGroundBounce.value.copy(n),this.mat.uniforms.uSunColor.value.copy(i),this.mat.uniforms.uSunDir.value.copy(s);const c=this.pmrem.fromScene(this.envScene,.04);this.currentRT&&this.currentRT.dispose(),this.currentRT=c,this.scene.environment=c.texture,this.scene.environmentIntensity=o}dispose(){this.currentRT?.dispose(),this.pmrem.dispose()}}const ai=[{hour:0,zenith:new q("#132445"),horizon:new q("#273e62"),fog:new q("#22344f"),sunColor:new q("#b0ceff"),sunIntensity:.78,hemiSky:new q("#5a79ad"),hemiGround:new q("#263628"),hemiIntensity:.95,exposure:1.12,nightFactor:1},{hour:5.5,zenith:new q("#1b2e52"),horizon:new q("#d9845d"),fog:new q("#9a7364"),sunColor:new q("#ffaa75"),sunIntensity:1.15,hemiSky:new q("#9b8cb0"),hemiGround:new q("#2f3023"),hemiIntensity:.72,exposure:1.02,nightFactor:.55},{hour:7.5,zenith:new q("#4a86c8"),horizon:new q("#efd3ae"),fog:new q("#c8c9b8"),sunColor:new q("#ffe2b5"),sunIntensity:2.1,hemiSky:new q("#b6d6f0"),hemiGround:new q("#465934"),hemiIntensity:.95,exposure:1.08,nightFactor:.08},{hour:12.5,zenith:new q("#3478c6"),horizon:new q("#cfe1ef"),fog:new q("#c4d8e2"),sunColor:new q("#fff6e5"),sunIntensity:2.65,hemiSky:new q("#c7e4ff"),hemiGround:new q("#4b6333"),hemiIntensity:1.08,exposure:1.1,nightFactor:0},{hour:16.5,zenith:new q("#4a7eb2"),horizon:new q("#edd1a0"),fog:new q("#cfc6ab"),sunColor:new q("#ffd392"),sunIntensity:2.35,hemiSky:new q("#d8cfbf"),hemiGround:new q("#4a542f"),hemiIntensity:.92,exposure:1.1,nightFactor:.12},{hour:17.7,zenith:new q("#6f96b3"),horizon:new q("#f7d09e"),fog:new q("#d2c5a6"),sunColor:new q("#ffc97f"),sunIntensity:2.85,hemiSky:new q("#ece0c5"),hemiGround:new q("#536336"),hemiIntensity:1.25,exposure:1.2,nightFactor:.3},{hour:19,zenith:new q("#293d68"),horizon:new q("#de825e"),fog:new q("#7c686e"),sunColor:new q("#ffaa70"),sunIntensity:1.35,hemiSky:new q("#8089b4"),hemiGround:new q("#343c2d"),hemiIntensity:1.05,exposure:1.14,nightFactor:.72},{hour:21,zenith:new q("#132445"),horizon:new q("#273e62"),fog:new q("#22344f"),sunColor:new q("#b0ceff"),sunIntensity:.78,hemiSky:new q("#5a79ad"),hemiGround:new q("#263628"),hemiIntensity:.95,exposure:1.12,nightFactor:1},{hour:24,zenith:new q("#132445"),horizon:new q("#273e62"),fog:new q("#22344f"),sunColor:new q("#b0ceff"),sunIntensity:.78,hemiSky:new q("#5a79ad"),hemiGround:new q("#263628"),hemiIntensity:.95,exposure:1.12,nightFactor:1}];class $g{constructor(t,e){this.scene=t,this.renderer=e,this.fog=new za("#c8bc9e",this.baseFogDensity),this.scene.fog=this.fog,this.hemiLight=new Dd("#dfd0b0","#3f4a28",.9),this.scene.add(this.hemiLight),this.sunLight=new Od("#ffc478",2.4),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048);const n=90;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=280,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.04,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.skyUniforms={uZenith:{value:new q("#6b8fa8")},uHorizon:{value:new q("#f2c896")},uSunColor:{value:new q("#ffda96")},uSunDir:{value:new R(-.6,.25,-.75).normalize()},uNight:{value:.35},uTime:{value:0}};const i=new xe({side:Fe,depthWrite:!1,fog:!1,uniforms:this.skyUniforms,vertexShader:`
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uZenith;
        uniform vec3 uHorizon;
        uniform vec3 uSunColor;
        uniform vec3 uSunDir;
        uniform float uNight;
        uniform float uTime;
        varying vec3 vWorldDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * vnoise(p);
            p *= 2.04;
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uZenith, pow(h, 0.55));

          // Sun halo & crisp disc
          float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sunAmt, 10.0) * (0.55 - 0.32 * uNight);
          col += uSunColor * smoothstep(0.9975, 0.9994, sunAmt) * (1.2 - 0.65 * uNight);

          // Layered misty Kerala monsoon clouds
          if (dir.y > 0.02) {
            vec2 uv = dir.xz / (dir.y + 0.18) * 1.15 + vec2(uTime * 0.008, uTime * 0.003);
            float c = fbm(uv);
            float cloudMask = smoothstep(0.46, 0.78, c) * smoothstep(0.02, 0.24, dir.y);
            vec3 cloudCol = mix(uHorizon * 1.1, vec3(1.0, 0.96, 0.9), 0.45 - 0.3 * uNight);
            cloudCol += uSunColor * pow(sunAmt, 4.0) * 0.35;
            col = mix(col, cloudCol, cloudMask * 0.55);
          }

          // Subtle lower horizon blend
          if (dir.y < 0.0) {
            col = mix(uHorizon, uHorizon * 0.55, clamp(-dir.y * 5.0, 0.0, 1.0));
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `});this.skyMesh=new Z(new xi(780,32,20),i),this.scene.add(this.skyMesh);const s=700,o=new Float32Array(s*3);for(let c=0;c<s;c++){const h=Math.random()*Math.PI*2,u=Math.acos(Math.random()*.85+.15),f=680;o[c*3]=f*Math.sin(u)*Math.cos(h),o[c*3+1]=f*Math.cos(u),o[c*3+2]=f*Math.sin(u)*Math.sin(h)}const a=new de;a.setAttribute("position",new Ae(o,3));const l=new Ir({color:15134463,size:2.2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1});this.stars=new ba(a,l),this.scene.add(this.stars),this.hdriEnv=new Yg(this.renderer,this.scene),this.applyLighting(new R(0,10,0))}timeOfDay=17.45;timeScale=.008;nightFactor=.25;paused=!1;sunLight;hemiLight;fog;skyMesh;skyUniforms;stars;baseFogDensity=.0024;fogDensityMult=1;hdriEnv;tmpZenith=new q;tmpHorizon=new q;tmpFog=new q;tmpSunCol=new q;tmpHemiSky=new q;tmpHemiGround=new q;sunDir=new R;lightReceivers=[];getSunDirection(){return this.sunDir}registerNightLightListener(t){this.lightReceivers.push(t)}setFogDensityMultiplier(t){this.fogDensityMult=t}setTime(t){this.timeOfDay=(t%24+24)%24}cyclePresetTime(){const t=[{h:6,label:"Dawn (06:00)"},{h:12.5,label:"Noon (12:30)"},{h:17.7,label:"Golden Dusk (17:42)"},{h:21.5,label:"Starry Night (21:30)"}],e=t.find(n=>n.h>this.timeOfDay+.6)??t[0];return this.timeOfDay=e.h,e.label}getPhase(){const t=this.timeOfDay;return t>=5&&t<7.5?"Dawn":t>=7.5&&t<16.8?"Day":t>=16.8&&t<19.3?"Dusk":"Night"}getFormattedTime(){const t=Math.floor(this.timeOfDay),e=Math.floor((this.timeOfDay-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}update(t,e,n){this.paused||(this.timeOfDay=(this.timeOfDay+t*this.timeScale)%24),this.skyUniforms.uTime.value=e,this.skyMesh.position.set(n.x,0,n.z),this.stars.position.set(n.x,0,n.z),this.applyLighting(n)}applyLighting(t){const e=this.timeOfDay;let n=ai[0],i=ai[1];for(let d=0;d<ai.length-1;d++)if(e>=ai[d].hour&&e<=ai[d+1].hour){n=ai[d],i=ai[d+1];break}const s=Math.max(1e-4,i.hour-n.hour),o=ae((e-n.hour)/s,0,1);this.tmpZenith.copy(n.zenith).lerp(i.zenith,o),this.tmpHorizon.copy(n.horizon).lerp(i.horizon,o),this.tmpFog.copy(n.fog).lerp(i.fog,o),this.tmpSunCol.copy(n.sunColor).lerp(i.sunColor,o),this.tmpHemiSky.copy(n.hemiSky).lerp(i.hemiSky,o),this.tmpHemiGround.copy(n.hemiGround).lerp(i.hemiGround,o),this.nightFactor=_e(n.nightFactor,i.nightFactor,o);const a=(e-6)/12*Math.PI;e>=5.2&&e<=19.2?this.sunDir.set(Math.cos(a)*.85,Math.max(.14,Math.sin(a)*.9),-.55).normalize():this.sunDir.set(-.4,.55,.65).normalize(),this.skyUniforms.uZenith.value.copy(this.tmpZenith),this.skyUniforms.uHorizon.value.copy(this.tmpHorizon),this.skyUniforms.uSunColor.value.copy(this.tmpSunCol),this.skyUniforms.uSunDir.value.copy(this.sunDir),this.skyUniforms.uNight.value=this.nightFactor,this.fog.color.copy(this.tmpFog),this.fog.density=this.baseFogDensity*this.fogDensityMult*(1+this.nightFactor*.28);const c=1.5,h=Math.round(t.x/c)*c,u=Math.round(t.z/c)*c;this.sunLight.color.copy(this.tmpSunCol),this.sunLight.intensity=_e(n.sunIntensity,i.sunIntensity,o),this.sunLight.position.set(h+this.sunDir.x*115,t.y+this.sunDir.y*115,u+this.sunDir.z*115),this.sunLight.target.position.set(h,t.y,u),this.hemiLight.color.copy(this.tmpHemiSky),this.hemiLight.groundColor.copy(this.tmpHemiGround),this.hemiLight.intensity=_e(n.hemiIntensity,i.hemiIntensity,o),this.hdriEnv.update(this.tmpZenith,this.tmpHorizon,this.tmpHemiGround,this.tmpSunCol,this.sunDir,.58+(1-this.nightFactor)*.42),this.renderer.toneMappingExposure=_e(n.exposure,i.exposure,o);const f=this.stars.material;f.opacity=ae((this.nightFactor-.45)*1.8,0,.95);for(const d of this.lightReceivers)d(this.nightFactor)}}const _h={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class os{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Kg=new qa(-1,1,1,-1,0,1);class Zg extends de{constructor(){super(),this.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ft([0,2,0,0,2,0],2))}}const Jg=new Zg;class Za{constructor(t){this._mesh=new Z(Jg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Kg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class xh extends os{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof xe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=es.clone(t.uniforms),this.material=new xe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Za(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Sc extends os{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class jg extends os{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Qg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new pt);this._width=n.width,this._height=n.height,e=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xh(_h),this.copyPass.material.blending=Pn,this.clock=new kd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sc!==void 0&&(o instanceof Sc?n=!0:o instanceof jg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class tv extends os{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new q}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const ev={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ns extends os{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new pt(t.x,t.y):new pt(256,256),this.clearColor=new q(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new an(s,o,{type:yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new an(s,o,{type:yn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new an(s,o,{type:yn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=ev;this.highPassUniforms=es.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new pt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=_h;this.copyUniforms=es.clone(h.uniforms),this.blendMaterial=new xe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Kn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new q,this.oldClearAlpha=1,this.basic=new Zn,this.fsQuad=new Za(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new pt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ns.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ns.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new xe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new pt(.5,.5)},direction:{value:new pt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new xe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ns.BlurDirectionX=new pt(1,0);ns.BlurDirectionY=new pt(0,1);const nv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class iv extends os{constructor(){super();const t=nv;this.uniforms=es.clone(t.uniforms),this.material=new bd({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Za(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Zt.getTransfer(this._outputColorSpace)===ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Rc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Pc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ic?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ca?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Uc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Lc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ta={low:{id:"low",label:"LOW",targetFps:30,pixelRatioCap:1,shadowMapSize:512,shadowsEnabled:!1,drawDistance:360,fogDensityMult:1.45,foliageDensity:.38,anisotropy:1,postProcessing:!1,bloomStrength:0,waterReflections:!1,particleDensity:.3,pomSteps:0},medium:{id:"medium",label:"MEDIUM",targetFps:60,pixelRatioCap:1.25,shadowMapSize:1024,shadowsEnabled:!0,drawDistance:520,fogDensityMult:1.18,foliageDensity:.65,anisotropy:4,postProcessing:!1,bloomStrength:0,waterReflections:!1,particleDensity:.6,pomSteps:6},high:{id:"high",label:"HIGH",targetFps:60,pixelRatioCap:1.65,shadowMapSize:2048,shadowsEnabled:!0,drawDistance:720,fogDensityMult:1,foliageDensity:.85,anisotropy:8,postProcessing:!0,bloomStrength:.22,waterReflections:!0,particleDensity:.85,pomSteps:12},ultra:{id:"ultra",label:"ULTRA",targetFps:60,pixelRatioCap:2,shadowMapSize:2048,shadowsEnabled:!0,drawDistance:960,fogDensityMult:.88,foliageDensity:1,anisotropy:16,postProcessing:!0,bloomStrength:.32,waterReflections:!0,particleDensity:1,pomSteps:20}},yr=["low","medium","high","ultra"],yh=[];function bc(r){for(const t of yh)t.uPomSteps.value=r}function Mr(r){const t=new gt({map:r.map,normalMap:r.normalMap??null,normalScale:new pt(r.normalScale??1.15,r.normalScale??1.15),roughnessMap:r.roughnessMap??null,aoMap:r.aoMap??null,aoMapIntensity:r.aoMapIntensity??.65,color:r.color??16777215,roughness:r.roughness??.88,metalness:r.metalness??.04,polygonOffset:r.polygonOffset??!1,polygonOffsetFactor:r.polygonOffsetFactor??0,polygonOffsetUnits:r.polygonOffsetUnits??0}),e={uPomSteps:{value:12},uPomScale:{value:r.heightScale??.048}};return yh.push(e),t.onBeforeCompile=n=>{n.uniforms.uHeightMap={value:r.heightMap},n.uniforms.uPomScale=e.uPomScale,n.uniforms.uPomSteps=e.uPomSteps,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
        varying vec2 vPomUv;
        varying vec3 vPomViewPos;
        varying vec3 vPomViewNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPomUv = uv;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
        vPomViewNormal = normalize( transformedNormal );`).replace("#include <project_vertex>",`#include <project_vertex>
        vPomViewPos = -mvPosition.xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uHeightMap;
        uniform float uPomScale;
        uniform float uPomSteps;
        varying vec2 vPomUv;
        varying vec3 vPomViewPos;
        varying vec3 vPomViewNormal;

        // Screen-space cotangent frame for tangent-free Parallax Occlusion Mapping
        mat3 computeCotangentFrame(vec3 N, vec3 p, vec2 uv) {
          vec3 dp1 = dFdx(p);
          vec3 dp2 = dFdy(p);
          vec2 duv1 = dFdx(uv);
          vec2 duv2 = dFdy(uv);
          vec3 dp2perp = cross(dp2, N);
          vec3 dp1perp = cross(N, dp1);
          vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
          vec3 B = dp2perp * duv1.y + dp1perp * duv2.y;
          float invmax = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-6);
          return mat3(T * invmax, B * invmax, N);
        }

        vec2 applyParallaxOcclusion(vec2 uv, vec3 viewDir, vec3 N) {
          float dist = length(vPomViewPos);
          // Fade POM gracefully at far distances to stay crisp and ultra-fast
          float fade = 1.0 - smoothstep(42.0, 120.0, dist);
          if (uPomSteps < 1.0 || fade <= 0.01) return uv;

          mat3 TBN = computeCotangentFrame(N, -vPomViewPos, uv);
          vec3 vt = normalize(transpose(TBN) * viewDir);
          float scale = uPomScale * fade;
          vec2 p = vt.xy / (max(abs(vt.z), 0.28)) * scale;

          float layerCount = uPomSteps;
          float layerDepth = 1.0 / layerCount;
          float currentLayerDepth = 0.0;
          vec2 deltaUv = p * layerDepth;

          vec2 currUv = uv;
          float currHeight = 1.0 - texture2D(uHeightMap, currUv).r;

          for (int i = 0; i < 24; i++) {
            if (float(i) >= layerCount || currentLayerDepth >= currHeight) break;
            currUv -= deltaUv;
            currHeight = 1.0 - texture2D(uHeightMap, currUv).r;
            currentLayerDepth += layerDepth;
          }

          // Linear interpolation refinement between last two depth layers
          vec2 prevUv = currUv + deltaUv;
          float afterDepth = currHeight - currentLayerDepth;
          float beforeDepth = (1.0 - texture2D(uHeightMap, prevUv).r) - currentLayerDepth + layerDepth;
          float denom = afterDepth - beforeDepth;
          float weight = abs(denom) > 0.0001 ? clamp(afterDepth / denom, 0.0, 1.0) : 0.0;
          return mix(currUv, prevUv, weight);
        }`).replace("#include <map_fragment>",`vec3 _pomN = normalize(vPomViewNormal);
        vec3 _pomV = normalize(vPomViewPos);
        vec2 _pomUvFinal = applyParallaxOcclusion(vPomUv, _pomV, _pomN);
        #ifdef USE_MAP
          vec4 sampledDiffuseColor = texture2D(map, _pomUvFinal);
          // Subtle cavity ambient occlusion darkening inside deep muddy ruts/crevices
          float _pomH = texture2D(uHeightMap, _pomUvFinal).r;
          sampledDiffuseColor.rgb *= mix(0.74, 1.1, _pomH);
          diffuseColor *= sampledDiffuseColor;
        #endif`)},t.customProgramCacheKey=()=>`kerala-pom-v2-${r.heightScale??.048}`,t}const sv={uniforms:{tDiffuse:{value:null},uMotionBlur:{value:0},uTintWarmth:{value:.14},uSaturation:{value:1.16},uContrast:{value:1.07},uVignette:{value:.24},uShadowTint:{value:new q("#1a2a30")},uHighlightTint:{value:new q("#fff2d6")}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uMotionBlur;
    uniform float uTintWarmth;
    uniform float uSaturation;
    uniform float uContrast;
    uniform float uVignette;
    uniform vec3 uShadowTint;
    uniform vec3 uHighlightTint;
    varying vec2 vUv;

    void main() {
      vec2 center = vec2(0.5, 0.5);
      vec2 dir = vUv - center;
      vec3 col = vec3(0.0);

      // 1. Speed-responsive radial Motion Blur (cheap 6-tap directional sample)
      if (uMotionBlur > 0.001) {
        float dist = length(dir);
        vec2 stepUv = dir * uMotionBlur * smoothstep(0.14, 0.72, dist);
        for (int i = 0; i < 6; i++) {
          float f = float(i) / 5.0;
          col += texture2D(tDiffuse, vUv - stepUv * f).rgb;
        }
        col /= 6.0;
      } else {
        col = texture2D(tDiffuse, vUv).rgb;
      }

      // 2. Filmic Split-Tone Color Grading (shadow teal-slate + warm golden-hour highlights)
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(col, col * mix(vec3(1.0), uShadowTint * 2.2, 0.16), 1.0 - smoothstep(0.0, 0.45, luma));
      col = mix(col, col * uHighlightTint, smoothstep(0.45, 1.0, luma) * (0.28 + uTintWarmth * 0.45));

      // Warm / cool shift
      col.r *= 1.0 + uTintWarmth * 0.08;
      col.b *= 1.0 - uTintWarmth * 0.08;

      // Contrast pivot around mid-grey & gentle vibrance/saturation
      col = (col - 0.5) * uContrast + 0.5;
      float newLuma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(newLuma), col, uSaturation);

      // 3. Soft cinematic edge vignette
      float r = length(dir * vec2(1.0, 0.9));
      float vig = 1.0 - smoothstep(0.44, 0.96, r) * uVignette;
      col *= vig;

      gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
    }
  `};function rv(){return new xh(sv)}class ov{constructor(t,e,n,i,s){this.renderer=t,this.scene=e,this.camera=n,this.dayNight=i,this.onTierChange=s;const o=window.matchMedia?.("(pointer: coarse)").matches;this.currentTier=o?"medium":"high",this.setupComposer(),bc(this.getPreset().pomSteps)}currentTier="high";composer=null;bloomPass=null;gradePass=null;foliageCallbacks=[];waterReflectCallbacks=[];particleDensityCallbacks=[];textureRegistry=[];onTierChange;setupComposer(){const t=new pt;this.renderer.getSize(t),this.composer=new Qg(this.renderer);const e=new tv(this.scene,this.camera);this.composer.addPass(e),this.bloomPass=new ns(new pt(Math.max(1,t.x),Math.max(1,t.y)),.15,.4,.6),this.composer.addPass(this.bloomPass),this.gradePass=rv(),this.composer.addPass(this.gradePass),this.composer.addPass(new iv)}registerWaterReflectScaler(t){this.waterReflectCallbacks.push(t),t(this.getPreset().waterReflections)}registerParticleScaler(t){this.particleDensityCallbacks.push(t),t(this.getPreset().particleDensity)}updatePostProcess(t,e,n){if(!this.gradePass)return;const i=Math.max(0,Math.min(1,(t-28)/85));this.gradePass.uniforms.uMotionBlur.value=i*(e?.024:.014),this.gradePass.uniforms.uTintWarmth.value=n>.55?-.18:.16*(1-Math.abs(n-.25)),this.gradePass.uniforms.uSaturation.value=n>.65?1.06:1.16}registerTextures(t){this.textureRegistry.push(...t),this.applyAnisotropy(this.getPreset().anisotropy)}registerFoliageScaler(t){this.foliageCallbacks.push(t),t(this.getPreset().foliageDensity)}getPreset(){return Ta[this.currentTier]}setTier(t){this.currentTier=t;const e=Ta[t],n=Math.min(window.devicePixelRatio||1,e.pixelRatioCap);this.renderer.setPixelRatio(n),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=e.shadowsEnabled,this.dayNight.sunLight.castShadow=e.shadowsEnabled,e.shadowsEnabled&&this.dayNight.sunLight.shadow.mapSize.set(e.shadowMapSize,e.shadowMapSize),this.scene.traverse(i=>{if(i.isMesh){const s=i.material;s&&!Array.isArray(s)&&(s.needsUpdate=!0)}}),this.camera.far=e.drawDistance,this.camera.updateProjectionMatrix(),this.dayNight.setFogDensityMultiplier(e.fogDensityMult),this.applyAnisotropy(e.anisotropy);for(const i of this.foliageCallbacks)i(e.foliageDensity);this.composer&&this.bloomPass&&(this.bloomPass.strength=e.bloomStrength,this.composer.setPixelRatio(n),this.composer.setSize(window.innerWidth,window.innerHeight)),bc(e.pomSteps);for(const i of this.waterReflectCallbacks)i(e.waterReflections);for(const i of this.particleDensityCallbacks)i(e.particleDensity);return this.onTierChange?.(e),e}cycleTier(){const t=yr.indexOf(this.currentTier),e=yr[(t+1)%yr.length];return this.setTier(e)}resize(t,e){const n=this.getPreset(),i=Math.min(window.devicePixelRatio||1,n.pixelRatioCap);this.renderer.setPixelRatio(i),this.renderer.setSize(t,e),this.composer&&(this.composer.setPixelRatio(i),this.composer.setSize(t,e))}render(){this.getPreset().postProcessing&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}applyAnisotropy(t){const e=this.renderer.capabilities.getMaxAnisotropy(),n=Math.max(1,Math.min(e,t));for(const i of this.textureRegistry)i.anisotropy=n,i.needsUpdate=!0}}const Uo="malabar_horizon_save_v1";class av{load(){try{const t=localStorage.getItem(Uo);return t?JSON.parse(t):null}catch{return null}}save(t){try{localStorage.setItem(Uo,JSON.stringify(t))}catch{}}clear(){try{localStorage.removeItem(Uo)}catch{}}}class lv{constructor(t){this.bus=t}currency=5e3;unlockedVehicles=new Set(["commuter_150"]);activeVehicleId="commuter_150";meatCount=1;rationsCount=2;huntsCompleted=0;health=100;armor=75;stamina=90;food=92;MEAT_SELL_PRICE=1400;MEAL_BUY_PRICE=350;getActiveVehicle(){return Wr(this.activeVehicleId)}getCargoCapacity(){return this.getActiveVehicle().cargoCapacity}getCargoUsed(){return this.meatCount}addLoot(t,e){const n=Math.max(0,this.getCargoCapacity()-this.meatCount),i=Math.min(n,t);return this.huntsCompleted+=1,i>0?(this.meatCount+=i,this.bus.emit("notify",{title:`${e} Loot Collected (+${i})`,subtitle:`Cargo: ${this.meatCount}/${this.getCargoCapacity()} • Sell at Village Market (₹${this.MEAT_SELL_PRICE}/ea)`,icon:"boar",duration:4.5})):(this.currency+=400,this.bus.emit("notify",{title:"Cargo Full! Quick Bounty +₹400",subtitle:"Sell meat at Market or upgrade to a Van/Jeep/Bus for more space.",icon:"coin",duration:4.8})),i}sellAllMeat(){if(this.meatCount<=0)return{sold:0,earned:0};const t=this.meatCount,e=t*this.MEAT_SELL_PRICE;return this.meatCount=0,this.currency+=e,this.bus.emit("notify",{title:`Sold ${t} Harvested Meat (+₹${e.toLocaleString("en-IN")})`,subtitle:`Village Market paid top price. New balance: ₹${this.currency.toLocaleString("en-IN")}`,icon:"coin",duration:4.5}),{sold:t,earned:e}}buyMeal(){return this.currency<this.MEAL_BUY_PRICE?!1:(this.currency-=this.MEAL_BUY_PRICE,this.rationsCount+=1,this.food=ae(this.food+28,0,100),this.health=ae(this.health+20,0,100),this.bus.emit("notify",{title:"Fresh Kerala Meal & Chai (+1 Ration)",subtitle:`Hunger restored to ${Math.round(this.food)}%.`,icon:"market",duration:3.5}),!0)}eatRation(){return this.rationsCount<=0?(this.bus.emit("notify",{title:"No Rations Left",subtitle:"Buy food at Village Market or cook hunted meat at a Campfire.",icon:"info",duration:3.5}),!1):(this.rationsCount-=1,this.food=ae(this.food+40,0,100),this.stamina=ae(this.stamina+45,0,100),this.health=ae(this.health+25,0,100),this.bus.emit("notify",{title:"Meal Consumed",subtitle:`Food ${Math.round(this.food)}% • Health ${Math.round(this.health)}%`,icon:"camp",duration:3}),!0)}cookAtCampfire(){return this.meatCount<=0?!1:(this.meatCount-=1,this.rationsCount+=2,this.food=ae(this.food+35,0,100),this.health=ae(this.health+30,0,100),this.bus.emit("notify",{title:"Cooked Fresh Roast at Campfire",subtitle:"Converted 1 raw meat into +2 Kerala camp rations.",icon:"camp",duration:3.8}),!0)}buyOrSelectVehicle(t){const e=Rs.find(n=>n.id===t);return e?this.unlockedVehicles.has(t)?(this.activeVehicleId=t,{ok:!0,purchased:!1,message:`Switched to ${e.name}.`}):this.currency<e.price?{ok:!1,purchased:!1,message:`Need ₹${(e.price-this.currency).toLocaleString("en-IN")} more to unlock ${e.name}.`}:(this.currency-=e.price,this.unlockedVehicles.add(t),this.activeVehicleId=t,this.bus.emit("notify",{title:`UNLOCKED: ${e.name}!`,subtitle:`Delivered with plate ${e.plateNumber} • Cargo cap: ${e.cargoCapacity}`,icon:"garage",duration:5}),{ok:!0,purchased:!0,message:`Unlocked ${e.name}!`}):{ok:!1,purchased:!1,message:"Vehicle not found."}}getNextLockedVehicleHint(){const t=Rs.find(e=>!this.unlockedVehicles.has(e.id));return t?`SHOP (G): ₹${t.price.toLocaleString("en-IN")} to unlock ${t.name}`:"All 5 Kerala vehicles unlocked! Press G to switch."}updateSurvival(t,e){if(this.food=ae(this.food-t*.22,0,100),e)this.stamina=ae(this.stamina-t*16,0,100);else{const n=this.food>25?11:4;this.stamina=ae(this.stamina+t*n,0,100)}this.food<=2&&(this.health=ae(this.health-t*1.2,15,100))}}class cv{constructor(t,e){this.landmarks=t,this.bus=e;for(const n of qe)n.type==="camp"&&this.spots.push({id:n.id,name:n.name,x:n.x,z:n.z,radius:n.radius,portable:!1})}spots=[];deployPortableCamp(t,e,n=!1){const i=this.getNearbyCamp(t,e,9);if(i)return i;this.landmarks.spawnCampSite(t,e);const s={id:`portable_${Date.now()}`,name:n?"Co-op Partner's Camp":"Portable Trail Camp",x:t,z:e,radius:10,portable:!0};return this.spots.push(s),n||this.bus.emit("notify",{title:"Portable Tent Pitched & Campfire Lit!",subtitle:"Press E at camp to Cook, Rest, Advance Time, or Save.",icon:"camp",duration:4.5}),s}getNearbyCamp(t,e,n=0){for(const i of this.spots)if(qi(t,e,i.x,i.z)<i.radius+n)return i;return null}getNearbyLandmark(t,e){for(const n of qe)if(qi(t,e,n.x,n.z)<n.radius+3)return n;return null}}function hi(r){const{minX:t,maxX:e,minZ:n,maxZ:i,radius:s,k:o=24,maxSamples:a=800,seed:l=5050,accept:c}=r,h=e-t,u=i-n;if(h<=0||u<=0||s<=0)return[];const f=Is(l),d=s/Math.SQRT2,g=Math.ceil(h/d),v=Math.ceil(u/d),p=new Int32Array(g*v).fill(-1),m=[],_=[],x=s*s,y=(S,M)=>{const P=Math.floor((S-t)/d),U=Math.floor((M-n)/d);return P<0||P>=g||U<0||U>=v?-1:U*g+P},T=(S,M)=>{if(S<t||S>=e||M<n||M>=i)return!1;const P=Math.floor((S-t)/d),U=Math.floor((M-n)/d),B=Math.max(0,P-2),H=Math.min(g-1,P+2),k=Math.max(0,U-2),L=Math.min(v-1,U+2);for(let D=k;D<=L;D++)for(let V=B;V<=H;V++){const et=p[D*g+V];if(et===-1)continue;const it=m[et],at=it.x-S,Dt=it.z-M;if(at*at+Dt*Dt<x)return!1}return!0},A=t+f()*h,w=n+f()*u;for(m.push({x:A,z:w}),p[y(A,w)]=0,_.push(0);_.length>0&&m.length<a*2;){const S=Math.floor(f()*_.length),M=m[_[S]];let P=!1;for(let U=0;U<o;U++){const B=f()*Math.PI*2,H=s*(1+f()),k=M.x+Math.cos(B)*H,L=M.z+Math.sin(B)*H;if(!T(k,L))continue;const D=m.length;m.push({x:k,z:L});const V=y(k,L);V!==-1&&(p[V]=D),_.push(D),P=!0;break}P||(_[S]=_[_.length-1],_.pop())}const C=[];for(let S=0;S<m.length&&C.length<a;S++){const M=m[S];(!c||c(M.x,M.z))&&C.push(M)}return C}function Ue(r,t,e,n,i,s,o,a,l,c,h,u,f,d,g=d,v,p=0,m=1){const _=new wt(o,a,l,2,2,2),x=_.attributes.position,y=_.attributes.normal,T=new q(f),A=r.length/3;for(let w=0;w<x.count;w++){const C=x.getX(w)+c,S=x.getY(w)+h,M=x.getZ(w)+u;r.push(C,S,M),t.push(y.getX(w),y.getY(w),y.getZ(w)),i.push(T.r,T.g,T.b);let P=0;v==="y"?P=Cs.clamp((S-p)/(m-p||1),0,1):v==="z"&&(P=Cs.clamp((M-p)/(m-p||1),0,1));const U=1-P,B=P;e.push(d,g,0,0),n.push(U,B,0,0)}if(_.index)for(let w=0;w<_.index.count;w++)s.push(A+_.index.getX(w));_.dispose()}function De(r,t,e){const n=[],i=new Oe,s=new gn;for(const[o,a,l]of e)s.set(o,a,l),i.setFromEuler(s),n.push(i.x,i.y,i.z,i.w);return new Ps(`${r}.quaternion`,t,n)}function hv(r){const t=r==="deer",e=t?1.02:.68,n=t?.86:.44,i=t?.68:.66,s=t?.52:.76,o=t?.18:.24,a=t?.48:.46,l=new Ge;l.name="root",l.position.set(0,e,0);const c=new Ge;c.name="spine",c.position.set(0,0,-.15),l.add(c);const h=new Ge;h.name="neck",h.position.set(0,t?.24:.08,t?-.44:-.48),c.add(h);const u=new Ge;u.name="head",u.position.set(0,t?.52:.02,t?-.22:-.28),h.add(u);const f=new Ge;f.name="legFL",f.position.set(-o,-.14,-a),l.add(f);const d=new Ge;d.name="legFR",d.position.set(o,-.14,-a),l.add(d);const g=new Ge;g.name="legRL",g.position.set(-o,-.14,a),l.add(g);const v=new Ge;v.name="legRR",v.position.set(o,-.14,a),l.add(v);const p=new Ge;p.name="tail",p.position.set(0,.12,i),l.add(p);const m=[l,c,h,u,f,d,g,v,p],_=[],x=[],y=[],T=[],A=[],w=[],C=t?"#b47b44":"#3d332c",S=t?"#edd6b6":"#2d2520",M=t?"#f5ead6":"#ebe4d1";if(Ue(_,x,y,T,A,w,s,t?.56:.68,1.38,0,e,0,C,0,1,"z",-.55,.45),t)for(const[vt,lt,Et]of[[-.265,e+.12,-.25],[-.265,e+.16,.18],[.265,e+.12,-.2],[.265,e+.04,.25]])Ue(_,x,y,T,A,w,.03,.09,.11,vt,lt,Et,M,0);else Ue(_,x,y,T,A,w,.64,.22,.68,0,e+.36,-.2,S,1);Ue(_,x,y,T,A,w,t?.24:.48,t?.64:.38,t?.26:.42,0,e+(t?.48:.05),t?-.6:-.64,C,1,2,"y",e+.18,e+.64);const P=e+(t?.78:-.02),U=t?-.8:-.92;Ue(_,x,y,T,A,w,t?.24:.36,t?.22:.28,.42,0,P,U,C,3),t?(Ue(_,x,y,T,A,w,.04,.38,.04,-.11,P+.25,U+.1,"#6c5a46",3),Ue(_,x,y,T,A,w,.04,.38,.04,.11,P+.25,U+.1,"#6c5a46",3)):(Ue(_,x,y,T,A,w,.05,.16,.05,-.15,P-.02,U-.22,M,3),Ue(_,x,y,T,A,w,.05,.16,.05,.15,P-.02,U-.22,M,3));const B=t?.1:.14,H=[[-o,-a,4],[o,-a,5],[-o,a,6],[o,a,7]];for(const[vt,lt,Et]of H)Ue(_,x,y,T,A,w,B,n,B,vt,n*.5,lt,C,Et,0,"y",n*.45,n*1.05);Ue(_,x,y,T,A,w,.12,.22,.1,0,e+.1,i+.06,S,8);const k=new de;k.setAttribute("position",new Ft(_,3)),k.setAttribute("normal",new Ft(x,3)),k.setAttribute("color",new Ft(A,3)),k.setAttribute("skinIndex",new Br(y,4)),k.setAttribute("skinWeight",new Ft(T,4)),k.setIndex(w);const L=new gt({vertexColors:!0,roughness:.88,metalness:0}),D=new ih(k,L);D.castShadow=!0,D.receiveShadow=!0,D.add(l);const V=new Or(m);D.bind(V);const et=new he;et.add(D);const it=new dh(D),at=new Xi("graze",3.4,[De("neck",[0,1.1,2.2,3.4],[[0,0,0],[t?.58:.28,.12,0],[t?.42:.18,-.1,0],[0,0,0]]),De("head",[0,1.1,2.2,3.4],[[0,0,0],[.24,0,0],[.12,.15,0],[0,0,0]]),De("tail",[0,.8,1.7,2.6,3.4],[[0,0,0],[.12,0,.22],[0,0,-.18],[.08,0,.2],[0,0,0]]),new gi("root.position",[0,1.7,3.4],[0,e,0,0,e-.025,0,0,e,0])]),Dt=new Xi("walk",.9,[De("legFL",[0,.225,.45,.675,.9],[[.42,0,0],[0,0,0],[-.42,0,0],[0,0,0],[.42,0,0]]),De("legRR",[0,.225,.45,.675,.9],[[.42,0,0],[0,0,0],[-.42,0,0],[0,0,0],[.42,0,0]]),De("legFR",[0,.225,.45,.675,.9],[[-.42,0,0],[0,0,0],[.42,0,0],[0,0,0],[-.42,0,0]]),De("legRL",[0,.225,.45,.675,.9],[[-.42,0,0],[0,0,0],[.42,0,0],[0,0,0],[-.42,0,0]]),De("spine",[0,.45,.9],[[.03,0,.03],[-.03,0,-.03],[.03,0,.03]]),De("neck",[0,.45,.9],[[-.08,0,0],[.08,0,0],[-.08,0,0]]),new gi("root.position",[0,.225,.45,.675,.9],[0,e,0,0,e+.04,0,0,e,0,0,e+.04,0,0,e,0])]),Yt=new Xi("gallop",.46,[De("legFL",[0,.115,.23,.345,.46],[[.78,0,0],[.05,0,0],[-.72,0,0],[.08,0,0],[.78,0,0]]),De("legFR",[0,.115,.23,.345,.46],[[.7,0,0],[-.05,0,0],[-.76,0,0],[.04,0,0],[.7,0,0]]),De("legRL",[0,.115,.23,.345,.46],[[-.75,0,0],[0,0,0],[.78,0,0],[0,0,0],[-.75,0,0]]),De("legRR",[0,.115,.23,.345,.46],[[-.7,0,0],[.04,0,0],[.74,0,0],[-.04,0,0],[-.7,0,0]]),De("spine",[0,.23,.46],[[.14,0,0],[-.12,0,0],[.14,0,0]]),De("neck",[0,.23,.46],[[-.22,0,0],[.16,0,0],[-.22,0,0]]),new gi("root.position",[0,.115,.23,.345,.46],[0,e,0,0,e+(t?.22:.09),0,0,e+.03,0,0,e+(t?.16:.06),0,0,e,0])]),$={graze:it.clipAction(at),walk:it.clipAction(Dt),gallop:it.clipAction(Yt)};return $.graze.play(),{root:et,skinnedBody:D,mixer:it,actions:$,currentAction:"graze",transitionTo(vt){if(this.currentAction===vt)return;const lt=this.actions[this.currentAction],Et=this.actions[vt];Et.reset().play(),lt.crossFadeTo(Et,.22,!0),this.currentAction=vt}}}function uv(){const r=new he,t=new Ge;t.name="pelvis",t.position.set(0,.96,.22);const e=new Ge;e.name="riderSpine",e.position.set(0,.06,-.02),t.add(e);const n=new Ge;n.name="riderHead",n.position.set(0,.56,-.08),e.add(n);const i=new Ge;i.name="shoulderL",i.position.set(-.22,.42,-.04),e.add(i);const s=new Ge;s.name="shoulderR",s.position.set(.22,.42,-.04),e.add(s);const o=[t,e,n,i,s],a=[],l=[],c=[],h=[],u=[],f=[];Ue(a,l,c,h,u,f,.34,.2,.26,0,.96,.22,"#2b4a6f",0),Ue(a,l,c,h,u,f,.13,.44,.16,-.2,.72,.04,"#2b4a6f",0),Ue(a,l,c,h,u,f,.13,.44,.16,.2,.72,.04,"#2b4a6f",0);const d=(x,y,T,A,w,C,S,M,P=M)=>{const U=new xi(1,10,8),B=U.attributes.position,H=U.attributes.normal,k=new q(S),L=a.length/3;for(let D=0;D<B.count;D++){const V=B.getX(D),et=B.getY(D),it=B.getZ(D);a.push(V*x+A,et*y+w,it*T+C),l.push(H.getX(D),H.getY(D),H.getZ(D)),u.push(k.r,k.g,k.b);const at=M===P?0:Cs.clamp((et+1)*.5,0,1);c.push(M,P,0,0),h.push(1-at,at,0,0)}if(U.index)for(let D=0;D<U.index.count;D++)f.push(L+U.index.getX(D));U.dispose()};d(.21,.28,.14,0,1.26,.14,"#5c6148",0,1),d(.11,.1,.1,-.21,1.44,.08,"#5c6148",3),d(.11,.1,.1,.21,1.44,.08,"#5c6148",4),Ue(a,l,c,h,u,f,.1,.1,.46,-.26,1.32,-.18,"#5c6148",3),Ue(a,l,c,h,u,f,.1,.1,.46,.26,1.32,-.18,"#5c6148",4),d(.135,.15,.14,0,1.63,.08,"#8d5b3e",2),d(.142,.1,.146,0,1.71,.09,"#191411",2);const g=new de;g.setAttribute("position",new Ft(a,3)),g.setAttribute("normal",new Ft(l,3)),g.setAttribute("color",new Ft(u,3)),g.setAttribute("skinIndex",new Br(c,4)),g.setAttribute("skinWeight",new Ft(h,4)),g.setIndex(f);const v=new gt({vertexColors:!0,roughness:.85}),p=new ih(g,v);p.castShadow=!0,p.add(t),p.bind(new Or(o)),r.add(p);const m=new dh(p),_=new Xi("breathe",2.8,[De("riderSpine",[0,1.4,2.8],[[.2,0,0],[.24,0,0],[.2,0,0]])]);return m.clipAction(_).play(),{root:r,spineBone:e,headBone:n,shoulderL:i,shoulderR:s,mixer:m}}class dv{constructor(t){this.terrain=t;const e=Is(7731);[["deer",-5.4,7.5,1.15],["deer",-4.2,1.8,1.45],["deer",-7.8,-2.5,.9],["boar",4.6,5.2,-1.25]].forEach(([a,l,c,h],u)=>this.spawnAnimal(`hero_${u}`,a,l,c,h)),hi({minX:-165,maxX:112,minZ:-175,maxZ:68,radius:28,maxSamples:22,seed:8821,accept:(a,l)=>{if(Math.hypot(a,l-12)<20)return!1;const c=t.getHeight(a,l);return c>=Ze+2&&c<=55}}).forEach((a,l)=>{const c=e()>.48?"deer":"boar";this.spawnAnimal(`wild_${l}`,c,a.x,a.z,e()*Math.PI*2)});const s=new de().setFromPoints([new R,new R]),o=new rh({color:"#ffe58f",transparent:!0,opacity:.9});this.tracerLine=new ad(s,o),this.tracerLine.visible=!1,this.group.add(this.tracerLine)}group=new he;animals=[];tracerLine;tracerTimer=0;spawnAnimal(t,e,n,i,s){const o=hv(e),a=this.terrain.getHeight(n,i);o.root.position.set(n,a,i),o.root.rotation.y=s,o.mixer.setTime(Math.random()*3),this.group.add(o.root),this.animals.push({id:t,species:e,mesh:o.root,rig:o,x:n,z:i,heading:s,homeX:n,homeZ:i,targetX:n,targetZ:i,speed:0,hp:e==="boar"?2:1,maxHp:e==="boar"?2:1,lootUnits:e==="boar"?2:1,state:"graze",timer:2+Math.random()*4,hitFlash:0})}getNearestActiveAnimal(t,e,n=65){let i=null,s=n;for(const o of this.animals){if(o.state==="respawn")continue;const a=qi(t,e,o.x,o.z);a<s&&(s=a,i=o)}return i?{animal:i,dist:s}:null}fireShot(t,e){const n=e.clone().normalize();let i=null,s=1/0,o=t.clone().addScaledVector(n,85);for(const l of this.animals){if(l.state==="respawn")continue;const c=new R(l.x,this.terrain.getHeight(l.x,l.z)+1,l.z),h=c.clone().sub(t),u=h.dot(n);if(u<2||u>90)continue;const f=h.lengthSq()-u*u,d=2.6;f<d*d&&u<s&&(s=u,i=l,o=c)}const a=this.tracerLine.geometry.attributes.position;a.setXYZ(0,t.x,t.y-.15,t.z),a.setXYZ(1,o.x,o.y,o.z),a.needsUpdate=!0,this.tracerLine.visible=!0,this.tracerTimer=.14;for(const l of this.animals)if(l.state!=="respawn"&&l!==i&&qi(t.x,t.z,l.x,l.z)<42){l.state="flee",l.timer=4.5;const c=l.x-t.x,h=l.z-t.z,u=Math.hypot(c,h)||1;l.targetX=l.x+c/u*32,l.targetZ=l.z+h/u*32}if(!i)return{hit:!1,killed:!1};if(i.hp-=1,i.hitFlash=.25,i.hp<=0)return i.state="respawn",i.timer=28,i.mesh.visible=!1,{hit:!0,killed:!0,animal:i};{i.state="flee",i.timer=4;const l=i.x-t.x,c=i.z-t.z,h=Math.hypot(l,c)||1;return i.targetX=i.x+l/h*28,i.targetZ=i.z+c/h*28,{hit:!0,killed:!1,animal:i}}}update(t,e,n,i){this.tracerTimer>0&&(this.tracerTimer-=t,this.tracerTimer<=0&&(this.tracerLine.visible=!1));for(const s of this.animals){if(s.state==="respawn"){s.timer-=t,s.timer<=0&&(s.x=s.homeX+(Math.random()-.5)*18,s.z=s.homeZ+(Math.random()-.5)*18,s.hp=s.maxHp,s.state="graze",s.timer=3+Math.random()*4,s.rig.transitionTo("graze"),s.mesh.visible=!0);continue}if(qi(e,n,s.x,s.z)<11&&i>18&&s.state!=="flee"){s.state="flee",s.timer=3.2;const c=s.x-e,h=s.z-n,u=Math.hypot(c,h)||1;s.targetX=s.x+c/u*24,s.targetZ=s.z+h/u*24}if(s.timer-=t,s.state==="graze")s.speed=ve(s.speed,0,5,t),s.rig.transitionTo("graze"),s.timer<=0&&(s.state="wander",s.timer=3+Math.random()*4,s.targetX=s.homeX+(Math.random()-.5)*26,s.targetZ=s.homeZ+(Math.random()-.5)*26);else{const c=s.targetX-s.x,h=s.targetZ-s.z,u=Math.hypot(c,h),f=s.state==="flee"?s.species==="deer"?9.5:6.8:2.1;if(s.speed=ve(s.speed,u>1.5?f:0,5,t),s.rig.transitionTo(s.state==="flee"?"gallop":"walk"),u>1.5){let g=(Math.atan2(-c,-h)-s.heading+Math.PI)%(Math.PI*2)-Math.PI;g<-Math.PI&&(g+=Math.PI*2),s.heading+=g*Math.min(1,t*5),s.x+=-Math.sin(s.heading)*s.speed*t,s.z+=-Math.cos(s.heading)*s.speed*t}(u<2||s.timer<=0)&&(s.state="graze",s.timer=2.5+Math.random()*5)}const a=s.state==="flee"?1.25:s.state==="wander"?Math.max(.7,s.speed*.45):1;s.rig.mixer.update(t*a);const l=this.terrain.getHeight(s.x,s.z);s.mesh.position.set(s.x,Math.max(Ze+.2,l),s.z),s.mesh.rotation.y=s.heading,s.hitFlash>0?(s.hitFlash-=t,s.mesh.scale.setScalar(1+Math.sin(s.hitFlash*40)*.08)):s.mesh.scale.setScalar(1)}}}function Gn(r,t){const e=new he,n=new se(r,r,t,32),i=n.attributes.position;for(let c=0;c<i.count;c++){const h=i.getX(c),u=i.getZ(c),f=Math.atan2(u,h),d=Math.sqrt(h*h+u*u);if(d>r*.9){const g=Math.sin(f*40)*.02;i.setX(c,h+h/d*g),i.setZ(c,u+u/d*g)}}n.computeVertexNormals();const s=new Z(n,new gt({color:"#1b1d1e",roughness:.85}));s.rotation.z=Math.PI/2,s.castShadow=!0,e.add(s);const o=new se(r*.6,r*.56,t+.02,24),a=new Z(o,new gt({color:"#bfc5c9",metalness:.8,roughness:.25}));a.rotation.z=Math.PI/2,e.add(a);for(let c=0;c<5;c++){const h=new Z(new wt(t*.8,r*.55,r*.08),new gt({color:"#888888",metalness:.7,roughness:.3})),u=new he;u.rotation.x=c/5*Math.PI*2,h.position.y=r*.3,u.add(h),e.add(u)}const l=new Z(new se(r*.2,r*.2,t+.04,16),new gt({color:"#444444",metalness:.9,roughness:.1}));return l.rotation.z=Math.PI/2,e.add(l),e}function Ms(r){const t=qg(r);return new Z(new Re(.42,.14),new Zn({map:t}))}function Ur(r,t){const e=new he,n=new he;e.add(n);const i=[],s=[],o=[],a=new gt({color:"#ef4444",emissive:"#dc2626",emissiveIntensity:1.4});let l;const c=(g,v,p,m=.11)=>{const _=new gt({color:"#fffbeb",emissive:"#fde68a",emissiveIntensity:.4});o.push(_);const x=new Z(new se(m,m,.08,12),_);x.rotation.x=Math.PI/2,x.position.set(g,v,p),n.add(x)};if(r.archetype==="bike"){const g=new he;g.position.set(0,.34,-.74);const v=Gn(.34,.1);g.add(v),e.add(g),s.push(g),i.push(v);const p=Gn(.34,.12);p.position.set(0,.34,.72),e.add(p),i.push(p);const m=new gt({color:"#1f2326",metalness:.45,roughness:.42}),_=new gt({color:"#d4d8dc",metalness:.85,roughness:.22}),x=new gt({color:"#181a1f",metalness:.6,roughness:.26}),y=new Z(new wt(.28,.36,.56),new gt({color:"#70777e",metalness:.65,roughness:.35}));y.position.set(0,.52,-.02),y.castShadow=!0,n.add(y);const T=new xi(.24,24,16),A=T.attributes.position;for(let D=0;D<A.count;D++){const V=A.getY(D),et=A.getX(D);V>.18&&A.setY(D,.18),Math.abs(et)>.16&&V<.1&&A.setX(D,et*.7)}T.computeVertexNormals();const w=new Z(T,x);w.scale.set(.76,.56,1.28),w.position.set(0,.87,-.22),w.castShadow=!0,n.add(w);for(const D of[-.42,.42]){const V=new Z(new se(.01,.01,.16,6),_);V.position.set(D*.88,1.15,-.52),V.rotation.z=D>0?-.35:.35,n.add(V);const et=new Z(new se(.055,.055,.02,10),_);et.rotation.x=Math.PI/2,et.position.set(D,1.22,-.52),n.add(et)}const C=new Z(new wt(.34,.05,.5),_);C.position.set(0,.88,-.2),n.add(C);const S=new Z(new wt(.28,.12,.78),new gt({color:"#222222",roughness:.9}));S.position.set(0,.81,.38),S.castShadow=!0,n.add(S);const M=new Z(new Lr(.18,.02,6,12,Math.PI),_);M.position.set(0,.88,.78),M.rotation.x=Math.PI/2,n.add(M);const P=new Z(new wt(.24,.74,.08),_);P.position.set(0,.72,-.64),P.rotation.x=.25,n.add(P);const U=new Z(new se(.022,.022,.76,8),_);U.rotation.z=Math.PI/2,U.position.set(0,1.09,-.54),n.add(U),c(0,.98,-.74,.1);const B=new Z(new wt(.22,.12,.42),m);B.position.set(0,.72,.84),B.rotation.x=-.3,n.add(B);const H=new Z(new wt(.16,.09,.06),a);H.position.set(0,.76,.99),n.add(H);const k=Ms(r.plateNumber);k.scale.set(.62,.78,1),k.position.set(0,.61,1.03),n.add(k);const L=new Z(new se(.04,.045,.92,8),_);L.rotation.x=Math.PI/2-.08,L.position.set(.2,.42,.42),n.add(L),l=uv(),n.add(l.root)}else if(r.archetype==="auto"){const g=new he;g.position.set(0,.24,-.98);const v=Gn(.24,.14);g.add(v),e.add(g),s.push(g),i.push(v);for(const L of[-.62,.62]){const D=Gn(.24,.14);D.position.set(L,.24,.72),e.add(D),i.push(D)}const p=new gt({color:"#1f2326",roughness:.45}),m=new gt({color:"#f5b800",roughness:.4}),_=new gt({color:"#18181b",roughness:.92}),x=new Z(new wt(1.36,.68,2.05),p);x.position.set(0,.62,.05),x.castShadow=!0,n.add(x);const y=new Z(new wt(1.39,.28,2.08),m);y.position.set(0,.86,.05),n.add(y);const T=new Z(new se(.42,.58,.72,16),m);T.position.set(0,.64,-.92),T.castShadow=!0,n.add(T);const A=new Z(new wt(.35,.22,.4),new gt({color:"#333333",metalness:.6,roughness:.4}));A.position.set(0,.4,-.2),n.add(A);const w=new Z(new wt(.45,.1,.4),new gt({color:"#1a1a1a",roughness:.85}));w.position.set(-.15,.65,-.3),n.add(w);const C=new Z(new wt(1.1,.1,1.4),new gt({color:"#1a1a1a",roughness:.85}));C.position.set(0,.65,.5),n.add(C);const S=new Z(new Lr(.1,.01,6,12),new gt({color:"#111111",roughness:.9}));S.rotation.x=Math.PI/2,S.position.set(-.15,.85,-.65),n.add(S);const M=new Z(new wt(.5,.15,.05),new gt({color:"#111111",roughness:.7}));M.position.set(-.15,.92,-.55),n.add(M);const P=new Z(new wt(1.38,.24,1.92),_);P.position.set(0,1.84,.08),P.castShadow=!0,n.add(P);const U=new Z(new Re(1.05,.62),new gt({color:"#9cc7e0",transparent:!0,opacity:.55,side:Ne}));U.position.set(0,1.38,-.82),U.rotation.x=.14,n.add(U);for(const L of[-.62,.62]){const D=new Z(new wt(.06,.85,.06),p);D.position.set(L,1.4,-.8),n.add(D);const V=D.clone();V.position.z=.92,n.add(V)}c(0,.68,-1.26,.11);const B=new Z(new wt(.18,.12,.06),a);B.position.set(-.46,.68,1.09),n.add(B);const H=B.clone();H.position.x=.46,n.add(H);const k=Ms(r.plateNumber);k.position.set(0,.56,1.1),n.add(k)}else if(r.archetype==="jeep"){const g=[[-.86,-1.16,!0],[.86,-1.16,!0],[-.86,1.14,!1],[.86,1.14,!1]];for(const[k,L,D]of g){const V=new he;V.position.set(k,.44,L);const et=Gn(.44,.28);V.add(et),e.add(V),i.push(et),D&&s.push(V)}const v=new gt({color:"#53573f",roughness:.72,metalness:.18}),p=new gt({color:"#262925",roughness:.85}),m=new Z(new wt(1.74,.78,3.45),v);m.position.set(0,.88,0),m.castShadow=!0,m.receiveShadow=!0,n.add(m);const _=new Z(new wt(1.52,.22,1.35),v);_.position.set(0,1.32,-.96),_.castShadow=!0,n.add(_);const x=new he;for(let k=0;k<7;k++){const L=new Z(new wt(.06,.4,.05),p);L.position.set(-.45+k*.15,0,0),x.add(L)}x.position.set(0,1.02,-1.73),n.add(x);const y=new Z(new wt(1.8,.15,.15),p);y.position.set(0,.65,-1.78),n.add(y);const T=new gt({color:"#1a1a1a",metalness:.5,roughness:.4}),A=new Z(new se(.04,.04,1.6,6),T);A.rotation.z=Math.PI/2,A.position.set(0,1.9,-.2),n.add(A);const w=new gt({color:"#2a2a2a",roughness:.9});for(const k of[-.4,.4]){const L=new Z(new wt(.6,.15,.6),w);L.position.set(k,1,0),n.add(L);const D=new Z(new wt(.6,.7,.15),w);D.position.set(k,1.35,.3),D.rotation.x=-.15,n.add(D)}const C=new Z(new wt(1.66,.14,1.85),p);C.position.set(0,2.02,.52),C.castShadow=!0,n.add(C);for(const[k,L]of[[-.78,-.32],[.78,-.32],[-.78,1.36],[.78,1.36]]){const D=new Z(new wt(.08,.78,.08),p);D.position.set(k,1.62,L),n.add(D)}const S=new Z(new Re(1.48,.62),new gt({color:"#9ac0d6",transparent:!0,opacity:.5,side:Ne}));S.position.set(0,1.64,-.36),S.rotation.x=.08,n.add(S);const M=Gn(.4,.24);M.rotation.y=Math.PI/2,M.position.set(0,1.15,1.84),n.add(M);const P=new Z(new se(.06,.06,1.8,8),p);P.position.set(.8,1.9,-1.6),P.rotation.x=-.15,n.add(P);const U=new gt({color:"#2a2a2a",metalness:.4,roughness:.6}),B=new Z(new wt(1.5,.06,1.6),U);B.position.set(0,2.1,.6),n.add(B);for(let k=0;k<4;k++){const L=new Z(new se(.02,.02,.08,6),U);L.position.set(-.7+k*.47,2.03,.6),n.add(L);const D=L.clone();D.position.z=2,n.add(D)}c(-.56,1.06,-1.74,.12),c(.56,1.06,-1.74,.12);for(const k of[-.65,.65]){const L=new Z(new se(.06,.06,.05,12),new gt({color:"#fffbeb",emissive:"#fde68a",emissiveIntensity:.3}));L.rotation.x=Math.PI/2,L.position.set(k,.7,-1.8),n.add(L)}for(const k of[-.66,.66]){const L=new Z(new wt(.2,.14,.08),a);L.position.set(k,.94,1.74),n.add(L)}const H=Ms(r.plateNumber);H.scale.set(1.1,1.1,1),H.position.set(0,.72,1.75),n.add(H)}else if(r.archetype==="van"){const g=[[-.9,-1.35,!0],[.9,-1.35,!0],[-.9,1.35,!1],[.9,1.35,!1]];for(const[L,D,V]of g){const et=new he;et.position.set(L,.4,D);const it=Gn(.4,.24);et.add(it),e.add(et),i.push(it),V&&s.push(et)}const v=new gt({color:"#e7e2d5",roughness:.48,metalness:.12}),p=new gt({color:"#14532d",roughness:.55}),m=new gt({color:"#1e293b",roughness:.2,metalness:.4}),_=new Z(new wt(1.94,1.88,4.35),v);_.position.set(0,1.36,0),_.castShadow=!0,n.add(_);const x=new gt({color:"#d8d2c5",roughness:.5,metalness:.15});for(const L of[-1.5,0,1.5]){const D=new Z(new wt(1.97,1,1.2),x);D.position.set(0,1.5,L),n.add(D)}const y=new Z(new wt(.85,1.6,.05),x);y.position.set(-.5,1.5,2.2),n.add(y);const T=new Z(new wt(.85,1.6,.05),x);T.position.set(.5,1.5,2.2),n.add(T);const A=new Z(new se(.015,.015,.12,6),new gt({color:"#888888",metalness:.9,roughness:.1}));A.rotation.x=Math.PI/2,A.position.set(.45,1.3,2.22),n.add(A);const w=new Z(new wt(1.97,.28,4.38),p);w.position.set(0,.96,0),n.add(w);const C=new Z(new Re(1.72,.72),m);C.position.set(0,1.78,-2.19),C.rotation.y=Math.PI,n.add(C);const S=new gt({color:"#1a1a1a",roughness:.8});for(const L of[-.86,.86]){const D=new Z(new wt(.04,.76,.04),S);D.position.set(L,1.78,-2.21),n.add(D)}const M=new Z(new wt(1.72,.04,.04),S);M.position.set(0,2.14,-2.21),n.add(M);const P=new Z(new wt(1.72,.04,.04),S);P.position.set(0,1.42,-2.21),n.add(P);const U=new Z(new wt(1.96,.62,1.25),m);U.position.set(0,1.78,-1.05),n.add(U);for(const L of[-1.65,-1.05,-.45]){const D=new Z(new wt(1.96,.03,.65),S);D.position.set(0,1.78,L),n.add(D)}const B=new gt({color:"#374151",metalness:.3,roughness:.6}),H=new Z(new wt(1.66,.08,2.8),B);H.position.set(0,2.38,.35),n.add(H);for(let L=0;L<5;L++){const D=new Z(new se(.04,.04,1.6,8),B);D.rotation.z=Math.PI/2,D.position.set(0,2.44,-1+L*.7),n.add(D)}for(let L=0;L<4;L++){const D=new Z(new se(.03,.03,.08,6),B);D.position.set(-.75+L%2*1.5,2.32,-1+Math.floor(L/2)*1.4),n.add(D)}c(-.68,.86,-2.19,.13),c(.68,.86,-2.19,.13);for(const L of[-.75,.75]){const D=new Z(new se(.06,.06,.05,12),new gt({color:"#fffbeb",emissive:"#fde68a",emissiveIntensity:.3}));D.rotation.x=Math.PI/2,D.position.set(L,.65,-2.25),n.add(D)}for(const L of[-.74,.74]){const D=new Z(new wt(.18,.38,.08),a);D.position.set(L,.98,2.19),n.add(D)}const k=Ms(r.plateNumber);k.position.set(0,.68,2.2),n.add(k)}else{const g=[[-1.18,-2.75,!0],[1.18,-2.75,!0],[-1.18,2.35,!1],[1.18,2.35,!1]];for(const[L,D,V]of g){const et=new he;et.position.set(L,.56,D);const it=Gn(.56,.34);et.add(it),e.add(et),i.push(it),V&&s.push(et)}const v=new gt({map:t.busLivery,roughness:.45,metalness:.12}),p=new gt({color:"#b91c1c",roughness:.48}),m=new gt({color:"#f2e4c4",roughness:.55}),_=new gt({color:"#1b2730",roughness:.18,metalness:.4}),x=[v,v,m,p,p,p],y=new Z(new wt(2.48,2.75,8.6),x);y.position.set(0,1.98,0),y.castShadow=!0,y.receiveShadow=!0,n.add(y);const T=new gt({color:"#f0e4c4",roughness:.5,metalness:.1});for(let L=0;L<5;L++){const D=new Z(new wt(2.5,1.2,1.5),T);D.position.set(0,1.8,-3+L*1.7),n.add(D)}const A=new gt({color:"#888888",metalness:.7,roughness:.3});for(const L of[.8,1.3,2]){const D=new Z(new wt(2.52,.06,8.62),A);D.position.set(0,L,0),n.add(D)}const w=new Z(new wt(2.46,1.25,.08),m);w.position.set(0,2.7,-4.31),n.add(w);const C=new gt({color:"#222222",metalness:.6,roughness:.4});for(let L=0;L<8;L++){const D=new Z(new wt(.2,.8,.05),C);D.position.set(-1+L*.28,2.35,-4.33),n.add(D)}const S=new Z(new wt(2.5,.2,.15),C);S.position.set(0,.7,-4.35),n.add(S);const M=new Z(new Re(2.26,.96),_);M.position.set(0,2.48,-4.36),M.rotation.y=Math.PI,n.add(M);for(const L of[-.7,.7]){const D=new Z(new wt(.015,.4,.015),new gt({color:"#111111",roughness:.9}));D.position.set(L,2.1,-4.38),D.rotation.z=L>0?-.3:.3,n.add(D)}const P=new Z(new Re(2.1,.92),_);P.position.set(0,2.52,4.32),n.add(P);const U=new gt({color:"#4b5563",metalness:.4,roughness:.5}),B=new Z(new wt(2.2,.08,6.4),U);B.position.set(0,3.44,.3),n.add(B);for(let L=0;L<6;L++){const D=new Z(new se(.04,.04,2.15,8),U);D.rotation.z=Math.PI/2,D.position.set(0,3.5,-2.8+L*1.25),n.add(D)}for(const L of[-1.1,1.1]){const D=new Z(new se(.035,.035,6.4,8),U);D.rotation.z=Math.PI/2,D.position.set(L,3.44,.3),n.add(D)}const H=new gt({color:"#555555",metalness:.6,roughness:.4});for(let L=0;L<8;L++){const D=new Z(new se(.02,.02,.3,6),H);D.rotation.x=Math.PI/2,D.position.set(1.15,2.9+L*.35,3.3),n.add(D)}c(-.88,1.02,-4.33,.15),c(.88,1.02,-4.33,.15);for(const L of[-1.15,1.15]){const D=new Z(new wt(.15,.1,.06),new gt({color:"#f59e0b",emissive:"#f59e0b",emissiveIntensity:.5}));D.position.set(L,.9,-4.35),n.add(D)}for(const L of[-1.1,1.1]){const D=new Z(new wt(.15,.1,.06),new gt({color:"#f59e0b",emissive:"#f59e0b",emissiveIntensity:.5}));D.position.set(L,.9,4.35),n.add(D)}for(const L of[-.6,.6]){const D=new Z(new se(.05,.05,.05,12),new gt({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.8}));D.rotation.x=Math.PI/2,D.position.set(L,.9,4.36),n.add(D)}for(const L of[-.94,.94]){const D=new Z(new wt(.24,.32,.08),a);D.position.set(L,1.08,4.33),n.add(D)}const k=Ms(r.plateNumber);k.scale.set(1.4,1.4,1),k.position.set(0,.78,4.34),n.add(k)}const h=r.archetype==="bus"?[4.2,10.4]:r.archetype==="van"?[3.2,5.6]:r.archetype==="jeep"?[3,4.8]:r.archetype==="auto"?[2.3,3.4]:[1.35,2.7],u=new Z(new Re(h[0],h[1]),new Zn({map:t.contactShadow,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));u.rotation.x=-Math.PI/2,u.position.y=.08,e.add(u);let f=null,d=null;if(r.headlightIntensity>0){const g=r.archetype==="bus"?-4.4:-1.4,v=r.archetype==="bus"?1.4:1;f=new Nd("#fff0c8",0,48,.56,.55,1.3),f.position.set(0,v,g),f.target.position.set(0,.2,-18),n.add(f),n.add(f.target);const p=new qn(3.8,16,16,1,!0);p.translate(0,-8,0),p.rotateX(Math.PI/2-.14);const m=new xe({transparent:!0,depthWrite:!1,blending:Kn,side:Ne,uniforms:{uOpacity:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float fade = smoothstep(0.0, 0.85, vUv.y) * uOpacity;
          gl_FragColor = vec4(1.0, 0.92, 0.72, fade);
        }
      `});d=new Z(p,m),d.position.set(0,v-.05,g),n.add(d)}return{root:e,bodyPivot:n,wheels:i,steerPivots:s,headlightBeam:f,headlightCone:d,headlightBulbs:o,tailLightMat:a,riderRig:l}}function fv(r){const t=document.createElement("canvas");t.width=256,t.height=64;const e=t.getContext("2d");e.fillStyle="rgba(12, 18, 16, 0.78)",e.beginPath(),e.roundRect(16,12,224,40,20),e.fill(),e.strokeStyle="rgba(245, 198, 92, 0.85)",e.lineWidth=3,e.stroke(),e.fillStyle="#fef3c7",e.font="bold 24px Inter, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(r,128,33);const n=new sn(t);n.colorSpace=Se;const i=new Cr({map:n,transparent:!0,depthTest:!1}),s=new Ma(i);return s.scale.set(3.2,.8,1),s.position.set(0,3,0),s}class pv{constructor(t,e,n){this.scene=t,this.textures=e,this.bus=n,this.openBroadcastChannel()}maxPlayers=8;playerId=Math.random().toString(16).slice(2,8);playerName=`Rider-${this.playerId.slice(0,3).toUpperCase()}`;roomCode="KERALA";serverUrl="ws://127.0.0.1:8080";mode="local";connected=!1;isHost=!0;bc=null;ws=null;remotes=new Map;sendTimer=0;onRemoteCamp;onRemoteTime;getPlayerCount(){return Math.min(this.maxPlayers,1+this.remotes.size)}getPeers(){return Array.from(this.remotes.values()).map(t=>t.state)}openBroadcastChannel(){try{this.bc?.close(),this.bc=new BroadcastChannel(`malabar_horizon_${this.roomCode}`),this.bc.onmessage=t=>this.handlePacket(t.data),this.mode="local",this.connected=!0}catch{this.connected=!1}}setRoom(t,e){this.roomCode=(t||"KERALA").toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,12),e?.trim()&&(this.playerName=e.trim().slice(0,16)),this.clearRemotes(),this.ws&&this.disconnectWs(),this.openBroadcastChannel(),this.bus.emit("notify",{title:`Joined Room: ${this.roomCode}`,subtitle:"Local Wi-Fi/Tab sync ready. Open another tab or connect LAN relay.",icon:"mp",duration:3.5})}connectLanServer(t,e,n){return this.serverUrl=t.trim()||"ws://127.0.0.1:8080",this.roomCode=(e||"KERALA").toUpperCase().slice(0,12),n?.trim()&&(this.playerName=n.trim().slice(0,16)),this.disconnectWs(),this.clearRemotes(),new Promise(i=>{try{const s=new WebSocket(this.serverUrl);this.ws=s;const o=window.setTimeout(()=>{s.readyState!==WebSocket.OPEN&&(s.close(),this.openBroadcastChannel(),i("LAN relay unreachable — using instant local room mode."))},3500);s.onopen=()=>{window.clearTimeout(o),this.mode="ws",this.connected=!0,s.send(JSON.stringify({type:"join",room:this.roomCode,name:this.playerName})),this.bus.emit("notify",{title:`Connected to Wi-Fi/LAN Room ${this.roomCode}`,subtitle:this.serverUrl,icon:"mp",duration:4}),i(`Connected to ${this.serverUrl} (Room ${this.roomCode})`)},s.onmessage=a=>{try{const l=JSON.parse(String(a.data));l.type==="welcome"?this.isHost=!!l.isHost:this.handlePacket(l)}catch{}},s.onclose=()=>{this.ws===s&&(this.ws=null,this.mode="local",this.openBroadcastChannel())}}catch{this.openBroadcastChannel(),i("Invalid WebSocket URL — using local room mode.")}})}disconnectWs(){this.ws&&(this.ws.close(),this.ws=null),this.openBroadcastChannel()}sendCampPlaced(t,e){this.send({type:"camp",id:this.playerId,x:t,z:e})}sendTimeSync(t){this.send({type:"time",id:this.playerId,hour:t})}send(t){const e=JSON.stringify(t);this.mode==="ws"&&this.ws?.readyState===WebSocket.OPEN?this.ws.send(e):this.bc?.postMessage(t)}handlePacket(t){if(!t||typeof t!="object")return;const e=String(t.id||"");if(!(!e||e===this.playerId)){if(t.type==="leave"){const n=this.remotes.get(e);n&&(this.scene.remove(n.root),this.remotes.delete(e));return}if(t.type==="camp"&&typeof t.x=="number"&&typeof t.z=="number"){this.onRemoteCamp?.(t.x,t.z);return}if(t.type==="time"&&typeof t.hour=="number"){this.onRemoteTime?.(t.hour);return}if(t.type==="state"){if(!this.remotes.has(e)&&this.remotes.size>=this.maxPlayers-1)return;const n=String(t.vehicleId||"commuter_150"),i=String(t.name||"Rider"),s=Number(t.x||0),o=Number(t.y||0),a=Number(t.z||0),l=Number(t.heading||0),c=Number(t.speed||0);let h=this.remotes.get(e);if(!h||h.vehicleId!==n){h&&this.scene.remove(h.root);const u=Wr(n),f=Ur(u,this.textures),d=new he;d.add(f.root);const g=fv(i);d.add(g),d.position.set(s,o,a),d.rotation.y=l,this.scene.add(d),h={state:{id:e,name:i,vehicleId:n,x:s,y:o,z:a,heading:l,speed:c,lastSeen:performance.now()},root:d,targetPos:new R(s,o,a),targetHeading:l,vehicleId:n,labelSprite:g},this.remotes.set(e,h),this.bus.emit("notify",{title:`${i} joined (${this.getPlayerCount()}/8)`,subtitle:`Riding ${u.name}`,icon:"mp",duration:3.5})}else h.targetPos.set(s,o,a),h.targetHeading=l,h.state.x=s,h.state.y=o,h.state.z=a,h.state.heading=l,h.state.speed=c,h.state.lastSeen=performance.now()}}}clearRemotes(){for(const t of this.remotes.values())this.scene.remove(t.root);this.remotes.clear()}update(t,e,n,i,s){this.sendTimer-=t,this.sendTimer<=0&&(this.sendTimer=.08,this.send({type:"state",id:this.playerId,name:this.playerName,vehicleId:s,x:Number(e.x.toFixed(2)),y:Number(e.y.toFixed(2)),z:Number(e.z.toFixed(2)),heading:Number(n.toFixed(3)),speed:Number(i.toFixed(1))}));const o=performance.now();for(const[a,l]of this.remotes){if(o-l.state.lastSeen>8e3){this.scene.remove(l.root),this.remotes.delete(a);continue}l.root.position.x=ve(l.root.position.x,l.targetPos.x,12,t),l.root.position.y=ve(l.root.position.y,l.targetPos.y,12,t),l.root.position.z=ve(l.root.position.z,l.targetPos.z,12,t),l.root.rotation.y=Vg(l.root.rotation.y,l.targetHeading,1-Math.exp(-12*t))}}}class mv{constructor(t,e){this.textures=t,this.campCoords=e,this.dust=this.makePool(64,"#c49363",1.85,this.textures.smokeSprite,.42,!1),this.exhaust=this.makePool(42,"#cfd6dc",.92,this.textures.smokeSprite,.36,!1),this.embers=this.makePool(54,"#ffb347",.34,this.textures.glowSprite,.95,!0);const n=85,i=new Float32Array(n*3);this.fireflyBase=new Float32Array(n*3);for(let o=0;o<n;o++){const a=(Math.random()-.5)*68,l=.8+Math.random()*8.5,c=(Math.random()-.5)*68;i[o*3]=a,i[o*3+1]=l,i[o*3+2]=c,this.fireflyBase[o*3]=a,this.fireflyBase[o*3+1]=l,this.fireflyBase[o*3+2]=c}const s=new de;s.setAttribute("position",new Ae(i,3)),this.fireflyMat=new Ir({color:"#ffe57f",size:.48,map:this.textures.glowSprite,transparent:!0,opacity:.5,blending:Kn,depthWrite:!1}),this.fireflies=new ba(s,this.fireflyMat),this.group.add(this.fireflies)}group=new he;dust;exhaust;embers;fireflies;fireflyBase;fireflyMat;densityScale=1;makePool(t,e,n,i,s,o){const a=new Float32Array(t*3),l=new Float32Array(t*3),c=new Float32Array(t),h=new Float32Array(t);for(let g=0;g<t;g++)a[g*3+1]=-999,c[g]=0,h[g]=1;const u=new de;u.setAttribute("position",new Ae(a,3));const f=new Ir({color:e,size:n,map:i,transparent:!0,opacity:s,blending:o?Kn:mi,depthWrite:!1}),d=new ba(u,f);return d.frustumCulled=!1,this.group.add(d),{points:d,pos:a,vel:l,life:c,maxLife:h,count:t}}setDensity(t){this.densityScale=t}update(t,e,n,i,s,o,a,l){const c=s>12&&(o==="laterite"||o==="sand");this.dust.points.material.color.set(o==="sand"?"#e5d4a8":"#b88255"),this.stepPool(this.dust,t,.35,c?24*this.densityScale:0,()=>({x:n.x-i.x*1.45+(Math.random()-.5)*1.15,y:n.y+.25,z:n.z-i.z*1.45+(Math.random()-.5)*1.15,vx:(Math.random()-.5)*1.6,vy:.9+Math.random()*1.1,vz:(Math.random()-.5)*1.6,life:1+Math.random()*.6}));const h=(l?20:11)*(s>4?1.5:.55)*this.densityScale;this.stepPool(this.exhaust,t,-.55,h,()=>({x:n.x-i.x*(l?3.8:1.05)+i.z*-.25,y:n.y+(l?.6:.42),z:n.z-i.z*(l?3.8:1.05)-i.x*-.25,vx:-i.x*1.4+(Math.random()-.5)*.4,vy:.6+Math.random()*.5,vz:-i.z*1.4+(Math.random()-.5)*.4,life:.75+Math.random()*.45})),this.stepPool(this.embers,t,-.2,16*this.densityScale,()=>{const f=this.campCoords[Math.floor(Math.random()*this.campCoords.length)];return{x:f[0]+1.15+(Math.random()-.5)*.65,y:f[1]+.65,z:f[2]+.65+(Math.random()-.5)*.65,vx:(Math.random()-.5)*.75,vy:1.8+Math.random()*1.8,vz:(Math.random()-.5)*.75,life:1.3+Math.random()*.9}}),this.fireflies.position.set(n.x,n.y,n.z);const u=this.fireflies.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setXYZ(f,this.fireflyBase[f*3]+Math.sin(e*.45+f*1.3)*1.8,this.fireflyBase[f*3+1]+Math.sin(e*.8+f*2.1)*.9,this.fireflyBase[f*3+2]+Math.cos(e*.38+f*.9)*1.8);u.needsUpdate=!0,this.fireflyMat.color.set(a>.45?"#b9ff70":"#ffe399"),this.fireflyMat.opacity=(.35+a*.55)*(.75+.25*Math.sin(e*3))}stepPool(t,e,n,i,s){let o=Math.random()<i*e?1:0;for(let a=0;a<t.count;a++)if(t.life[a]>0)t.life[a]-=e,t.life[a]<=0?t.pos[a*3+1]=-999:(t.vel[a*3+1]-=n*e,t.pos[a*3]+=t.vel[a*3]*e,t.pos[a*3+1]+=t.vel[a*3+1]*e,t.pos[a*3+2]+=t.vel[a*3+2]*e);else if(o>0){const l=s();t.pos[a*3]=l.x,t.pos[a*3+1]=l.y,t.pos[a*3+2]=l.z,t.vel[a*3]=l.vx,t.vel[a*3+1]=l.vy,t.vel[a*3+2]=l.vz,t.life[a]=l.life,t.maxLife[a]=l.life,o--}t.points.geometry.attributes.position.needsUpdate=!0}}class gv{group=new he;uniforms;shafts=[];constructor(){this.uniforms={uColor:{value:new q("#ffd38b")},uOpacity:{value:.14},uTime:{value:0}};const t=new xe({transparent:!0,depthWrite:!1,blending:Kn,side:Ne,uniforms:this.uniforms,vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mv.xyz;
          vNormalView = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          // Soft longitudinal fade from top canopy to ground
          float lenFade = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.18, vUv.y);
          // Soft grazing edge fade so shaft edges are never harsh
          float edge = pow(abs(dot(normalize(vNormalView), normalize(vViewPos))), 1.8);
          float shimmer = 0.85 + 0.15 * sin(uTime * 0.4 + vUv.x * 6.2831);
          float alpha = lenFade * edge * uOpacity * shimmer;
          gl_FragColor = vec4(uColor, alpha);
        }
      `}),e=new se(2.6,11.5,58,12,1,!0),n=[[-14,28,-4],[8,29,-22],[-28,34,-46],[26,26,-8],[-4,30,8]];for(const[i,s,o]of n){const a=new Z(e,t);a.position.set(i,s,o),this.shafts.push(a),this.group.add(a)}}update(t,e,n,i,s){if(this.group.visible=s&&i<.72,!this.group.visible)return;this.uniforms.uTime.value=t,this.uniforms.uColor.value.copy(n);const o=Math.max(0,1-Math.abs(i-.28)*2.2);this.uniforms.uOpacity.value=.045+o*.085;const a=new R(0,1,0),l=e.clone().normalize(),c=new Oe().setFromUnitVectors(a,l);for(const h of this.shafts)h.quaternion.copy(c)}}class vv{roads=[];group=new he;allSamples=[];constructor(){for(const t of Og){const e=t.points.map(([a,l])=>new R(a,0,l)),n=new Ha(e,!1,"catmullrom",.45),i=n.getLength(),s=Math.max(24,Math.ceil(i/2.2)),o=n.getPoints(s);this.roads.push({def:t,points:o,curve:n,length:i});for(const a of o)this.allSamples.push({x:a.x,z:a.z,halfW:t.width*.5,kind:t.kind})}}queryClosest(t,e){let n=1/0,i=3,s="laterite";for(let o=0;o<this.allSamples.length;o++){const a=this.allSamples[o],l=t-a.x,c=e-a.z,h=l*l+c*c;h<n&&(n=h,i=a.halfW,s=a.kind)}return{dist:Math.sqrt(n),halfWidth:i,kind:s}}isNearRoad(t,e,n=1.6){const i=this.queryClosest(t,e);return i.dist<i.halfWidth+n}buildMeshes(t,e){const n={laterite:Mr({map:e.lateriteRoad,heightMap:e.lateriteHeight,normalMap:e.lateriteNormal,normalScale:1.45,roughnessMap:e.lateriteRoughness,aoMap:e.lateriteAO,aoMapIntensity:.72,heightScale:.068,roughness:1,metalness:.08,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),asphalt:Mr({map:e.asphaltRoad,heightMap:e.asphaltHeight,normalMap:e.asphaltNormal,normalScale:.9,heightScale:.032,roughness:.76,metalness:.08,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),coastal:Mr({map:e.coastalRoad,heightMap:e.asphaltHeight,normalMap:e.asphaltNormal,normalScale:.85,heightScale:.036,roughness:.74,metalness:.08,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})};for(const i of this.roads){const s=i.points.length,o=i.def.width*.52,a=[],l=[],c=[];let h=0;for(let d=0;d<s;d++){const g=i.points[d];d>0&&(h+=Math.hypot(g.x-i.points[d-1].x,g.z-i.points[d-1].z));const v=i.points[Math.max(0,d-1)],p=i.points[Math.min(s-1,d+1)];let m=p.x-v.x,_=p.z-v.z;const x=Math.hypot(m,_)||1;m/=x,_/=x;const y=-_,T=m,A=g.x+y*o,w=g.z+T*o,C=g.x-y*o,S=g.z-T*o,M=g.x,P=g.z,U=t(A,w)+.09,B=t(M,P)+.16,H=t(C,S)+.09;a.push(A,U,w,M,B,P,C,H,S);const k=h/11;if(l.push(0,k,.5,k,1,k),d<s-1){const L=d*3;c.push(L,L+3,L+1),c.push(L+1,L+3,L+4),c.push(L+1,L+4,L+2),c.push(L+2,L+4,L+5)}}const u=new de;u.setAttribute("position",new Ft(a,3)),u.setAttribute("uv",new Ft(l,2)),u.setIndex(c),u.computeVertexNormals();const f=new Z(u,n[i.def.kind]);f.receiveShadow=!0,this.group.add(f)}}}class _v{constructor(t){this.roads=t,this.gridStep=nn/this.segments;const e=this.segments+1;this.heightCache=new Float32Array(e*e);const n=new Re(nn,nn,this.segments,this.segments);n.rotateX(-Math.PI/2);const i=n.attributes.position,s=new Float32Array(i.count*3),o=new q("#476b2c"),a=new q("#326c28"),l=new q("#2f4a21"),c=new q("#8e5332"),h=new q("#5a564f"),u=new q("#d2bc8e"),f=new q("#9c865e"),d=new q;for(let p=0;p<i.count;p++){const m=i.getX(p),_=i.getZ(p),x=this.computeRawHeight(m,_);i.setY(p,x),this.heightCache[p]=x}n.computeVertexNormals();const g=n.attributes.normal;for(let p=0;p<i.count;p++){const m=i.getX(p),_=i.getZ(p),x=i.getY(p),T=1-g.getY(p),A=xs(m*.025,_*.025,3),w=this.roads.queryClosest(m,_);d.copy(o).lerp(l,Qt(.38,.72,A));const C=this.getTeaZoneWeight(m,_);if(C>.01){const M=.5+.5*Math.sin(x*2.6);d.lerp(a,C*(.62+M*.3))}if(w.dist<w.halfWidth+4.8){const M=1-Qt(w.halfWidth-.5,w.halfWidth+4.8,w.dist),P=w.kind==="coastal"?u:c;d.lerp(P,M*.85)}if(T>.24&&x>16&&d.lerp(h,Qt(.24,.48,T)*.82),x<3.6||m>152){const M=Math.max(1-Qt(.6,3.6,x),Qt(154,186,m)*(1-Qt(3.5,9,x))),P=x<.7?f:u;d.lerp(P,ae(M,0,1))}const S=Math.abs(_-this.getRiverCenterZ(m));m<95&&m>-95&&S<12&&d.lerp(c,(1-Qt(3,12,S))*.65),s[p*3]=d.r,s[p*3+1]=d.g,s[p*3+2]=d.b}n.setAttribute("color",new Ae(s,3));const v=new gt({vertexColors:!0,roughness:.94,metalness:.02,flatShading:!1});this.mesh=new Z(n,v),this.mesh.receiveShadow=!0,this.mesh.castShadow=!1}mesh;segments=200;heightCache;gridStep;getRiverCenterZ(t){return-118+Math.sin(t*.028)*16+Math.cos(t*.055)*6}getTeaZoneWeight(t,e){const n=Qt(-2,-46,t)*Qt(-320,-190,t),i=Qt(82,20,e)*Qt(-270,-180,e),s=Qt(-3,-24,t)*Qt(68,30,e)*Qt(-60,-10,e);return ae(Math.max(n*i,s*.95),0,1)}computeRawHeight(t,e){const n=xs(t*.0085+1.3,e*.0085-2.1,4),i=xs(t*.032,e*.032,3);let s=11.5+(n-.45)*14+(i-.5)*2.2;const o=Qt(-10,-240,t),a=Qt(140,-220,e),l=Math.pow(xs(t*.006-4,e*.006+3.1,4),1.35);s+=o*(22+l*76)*(.45+.55*a);const c=Qt(-175,-360,e)*Qt(180,-40,t);s+=c*(34+xs(t*.009,e*.009,3)*48);const h=this.getTeaZoneWeight(t,e);if(h>.05){const M=Math.round(s/2.2)*2.2;s=_e(s,M,h*.22)}const u=Qt(52,186,t),f=205+Math.sin(e*.015)*22+Math.cos(e*.032)*8,d=Qt(148,f,t),g=-6.5*Qt(f-4,f+56,t);s=_e(s,5.2+(i-.5)*.8,u*.65),s=_e(s,.9,d),t>f&&(s=_e(.9,g,Qt(f,f+45,t)));const v=Math.hypot((t-48)/88,(e-142)/52),p=1-Qt(.58,1.08,v);s=_e(s,9.5,p);const m=Math.hypot(t-0,e-28),_=1-Qt(14,34,m);s=_e(s,14.5,_*.85);const x=Math.hypot(t-13.5,e-14),y=1-Qt(8,22,x);s=_e(s,14.2,y*.92);const T=Qt(18,52,t)*(1-Qt(22,68,Math.abs(e-8)));s-=T*4.2;const A=this.getRiverCenterZ(t),w=Math.abs(e-A),C=Qt(-105,-75,t)*Qt(155,118,t);if(w<14&&C>.01){const M=(1-Qt(2.5,14,w))*C;s=_e(s,.15,M*.82)}const S=this.roads.queryClosest(t,e);return S.dist<S.halfWidth+5&&S.kind==="coastal"&&(s=_e(s,Math.max(2.6,s),1-Qt(S.halfWidth,S.halfWidth+4,S.dist))),Math.max(-8,s)}getHeight(t,e){const n=nn/2,i=ae((t+n)/this.gridStep,0,this.segments-.001),s=ae((e+n)/this.gridStep,0,this.segments-.001),o=Math.floor(i),a=Math.floor(s),l=i-o,c=s-a,h=this.segments+1,u=this.heightCache[a*h+o],f=this.heightCache[a*h+(o+1)],d=this.heightCache[(a+1)*h+o],g=this.heightCache[(a+1)*h+(o+1)];return _e(_e(u,f,l),_e(d,g,l),c)}getNormal(t,e,n=new R){const s=this.getHeight(t-1.4,e),o=this.getHeight(t+1.4,e),a=this.getHeight(t,e-1.4),l=this.getHeight(t,e+1.4);return n.set(s-o,1.4*2,a-l).normalize()}getSurface(t,e){const n=this.getHeight(t,e);if(n<Ze+.35)return"water";const i=this.roads.queryClosest(t,e);return i.dist<i.halfWidth+.8?i.kind==="laterite"?"laterite":"road":t>164||n<2.2?"sand":"grass"}getBiome(t,e){return t>142?"coast":e>88&&t>-65&&t<142?"town":t<-38?"mountains":"offroad"}}class Xr extends Z{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new We;const n=this,i=e.color!==void 0?new q(e.color):new q(8355711),s=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||Xr.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new Wn,u=new R,f=new R,d=new R,g=new zt,v=new R(0,0,-1),p=new Jt,m=new R,_=new R,x=new Jt,y=new zt,T=this.camera,A=new an(s,o,{samples:c,type:yn}),w=new xe({name:l.name!==void 0?l.name:"unspecified",uniforms:es.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=A.texture,w.uniforms.color.value=i,w.uniforms.textureMatrix.value=y,this.material=w,this.onBeforeRender=function(C,S,M){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),m.subVectors(f,d),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(f),g.extractRotation(M.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(d),_.subVectors(f,v),_.reflect(u).negate(),_.add(f),T.position.copy(m),T.up.set(0,1,0),T.up.applyMatrix4(g),T.up.reflect(u),T.lookAt(_),T.far=M.far,T.updateMatrixWorld(),T.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(T.projectionMatrix),y.multiply(T.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(T.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const U=T.projectionMatrix;x.x=(Math.sign(p.x)+U.elements[8])/U.elements[0],x.y=(Math.sign(p.y)+U.elements[9])/U.elements[5],x.z=-1,x.w=(1+U.elements[10])/U.elements[14],p.multiplyScalar(2/p.dot(x)),U.elements[2]=p.x,U.elements[6]=p.y,U.elements[10]=p.z+1-a,U.elements[14]=p.w,n.visible=!1;const B=C.getRenderTarget(),H=C.xr.enabled,k=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(A),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,T),C.xr.enabled=H,C.shadowMap.autoUpdate=k,C.setRenderTarget(B);const L=M.viewport;L!==void 0&&C.state.viewport(L),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()}}}Xr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};class xv{group=new he;riverReflector;oceanUniforms;constructor(t){this.oceanUniforms={uTime:{value:0},uDeepColor:{value:new q("#1a4a5e")},uShallowColor:{value:new q("#3b868e")},uSunColor:{value:new q("#ffd391")},uSunDir:{value:new R(-.6,.25,-.7).normalize()},uFogColor:{value:new q("#c8bc9e")},uFogDensity:{value:.0024}};const e=new xe({transparent:!0,uniforms:this.oceanUniforms,vertexShader:`
        uniform float uTime;
        varying vec3 vWorldPos;
        varying float vWave;
        void main() {
          vec3 p = position;
          float w = sin(p.x * 0.14 + uTime * 1.4) * 0.14 + cos(p.y * 0.11 + uTime * 1.1) * 0.12;
          p.z += w;
          vec4 wp = modelMatrix * vec4(p, 1.0);
          vWorldPos = wp.xyz;
          vWave = w;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uDeepColor;
        uniform vec3 uShallowColor;
        uniform vec3 uSunColor;
        uniform vec3 uSunDir;
        uniform vec3 uFogColor;
        uniform float uFogDensity;
        varying vec3 vWorldPos;
        varying float vWave;

        void main() {
          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          // Procedural gentle ripple normal
          float nx = cos(vWorldPos.x * 0.35 + uTime * 1.6) * 0.08 + sin(vWorldPos.z * 0.55 - uTime * 1.3) * 0.06;
          float nz = sin(vWorldPos.z * 0.32 + uTime * 1.4) * 0.08;
          vec3 n = normalize(vec3(nx, 1.0, nz));

          float fresnel = pow(1.0 - max(dot(viewDir, n), 0.0), 3.0);
          vec3 baseCol = mix(uDeepColor, uShallowColor, clamp(0.35 + fresnel * 0.65, 0.0, 1.0));

          // Golden sun glitter shimmer across the Arabian Sea!
          vec3 halfVec = normalize(normalize(uSunDir) + viewDir);
          float spec = pow(max(dot(n, halfVec), 0.0), 64.0);
          baseCol += uSunColor * spec * 1.25;

          // Coastal surf foam near shoreline X ≈ 195..218
          float foamBand = smoothstep(225.0, 204.0, vWorldPos.x) * (0.55 + 0.45 * sin(vWorldPos.x * 0.7 - uTime * 2.2));
          baseCol = mix(baseCol, vec3(0.92, 0.95, 0.94), clamp(foamBand * 0.48, 0.0, 0.65));

          // Exponential fog match
          float dist = length(cameraPosition - vWorldPos);
          float fogFactor = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
          baseCol = mix(baseCol, uFogColor, clamp(fogFactor, 0.0, 1.0));

          gl_FragColor = vec4(baseCol, 0.86);
        }
      `}),n=new Re(780,1200,56,56),i=new Z(n,e);i.rotation.x=-Math.PI/2,i.position.set(510,Ze+.15,0),this.group.add(i);const s=[],o=[],a=40;for(let u=0;u<=a;u++){const f=-105+u/a*260,d=t.getRiverCenterZ(f);if(s.push(f,.52,d-7.5,f,.52,d+7.5),u<a){const g=u*2;o.push(g,g+2,g+1,g+1,g+2,g+3)}}const l=new de;l.setAttribute("position",new Ft(s,3)),l.setIndex(o),l.computeVertexNormals();const c=new gt({color:"#2e7d82",roughness:.14,metalness:.35,transparent:!0,opacity:.62});this.group.add(new Z(l,c));const h=new Re(180,26);this.riverReflector=new Xr(h,{clipBias:.004,textureWidth:512,textureHeight:512,color:7250856}),this.riverReflector.rotation.x=-Math.PI/2,this.riverReflector.position.set(12,.48,t.getRiverCenterZ(12)),this.group.add(this.riverReflector)}setReflectionsEnabled(t){this.riverReflector.visible=t}update(t,e,n,i){this.oceanUniforms.uTime.value=t,this.oceanUniforms.uSunColor.value.copy(e),this.oceanUniforms.uFogColor.value.copy(n),this.oceanUniforms.uFogDensity.value=i}}function yv(r,t,e,n){const i=new Map;for(const o of t)i.set(o.symbol,o);let s=r;for(let o=0;o<e;o++){let a="";for(let l=0;l<s.length;l++){const c=s[l],h=i.get(c);if(!h){a+=c;continue}const u=h.replacements.reduce((g,v)=>g+v.weight,0);let f=n()*u,d=h.replacements[0].text;for(const g of h.replacements)if(f-=g.weight,f<=0){d=g.text;break}a+=d}s=a}return s}function Mv(r,t,e,n,i,s,o,a,l,c,h){const u=new R().subVectors(s,i),f=u.length();if(f<.001)return;const d=u.clone().divideScalar(f),g=Math.abs(d.y)<.92?new R(0,1,0):new R(1,0,0),v=new R().crossVectors(g,d).normalize(),p=new R().crossVectors(d,v).normalize(),m=r.length/3;for(let _=0;_<=l;_++){const x=_/l,y=x*Math.PI*2,T=Math.cos(y),A=Math.sin(y),w=v.x*T+p.x*A,C=v.y*T+p.y*A,S=v.z*T+p.z*A;r.push(i.x+w*o,i.y+C*o,i.z+S*o),t.push(w,C,S),e.push(x,c),r.push(s.x+w*a,s.y+C*a,s.z+S*a),t.push(w,C,S),e.push(x,h)}for(let _=0;_<l;_++){const x=m+_*2;n.push(x,x+2,x+1),n.push(x+1,x+2,x+3)}}function Sv(r,t,e,n,i,s,o,a){const l=new Ga(1,1),c=l.attributes.position,h=l.attributes.normal,u=l.attributes.uv,f=r.length/3,d=a()*Math.PI*2,g=Math.cos(d),v=Math.sin(d);for(let p=0;p<c.count;p++){const m=c.getX(p),_=c.getY(p),x=c.getZ(p),y=.88+Math.sin(m*3.1+x*2.7+d)*.16,T=m*s*y,A=_*o*y,w=x*s*y,C=T*g-w*v,S=T*v+w*g;r.push(i.x+C,i.y+A,i.z+S);const M=h.getX(p),P=h.getY(p),U=h.getZ(p);t.push(M*g-U*v,P,M*v+U*g),e.push(u.getX(p),u.getY(p))}if(l.index){const p=l.index;for(let m=0;m<p.count;m++)n.push(f+p.getX(m))}else for(let p=0;p<c.count;p++)n.push(f+p);l.dispose()}function wc(r){const t=Is(r.seed??1337),e=yv(r.axiom,r.rules,r.iterations,t),n=r.radialSegments??6,i=Cs.degToRad(r.angleDeg),s=Cs.degToRad(r.angleJitterDeg??7),o=r.tropism??new R(0,.08,0),a=[],l=[],c=[],h=[],u=[],f=[],d=[],g=[],v=[],p={pos:new R(0,0,0),quat:new Oe,len:r.branchLength,radius:r.baseRadius,depth:0},m=new R(1,0,0),_=new R(0,1,0),x=new R(0,0,1),y=new Oe,T=new R;let A=0;const w=()=>(t()-.5)*2*s;for(let M=0;M<e.length;M++)switch(e[M]){case"F":{T.set(0,1,0).applyQuaternion(p.quat),T.add(o).normalize();const U=p.pos.clone().addScaledVector(T,p.len),B=Math.max(.055,p.radius*r.radiusDecay);Mv(a,l,c,h,p.pos,U,p.radius,B,p.depth===0?Math.max(6,n):Math.max(5,n-1),p.depth*.6,(p.depth+1)*.6),p.pos.copy(U),p.radius=B,p.len*=r.lengthDecay,p.depth+=1;break}case"L":{const U=1.65+t()*.85,B=U*(.58+t()*.16);Sv(u,f,d,g,p.pos,U,B,t),A++;break}case"+":y.setFromAxisAngle(x,i+w()),p.quat.multiply(y);break;case"-":y.setFromAxisAngle(x,-(i+w())),p.quat.multiply(y);break;case"&":y.setFromAxisAngle(m,i+w()),p.quat.multiply(y);break;case"^":y.setFromAxisAngle(m,-(i+w())),p.quat.multiply(y);break;case"/":y.setFromAxisAngle(_,i*1.4+w()),p.quat.multiply(y);break;case"\\":y.setFromAxisAngle(_,-(i*1.4+w())),p.quat.multiply(y);break;case"[":v.push({pos:p.pos.clone(),quat:p.quat.clone(),len:p.len,radius:p.radius,depth:p.depth});break;case"]":{const U=v.pop();U&&(p.pos.copy(U.pos),p.quat.copy(U.quat),p.len=U.len,p.radius=U.radius,p.depth=U.depth);break}}const C=new de;C.setAttribute("position",new Ft(a,3)),C.setAttribute("normal",new Ft(l,3)),C.setAttribute("uv",new Ft(c,2)),C.setIndex(h);const S=new de;return S.setAttribute("position",new Ft(u,3)),S.setAttribute("normal",new Ft(f,3)),S.setAttribute("uv",new Ft(d,2)),S.setIndex(g),{woodGeometry:C,foliageGeometry:S,tipCount:A}}function bv(){const r=wc({axiom:"FA",rules:[{symbol:"A",replacements:[{text:"[+F/A][-F\\A][&F^L][^F/AL]",weight:.6},{text:"[+F\\AL][&F/A][^-FAL]",weight:.4}]}],iterations:2,branchLength:3.1,lengthDecay:.84,baseRadius:.46,radiusDecay:.68,angleDeg:32,angleJitterDeg:9,tropism:new R(0,.14,0),radialSegments:6,seed:1088}),t=wc({axiom:"FFB",rules:[{symbol:"B",replacements:[{text:"[+F/BL][-F\\B][&FL]",weight:.55},{text:"F[+FL][-F\\B][^F/BL]",weight:.45}]}],iterations:2,branchLength:2.55,lengthDecay:.88,baseRadius:.36,radiusDecay:.72,angleDeg:28,angleJitterDeg:8,tropism:new R(0,.24,0),radialSegments:6,seed:2049});return[r,t]}class wv{constructor(t,e,n){this.terrain=t,this.roads=e,this.textures=n;const i=Is(912026);this.buildTeaTerraces(i),this.buildCoconutPalms(i),this.buildTropicalTrees(i),this.buildFernsAndRocks(i),this.buildGrass(i)}group=new he;scalables=[];applyDensity(t){for(const e of this.scalables)e.mesh.count=Math.max(8,Math.round(e.maxCount*t))}register(t,e){this.group.add(t),this.scalables.push({mesh:t,maxCount:e})}isInsideLandmark(t,e,n=4){for(const i of qe)if(qi(t,e,i.x,i.z)<i.radius+n)return!0;return!1}buildTeaTerraces(t){const e=[],n=new q("#2d6a24"),i=new q("#40852a"),s=new q("#23541d");for(let h=-215;h<=-6;h+=4.2)for(let u=-155;u<=58;u+=3.6){if(this.terrain.getTeaZoneWeight(h,u)<.22)continue;const d=h+(t()-.5)*1.1,g=u+(t()-.5)*1;if(this.roads.isNearRoad(d,g,2.2)||this.isInsideLandmark(d,g,2))continue;const v=this.terrain.getHeight(d,g);if(v<6)continue;const p=new q().copy(n).lerp(t()>.45?i:s,t());e.push({x:d,y:v+.32,z:g,sx:1.7+t()*.9,sy:.65+t()*.28,sz:1.35+t()*.6,ry:.35+Math.sin(u*.06)*.4+(t()-.5)*.2,col:p})}const o=new xi(1,7,5);o.scale(1,.72,1);const a=new gt({map:this.textures.teaFoliage,roughness:.9,metalness:0}),l=new Hn(o,a,e.length);l.receiveShadow=!0,l.castShadow=!1;const c=new le;e.forEach((h,u)=>{c.position.set(h.x,h.y,h.z),c.rotation.set(0,h.ry,0),c.scale.set(h.sx,h.sy,h.sz),c.updateMatrix(),l.setMatrixAt(u,c.matrix),l.setColorAt(u,h.col)}),l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),this.register(l,e.length)}buildCoconutPalms(t){const e=[],n=[[-10.5,6,1.15,.6],[-14.5,-18,1.05,1.4],[21,26,1.12,-.9],[24.5,8,1,-2.1],[19,-6,.96,-1.5],[33,18,1.08,.8],[-8,24,.95,1.9]];for(const[_,x,y,T]of n)e.push({x:_,y:this.terrain.getHeight(_,x),z:x,scale:y,rotY:T,lean:.16});const i=hi({minX:132,maxX:202,minZ:-220,maxZ:220,radius:9.5,maxSamples:190,seed:3101,accept:(_,x)=>{if(this.roads.isNearRoad(_,x,3.8)||this.isInsideLandmark(_,x,3.5))return!1;const y=this.terrain.getHeight(_,x);return y>=Ze+.8&&y<=24}}),s=hi({minX:-48,maxX:138,minZ:-215,maxZ:215,radius:17.5,maxSamples:160,seed:3202,accept:(_,x)=>{if(this.roads.isNearRoad(_,x,4)||this.isInsideLandmark(_,x,4)||Math.hypot(_-0,x-30)<14)return!1;const y=this.terrain.getHeight(_,x);return y>=Ze+1.2&&y<=26}});for(const _ of[...i,...s]){const x=this.terrain.getHeight(_.x,_.z);e.push({x:_.x,y:x-.15,z:_.z,scale:.82+t()*.52,rotY:t()*Math.PI*2,lean:.1+t()*.22})}const o=new Ha([new R(0,0,0),new R(.45,3,.1),new R(1.15,6.2,.15),new R(1.7,9.2,0)]),a=new Wa(o,8,.23,6,!1),l=new gt({map:this.textures.bark,roughness:.92}),c=new Hn(a,l,e.length);c.castShadow=!0,c.receiveShadow=!0;const h=new Re(1.85,5.4,2,7),u=h.attributes.position;for(let _=0;_<u.count;_++){const x=u.getX(_),y=(u.getY(_)+2.7)/5.4,T=y*4.85,A=Math.sin(y*Math.PI*.62)*1.15-y*y*2.55,w=-Math.abs(x)*.22;u.setX(_,x*(1-.15*y)),u.setY(_,A+w),u.setZ(_,T)}h.computeVertexNormals();const f=new gt({map:this.textures.palmFrond,alphaTest:.38,side:Ne,roughness:.78}),d=7,g=new Hn(h,f,e.length*d);g.castShadow=!0;const v=new le,p=new le,m=new q;e.forEach((_,x)=>{v.position.set(_.x,_.y,_.z),v.rotation.set(0,_.rotY,_.lean*.4),v.scale.setScalar(_.scale),v.updateMatrix(),c.setMatrixAt(x,v.matrix);const y=new R(1.7,9.2,0).applyMatrix4(v.matrix);m.setHSL(.26+t()*.04,.48,.34+t()*.1);for(let T=0;T<d;T++){p.position.copy(y);const A=T/d*Math.PI*2+_.rotY;p.rotation.set(.18+T%2*.18,A,0),p.scale.setScalar(_.scale*(.9+T%3*.08)),p.updateMatrix();const w=x*d+T;g.setMatrixAt(w,p.matrix),g.setColorAt(w,m)}}),c.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),this.register(c,e.length),this.register(g,e.length*d)}buildTropicalTrees(t){const e=[],n=[],i=[[11.5,4.5,1.05,0],[21.5,12,1.18,0],[27.5,20.5,1.02,1],[15.5,-10.5,.98,1],[-14.5,-36,1.08,0],[10,-28,1.06,1]];for(const[h,u,f,d]of i){const g={x:h,y:this.terrain.getHeight(h,u)-.25,z:u,sx:f,sy:f*1.06,ry:t()*Math.PI*2,col:new q(d===0?"#355f25":"#2d5323")};d===0?e.push(g):n.push(g)}const s=hi({minX:-275,maxX:162,minZ:-255,maxZ:245,radius:17.5,maxSamples:320,seed:4410,accept:(h,u)=>{if(this.terrain.getTeaZoneWeight(h,u)>.32&&t()>.16||this.roads.isNearRoad(h,u,4.8)||this.isInsideLandmark(h,u,5)||Math.hypot(h-0,u-24)<17||u>108&&u<174&&h>-28&&h<126)return!1;const f=this.terrain.getHeight(h,u);return f>=Ze+1.5&&f<=72}});for(const h of s){const u=this.terrain.getHeight(h.x,h.z),f={x:h.x,y:u-.25,z:h.z,sx:.72+t()*.56,sy:.76+t()*.62,ry:t()*Math.PI*2,col:new q().setHSL(.24+t()*.06,.4+t()*.18,.26+t()*.12)};t()>.48?e.push(f):n.push(f)}const o=bv(),a=new gt({map:this.textures.bark,roughness:.94}),l=new gt({map:this.textures.teaFoliage,roughness:.88,metalness:0}),c=new le;[e,n].forEach((h,u)=>{if(h.length===0)return;const f=o[u],d=new Hn(f.woodGeometry,a,h.length);d.castShadow=!0,d.receiveShadow=!0;const g=new Hn(f.foliageGeometry,l,h.length);g.castShadow=!0,g.receiveShadow=!0,h.forEach((v,p)=>{c.position.set(v.x,v.y,v.z),c.rotation.set(0,v.ry,0),c.scale.set(v.sx,v.sy,v.sx),c.updateMatrix(),d.setMatrixAt(p,c.matrix),g.setMatrixAt(p,c.matrix),g.setColorAt(p,v.col)}),d.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),this.register(d,h.length),this.register(g,h.length)})}buildFernsAndRocks(t){const e=hi({minX:-180,maxX:162,minZ:-180,maxZ:162,radius:8.5,maxSamples:460,seed:5510,accept:(f,d)=>{if(this.roads.isNearRoad(f,d,1.4))return!1;const g=this.terrain.getHeight(f,d);return g>=Ze+1.2&&g<=55}}),n=new qn(.95,1.15,5);n.scale(1.3,.7,1.1),n.translate(0,.3,0);const i=new gt({roughness:.9}),s=new Hn(n,i,e.length),o=new le,a=new q;e.forEach((f,d)=>{const g=this.terrain.getHeight(f.x,f.z);o.position.set(f.x,g,f.z),o.rotation.set(0,t()*Math.PI*2,0);const v=.6+t()*.85;o.scale.set(v,v*(.65+t()*.45),v),o.updateMatrix(),s.setMatrixAt(d,o.matrix),a.setHSL(.25+t()*.05,.45,.25+t()*.12),s.setColorAt(d,a)}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),this.register(s,e.length);const l=hi({minX:-220,maxX:175,minZ:-215,maxZ:195,radius:19.5,maxSamples:130,seed:6620,accept:(f,d)=>this.roads.isNearRoad(f,d,2.8)?!1:this.terrain.getHeight(f,d)>=Ze+.5}),c=new kr(1.15,1),h=new gt({color:"#6b675e",roughness:.96}),u=new Hn(c,h,l.length);u.castShadow=!0,u.receiveShadow=!0,l.forEach((f,d)=>{const g=this.terrain.getHeight(f.x,f.z);o.position.set(f.x,g+.15,f.z),o.rotation.set(t()*.5,t()*Math.PI*2,t()*.5),o.scale.set(.7+t()*1.4,.5+t()*.85,.7+t()*1.3),o.updateMatrix(),u.setMatrixAt(d,o.matrix)}),u.instanceMatrix.needsUpdate=!0,this.register(u,l.length)}buildGrass(t){const e=hi({minX:-150,maxX:150,minZ:-150,maxZ:150,radius:4.5,maxSamples:1200,seed:7733,accept:(p,m)=>{if(this.roads.isNearRoad(p,m,1.8)||this.isInsideLandmark(p,m,2.5)||this.terrain.getTeaZoneWeight(p,m)>.4)return!1;const _=this.terrain.getHeight(p,m);return _>Ze+1.5&&_<45}}),n=new Re(.8,.8);n.translate(0,.4,0);const i=new de,s=n.clone();s.rotateY(Math.PI/2);const o=n.attributes.position.array,a=s.attributes.position.array,l=new Float32Array(o.length+a.length);l.set(o),l.set(a,o.length);const c=n.attributes.uv.array,h=s.attributes.uv.array,u=new Float32Array(c.length+h.length);u.set(c),u.set(h,c.length),i.setAttribute("position",new Ae(l,3)),i.setAttribute("uv",new Ae(u,2));const f=new gt({map:this.textures.grassBlade,alphaTest:.5,side:Ne,transparent:!0,roughness:1}),d=new Hn(i,f,e.length),g=new le,v=new q;e.forEach((p,m)=>{const _=this.terrain.getHeight(p.x,p.z);g.position.set(p.x,_-.05,p.z),g.rotation.set(0,t()*Math.PI,0);const x=.7+t()*1;g.scale.set(x,x*(.8+t()*.4),x),g.updateMatrix(),d.setMatrixAt(m,g.matrix),v.setHSL(.24+t()*.08,.4+t()*.2,.3+t()*.2),d.setColorAt(m,v)}),d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),this.register(d,e.length)}}function Ev(r,t,e,n=.12,i=4){const s=new wt(r,t,e,4,4,4);return s.computeVertexNormals(),s}function Ec(r,t,e,n){const i=document.createElement("canvas");i.width=512,i.height=128;const s=i.getContext("2d");s.fillStyle=e,s.fillRect(0,0,512,128),s.strokeStyle="#f59e0b",s.lineWidth=8,s.strokeRect(6,6,500,116),s.fillStyle=n,s.font="bold 42px Rajdhani, Arial, sans-serif",s.textAlign="center",s.fillText(r,256,58),s.fillStyle="#fde68a",s.font="600 22px Inter, Arial, sans-serif",s.fillText(t,256,98);const o=new sn(i);return o.colorSpace=Se,new Z(new Re(6.4,1.6),new Zn({map:o,side:Ne}))}class Tv{constructor(t,e){this.terrain=t,this.textures=e,this.buildDesignatedCamps(),this.buildParkedShowcaseJeep(),this.buildKeralaVillage(),this.buildStreetLights()}group=new he;campVisuals=[];streetLightBulbs=[];streetLights=[];buildDesignatedCamps(){for(const t of qe)t.type==="camp"&&this.spawnCampSite(t.x,t.z)}spawnCampSite(t,e){const n=new he,i=this.terrain.getHeight(t,e);n.position.set(t,i,e);const s=new gt({color:"#9c9273",roughness:.9}),o=new Z(new qn(2.15,1.9,6),s);o.position.set(-2.3,.92,-.6),o.scale.set(1.1,1,1.35),o.castShadow=!0,o.receiveShadow=!0,n.add(o);const a=new Z(new qn(.75,1.25,3),new Zn({color:"#1b1d17"}));a.position.set(-2.1,.62,1.15),a.rotation.x=.2,n.add(a);const l=new gt({color:"#5f5b55",roughness:.95});for(let v=0;v<9;v++){const p=v/9*Math.PI*2,m=new Z(new kr(.24,0),l);m.position.set(1.15+Math.cos(p)*.72,.14,.65+Math.sin(p)*.72),m.scale.set(1.2,.7,1),n.add(m)}const c=new gt({color:"#4c321f",roughness:.95});for(let v=0;v<3;v++){const p=new Z(new se(.08,.09,1.15,6),c);p.position.set(1.15,.22,.65),p.rotation.set(.32,v*Math.PI/3,1.15),n.add(p)}const h=new Zn({color:"#ff9928"}),u=new Z(new qn(.38,1.05,6),h);u.position.set(1.15,.62,.65),n.add(u);const f=new Ma(new Cr({map:this.textures.glowSprite,transparent:!0,blending:Kn,depthWrite:!1}));f.position.set(1.15,.85,.65),f.scale.set(2.8,2.8,1),n.add(f);const d=new $l("#ff9a38",12,20,1.5);d.position.set(1.15,1.3,.65),n.add(d);const g=[];for(let v=0;v<4;v++){const p=new Ma(new Cr({map:this.textures.smokeSprite,transparent:!0,opacity:.35,depthWrite:!1}));p.position.set(1.15,1.5+v*1.1,.65),p.scale.setScalar(.9+v*.4),n.add(p),g.push(p)}for(const[v,p]of[[-.2,1.7],[2.6,1.5]]){const m=new Z(new se(.34,.4,.48,8),c);m.position.set(v,.22,p),m.castShadow=!0,n.add(m)}return this.group.add(n),this.campVisuals.push({flame:u,glow:f,light:d,smoke:g,basePos:new R(1.15,1,.65),phase:Math.random()*Math.PI*2}),n}buildParkedShowcaseJeep(){const t=Wr("offroad_jeep"),e=Ur(t,this.textures),n=19.2,i=14.5;e.root.position.set(n,this.terrain.getHeight(n,i)+.05,i),e.root.rotation.y=-.78,this.group.add(e.root)}buildKeralaBuilding(t,e,n,i,s,o,a=0,l){const c=new he,h=this.terrain.getHeight(t,e);c.position.set(t,h,e),c.rotation.y=a;const u=new Z(Ev(n,i,s,.15,4),new gt({color:o,roughness:.88}));u.position.y=i/2,u.castShadow=!0,u.receiveShadow=!0,c.add(u);const f=new Z(new qn(Math.max(n,s)*.78,i*.55,4),Mr({map:this.textures.terracottaRoof,heightMap:this.textures.terracottaHeight,normalMap:this.textures.terracottaNormal,normalScale:1.3,aoMap:this.textures.terracottaAO,aoMapIntensity:.65,heightScale:.048,roughness:.82}));f.position.y=i+i*.25,f.rotation.y=Math.PI/4,f.scale.set(n/Math.max(n,s),1,s/Math.max(n,s)),f.castShadow=!0,c.add(f);const d=new Z(new wt(n*1.02,.2,2.2),new gt({color:"#8f3a20",roughness:.9}));d.position.set(0,i*.65,s/2+1),d.rotation.x=.22,c.add(d);const g=new Z(new wt(1.6,2.4,.14),new gt({color:"#3b2416",roughness:.9}));g.position.set(0,1.2,s/2+.04),c.add(g);const v=new gt({color:"#fde68a",emissive:"#f59e0b",emissiveIntensity:.25});for(const p of[-n*.28,n*.28]){const m=new Z(new wt(1.2,1.1,.12),v);m.position.set(p,i*.52,s/2+.04),c.add(m)}if(l){const p=Ec(l.title,l.sub,l.bg,"#fff8e1");p.position.set(0,i*.86,s/2+.95),c.add(p)}this.group.add(c)}buildKeralaVillage(){this.buildKeralaBuilding(34,154,11.5,4.6,7.2,"#f1e4c8",Math.PI,{title:"VILLAGE MARKET",sub:"SELL MEAT (₹1,400) • SADYA & CHAI",bg:"#1c4532"}),this.buildKeralaBuilding(18,153,6.8,3.8,5.5,"#dbeafe",Math.PI,{title:"CHAYA KADA",sub:"HOT TEA • PAZHAMPORI • SNACKS",bg:"#1e3a8a"}),this.buildKeralaBuilding(78,155,14.5,5.4,8.5,"#f5d7a8",Math.PI,{title:"MALABAR GARAGE",sub:"BUY BIKE • AUTO • 4x4 • VAN • KSRTC",bg:"#7f1d1d"});const t=[[-10,154,8,4,6,"#e7e0cf",Math.PI],[-28,126,7.5,3.8,6,"#f6d5c4",0],[56,126,7.2,4.1,6.2,"#cfe4d5",0],[108,153,8.5,4.2,6.5,"#f3e7c6",Math.PI],[126,125,7,3.9,5.8,"#e3d1e8",0],[152,108,6.5,3.6,5.5,"#f7e4b5",-Math.PI/2]];for(const[a,l,c,h,u,f,d]of t)this.buildKeralaBuilding(a,l,c,h,u,f,d);const e=new he,n=-20,i=-104;e.position.set(n,this.terrain.getHeight(n,i),i);const s=new Z(new se(.1,.1,3.2,6),new gt({color:"#4b5563"}));s.position.y=1.6,e.add(s);const o=Ec("PERIYAR FORD","4X4 RECOMMENDED • WATCH FOR WILDLIFE","#92400e","#fef3c7");o.scale.set(.55,.55,1),o.position.y=3.2,e.add(o),this.group.add(e)}buildStreetLights(){const t=[[-14,146],[8,146],[34,146],[58,146],[82,146],[110,146],[164,102],[168,52],[168,2],[170,-52]],e=new gt({color:"#52525b",roughness:.7});for(const[n,i]of t){const s=new he,o=this.terrain.getHeight(n,i);s.position.set(n,o,i);const a=new Z(new se(.1,.14,6.4,6),e);a.position.y=3.2,s.add(a);const l=new Z(new wt(1.5,.1,.12),e);l.position.set(.65,6.3,0),s.add(l);const c=new gt({color:"#ffe5a3",emissive:"#ffbe55",emissiveIntensity:.1}),h=new Z(new wt(.65,.16,.34),c);if(h.position.set(1.25,6.2,0),s.add(h),this.streetLightBulbs.push(c),i>130){const u=new $l("#ffbd59",0,26,1.6);u.position.set(1.25,5.8,0),s.add(u),this.streetLights.push(u)}this.group.add(s)}}updateNightLights(t){const e=Math.max(.05,t*2.4);for(const i of this.streetLightBulbs)i.emissiveIntensity=e;const n=t>.25?t*18:0;for(const i of this.streetLights)i.intensity=n}update(t,e){for(const n of this.campVisuals){const i=.85+Math.sin(t*12+n.phase)*.15+Math.sin(t*23+n.phase)*.08;n.flame.scale.set(.92+i*.16,.85+i*.35,.92+i*.16),n.glow.scale.setScalar(2.3+i*.85),n.light.intensity=(10+e*18)*i,n.smoke.forEach((s,o)=>{const a=(t*.35+o*.25+n.phase)%1;s.position.set(n.basePos.x+Math.sin(t*.8+o)*.45*a,n.basePos.y+.4+a*4.5,n.basePos.z+a*.9),s.scale.setScalar(.7+a*1.9),s.material.opacity=(1-a)*.34})}}}class Av{constructor(t,e,n,i,s,o,a){this.scene=t,this.terrain=e,this.textures=n,this.preset=i,this.visual=Ur(i,n),this.position.set(s,e.getHeight(s,o),o),this.heading=a,this.visual.root.position.copy(this.position),this.visual.root.rotation.y=a,this.scene.add(this.visual.root)}preset;visual;position=new R;heading=0;speed=0;speedKmh=0;steerValue=0;surface="laterite";bodyRoll=0;bodyPitch=0;wheelSpin=0;camYawOffset=0;camPitch=.24;camZoom=1;cameraMode=0;camPos=new R;camLook=new R;camInitialized=!1;cycleCameraMode(){return this.cameraMode=(this.cameraMode+1)%3,this.cameraMode===0?"Chase Camera":this.cameraMode===1?"Close Dynamic":"Cinematic Low"}terrainNormal=new R(0,1,0);tmpForward=new R;tmpTargetQuat=new Oe;tmpUp=new R(0,1,0);tmpYawQuat=new Oe;tmpAlignQuat=new Oe;setPreset(t){this.scene.remove(this.visual.root),this.preset=t,this.visual=Ur(t,this.textures),this.visual.root.position.copy(this.position),this.visual.root.rotation.y=this.heading,this.scene.add(this.visual.root)}teleport(t,e,n=this.heading){this.position.set(t,this.terrain.getHeight(t,e),e),this.heading=n,this.speed=0,this.speedKmh=0,this.camInitialized=!1}updateHeadlights(t){const e=t>.22;if(this.visual.headlightBeam&&(this.visual.headlightBeam.intensity=e?this.preset.headlightIntensity*t:0),this.visual.headlightCone){const n=this.visual.headlightCone.material;n.uniforms.uOpacity.value=e?Math.min(.14,(t-.18)*.18):0,this.visual.headlightCone.visible=e}for(const n of this.visual.headlightBulbs)n.emissiveIntensity=e?2.4*t:.25}getForwardVector(t=new R){return t.set(-Math.sin(this.heading),0,-Math.cos(this.heading))}update(t,e,n,i,s){const o=n.getThrottle(),a=n.getSteer(),l=n.isDown("Space"),c=s&&n.isDown("ShiftLeft")&&o>0;this.surface=this.terrain.getSurface(this.position.x,this.position.z);const h=this.preset.maxSpeedKmh/3.6*(c?1.24:1),u=this.preset.reverseSpeedKmh/3.6;let f=1,d=this.preset.gripRoad;this.surface==="laterite"||this.surface==="grass"?(f=this.preset.offroadSpeedMult,d=this.preset.gripOffroad):this.surface==="sand"?(f=Math.max(.6,this.preset.offroadSpeedMult*.88),d=this.preset.gripSand):this.surface==="water"&&(f=this.preset.archetype==="jeep"?.68:.48,d=this.preset.gripSand*.8);const g=h*f;o>0?this.speed+=this.preset.engineForce*(c?1.38:1)*o*t:o<0&&(this.speed>.8?this.speed-=this.preset.brakeForce*t:this.speed+=this.preset.engineForce*.65*o*t),l&&(this.speed=ve(this.speed,0,5.2,t)),this.terrain.getNormal(this.position.x,this.position.z,this.terrainNormal),this.getForwardVector(this.tmpForward);const v=this.tmpForward.dot(this.terrainNormal);this.speed+=v*8.5*t,this.speed-=this.speed*this.preset.drag*t,this.speed=ae(this.speed,-u,g),Math.abs(o)<.01&&Math.abs(this.speed)<.18&&(this.speed=0),this.steerValue=ve(this.steerValue,a*this.preset.steerAngle,this.preset.steerRate,t);const p=ae(Math.abs(this.speed)/7.5,0,1),m=this.speed>=-.05?1:-1,_=1/(1+Math.abs(this.speed)*.025),x=ae(d/8.5,.55,1.15);this.heading+=this.steerValue*p*_*x*2.55*m*t,this.getForwardVector(this.tmpForward);const y=ae(this.position.x+this.tmpForward.x*this.speed*t,-_n+28,_n-28),T=ae(this.position.z+this.tmpForward.z*this.speed*t,-_n+28,_n-28),A=this.terrain.getHeight(y,T);A>Ze-.85?(this.position.x=y,this.position.z=T,this.position.y=ve(this.position.y,Math.max(Ze-.2,A),18,t)):this.speed*=.4,this.speedKmh=Math.abs(this.speed)*3.6,this.visual.root.position.copy(this.position),this.tmpAlignQuat.setFromUnitVectors(this.tmpUp,this.terrainNormal),this.tmpYawQuat.setFromAxisAngle(this.tmpUp,this.heading),this.tmpTargetQuat.copy(this.tmpAlignQuat).multiply(this.tmpYawQuat),this.visual.root.quaternion.slerp(this.tmpTargetQuat,1-Math.exp(-10*t));const w=-this.steerValue*p*this.preset.bodyRollFactor,C=(o>0?-1:o<0?1:0)*this.preset.bodyPitchFactor*(l?1.4:1);this.bodyRoll=ve(this.bodyRoll,w,this.preset.suspensionStiffness*.55,t),this.bodyPitch=ve(this.bodyPitch,C,this.preset.suspensionStiffness*.55,t);const S=(this.surface==="laterite"||this.surface==="grass")&&this.speedKmh>6?Math.sin(e*18+this.position.x*2)*.032*ae(this.speedKmh/45,0,1):0;this.visual.bodyPivot.position.y=S+Math.sin(e*2.5)*.008,this.visual.bodyPivot.rotation.z=this.bodyRoll,this.visual.bodyPivot.rotation.x=this.bodyPitch,this.visual.tailLightMat.emissiveIntensity=o<0||l?3.2:1.25,this.wheelSpin-=this.speed/this.preset.wheelRadius*t;for(const it of this.visual.wheels)it.rotation.x=this.wheelSpin;for(const it of this.visual.steerPivots)it.rotation.y=this.steerValue*.72;if(this.visual.riderRig){const it=this.visual.riderRig;it.mixer.update(t),it.headBone.rotation.y=ve(it.headBone.rotation.y,this.steerValue*.55,8,t),it.spineBone.rotation.z=ve(it.spineBone.rotation.z,this.steerValue*p*.22,8,t),it.shoulderL.rotation.x=ve(it.shoulderL.rotation.x,-this.steerValue*.18,8,t),it.shoulderR.rotation.x=ve(it.shoulderR.rotation.x,this.steerValue*.18,8,t)}const M=n.consumeMouse();Math.abs(M.yaw)>1e-4?this.camYawOffset-=M.yaw:Math.abs(this.speed)>1.8&&(this.camYawOffset=ve(this.camYawOffset,0,1.8,t)),this.camPitch=ae(this.camPitch+M.pitch,.06,.72),this.camZoom=ae(this.camZoom+M.wheel*.1,.72,1.45);const P=this.heading+this.camYawOffset,U=this.cameraMode===1?.68:this.cameraMode===2?1.18:1,B=this.cameraMode===1?.86:this.cameraMode===2?.62:1,H=this.preset.cameraDistance*this.camZoom*U,k=this.speedKmh>18?Math.sin(e*22)*.018*ae(this.speedKmh/80,0,1):0,L=new R(this.position.x+Math.sin(P)*H*Math.cos(this.camPitch),this.position.y+this.preset.cameraHeight*this.camZoom*B+Math.sin(this.camPitch)*H*.55+k,this.position.z+Math.cos(P)*H*Math.cos(this.camPitch)),D=this.terrain.getHeight(L.x,L.z)+1.4;L.y<D&&(L.y=D);const V=new R(this.position.x-Math.sin(this.heading)*3.8,this.position.y+this.preset.cameraLookHeight,this.position.z-Math.cos(this.heading)*3.8);this.camInitialized?(this.camPos.x=ve(this.camPos.x,L.x,7.5,t),this.camPos.y=ve(this.camPos.y,L.y,7.5,t),this.camPos.z=ve(this.camPos.z,L.z,7.5,t),this.camLook.x=ve(this.camLook.x,V.x,10,t),this.camLook.y=ve(this.camLook.y,V.y,10,t),this.camLook.z=ve(this.camLook.z,V.z,10,t)):(this.camPos.copy(L),this.camLook.copy(V),this.camInitialized=!0),i.position.copy(this.camPos),i.lookAt(this.camLook);const et=_e(56,66,ae((this.speedKmh-20)/95,0,1));return Math.abs(i.fov-et)>.1&&(i.fov=ve(i.fov,et,4.5,t),i.updateProjectionMatrix()),{isTurbo:c}}}class Cv{constructor(t,e,n){this.canvas=t,this.terrain=e,this.roads=n,this.ctx=t.getContext("2d"),this.northEl=document.getElementById("minimap-north"),this.activeWaypoint=qe.find(i=>i.id==="market_village")??qe[0],this.terrainCanvas=this.prerenderWorldMap(360)}ctx;terrainCanvas;northEl;activeWaypoint;cycleWaypoint(){const t=qe.findIndex(e=>e.id===this.activeWaypoint.id);return this.activeWaypoint=qe[(t+1)%qe.length],this.activeWaypoint}setWaypointById(t){const e=qe.find(n=>n.id===t);e&&(this.activeWaypoint=e)}prerenderWorldMap(t){const e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),i=n.createImageData(t,t);for(let o=0;o<t;o++)for(let a=0;a<t;a++){const l=a/t*nn-_n,c=o/t*nn-_n,h=this.terrain.getHeight(l,c),u=(o*t+a)*4;let f=56,d=94,g=46;if(h<Ze+.35)f=28,d=94,g=114;else if(l>165||h<2.2)f=202,d=180,g=132;else if(this.terrain.getTeaZoneWeight(l,c)>.25)f=46,d=116,g=48;else if(h>28){const v=Math.min(40,(h-28)*1.1);f=58+v,d=86+v,g=54+v}else c>105&&l>-45&&l<130&&(f=118,d=104,g=76);i.data[u]=f,i.data[u+1]=d,i.data[u+2]=g,i.data[u+3]=255}n.putImageData(i,0,0);const s=(o,a)=>({x:(o+_n)/nn*t,y:(a+_n)/nn*t});for(const o of this.roads.roads)n.beginPath(),o.points.forEach((a,l)=>{const c=s(a.x,a.z);l===0?n.moveTo(c.x,c.y):n.lineTo(c.x,c.y)}),n.lineCap="round",n.lineJoin="round",n.strokeStyle=o.def.kind==="laterite"?"#d9b583":"#e5e7eb",n.lineWidth=o.def.kind==="laterite"?2.8:3.6,n.stroke();return e}render(t,e,n,i,s){const o=this.canvas.width,a=this.canvas.height,l=o/2,c=a/2,h=o/2-2,u=1.65,f=this.terrainCanvas.width/nn*u,d=this.ctx;d.clearRect(0,0,o,a),d.save(),d.beginPath(),d.arc(l,c,h,0,Math.PI*2),d.clip(),d.fillStyle="#184452",d.fillRect(0,0,o,a),d.translate(l,c),d.rotate(n);const g=(t+_n)/nn*this.terrainCanvas.width,v=(e+_n)/nn*this.terrainCanvas.height;d.drawImage(this.terrainCanvas,-g*u,-v*u,this.terrainCanvas.width*u,this.terrainCanvas.height*u);const p=(_,x)=>({x:(_-t)*f,y:(x-e)*f}),m=p(this.activeWaypoint.x,this.activeWaypoint.z);d.beginPath(),d.setLineDash([5,4]),d.moveTo(0,0),d.lineTo(m.x,m.y),d.strokeStyle="#fbbf24",d.lineWidth=2.6,d.stroke(),d.setLineDash([]);for(const _ of s){if(_.state==="respawn")continue;const x=p(_.x,_.z);x.x*x.x+x.y*x.y>h*h||(d.fillStyle=_.species==="boar"?"#fb923c":"#fde047",d.beginPath(),d.arc(x.x,x.y,2.2,0,Math.PI*2),d.fill())}for(const _ of i){const x=p(_.x,_.z);d.fillStyle="#38bdf8",d.strokeStyle="#082f49",d.lineWidth=1.5,d.beginPath(),d.arc(x.x,x.y,4.4,0,Math.PI*2),d.fill(),d.stroke()}for(const _ of qe){const x=p(_.x,_.z);d.save(),d.translate(x.x,x.y),d.rotate(-n),_.type==="camp"?(d.fillStyle="#f59e0b",d.beginPath(),d.moveTo(0,-5.5),d.lineTo(5.5,4.5),d.lineTo(-5.5,4.5),d.closePath(),d.fill(),d.strokeStyle="#111",d.lineWidth=1,d.stroke()):_.type==="market"?(d.fillStyle="#22c55e",d.beginPath(),d.arc(0,0,5.2,0,Math.PI*2),d.fill(),d.strokeStyle="#052e16",d.lineWidth=1.2,d.stroke()):_.type==="garage"&&(d.fillStyle="#ef4444",d.fillRect(-4.6,-4.6,9.2,9.2),d.strokeStyle="#fff",d.lineWidth=1.1,d.strokeRect(-4.6,-4.6,9.2,9.2)),d.restore()}if(d.restore(),d.save(),d.translate(l,c),d.fillStyle="#ffffff",d.strokeStyle="#111827",d.lineWidth=1.6,d.beginPath(),d.moveTo(0,-8),d.lineTo(6,7),d.lineTo(0,3.8),d.lineTo(-6,7),d.closePath(),d.fill(),d.stroke(),d.restore(),this.northEl){const _=n-Math.PI/2,x=h-2;this.northEl.style.left=`${l+Math.cos(_)*x}px`,this.northEl.style.top=`${c+Math.sin(_)*x}px`}}}const Rv={0:{name:"Hunting Rifle",sub:"F / Click to Fire"},1:{name:"Camp Supplies",sub:"F to Pitch Tent & Fire"},2:{name:"Kerala Rations",sub:"F to Eat (+Food/HP)"},3:{name:"Cargo Manifest",sub:"View Meat Loot & Sell"}};class Pv{constructor(t,e,n,i,s,o,a){this.bus=t,this.economy=e,this.dayNight=n,this.graphics=i,this.network=s,this.minimap=o,this.cb=a,this.speedoCtx=this.speedoCanvas.getContext("2d"),this.bus.on("notify",l=>{l&&this.pushNotification(l)}),this.graphicsPill.addEventListener("click",()=>this.openSettingsModal()),document.getElementById("hud-mp-badge")?.addEventListener("click",()=>this.openMultiplayerModal()),document.getElementById("shop-banner")?.addEventListener("click",()=>this.openGarageModal()),document.getElementById("minimap-wrap")?.addEventListener("click",()=>this.openMapModal()),this.modalBackdrop.addEventListener("click",l=>{l.target===this.modalBackdrop&&this.closeModal()}),document.querySelectorAll(".wheel-icon").forEach(l=>{l.addEventListener("click",()=>{const c=Number(l.dataset.slot);this.setEquipSlot(c),this.cb.onSelectSlot(c)})}),this.setEquipSlot(0),this.updateGraphicsPill()}currencyEl=document.getElementById("hud-currency");foodPctEl=document.getElementById("hud-food-pct");timeTextEl=document.getElementById("hud-time-text");mpTextEl=document.getElementById("hud-mp-text");graphicsPill=document.getElementById("graphics-pill");speedValueEl=document.getElementById("speed-value");vehicleLabelEl=document.getElementById("vehicle-label");biomeChipEl=document.getElementById("biome-chip");barHealth=document.getElementById("bar-health");barArmor=document.getElementById("bar-armor");barStamina=document.getElementById("bar-stamina");notifWrap=document.getElementById("notifications");contextPrompt=document.getElementById("context-prompt");toolNameEl=document.getElementById("tool-name");toolSubEl=document.getElementById("tool-sub");shopBannerText=document.getElementById("shop-banner-text");crosshairEl=document.getElementById("crosshair");modalBackdrop=document.getElementById("modal-backdrop");modalPanel=document.getElementById("modal-panel");speedoCanvas=document.getElementById("speedo-canvas");speedoCtx;activeSlot=0;isModalOpen=!1;setEquipSlot(t){this.activeSlot=t;for(let n=0;n<4;n++)document.getElementById(`wedge-${n}`)?.classList.toggle("active",n===t);const e=Rv[t];this.toolNameEl.textContent=t===2?`Rations (${this.economy.rationsCount})`:t===3?`Cargo (${this.economy.meatCount}/${this.economy.getCargoCapacity()})`:e.name,this.toolSubEl.textContent=e.sub,this.crosshairEl.classList.toggle("hidden",t!==0||this.isModalOpen)}cycleEquipSlot(){const t=(this.activeSlot+1)%4;return this.setEquipSlot(t),t}updateGraphicsPill(){const t=this.graphics.getPreset();this.graphicsPill.textContent=`GRAPHICS: ${t.label} PRESET | ${t.targetFps} FPS`}setContextPrompt(t){t?(this.contextPrompt.textContent=t,this.contextPrompt.classList.remove("hidden")):this.contextPrompt.classList.add("hidden")}pushNotification(t){const e={camp:"▲",boar:"🐗",market:"🛒",garage:"🚗",info:"✦",coin:"₹",mp:"📶"},n=document.createElement("div");for(n.className="toast",n.innerHTML=`
      <div class="toast-icon">${e[t.icon]}</div>
      <div>
        <div class="toast-title">${t.title}</div>
        <div class="toast-sub">${t.subtitle}</div>
      </div>
    `,this.notifWrap.appendChild(n);this.notifWrap.children.length>3;)this.notifWrap.removeChild(this.notifWrap.firstChild);const i=(t.duration??4.2)*1e3;window.setTimeout(()=>{n.style.opacity="0",n.style.transition="opacity 0.35s ease",window.setTimeout(()=>n.remove(),360)},i)}update(t,e,n){this.currencyEl.textContent=`₹${this.economy.currency.toLocaleString("en-IN")}`,this.foodPctEl.textContent=`${Math.round(this.economy.food)}%`,this.timeTextEl.textContent=`${this.dayNight.getFormattedTime()} (${this.dayNight.getPhase()})`;const i=this.network.mode==="ws"?"LAN":"Wi-Fi";this.mpTextEl.textContent=`MULTIPLAYER (${i}: ${this.network.getPlayerCount()}/${this.network.maxPlayers} Players connected)`,this.barHealth.style.width=`${this.economy.health}%`,this.barArmor.style.width=`${this.economy.armor}%`,this.barStamina.style.width=`${this.economy.stamina}%`,this.speedValueEl.textContent=`${Math.round(t)}`,this.vehicleLabelEl.textContent=this.economy.getActiveVehicle().shortLabel,this.biomeChipEl.textContent=`${n.label} • ${n.subtitle}`,this.shopBannerText.textContent=this.economy.getNextLockedVehicleHint(),this.activeSlot===2?this.toolNameEl.textContent=`Rations (${this.economy.rationsCount})`:this.activeSlot===3&&(this.toolNameEl.textContent=`Cargo (${this.economy.meatCount}/${this.economy.getCargoCapacity()})`),this.drawSpeedometer(t,e)}drawSpeedometer(t,e){const n=this.speedoCtx,i=this.speedoCanvas.width,s=this.speedoCanvas.height,o=i/2,a=s/2,l=i/2-9;n.clearRect(0,0,i,s),n.beginPath(),n.arc(o,a,l+6,0,Math.PI*2),n.fillStyle="rgba(12, 16, 14, 0.7)",n.fill(),n.strokeStyle="rgba(255, 255, 255, 0.22)",n.lineWidth=1.5,n.stroke();const c=Math.PI*.75,h=Math.PI*1.5,u=Math.min(1,t/Math.max(40,e));n.beginPath(),n.arc(o,a,l,c,c+h),n.strokeStyle="rgba(255, 255, 255, 0.2)",n.lineWidth=6,n.lineCap="round",n.stroke(),n.beginPath(),n.arc(o,a,l,c+h*.82,c+h),n.strokeStyle="rgba(239, 68, 68, 0.75)",n.lineWidth=6,n.stroke(),u>.01&&(n.beginPath(),n.arc(o,a,l,c,c+h*u),n.strokeStyle=u>.82?"#ef4444":"#f8fafc",n.lineWidth=6,n.lineCap="round",n.stroke()),n.fillStyle="rgba(241, 245, 249, 0.75)",n.font="bold 9px Rajdhani, sans-serif",n.textAlign="center",n.textBaseline="middle";for(let f=0;f<=8;f++){const d=c+f/8*h;n.fillText(String(f),o+Math.cos(d)*(l-12),a+Math.sin(d)*(l-12))}}openModal(t){this.isModalOpen=!0,this.modalPanel.innerHTML=t,this.modalBackdrop.classList.remove("hidden"),this.crosshairEl.classList.add("hidden"),this.cb.onModalToggle(!0),this.modalPanel.querySelector(".modal-close")?.addEventListener("click",()=>this.closeModal())}closeModal(){this.isModalOpen=!1,this.modalBackdrop.classList.add("hidden"),this.crosshairEl.classList.toggle("hidden",this.activeSlot!==0),this.cb.onModalToggle(!1)}openGarageModal(){const t=Rs.map(e=>{const n=this.economy.unlockedVehicles.has(e.id),i=this.economy.activeVehicleId===e.id,s=this.economy.currency>=e.price,o=i?"EQUIPPED":n?"DRIVE":`BUY ₹${e.price.toLocaleString("en-IN")}`,a=i?"btn-sm success":n?"btn-sm secondary":"btn-sm";return`
        <div class="card-item ${i?"active":""}">
          <div>
            <div class="card-title">${e.name} <span style="color:#94a3b8;font-size:12px;">(${e.plateNumber})</span></div>
            <div class="card-meta">${e.description}</div>
            <div class="card-meta" style="color:#fde68a;margin-top:4px;">
              Max ${e.maxSpeedKmh} km/h • Cargo ${e.cargoCapacity} • Off-road ${Math.round(e.offroadSpeedMult*100)}%
            </div>
          </div>
          <button class="${a}" data-vid="${e.id}" ${!n&&!s?"disabled":""}>${o}</button>
        </div>
      `}).join("");this.openModal(`
      <div class="modal-header">
        <h3>🚗 Malabar Auto Garage • Balance ₹${this.economy.currency.toLocaleString("en-IN")}</h3>
        <button class="modal-close">✕</button>
      </div>
      <div class="modal-grid">${t}</div>
    `),this.modalPanel.querySelectorAll("[data-vid]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.vid;this.cb.onSelectVehicle(n),this.openGarageModal()})})}openMarketModal(){const t=this.economy.meatCount*this.economy.MEAT_SELL_PRICE;this.openModal(`
      <div class="modal-header">
        <h3>🛒 Village Market & Chaya Kada</h3>
        <button class="modal-close">✕</button>
      </div>
      <div class="modal-grid">
        <div class="card-item">
          <div>
            <div class="card-title">Sell Hunted Meat Loot</div>
            <div class="card-meta">Carrying ${this.economy.meatCount} / ${this.economy.getCargoCapacity()} units • ₹${this.economy.MEAT_SELL_PRICE.toLocaleString("en-IN")} each</div>
          </div>
          <button id="btn-sell-meat" class="btn-sm success" ${this.economy.meatCount<=0?"disabled":""}>
            SELL ALL (+₹${t.toLocaleString("en-IN")})
          </button>
        </div>
        <div class="card-item">
          <div>
            <div class="card-title">Kerala Sadya Meal & Hot Chai</div>
            <div class="card-meta">Restores +28% Food, +20% HP, and adds +1 portable ration (${this.economy.rationsCount} owned).</div>
          </div>
          <button id="btn-buy-meal" class="btn-sm" ${this.economy.currency<this.economy.MEAL_BUY_PRICE?"disabled":""}>
            BUY (₹${this.economy.MEAL_BUY_PRICE})
          </button>
        </div>
        <div class="card-item">
          <div>
            <div class="card-title">Visit Malabar Auto Garage</div>
            <div class="card-meta">Browse Auto-Rickshaw, 4x4 Jeep, Cargo Van & KSRTC Kerala Bus.</div>
          </div>
          <button id="btn-open-garage-from-mkt" class="btn-sm secondary">OPEN GARAGE</button>
        </div>
      </div>
    `),document.getElementById("btn-sell-meat")?.addEventListener("click",()=>{this.cb.onSellMeat(),this.openMarketModal()}),document.getElementById("btn-buy-meal")?.addEventListener("click",()=>{this.cb.onBuyMeal(),this.openMarketModal()}),document.getElementById("btn-open-garage-from-mkt")?.addEventListener("click",()=>this.openGarageModal())}openCampModal(t){this.openModal(`
      <div class="modal-header">
        <h3>▲ ${t}</h3>
        <button class="modal-close">✕</button>
      </div>
      <div class="modal-grid">
        <div class="card-item">
          <div>
            <div class="card-title">Cook Roast Over Campfire</div>
            <div class="card-meta">Convert 1 raw meat (${this.economy.meatCount} in cargo) into +2 rations & heal +30%.</div>
          </div>
          <button id="btn-camp-cook" class="btn-sm" ${this.economy.meatCount<=0?"disabled":""}>COOK</button>
        </div>
        <div class="card-item">
          <div>
            <div class="card-title">Rest & Restore Vitals</div>
            <div class="card-meta">Refill Health, Stamina & Save progress to local storage.</div>
          </div>
          <button id="btn-camp-rest" class="btn-sm success">REST & SAVE</button>
        </div>
        <div class="card-item">
          <div>
            <div class="card-title">Advance Time of Day</div>
            <div class="card-meta">Current: ${this.dayNight.getFormattedTime()} (${this.dayNight.getPhase()})</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn-sm secondary" data-hr="6">Dawn</button>
            <button class="btn-sm secondary" data-hr="12.5">Day</button>
            <button class="btn-sm secondary" data-hr="17.7">Dusk</button>
            <button class="btn-sm secondary" data-hr="21.5">Night</button>
          </div>
        </div>
      </div>
    `),document.getElementById("btn-camp-cook")?.addEventListener("click",()=>{this.cb.onCookMeat(),this.openCampModal(t)}),document.getElementById("btn-camp-rest")?.addEventListener("click",()=>{this.cb.onRestAtCamp(),this.closeModal()}),this.modalPanel.querySelectorAll("[data-hr]").forEach(e=>{e.addEventListener("click",()=>{this.cb.onAdvanceTime(Number(e.dataset.hr)),this.openCampModal(t)})})}openSettingsModal(){const t=this.graphics.currentTier,e=this.graphics.getPreset(),n=yr.map(i=>`<button class="btn-sm ${i===t?"success":"secondary"}" data-tier="${i}">${Ta[i].label}</button>`).join("");this.openModal(`
      <div class="modal-header">
        <h3>⚙ Graphics & Quality Settings</h3>
        <button class="modal-close">✕</button>
      </div>
      <div class="preset-row">${n}</div>
      <div class="modal-grid">
        <div class="card-item">
          <div>
            <div class="card-title">Active Preset: ${e.label} (${e.targetFps} FPS Cap)</div>
            <div class="card-meta">
              Draw: ${e.drawDistance}m • Shadows: ${e.shadowsEnabled?e.shadowMapSize+"px":"Off"} •
              Foliage: ${Math.round(e.foliageDensity*100)}% • POM: ${e.pomSteps>0?e.pomSteps+" steps":"Off"} •
              Bloom: ${e.postProcessing?"On":"Off"} • Anisotropy: ${e.anisotropy}x
            </div>
            <div class="card-meta" style="color:#86efac;margin-top:4px;">
              PBR Pipeline: HDRI PMREM IBL • Normal/Roughness/AO Maps • Planar River Reflections • Volumetric God-Rays • Exhaust/Ember/Firefly Particles • Motion Blur & Filmic Color Grade • Press C for Camera Modes
            </div>
          </div>
        </div>
        <div class="card-item">
          <div>
            <div class="card-title">Time of Day</div>
            <div class="card-meta">Jump smoothly to test dawn mist, midday sun, golden dusk, or starry headlights.</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn-sm secondary" data-hr="6">Dawn</button>
            <button class="btn-sm secondary" data-hr="12.5">Day</button>
            <button class="btn-sm secondary" data-hr="17.7">Dusk</button>
            <button class="btn-sm secondary" data-hr="21.5">Night</button>
          </div>
        </div>
        <div class="card-item">
          <div>
            <div class="card-title">Audio & Save</div>
            <div class="card-meta">Procedural Kerala wind, ocean surf, crickets, engine RPM & horn.</div>
          </div>
          <div style="display:flex;gap:8px;">
            <button id="btn-toggle-mute" class="btn-sm secondary">MUTE / UNMUTE</button>
            <button id="btn-save-now" class="btn-sm">SAVE</button>
          </div>
        </div>
      </div>
    `),this.modalPanel.querySelectorAll("[data-tier]").forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.tier;this.cb.onSelectQuality(s),this.updateGraphicsPill(),this.openSettingsModal()})}),this.modalPanel.querySelectorAll("[data-hr]").forEach(i=>{i.addEventListener("click",()=>{this.cb.onAdvanceTime(Number(i.dataset.hr))})}),document.getElementById("btn-toggle-mute")?.addEventListener("click",()=>{const i=this.cb.onToggleMute();this.pushNotification({title:i?"Audio Muted":"Audio Enabled",subtitle:"",icon:"info",duration:2})}),document.getElementById("btn-save-now")?.addEventListener("click",()=>{this.cb.onSaveGame()})}openMultiplayerModal(){const t=this.network.getPeers(),e=t.length===0?'<div class="card-meta">No other riders in room yet. Open a second browser tab with the same Room Code to test instant co-op, or run <code>npm run relay</code> for Wi-Fi/LAN!</div>':t.map(n=>`<div class="card-meta">• <b>${n.name}</b> — ${n.vehicleId} (${Math.round(n.speed*3.6)} km/h)</div>`).join("");this.openModal(`
      <div class="modal-header">
        <h3>📶 Multiplayer Co-op (${this.network.getPlayerCount()}/8 Players)</h3>
        <button class="modal-close">✕</button>
      </div>
      <div class="mp-form">
        <div class="card-item" style="display:block;">
          <div class="card-title">Mode: ${this.network.mode==="ws"?"LAN / Wi-Fi Relay (WebSocket)":"Instant Local Room (BroadcastChannel)"}</div>
          <div style="margin-top:6px;">${e}</div>
        </div>
        <label>Your Rider Name
          <input id="mp-name" value="${this.network.playerName}" maxlength="16" />
        </label>
        <label>Room Code (up to 8 players)
          <input id="mp-room" value="${this.network.roomCode}" maxlength="12" />
        </label>
        <label>Optional Wi-Fi / LAN WebSocket Server URL (run <code>npm run relay</code>)
          <input id="mp-url" value="${this.network.serverUrl}" />
        </label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
          <button id="btn-mp-local" class="btn-sm secondary">JOIN LOCAL ROOM</button>
          <button id="btn-mp-lan" class="btn-sm success">CONNECT WI-FI / LAN</button>
        </div>
        <div id="mp-status" class="card-meta"></div>
      </div>
    `),document.getElementById("btn-mp-local")?.addEventListener("click",()=>{const n=document.getElementById("mp-name").value,i=document.getElementById("mp-room").value;this.network.setRoom(i,n),document.getElementById("mp-status").textContent=`Active in local room "${this.network.roomCode}".`}),document.getElementById("btn-mp-lan")?.addEventListener("click",async()=>{const n=document.getElementById("mp-name").value,i=document.getElementById("mp-room").value,s=document.getElementById("mp-url").value;document.getElementById("mp-status").textContent="Connecting...";const o=await this.network.connectLanServer(s,i,n);document.getElementById("mp-status").textContent=o})}openMapModal(){const t=qe.map(e=>{const n=this.minimap.activeWaypoint.id===e.id,i=e.type==="camp"?"▲":e.type==="market"?"🛒":e.type==="garage"?"🚗":"◈";return`
        <div class="card-item ${n?"active":""}">
          <div>
            <div class="card-title">${i} ${e.name}</div>
            <div class="card-meta">${e.description}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn-sm secondary" data-wp="${e.id}">${n?"TRACKING":"SET GPS"}</button>
            <button class="btn-sm" data-tp="${e.id}">FAST TRAVEL</button>
          </div>
        </div>
      `}).join("");this.openModal(`
      <div class="modal-header">
        <h3>🗺 Kerala Open World — Biomes & Fast Travel</h3>
        <button class="modal-close">✕</button>
      </div>
      <div class="modal-grid">${t}</div>
      <div class="map-legend">
        <span>▲ Camp Spot</span>
        <span>🟢 Village Market</span>
        <span>🔴 Auto Garage</span>
        <span>🔵 Co-op Peers</span>
        <span>🟡 Wildlife</span>
      </div>
    `),this.modalPanel.querySelectorAll("[data-wp]").forEach(e=>{e.addEventListener("click",()=>{this.cb.onSelectWaypoint(e.dataset.wp),this.openMapModal()})}),this.modalPanel.querySelectorAll("[data-tp]").forEach(e=>{e.addEventListener("click",()=>{this.cb.onTeleportToLandmark(e.dataset.tp),this.closeModal()})})}}class Iv{constructor(t){this.canvas=t,this.setLoadingProgress(15,"Initializing WebGL2 renderer…"),this.renderer=new Fg({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=Ca,this.renderer.toneMappingExposure=1.1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ac,this.scene=new eh,this.camera=new We(56,window.innerWidth/window.innerHeight,.25,860),this.input=new kg(t),this.economy=new lv(this.bus),this.textures=Xg(),this.setLoadingProgress(30,"Sculpting Western Ghats & Arabian coastline…"),this.roads=new vv,this.terrain=new _v(this.roads),this.scene.add(this.terrain.mesh),this.roads.buildMeshes((s,o)=>this.terrain.getHeight(s,o),this.textures),this.scene.add(this.roads.group),this.water=new xv(this.terrain),this.scene.add(this.water.group),this.setLoadingProgress(55,"Planting Munnar tea terraces & coconut palms…"),this.vegetation=new wv(this.terrain,this.roads,this.textures),this.scene.add(this.vegetation.group),this.landmarks=new Tv(this.terrain,this.textures),this.scene.add(this.landmarks.group),this.setLoadingProgress(75,"Spawning wildlife, vehicles & golden-hour sky…"),this.dayNight=new $g(this.scene,this.renderer),this.graphics=new ov(this.renderer,this.scene,this.camera,this.dayNight,()=>{this.hud?.updateGraphicsPill()}),this.graphics.registerTextures(Object.values(this.textures)),this.graphics.registerFoliageScaler(s=>this.vegetation.applyDensity(s)),this.graphics.registerWaterReflectScaler(s=>this.water.setReflectionsEnabled(s)),this.camping=new cv(this.landmarks,this.bus),this.wildlife=new dv(this.terrain),this.scene.add(this.wildlife.group),this.network=new pv(this.scene,this.textures,this.bus),this.network.onRemoteCamp=(s,o)=>this.camping.deployPortableCamp(s,o,!0),this.network.onRemoteTime=s=>this.dayNight.setTime(s);const e=this.saveMgr.load();e&&(typeof e.currency=="number"&&(this.economy.currency=e.currency),Array.isArray(e.unlockedVehicles)&&e.unlockedVehicles.forEach(s=>this.economy.unlockedVehicles.add(s)),e.activeVehicleId&&(this.economy.activeVehicleId=e.activeVehicleId),typeof e.meatCount=="number"&&(this.economy.meatCount=e.meatCount),typeof e.rationsCount=="number"&&(this.economy.rationsCount=e.rationsCount),typeof e.food=="number"&&(this.economy.food=e.food),typeof e.health=="number"&&(this.economy.health=e.health),e.quality&&this.graphics.setTier(e.quality));const n=Wr(this.economy.activeVehicleId);this.vehicle=new Av(this.scene,this.terrain,this.textures,n,Do.x,Do.z,Do.heading),this.dayNight.registerNightLightListener(s=>{this.landmarks.updateNightLights(s),this.vehicle.updateHeadlights(s)}),this.volumetricLights=new gv,this.scene.add(this.volumetricLights.group);const i=qe.filter(s=>s.type==="camp").map(s=>[s.x,this.terrain.getHeight(s.x,s.z),s.z]);this.particles=new mv(this.textures,i),this.scene.add(this.particles.group),this.graphics.registerParticleScaler(s=>this.particles.setDensity(s)),this.setLoadingProgress(92,"Setting up radar minimap & HUD…"),this.minimap=new Cv(document.getElementById("minimap-canvas"),this.terrain,this.roads),this.hud=new Pv(this.bus,this.economy,this.dayNight,this.graphics,this.network,this.minimap,{onSelectVehicle:s=>{const o=this.economy.buyOrSelectVehicle(s);o.ok?(this.vehicle.setPreset(this.economy.getActiveVehicle()),this.vehicle.updateHeadlights(this.dayNight.nightFactor),this.audio.playCoin(),this.saveProgress(!1)):this.bus.emit("notify",{title:"Garage",subtitle:o.message,icon:"garage"})},onSelectQuality:s=>{const o=this.graphics.setTier(s);this.bus.emit("notify",{title:`Graphics: ${o.label} (${o.targetFps} FPS)`,subtitle:`Draw ${o.drawDistance}m • Foliage ${Math.round(o.foliageDensity*100)}%`,icon:"info",duration:3}),this.saveProgress(!1)},onAdvanceTime:s=>{this.dayNight.setTime(s),this.network.sendTimeSync(s),this.audio.playCampChime(),this.bus.emit("notify",{title:`Time Advanced to ${this.dayNight.getFormattedTime()}`,subtitle:`Phase: ${this.dayNight.getPhase()}`,icon:"camp",duration:2.8})},onSaveGame:()=>this.saveProgress(!0),onSellMeat:()=>{this.economy.sellAllMeat().sold>0&&this.audio.playCoin(),this.saveProgress(!1)},onBuyMeal:()=>{this.economy.buyMeal()&&this.audio.playCoin()},onCookMeat:()=>{this.economy.cookAtCampfire()&&this.audio.playCampChime()},onRestAtCamp:()=>{this.economy.health=100,this.economy.stamina=100,this.economy.armor=Math.min(100,this.economy.armor+25),this.economy.food=Math.max(this.economy.food,80),this.audio.playCampChime(),this.saveProgress(!0)},onToggleMute:()=>{const s=!this.audio.isMuted();return this.audio.setMuted(s),s},onSelectWaypoint:s=>this.minimap.setWaypointById(s),onTeleportToLandmark:s=>{const o=qe.find(a=>a.id===s);o&&(this.vehicle.teleport(o.x,o.z,0),this.bus.emit("notify",{title:`Arrived at ${o.name}`,subtitle:o.description,icon:o.type==="camp"?"camp":o.type==="market"?"market":"garage"}))},onModalToggle:s=>{this.input.enabled=!s&&this.started},onSelectSlot:s=>{s===3&&this.hud.openMarketModal()}}),this.bindControls(),this.setupTouchControls(),window.addEventListener("resize",this.handleResize),this.dayNight.update(0,0,this.vehicle.position),this.vehicle.update(.016,0,this.input,this.camera,!0),this.wildlife.update(.016,this.vehicle.position.x,this.vehicle.position.z,0),this.graphics.render(),this.setLoadingProgress(100,"Welcome to Kerala!"),window.setTimeout(()=>{document.getElementById("loading-screen")?.classList.add("hidden"),document.getElementById("start-overlay")?.classList.remove("hidden")},350),document.getElementById("btn-start-game")?.addEventListener("click",()=>{this.started=!0,this.input.enabled=!0,this.audio.unlock(),document.getElementById("start-overlay")?.classList.add("hidden"),this.showWelcomeNotifications()}),this.lastFrameTime=performance.now(),requestAnimationFrame(this.loop)}renderer;scene;camera;bus=new zg;input;audio=new Gg;saveMgr=new av;economy;textures;dayNight;graphics;roads;terrain;water;vegetation;landmarks;camping;wildlife;network;vehicle;minimap;hud;lastFrameTime=0;elapsed=0;accumFpsTime=0;autoSaveTimer=30;announcedCampId=null;announcedWildlife=!1;particles;volumetricLights;started=!1;setLoadingProgress(t,e){const n=document.getElementById("loading-bar-fill"),i=document.getElementById("loading-status");n&&(n.style.width=`${t}%`),i&&(i.textContent=e)}showWelcomeNotifications(){this.bus.emit("notify",{title:"CAMPING SPOT REACHED - HUNT & RESTOCK",subtitle:"Hilltop Ridge Camp on your right • Market & Garage South (follow yellow GPS).",icon:"camp",duration:6}),window.setTimeout(()=>{this.bus.emit("notify",{title:"Wild boar & deer spotted ahead",subtitle:"Aim & press F / Click to hunt, then sell meat at Village Market for ₹!",icon:"boar",duration:6.5})},800)}bindControls(){this.input.onKey("Tab",()=>{this.hud.isModalOpen||this.hud.cycleEquipSlot()}),this.input.onKey("Digit1",()=>this.hud.setEquipSlot(0)),this.input.onKey("Digit2",()=>this.hud.setEquipSlot(1)),this.input.onKey("Digit3",()=>this.hud.setEquipSlot(2)),this.input.onKey("Digit4",()=>this.hud.setEquipSlot(3)),this.input.onKey("KeyF",()=>this.useActiveEquipment()),this.input.onKey("KeyE",()=>this.interactNearby()),this.input.onKey("KeyG",()=>this.hud.isModalOpen?this.hud.closeModal():this.hud.openGarageModal()),this.input.onKey("KeyM",()=>this.hud.isModalOpen?this.hud.closeModal():this.hud.openMapModal()),this.input.onKey("KeyP",()=>{const t=this.graphics.cycleTier();this.hud.updateGraphicsPill(),this.bus.emit("notify",{title:`Graphics: ${t.label} Preset (${t.targetFps} FPS)`,subtitle:`Draw ${t.drawDistance}m • Bloom ${t.postProcessing?"On":"Off"}`,icon:"info",duration:2.5})}),this.input.onKey("KeyT",()=>{const t=this.dayNight.cyclePresetTime();this.network.sendTimeSync(this.dayNight.timeOfDay),this.bus.emit("notify",{title:`Time: ${t}`,subtitle:"Lighting & headlights updated.",icon:"camp",duration:2.5})}),this.input.onKey("KeyH",()=>this.audio.playHorn(this.vehicle.preset.archetype)),this.input.onKey("KeyC",()=>{const t=this.vehicle.cycleCameraMode();this.bus.emit("notify",{title:`Camera: ${t}`,subtitle:"Press C to cycle Chase / Close / Cinematic Low.",icon:"info",duration:2.2})}),this.input.onKey("Escape",()=>{this.hud.isModalOpen&&this.hud.closeModal()}),this.input.onPrimaryClick=()=>{this.started&&!this.hud.isModalOpen&&this.hud.activeSlot===0&&this.useActiveEquipment()}}setupTouchControls(){if(!window.matchMedia?.("(pointer: coarse)").matches)return;const e=document.getElementById("touch-controls");e?.classList.remove("hidden"),e?.querySelectorAll("[data-key]").forEach(n=>{const i=n.dataset.key;n.addEventListener("touchstart",s=>{s.preventDefault(),this.audio.unlock(),this.input.setVirtualKey(i,!0)}),n.addEventListener("touchend",s=>{s.preventDefault(),this.input.setVirtualKey(i,!1)})}),e?.querySelectorAll("[data-action]").forEach(n=>{const i=n.dataset.action;n.addEventListener("touchstart",s=>{s.preventDefault(),this.audio.unlock(),i==="interact"&&this.interactNearby(),i==="fire"&&this.useActiveEquipment()})})}useActiveEquipment(){if(!this.started||this.hud.isModalOpen)return;const t=this.hud.activeSlot;if(t===0){this.audio.playRifleShot();const e=new R;this.camera.getWorldDirection(e);const n=this.wildlife.fireShot(this.camera.position,e);if(n.killed&&n.animal){const i=n.animal.species==="boar"?"Wild Boar":"Spotted Deer";this.economy.addLoot(n.animal.lootUnits,i)}else n.hit&&n.animal&&this.bus.emit("notify",{title:"Boar Hit! One more shot!",subtitle:"Wild boars take 2 shots — track it before it escapes!",icon:"boar",duration:2.8})}else if(t===1){const e=this.vehicle.getForwardVector(),n=this.vehicle.position.x+e.z*4.5,i=this.vehicle.position.z-e.x*4.5,s=this.camping.deployPortableCamp(n,i);this.network.sendCampPlaced(s.x,s.z),this.audio.playCampChime()}else t===2?this.economy.eatRation()&&this.audio.playCampChime():t===3&&this.hud.openMarketModal()}interactNearby(){if(!this.started||this.hud.isModalOpen)return;const{x:t,z:e}=this.vehicle.position,n=this.camping.getNearbyCamp(t,e,5);if(n){this.hud.openCampModal(n.name);return}const i=this.camping.getNearbyLandmark(t,e);if(i?.type==="market"){this.hud.openMarketModal();return}if(i?.type==="garage"){this.hud.openGarageModal();return}this.bus.emit("notify",{title:"No Landmark Right Here",subtitle:"Select Slot 2 (Camp Supplies) + F to pitch a tent anywhere, or press G for Garage!",icon:"info",duration:3.5})}saveProgress(t){this.saveMgr.save({version:1,currency:this.economy.currency,unlockedVehicles:Array.from(this.economy.unlockedVehicles),activeVehicleId:this.economy.activeVehicleId,meatCount:this.economy.meatCount,rationsCount:this.economy.rationsCount,health:this.economy.health,armor:this.economy.armor,stamina:this.economy.stamina,food:this.economy.food,timeOfDay:this.dayNight.timeOfDay,quality:this.graphics.currentTier,playerX:this.vehicle.position.x,playerZ:this.vehicle.position.z,playerHeading:this.vehicle.heading,huntsCompleted:this.economy.huntsCompleted}),t&&this.bus.emit("notify",{title:"Progress Saved",subtitle:`₹${this.economy.currency.toLocaleString("en-IN")} • ${this.economy.unlockedVehicles.size}/5 vehicles unlocked.`,icon:"camp",duration:2.8})}handleResize=()=>{const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.graphics.resize(t,e)};loop=t=>{requestAnimationFrame(this.loop);const e=(t-this.lastFrameTime)/1e3;this.lastFrameTime=t;const n=this.graphics.getPreset().targetFps;if(this.accumFpsTime+=e,n===30&&this.accumFpsTime<1/31)return;const i=Math.min(.05,Math.max(.001,n===30?this.accumFpsTime:e));this.accumFpsTime=0,this.elapsed+=i;const{isTurbo:s}=this.vehicle.update(i,this.elapsed,this.input,this.camera,this.economy.stamina>8);this.started&&!this.hud.isModalOpen&&this.economy.updateSurvival(i,s),this.dayNight.update(i,this.elapsed,this.vehicle.position),this.water.update(this.elapsed,this.dayNight.sunLight.color,this.dayNight.fog.color,this.dayNight.fog.density),this.landmarks.update(this.elapsed,this.dayNight.nightFactor),this.wildlife.update(i,this.vehicle.position.x,this.vehicle.position.z,this.vehicle.speedKmh),this.volumetricLights.update(this.elapsed,this.dayNight.getSunDirection(),this.dayNight.sunLight.color,this.dayNight.nightFactor,this.graphics.getPreset().postProcessing),this.particles.update(i,this.elapsed,this.vehicle.position,this.vehicle.getForwardVector(),this.vehicle.speedKmh,this.vehicle.surface,this.dayNight.nightFactor,this.vehicle.preset.archetype==="bus"||this.vehicle.preset.archetype==="van"),this.graphics.updatePostProcess(this.vehicle.speedKmh,s,this.dayNight.nightFactor),this.network.update(i,this.vehicle.position,this.vehicle.heading,this.vehicle.speed,this.economy.activeVehicleId);const{x:o,z:a}=this.vehicle.position,l=this.camping.getNearbyCamp(o,a,5),c=this.camping.getNearbyLandmark(o,a);if(l)this.hud.setContextPrompt(`[E] ${l.name} — Cook / Rest / Advance Time`),this.started&&this.announcedCampId!==l.id&&(this.announcedCampId=l.id);else if(c?.type==="market")this.hud.setContextPrompt("[E] Village Market — Sell Meat & Buy Sadya Meals"),this.announcedCampId=null;else if(c?.type==="garage")this.hud.setContextPrompt("[E] Malabar Garage — Unlock Vehicles (Auto / 4x4 / Van / Bus)"),this.announcedCampId=null;else{const f=this.wildlife.getNearestActiveAnimal(o,a,28);if(f&&this.hud.activeSlot===0){const d=f.animal.species==="boar"?"Wild Boar":"Spotted Deer";this.hud.setContextPrompt(`[F / Click] Hunt ${d} (${Math.round(f.dist)}m)`),this.started&&!this.announcedWildlife&&(this.announcedWildlife=!0)}else this.hud.setContextPrompt(null);this.announcedCampId=null}const h=Math.max(0,Math.min(1,(o-105)/100));this.audio.update(i,this.vehicle.speedKmh/this.vehicle.preset.maxSpeedKmh,this.vehicle.preset.engineBaseFreq,this.dayNight.nightFactor,h),this.autoSaveTimer-=i,this.autoSaveTimer<=0&&this.started&&(this.autoSaveTimer=35,this.saveProgress(!1));const u=this.terrain.getBiome(o,a);this.hud.update(this.vehicle.speedKmh,this.vehicle.preset.maxSpeedKmh,Bg[u]),this.minimap.render(o,a,this.vehicle.heading,this.network.getPeers(),this.wildlife.animals),this.graphics.render()}}const Mh=document.getElementById("game-canvas");if(!Mh)throw new Error("Missing #game-canvas element");new Iv(Mh);
