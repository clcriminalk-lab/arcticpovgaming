(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ta="174",Ah=0,sl=1,Ch=2,Ec=1,Tc=2,Cn=3,Yn=0,Ue=1,We=2,Pn=0,pi=1,$n=2,rl=3,ol=4,Rh=5,hi=100,Ph=101,Ih=102,Lh=103,Dh=104,Uh=200,Nh=201,Fh=202,Bh=203,Uo=204,No=205,Oh=206,zh=207,kh=208,Vh=209,Hh=210,Gh=211,Wh=212,Xh=213,qh=214,Fo=0,Bo=1,Oo=2,Yi=3,zo=4,ko=5,Vo=6,Ho=7,Ac=0,Yh=1,$h=2,qn=0,Cc=1,Rc=2,Pc=3,Aa=4,Ic=5,Lc=6,Dc=7,al="attached",Kh="detached",Uc=300,$i=301,Ki=302,Go=303,Wo=304,Dr=306,Ln=1e3,di=1001,Xo=1002,Ze=1003,Zh=1004,Ds=1005,xn=1006,qr=1007,fi=1008,Dn=1009,Nc=1010,Fc=1011,Ts=1012,Ca=1013,gi=1014,pn=1015,yn=1016,Ra=1017,Pa=1018,Zi=1020,Bc=35902,Oc=1021,zc=1022,sn=1023,kc=1024,Vc=1025,Gi=1026,Ji=1027,Ia=1028,La=1029,Hc=1030,Da=1031,Ua=1033,fr=33776,pr=33777,mr=33778,gr=33779,qo=35840,Yo=35841,$o=35842,Ko=35843,Zo=36196,Jo=37492,jo=37496,Qo=37808,ta=37809,ea=37810,na=37811,ia=37812,sa=37813,ra=37814,oa=37815,aa=37816,la=37817,ca=37818,ha=37819,ua=37820,da=37821,vr=36492,fa=36494,pa=36495,Gc=36283,ma=36284,ga=36285,va=36286,Jh=2200,jh=2201,Qh=2202,Mr=2300,_a=2301,Yr=2302,ki=2400,Vi=2401,Sr=2402,Na=2500,tu=2501,eu=3200,nu=3201,Wc=0,iu=1,Wn="",Me="srgb",ji="srgb-linear",br="linear",ne="srgb",yi=7680,ll=519,su=512,ru=513,ou=514,Xc=515,au=516,lu=517,cu=518,hu=519,xa=35044,cl="300 es",Rn=2e3,wr=2001;class vi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hl=1234567;const Ss=Math.PI/180,Qi=180/Math.PI;function mn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[r&255]+Ce[r>>8&255]+Ce[r>>16&255]+Ce[r>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Vt(r,t,e){return Math.max(t,Math.min(e,r))}function Fa(r,t){return(r%t+t)%t}function uu(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function du(r,t,e){return r!==t?(e-r)/(t-r):0}function bs(r,t,e){return(1-e)*r+e*t}function fu(r,t,e,n){return bs(r,t,1-Math.exp(-e*n))}function pu(r,t=1){return t-Math.abs(Fa(r,t*2)-t)}function mu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function gu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function vu(r,t){return r+Math.floor(Math.random()*(t-r+1))}function _u(r,t){return r+Math.random()*(t-r)}function xu(r){return r*(.5-Math.random())}function yu(r){r!==void 0&&(hl=r);let t=hl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mu(r){return r*Ss}function Su(r){return r*Qi}function bu(r){return(r&r-1)===0&&r!==0}function wu(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Eu(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Tu(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function dn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ie(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const As={DEG2RAD:Ss,RAD2DEG:Qi,generateUUID:mn,clamp:Vt,euclideanModulo:Fa,mapLinear:uu,inverseLerp:du,lerp:bs,damp:fu,pingpong:pu,smoothstep:mu,smootherstep:gu,randInt:vu,randFloat:_u,randFloatSpread:xu,seededRandom:yu,degToRad:Mu,radToDeg:Su,isPowerOfTwo:bu,ceilPowerOfTwo:wu,floorPowerOfTwo:Eu,setQuaternionFromProperEuler:Tu,normalize:ie,denormalize:dn};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(t,e,n,i,s,o,a,l,c){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=i[0],p=i[3],m=i[6],_=i[1],y=i[4],x=i[7],T=i[2],A=i[5],E=i[8];return s[0]=o*v+a*_+l*T,s[3]=o*p+a*y+l*A,s[6]=o*m+a*x+l*E,s[1]=c*v+h*_+u*T,s[4]=c*p+h*y+u*A,s[7]=c*m+h*x+u*E,s[2]=f*v+d*_+g*T,s[5]=f*p+d*y+g*A,s[8]=f*m+d*x+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($r.makeScale(t,e)),this}rotate(t){return this.premultiply($r.makeRotation(-t)),this}translate(t,e){return this.premultiply($r.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $r=new Nt;function qc(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Er(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Au(){const r=Er("canvas");return r.style.display="block",r}const ul={};function li(r){r in ul||(ul[r]=!0,console.warn(r))}function Cu(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Ru(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pu(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const dl=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fl=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iu(){const r={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ne&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ne&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?br:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ji]:{primaries:t,whitePoint:n,transfer:br,toXYZ:dl,fromXYZ:fl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:dl,fromXYZ:fl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),r}const Kt=Iu();function In(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Wi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Mi;class Lu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Mi===void 0&&(Mi=Er("canvas")),Mi.width=t.width,Mi.height=t.height;const n=Mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Mi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Er("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=In(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Du=0;class Ba{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=mn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Kr(i[o].image)):s.push(Kr(i[o]))}else s=Kr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Kr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Lu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Uu=0;class Ne extends vi{constructor(t=Ne.DEFAULT_IMAGE,e=Ne.DEFAULT_MAPPING,n=di,i=di,s=xn,o=fi,a=sn,l=Dn,c=Ne.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=mn(),this.name="",this.source=new Ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ln:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ln:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=Uc;Ne.DEFAULT_ANISOTROPY=1;class Zt{constructor(t=0,e=0,n=0,i=1){Zt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(d+1)/2,T=(m+1)/2,A=(h+f)/4,E=(u+v)/4,C=(g+p)/4;return y>x&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=A/n,s=E/n):x>T?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=A/i,s=C/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=E/s,i=C/s),this.set(n,i,s,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nu extends vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Zt(0,0,t,e),this.scissorTest=!1,this.viewport=new Zt(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ne(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ba(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rn extends Nu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yc extends Ne{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fu extends Ne{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let p=1-a;const m=l*f+c*d+h*g+u*v,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const T=Math.sqrt(y),A=Math.atan2(T,m*_);p=Math.sin(p*A)/T,a=Math.sin(a*A)/T}const x=a*_;if(l=l*p+f*x,c=c*p+d*x,h=h*p+g*x,u=u*p+v*x,p===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zr.copy(this).projectOnVector(t),this.sub(Zr)}reflect(t){return this.sub(Zr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zr=new P,pl=new Fe;class Zn{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ln):ln.fromBufferAttribute(s,o),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Us.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Us.copy(n.boundingBox)),Us.applyMatrix4(t.matrixWorld),this.union(Us)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),Ns.subVectors(this.max,ls),Si.subVectors(t.a,ls),bi.subVectors(t.b,ls),wi.subVectors(t.c,ls),Fn.subVectors(bi,Si),Bn.subVectors(wi,bi),ti.subVectors(Si,wi);let e=[0,-Fn.z,Fn.y,0,-Bn.z,Bn.y,0,-ti.z,ti.y,Fn.z,0,-Fn.x,Bn.z,0,-Bn.x,ti.z,0,-ti.x,-Fn.y,Fn.x,0,-Bn.y,Bn.x,0,-ti.y,ti.x,0];return!Jr(e,Si,bi,wi,Ns)||(e=[1,0,0,0,1,0,0,0,1],!Jr(e,Si,bi,wi,Ns))?!1:(Fs.crossVectors(Fn,Bn),e=[Fs.x,Fs.y,Fs.z],Jr(e,Si,bi,wi,Ns))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bn=[new P,new P,new P,new P,new P,new P,new P,new P],ln=new P,Us=new Zn,Si=new P,bi=new P,wi=new P,Fn=new P,Bn=new P,ti=new P,ls=new P,Ns=new P,Fs=new P,ei=new P;function Jr(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ei.fromArray(r,s);const a=i.x*Math.abs(ei.x)+i.y*Math.abs(ei.y)+i.z*Math.abs(ei.z),l=t.dot(ei),c=e.dot(ei),h=n.dot(ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Bu=new Zn,cs=new P,jr=new P;class Un{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Bu.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(cs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(jr)),this.expandByPoint(cs.copy(t.center).sub(jr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new P,Qr=new P,Bs=new P,On=new P,to=new P,Os=new P,eo=new P;class Ur{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Qr.copy(t).add(e).multiplyScalar(.5),Bs.copy(e).sub(t).normalize(),On.copy(this.origin).sub(Qr);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Bs),a=On.dot(this.direction),l=-On.dot(Bs),c=On.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Qr).addScaledVector(Bs,f),d}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),i=wn.dot(wn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,i,s){to.subVectors(e,t),Os.subVectors(n,t),eo.crossVectors(to,Os);let o=this.direction.dot(eo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,t);const l=a*this.direction.dot(Os.crossVectors(On,Os));if(l<0)return null;const c=a*this.direction.dot(to.cross(On));if(c<0||l+c>o)return null;const h=-a*On.dot(eo);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ft{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,g,v,p){Ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,g,v,p)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ft().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ei.setFromMatrixColumn(t,0).length(),s=1/Ei.setFromMatrixColumn(t,1).length(),o=1/Ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ou,t,zu)}lookAt(t,e,n){const i=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),zn.crossVectors(n,$e),zn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),zn.crossVectors(n,$e)),zn.normalize(),zs.crossVectors($e,zn),i[0]=zn.x,i[4]=zs.x,i[8]=$e.x,i[1]=zn.y,i[5]=zs.y,i[9]=$e.y,i[2]=zn.z,i[6]=zs.z,i[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],_=n[3],y=n[7],x=n[11],T=n[15],A=i[0],E=i[4],C=i[8],S=i[12],M=i[1],R=i[5],L=i[9],N=i[13],X=i[2],q=i[6],z=i[10],K=i[14],G=i[3],Q=i[7],tt=i[11],gt=i[15];return s[0]=o*A+a*M+l*X+c*G,s[4]=o*E+a*R+l*q+c*Q,s[8]=o*C+a*L+l*z+c*tt,s[12]=o*S+a*N+l*K+c*gt,s[1]=h*A+u*M+f*X+d*G,s[5]=h*E+u*R+f*q+d*Q,s[9]=h*C+u*L+f*z+d*tt,s[13]=h*S+u*N+f*K+d*gt,s[2]=g*A+v*M+p*X+m*G,s[6]=g*E+v*R+p*q+m*Q,s[10]=g*C+v*L+p*z+m*tt,s[14]=g*S+v*N+p*K+m*gt,s[3]=_*A+y*M+x*X+T*G,s[7]=_*E+y*R+x*q+T*Q,s[11]=_*C+y*L+x*z+T*tt,s[15]=_*S+y*N+x*K+T*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+v*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+p*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],_=u*p*c-v*f*c+v*l*d-a*p*d-u*l*m+a*f*m,y=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,x=h*v*c-g*u*c+g*a*d-o*v*d-h*a*m+o*u*m,T=g*u*l-h*v*l-g*a*f+o*v*f+h*a*p-o*u*p,A=e*_+n*y+i*x+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return t[0]=_*E,t[1]=(v*f*s-u*p*s-v*i*d+n*p*d+u*i*m-n*f*m)*E,t[2]=(a*p*s-v*l*s+v*i*c-n*p*c-a*i*m+n*l*m)*E,t[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*E,t[4]=y*E,t[5]=(h*p*s-g*f*s+g*i*d-e*p*d-h*i*m+e*f*m)*E,t[6]=(g*l*s-o*p*s-g*i*c+e*p*c+o*i*m-e*l*m)*E,t[7]=(o*f*s-h*l*s+h*i*c-e*f*c-o*i*d+e*l*d)*E,t[8]=x*E,t[9]=(g*u*s-h*v*s-g*n*d+e*v*d+h*n*m-e*u*m)*E,t[10]=(o*v*s-g*a*s+g*n*c-e*v*c-o*n*m+e*a*m)*E,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*E,t[12]=T*E,t[13]=(h*v*i-g*u*i+g*n*f-e*v*f-h*n*p+e*u*p)*E,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*p-e*a*p)*E,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,v=o*h,p=o*u,m=a*u,_=l*c,y=l*h,x=l*u,T=n.x,A=n.y,E=n.z;return i[0]=(1-(v+m))*T,i[1]=(d+x)*T,i[2]=(g-y)*T,i[3]=0,i[4]=(d-x)*A,i[5]=(1-(f+m))*A,i[6]=(p+_)*A,i[7]=0,i[8]=(g+y)*E,i[9]=(p-_)*E,i[10]=(1-(f+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ei.set(i[0],i[1],i[2]).length();const o=Ei.set(i[4],i[5],i[6]).length(),a=Ei.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],cn.copy(this);const c=1/s,h=1/o,u=1/a;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Rn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,g;if(a===Rn)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===wr)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Rn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),f=(e+t)*c,d=(n+i)*h;let g,v;if(a===Rn)g=(o+s)*u,v=-2*u;else if(a===wr)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ei=new P,cn=new Ft,Ou=new P(0,0,0),zu=new P(1,1,1),zn=new P,zs=new P,$e=new P,ml=new Ft,gl=new Fe;class gn{constructor(t=0,e=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gl.setFromEuler(this),this.setFromQuaternion(gl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class $c{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ku=0;const vl=new P,Ti=new Fe,En=new Ft,ks=new P,hs=new P,Vu=new P,Hu=new Fe,_l=new P(1,0,0),xl=new P(0,1,0),yl=new P(0,0,1),Ml={type:"added"},Gu={type:"removed"},Ai={type:"childadded",child:null},no={type:"childremoved",child:null};class oe extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oe.DEFAULT_UP.clone();const t=new P,e=new gn,n=new Fe,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Nt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.premultiply(Ti),this}rotateX(t){return this.rotateOnAxis(_l,t)}rotateY(t){return this.rotateOnAxis(xl,t)}rotateZ(t){return this.rotateOnAxis(yl,t)}translateOnAxis(t,e){return vl.copy(t).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_l,t)}translateY(t){return this.translateOnAxis(xl,t)}translateZ(t){return this.translateOnAxis(yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ks.copy(t):ks.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(hs,ks,this.up):En.lookAt(ks,hs,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),Ti.setFromRotationMatrix(En),this.quaternion.premultiply(Ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ml),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gu),no.child=t,this.dispatchEvent(no),no.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ml),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,Vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Hu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}oe.DEFAULT_UP=new P(0,1,0);oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new P,Tn=new P,io=new P,An=new P,Ci=new P,Ri=new P,Sl=new P,so=new P,ro=new P,oo=new P,ao=new Zt,lo=new Zt,co=new Zt;class en{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hn.subVectors(t,e),i.cross(hn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){hn.subVectors(i,e),Tn.subVectors(n,e),io.subVectors(t,e);const o=hn.dot(hn),a=hn.dot(Tn),l=hn.dot(io),c=Tn.dot(Tn),h=Tn.dot(io),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,An.x),l.addScaledVector(o,An.y),l.addScaledVector(a,An.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return ao.setScalar(0),lo.setScalar(0),co.setScalar(0),ao.fromBufferAttribute(t,e),lo.fromBufferAttribute(t,n),co.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ao,s.x),o.addScaledVector(lo,s.y),o.addScaledVector(co,s.z),o}static isFrontFacing(t,e,n,i){return hn.subVectors(n,e),Tn.subVectors(t,e),hn.cross(Tn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),hn.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return en.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return en.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return en.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return en.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return en.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Ci.subVectors(i,n),Ri.subVectors(s,n),so.subVectors(t,n);const l=Ci.dot(so),c=Ri.dot(so);if(l<=0&&c<=0)return e.copy(n);ro.subVectors(t,i);const h=Ci.dot(ro),u=Ri.dot(ro);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ci,o);oo.subVectors(t,s);const d=Ci.dot(oo),g=Ri.dot(oo);if(g>=0&&d<=g)return e.copy(s);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ri,a);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Sl.subVectors(s,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Sl,a);const m=1/(p+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(Ci,o).addScaledVector(Ri,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function ho(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class ${constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Kt.workingColorSpace){if(t=Fa(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ho(o,s,t+1/3),this.g=ho(o,s,t),this.b=ho(o,s,t-1/3)}return Kt.toWorkingColorSpace(this,i),this}setStyle(t,e=Me){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){const n=Kc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return Kt.fromWorkingColorSpace(Re.copy(this),t),Math.round(Vt(Re.r*255,0,255))*65536+Math.round(Vt(Re.g*255,0,255))*256+Math.round(Vt(Re.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Re.copy(this),e);const n=Re.r,i=Re.g,s=Re.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=Me){Kt.fromWorkingColorSpace(Re.copy(this),t);const e=Re.r,n=Re.g,i=Re.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Vs);const n=bs(kn.h,Vs.h,e),i=bs(kn.s,Vs.s,e),s=bs(kn.l,Vs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Re=new $;$.NAMES=Kc;let Wu=0;class Jn extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=pi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uo,this.blendDst=No,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uo&&(n.blendSrc=this.blendSrc),this.blendDst!==No&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Kn extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new P,Hs=new ct;let Xu=0;class Be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xa,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hs.fromBufferAttribute(this,e),Hs.applyMatrix3(t),this.setXY(e,Hs.x,Hs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xa&&(t.usage=this.usage),t}}class Nr extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Zc extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Dt extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let qu=0;const Qe=new Ft,uo=new oe,Pi=new P,Ke=new Zn,us=new Zn,we=new P;class he extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qc(t)?Zc:Nr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Nt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return uo.lookAt(t),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ke.setFromBufferAttribute(s),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];us.setFromBufferAttribute(a),this.morphTargetsRelative?(we.addVectors(Ke.min,us.min),Ke.expandByPoint(we),we.addVectors(Ke.max,us.max),Ke.expandByPoint(we)):(Ke.expandByPoint(us.min),Ke.expandByPoint(us.max))}Ke.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)we.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(we));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)we.fromBufferAttribute(a,c),l&&(Pi.fromBufferAttribute(t,c),we.add(Pi)),i=Math.max(i,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new P,l[C]=new P;const c=new P,h=new P,u=new P,f=new ct,d=new ct,g=new ct,v=new P,p=new P;function m(C,S,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[C].add(v),a[S].add(v),a[M].add(v),l[C].add(p),l[S].add(p),l[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,S=_.length;C<S;++C){const M=_[C],R=M.start,L=M.count;for(let N=R,X=R+L;N<X;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new P,x=new P,T=new P,A=new P;function E(C){T.fromBufferAttribute(i,C),A.copy(T);const S=a[C];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(A,S);const R=x.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,S=_.length;C<S;++C){const M=_[C],R=M.start,L=M.count;for(let N=R,X=R+L;N<X;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new P,s=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Be(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new he,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bl=new Ft,ni=new Ur,Gs=new Un,wl=new P,Ws=new P,Xs=new P,qs=new P,fo=new P,Ys=new P,El=new P,$s=new P;class st extends oe{constructor(t=new he,e=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Ys.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(fo.fromBufferAttribute(u,t),o?Ys.addScaledVector(fo,h):Ys.addScaledVector(fo.sub(e),h))}e.add(Ys)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere),Gs.applyMatrix4(s),ni.copy(t.ray).recast(t.near),!(Gs.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Gs,wl)===null||ni.origin.distanceToSquared(wl)>(t.far-t.near)**2))&&(bl.copy(s).invert(),ni.copy(t.ray).applyMatrix4(bl),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ni)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=_,T=y;x<T;x+=3){const A=a.getX(x),E=a.getX(x+1),C=a.getX(x+2);i=Ks(this,m,t,n,c,h,u,A,E,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const _=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);i=Ks(this,o,t,n,c,h,u,_,y,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=_,T=y;x<T;x+=3){const A=x,E=x+1,C=x+2;i=Ks(this,m,t,n,c,h,u,A,E,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const _=p,y=p+1,x=p+2;i=Ks(this,o,t,n,c,h,u,_,y,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Yu(r,t,e,n,i,s,o,a){let l;if(t.side===Ue?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Yn,a),l===null)return null;$s.copy(a),$s.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo($s);return c<e.near||c>e.far?null:{distance:c,point:$s.clone(),object:r}}function Ks(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Ws),r.getVertexPosition(l,Xs),r.getVertexPosition(c,qs);const h=Yu(r,t,e,n,Ws,Xs,qs,El);if(h){const u=new P;en.getBarycoord(El,Ws,Xs,qs,u),i&&(h.uv=en.getInterpolatedAttribute(i,a,l,c,u,new ct)),s&&(h.uv1=en.getInterpolatedAttribute(s,a,l,c,u,new ct)),o&&(h.normal=en.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new P,materialIndex:0};en.getNormal(Ws,Xs,qs,f.normal),h.face=f,h.barycoord=u}return h}class zt extends he{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2));function g(v,p,m,_,y,x,T,A,E,C,S){const M=x/E,R=T/C,L=x/2,N=T/2,X=A/2,q=E+1,z=C+1;let K=0,G=0;const Q=new P;for(let tt=0;tt<z;tt++){const gt=tt*R-N;for(let At=0;At<q;At++){const kt=At*M-L;Q[v]=kt*_,Q[p]=gt*y,Q[m]=X,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[p]=0,Q[m]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(At/E),u.push(1-tt/C),K+=1}}for(let tt=0;tt<C;tt++)for(let gt=0;gt<E;gt++){const At=f+gt+q*tt,kt=f+gt+q*(tt+1),J=f+(gt+1)+q*(tt+1),it=f+(gt+1)+q*tt;l.push(At,kt,it),l.push(kt,J,it),G+=6}a.addGroup(d,G,S),d+=G,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ts(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ve(r){const t={};for(let e=0;e<r.length;e++){const n=ts(r[e]);for(const i in n)t[i]=n[i]}return t}function $u(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Jc(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const es={clone:ts,merge:Ve};var Ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _e extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ku,this.fragmentShader=Zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=$u(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class jc extends oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new P,Tl=new ct,Al=new ct;class Ge extends jc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Qi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,Tl,Al),e.subVectors(Al,Tl)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ii=-90,Li=1;class Ju extends oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ge(Ii,Li,t,e);i.layers=this.layers,this.add(i);const s=new Ge(Ii,Li,t,e);s.layers=this.layers,this.add(s);const o=new Ge(Ii,Li,t,e);o.layers=this.layers,this.add(o);const a=new Ge(Ii,Li,t,e);a.layers=this.layers,this.add(a);const l=new Ge(Ii,Li,t,e);l.layers=this.layers,this.add(l);const c=new Ge(Ii,Li,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Qc extends Ne{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:$i,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ju extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Qc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new zt(5,5,5),s=new _e({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Pn});s.uniforms.tEquirect.value=e;const o=new st(i,s),a=e.minFilter;return e.minFilter===fi&&(e.minFilter=xn),new Ju(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class ce extends oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qu={type:"move"};class po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qu)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Oa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $(t),this.density=e}clone(){return new Oa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class th extends oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class td{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xa,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ke=new P;class Tr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Tr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ar extends Jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Di;const ds=new P,Ui=new P,Ni=new P,Fi=new ct,fs=new ct,eh=new Ft,Zs=new P,ps=new P,Js=new P,Cl=new ct,mo=new ct,Rl=new ct;class ya extends oe{constructor(t=new Ar){if(super(),this.isSprite=!0,this.type="Sprite",Di===void 0){Di=new he;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new td(e,5);Di.setIndex([0,1,2,0,2,3]),Di.setAttribute("position",new Tr(n,3,0,!1)),Di.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=Di,this.material=t,this.center=new ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ui.setFromMatrixScale(this.matrixWorld),eh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ni.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ui.multiplyScalar(-Ni.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;js(Zs.set(-.5,-.5,0),Ni,o,Ui,i,s),js(ps.set(.5,-.5,0),Ni,o,Ui,i,s),js(Js.set(.5,.5,0),Ni,o,Ui,i,s),Cl.set(0,0),mo.set(1,0),Rl.set(1,1);let a=t.ray.intersectTriangle(Zs,ps,Js,!1,ds);if(a===null&&(js(ps.set(-.5,.5,0),Ni,o,Ui,i,s),mo.set(0,1),a=t.ray.intersectTriangle(Zs,Js,ps,!1,ds),a===null))return;const l=t.ray.origin.distanceTo(ds);l<t.near||l>t.far||e.push({distance:l,point:ds.clone(),uv:en.getInterpolation(ds,Zs,ps,Js,Cl,mo,Rl,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function js(r,t,e,n,i,s){Fi.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(fs.x=s*Fi.x-i*Fi.y,fs.y=i*Fi.x+s*Fi.y):fs.copy(Fi),r.copy(t),r.x+=fs.x,r.y+=fs.y,r.applyMatrix4(eh)}const Pl=new P,Il=new Zt,Ll=new Zt,ed=new P,Dl=new Ft,Qs=new P,go=new Un,Ul=new Ft,vo=new Ur;class nh extends st{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=al,this.bindMatrix=new Ft,this.bindMatrixInverse=new Ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qs),this.boundingBox.expandByPoint(Qs)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qs),this.boundingSphere.expandByPoint(Qs)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(i),t.ray.intersectsSphere(go)!==!1&&(Ul.copy(i).invert(),vo.copy(t.ray).applyMatrix4(Ul),!(this.boundingBox!==null&&vo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,vo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Zt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===al?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Il.fromBufferAttribute(i.attributes.skinIndex,t),Ll.fromBufferAttribute(i.attributes.skinWeight,t),Pl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Ll.getComponent(s);if(o!==0){const a=Il.getComponent(s);Dl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(ed.copy(Pl).applyMatrix4(Dl),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class He extends oe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ih extends Ne{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Ze,h=Ze,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nl=new Ft,nd=new Ft;class Fr{constructor(t=[],e=[]){this.uuid=mn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ft)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Ft;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:nd;Nl.multiplyMatrices(a,e[s]),Nl.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Fr(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new ih(e,t,t,sn,pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new He),this.bones.push(o),this.boneInverses.push(new Ft().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Fl extends Be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bi=new Ft,Bl=new Ft,tr=[],Ol=new Zn,id=new Ft,ms=new st,gs=new Un;class ii extends st{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,id)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),Ol.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(Ol)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),gs.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),t.ray.intersectsSphere(gs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Bi),Bl.multiplyMatrices(n,Bi),ms.matrixWorld=Bl,ms.raycast(t,tr);for(let o=0,a=tr.length;o<a;o++){const l=tr[o];l.instanceId=s,l.object=this,e.push(l)}tr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ih(new Float32Array(i*this.count),i,this.count,Ia,pn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _o=new P,sd=new P,rd=new Nt;class Gn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=_o.subVectors(n,e).cross(sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(_o),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rd.getNormalMatrix(t),i=this.coplanarPoint(_o).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new Un,er=new P;class za{constructor(t=new Gn,e=new Gn,n=new Gn,i=new Gn,s=new Gn,o=new Gn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],v=i[10],p=i[11],m=i[12],_=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-s,f-c,p-d,x-m).normalize(),n[1].setComponents(l+s,f+c,p+d,x+m).normalize(),n[2].setComponents(l+o,f+h,p+g,x+_).normalize(),n[3].setComponents(l-o,f-h,p-g,x-_).normalize(),n[4].setComponents(l-a,f-u,p-v,x-y).normalize(),e===Rn)n[5].setComponents(l+a,f+u,p+v,x+y).normalize();else if(e===wr)n[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(er.x=i.normal.x>0?t.max.x:t.min.x,er.y=i.normal.y>0?t.max.y:t.min.y,er.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(er)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sh extends Jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Cr=new P,Rr=new P,zl=new Ft,vs=new Ur,nr=new Un,xo=new P,kl=new P;class od extends oe{constructor(t=new he,e=new sh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Cr.fromBufferAttribute(e,i-1),Rr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Cr.distanceTo(Rr);t.setAttribute("lineDistance",new Dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(i),nr.radius+=s,t.ray.intersectsSphere(nr)===!1)return;zl.copy(i).invert(),vs.copy(t.ray).applyMatrix4(zl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=c){const m=h.getX(v),_=h.getX(v+1),y=ir(this,t,vs,l,m,_,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(g-1),p=h.getX(d),m=ir(this,t,vs,l,v,p,g-1);m&&e.push(m)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=c){const m=ir(this,t,vs,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=ir(this,t,vs,l,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ir(r,t,e,n,i,s,o){const a=r.geometry.attributes.position;if(Cr.fromBufferAttribute(a,i),Rr.fromBufferAttribute(a,s),e.distanceSqToSegment(Cr,Rr,xo,kl)>n)return;xo.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(xo);if(!(c<t.near||c>t.far))return{distance:c,point:kl.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}class Pr extends Jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vl=new Ft,Ma=new Ur,sr=new Un,rr=new P;class Sa extends oe{constructor(t=new he,e=new Pr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(i),sr.radius+=s,t.ray.intersectsSphere(sr)===!1)return;Vl.copy(i).invert(),Ma.copy(t.ray).applyMatrix4(Vl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const p=c.getX(g);rr.fromBufferAttribute(u,p),Hl(rr,p,l,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)rr.fromBufferAttribute(u,g),Hl(rr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Hl(r,t,e,n,i,s,o){const a=Ma.distanceSqToPoint(r);if(a<e){const l=new P;Ma.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class fn extends Ne{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rh extends Ne{constructor(t,e,n,i,s,o,a,l,c,h=Gi){if(h!==Gi&&h!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gi&&(n=gi),n===void 0&&h===Ji&&(n=Zi),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ze,this.minFilter=l!==void 0?l:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ba(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ct:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,i=[],s=[],o=[],a=new P,l=new Ft;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new P)}s[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Vt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Vt(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class oh extends Nn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ad extends oh{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ka(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const or=new P,yo=new ka,Mo=new ka,So=new ka;class Va extends Nn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(or.subVectors(i[0],i[1]).add(i[0]),c=or);const u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(or.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=or),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),yo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,p),Mo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,p),So.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(yo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Mo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),So.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(yo.calc(l),Mo.calc(l),So.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Gl(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function ld(r,t){const e=1-r;return e*e*t}function cd(r,t){return 2*(1-r)*r*t}function hd(r,t){return r*r*t}function ws(r,t,e,n){return ld(r,t)+cd(r,e)+hd(r,n)}function ud(r,t){const e=1-r;return e*e*e*t}function dd(r,t){const e=1-r;return 3*e*e*r*t}function fd(r,t){return 3*(1-r)*r*r*t}function pd(r,t){return r*r*r*t}function Es(r,t,e,n,i){return ud(r,t)+dd(r,e)+fd(r,n)+pd(r,i)}class md extends Nn{constructor(t=new ct,e=new ct,n=new ct,i=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ct){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Es(t,i.x,s.x,o.x,a.x),Es(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gd extends Nn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Es(t,i.x,s.x,o.x,a.x),Es(t,i.y,s.y,o.y,a.y),Es(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vd extends Nn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _d extends Nn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xd extends Nn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(ws(t,i.x,s.x,o.x),ws(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ah extends Nn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(ws(t,i.x,s.x,o.x),ws(t,i.y,s.y,o.y),ws(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yd extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Gl(a,l.x,c.x,h.x,u.x),Gl(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ct().fromArray(i))}return this}}var Md=Object.freeze({__proto__:null,ArcCurve:ad,CatmullRomCurve3:Va,CubicBezierCurve:md,CubicBezierCurve3:gd,EllipseCurve:oh,LineCurve:vd,LineCurve3:_d,QuadraticBezierCurve:xd,QuadraticBezierCurve3:ah,SplineCurve:yd});class Le extends he{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const v=[],p=n/2;let m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function _(){const x=new P,T=new P;let A=0;const E=(e-t)/n;for(let C=0;C<=s;C++){const S=[],M=C/s,R=M*(e-t)+t;for(let L=0;L<=i;L++){const N=L/i,X=N*l+a,q=Math.sin(X),z=Math.cos(X);T.x=R*q,T.y=-M*n+p,T.z=R*z,u.push(T.x,T.y,T.z),x.set(q,E,z).normalize(),f.push(x.x,x.y,x.z),d.push(N,1-M),S.push(g++)}v.push(S)}for(let C=0;C<i;C++)for(let S=0;S<s;S++){const M=v[S][C],R=v[S+1][C],L=v[S+1][C+1],N=v[S][C+1];(t>0||S!==0)&&(h.push(M,R,N),A+=3),(e>0||S!==s-1)&&(h.push(R,L,N),A+=3)}c.addGroup(m,A,0),m+=A}function y(x){const T=g,A=new ct,E=new P;let C=0;const S=x===!0?t:e,M=x===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;const R=g;for(let L=0;L<=i;L++){const X=L/i*l+a,q=Math.cos(X),z=Math.sin(X);E.x=S*z,E.y=p*M,E.z=S*q,u.push(E.x,E.y,E.z),f.push(0,M,0),A.x=q*.5+.5,A.y=z*.5*M+.5,d.push(A.x,A.y),g++}for(let L=0;L<i;L++){const N=T+L,X=R+L;x===!0?h.push(X,X+1,N):h.push(X+1,X,N),C+=3}c.addGroup(m,C,x===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xn extends Le{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Xn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Br extends he{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Dt(s,3)),this.setAttribute("normal",new Dt(s.slice(),3)),this.setAttribute("uv",new Dt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new P,x=new P,T=new P;for(let A=0;A<e.length;A+=3)d(e[A+0],y),d(e[A+1],x),d(e[A+2],T),l(y,x,T,_)}function l(_,y,x,T){const A=T+1,E=[];for(let C=0;C<=A;C++){E[C]=[];const S=_.clone().lerp(x,C/A),M=y.clone().lerp(x,C/A),R=A-C;for(let L=0;L<=R;L++)L===0&&C===A?E[C][L]=S:E[C][L]=S.clone().lerp(M,L/R)}for(let C=0;C<A;C++)for(let S=0;S<2*(A-C)-1;S++){const M=Math.floor(S/2);S%2===0?(f(E[C][M+1]),f(E[C+1][M]),f(E[C][M])):(f(E[C][M+1]),f(E[C+1][M+1]),f(E[C+1][M]))}}function c(_){const y=new P;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(_),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function h(){const _=new P;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];const x=p(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;o.push(x,1-T)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){const y=o[_+0],x=o[_+2],T=o[_+4],A=Math.max(y,x,T),E=Math.min(y,x,T);A>.9&&E<.1&&(y<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,y){const x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const _=new P,y=new P,x=new P,T=new P,A=new ct,E=new ct,C=new ct;for(let S=0,M=0;S<s.length;S+=9,M+=6){_.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),A.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),T.copy(_).add(y).add(x).divideScalar(3);const R=p(T);v(A,M+0,_,R),v(E,M+2,y,R),v(C,M+4,x,R)}}function v(_,y,x,T){T<0&&_.x===1&&(o[y]=_.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Br(t.vertices,t.indices,t.radius,t.details)}}class Or extends Br{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Or(t.radius,t.detail)}}class Ha extends Br{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ha(t.radius,t.detail)}}class De extends he{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const _=m*f-o;for(let y=0;y<c;y++){const x=y*u-s;g.push(x,-_,0),v.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){const y=_+c*m,x=_+c*(m+1),T=_+1+c*(m+1),A=_+1+c*m;d.push(y,x,A),d.push(x,T,A)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.width,t.height,t.widthSegments,t.heightSegments)}}class _i extends he{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,f=new P,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const _=[],y=m/n;let x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const A=T/e;u.x=-t*Math.cos(i+A*s)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+A*s)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(A+x,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const y=h[m][_+1],x=h[m][_],T=h[m+1][_],A=h[m+1][_+1];(m!==0||o>0)&&d.push(y,x,A),(m!==n-1||l<Math.PI)&&d.push(x,T,A)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ga extends he{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const v=g/i*s,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const v=(i+1)*d+g-1,p=(i+1)*(d-1)+g-1,m=(i+1)*(d-1)+g,_=(i+1)*d+g;o.push(v,p,_),o.push(p,m,_)}this.setIndex(o),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ga(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Wa extends he{constructor(t=new ah(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,l=new P,c=new ct;let h=new P;const u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function v(){for(let y=0;y<e;y++)p(y);p(s===!1?e:0),_(),m()}function p(y){h=t.getPointAt(y/e,h);const x=o.normals[y],T=o.binormals[y];for(let A=0;A<=i;A++){const E=A/i*Math.PI*2,C=Math.sin(E),S=-Math.cos(E);l.x=S*x.x+C*T.x,l.y=S*x.y+C*T.y,l.z=S*x.z+C*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let x=1;x<=i;x++){const T=(i+1)*(y-1)+(x-1),A=(i+1)*y+(x-1),E=(i+1)*y+x,C=(i+1)*(y-1)+x;g.push(T,A,C),g.push(A,E,C)}}function _(){for(let y=0;y<=e;y++)for(let x=0;x<=i;x++)c.x=y/e,c.y=x/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Wa(new Md[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Sd extends _e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Pt extends Jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bd extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wd extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function ar(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Ed(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Td(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Wl(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function lh(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class zr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ad extends zr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ki,endingEnd:ki}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vi:s=t,a=2*e-n;break;case Sr:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vi:o=t,l=2*n-e;break;case Sr:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*v+.5*g,x=d*p-d*v;for(let T=0;T!==a;++T)s[T]=m*o[h+T]+_*o[c+T]+y*o[l+T]+x*o[u+T];return s}}class ch extends zr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}}class Cd extends zr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Mn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ar(e,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ar(t.times,Array),values:ar(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Cd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ad(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Mr:e=this.InterpolantFactoryMethodDiscrete;break;case _a:e=this.InterpolantFactoryMethodLinear;break;case Yr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return Yr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Ed(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Yr,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=_a;class is extends Mn{constructor(t,e,n){super(t,e,n)}}is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Mr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;class hh extends Mn{}hh.prototype.ValueTypeName="color";class Ir extends Mn{}Ir.prototype.ValueTypeName="number";class Rd extends zr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Fe.slerpFlat(s,0,o,c-a,o,c,l);return s}}class Rs extends Mn{InterpolantFactoryMethodLinear(t){return new Rd(this.times,this.values,this.getValueSize(),t)}}Rs.prototype.ValueTypeName="quaternion";Rs.prototype.InterpolantFactoryMethodSmooth=void 0;class ss extends Mn{constructor(t,e,n){super(t,e,n)}}ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Mr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;class mi extends Mn{}mi.prototype.ValueTypeName="vector";class Xi{constructor(t="",e=-1,n=[],i=Na){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=mn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Id(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(Mn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=Td(l);l=Wl(l,1,h),c=Wl(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Ir(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,v){if(d.length!==0){const p=[],m=[];lh(d,p,m,g),p.length!==0&&v.push(new u(f,p,m))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(const v in d){const p=[],m=[];for(let _=0;_!==f[g].morphTargets.length;++_){const y=f[g];p.push(y.time),m.push(y.morphTarget===v?1:0)}i.push(new Ir(".morphTargetInfluence["+v+"]",p,m))}l=d.length*o}else{const d=".bones["+e[u].name+"]";n(mi,d+".position",f,"pos",i),n(Rs,d+".quaternion",f,"rot",i),n(mi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Pd(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ir;case"vector":case"vector2":case"vector3":case"vector4":return mi;case"color":return hh;case"quaternion":return Rs;case"bool":case"boolean":return is;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Id(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Pd(r.type);if(r.times===void 0){const e=[],n=[];lh(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}class kr extends oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ld extends kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const bo=new Ft,Xl=new P,ql=new P;class Xa{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new za,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Xl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xl),ql.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ql),e.updateMatrixWorld(),bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Dd extends Xa{constructor(){super(new Ge(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Qi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ud extends kr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(oe.DEFAULT_UP),this.updateMatrix(),this.target=new oe,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Dd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Yl=new Ft,_s=new P,wo=new P;class Nd extends Xa{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new Zt(2,1,1,1),new Zt(0,1,1,1),new Zt(3,1,1,1),new Zt(1,1,1,1),new Zt(3,0,1,1),new Zt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),n.position.copy(_s),wo.copy(n.position),wo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(wo),n.updateMatrixWorld(),i.makeTranslation(-_s.x,-_s.y,-_s.z),Yl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yl)}}class $l extends kr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Nd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class qa extends jc{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Fd extends Xa{constructor(){super(new qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bd extends kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oe.DEFAULT_UP),this.updateMatrix(),this.target=new oe,this.shadow=new Fd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Od extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class zd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Kl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Kl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Kl(){return performance.now()}class kd{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,o;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,s=t*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-s,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,o=i;s!==o;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){Fe.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){const o=this._workIndex*s;Fe.multiplyQuaternionsFlat(t,o,t,e,t,n),Fe.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,s){for(let o=0;o!==s;++o){const a=e+o;t[a]=t[a]+t[n+o]*i}}}const Ya="\\[\\]\\.:\\/",Vd=new RegExp("["+Ya+"]","g"),$a="[^"+Ya+"]",Hd="[^"+Ya.replace("\\.","")+"]",Gd=/((?:WC+[\/:])*)/.source.replace("WC",$a),Wd=/(WCOD+)?/.source.replace("WCOD",Hd),Xd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$a),qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$a),Yd=new RegExp("^"+Gd+Wd+Xd+qd+"$"),$d=["material","materials","bones","map"];class Kd{constructor(t,e,n){const i=n||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class se{constructor(t,e,n){this.path=e,this.parsedPath=n||se.parseTrackName(e),this.node=se.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new se.Composite(t,e,n):new se(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vd,"")}static parseTrackName(t){const e=Yd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);$d.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=se.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}se.Composite=Kd;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Zd{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const s=e.tracks,o=s.length,a=new Array(o),l={endingStart:ki,endingEnd:ki};for(let c=0;c!==o;++c){const h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=jh,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,s=t._clip.duration,o=s/i,a=i/s;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const s=this._startTime;if(s!==null){const l=(t-s)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case tu:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Na:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,s=this._loopCount;const o=n===Qh;if(t===0)return s===-1?i:o&&(s&1)===1?e-i:i;if(n===Jh){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){const a=Math.floor(i/e);i-=e*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=Vi,i.endingEnd=Vi):(t?i.endingStart=this.zeroSlopeAtStart?Vi:ki:i.endingStart=Sr,e?i.endingEnd=this.zeroSlopeAtEnd?Vi:ki:i.endingEnd=Sr)}_scheduleFading(t,e,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=e,a[1]=s+t,l[1]=n,this}}const Jd=new Float32Array(1);class uh extends vi{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const f=i[u],d=f.name;let g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}const v=e&&e._propertyBindings[u].binding.parsedPath;g=new kd(se.create(n,d,v),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,s=this._actionsByClip;let o=s[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const s=t._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new ch(new Float32Array(2),new Float32Array(2),1,Jd),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){const i=e||this._root,s=i.uuid;let o=typeof t=="string"?Xi.findByName(i,t):t;const a=o!==null?o.uuid:t,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Na),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new Zd(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(t,e){const n=e||this._root,i=n.uuid,s=typeof t=="string"?Xi.findByName(n,t):t,o=s?s.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,s,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function Zl(r,t,e,n){const i=jd(n);switch(e){case Oc:return r*t;case kc:return r*t;case Vc:return r*t*2;case Ia:return r*t/i.components*i.byteLength;case La:return r*t/i.components*i.byteLength;case Hc:return r*t*2/i.components*i.byteLength;case Da:return r*t*2/i.components*i.byteLength;case zc:return r*t*3/i.components*i.byteLength;case sn:return r*t*4/i.components*i.byteLength;case Ua:return r*t*4/i.components*i.byteLength;case fr:case pr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case mr:case gr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Yo:case Ko:return Math.max(r,16)*Math.max(t,8)/4;case qo:case $o:return Math.max(r,8)*Math.max(t,8)/2;case Zo:case Jo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case jo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ea:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case na:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ia:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case sa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ra:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case oa:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case aa:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case la:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case ca:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ha:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ua:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case da:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case vr:case fa:case pa:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Gc:case ma:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ga:case va:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jd(r){switch(r){case Dn:case Nc:return{byteLength:1,components:1};case Ts:case Fc:case yn:return{byteLength:2,components:1};case Ra:case Pa:return{byteLength:2,components:4};case gi:case Ca:case pn:return{byteLength:4,components:1};case Bc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ta}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ta);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dh(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Qd(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ef=`#ifdef USE_ALPHAHASH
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
#endif`,nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,af=`#ifdef USE_AOMAP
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
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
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
#endif`,hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pf=`#ifdef USE_IRIDESCENCE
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
#endif`,mf=`#ifdef USE_BUMPMAP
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wf=`#define PI 3.141592653589793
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
} // validated`,Ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tf=`vec3 transformedNormal = objectNormal;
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
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,If="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Df=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hf=`#ifdef USE_GRADIENTMAP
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
}`,Gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qf=`uniform bool receiveShadow;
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
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,$f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jf=`PhysicalMaterial material;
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
#endif`,Qf=`struct PhysicalMaterial {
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
}`,tp=`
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ip=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hp=`#if defined( USE_POINTS_UV )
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
#endif`,up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bp=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zp=`float getShadowMask() {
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
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Hp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,em=`uniform sampler2D t2D;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`#include <common>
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
}`,am=`#if DEPTH_PACKING == 3200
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
}`,lm=`#define DISTANCE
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
}`,cm=`#define DISTANCE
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`uniform float scale;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#define LAMBERT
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
}`,vm=`#define LAMBERT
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
}`,_m=`#define MATCAP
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
}`,ym=`#define NORMAL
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
}`,Mm=`#define NORMAL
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
}`,Sm=`#define PHONG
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
}`,bm=`#define PHONG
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
}`,wm=`#define STANDARD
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
}`,Em=`#define STANDARD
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
}`,Tm=`#define TOON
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
}`,Am=`#define TOON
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
}`,Cm=`uniform float size;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Im=`uniform vec3 color;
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
}`,Lm=`uniform float rotation;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:tf,alphahash_pars_fragment:ef,alphamap_fragment:nf,alphamap_pars_fragment:sf,alphatest_fragment:rf,alphatest_pars_fragment:of,aomap_fragment:af,aomap_pars_fragment:lf,batching_pars_vertex:cf,batching_vertex:hf,begin_vertex:uf,beginnormal_vertex:df,bsdfs:ff,iridescence_fragment:pf,bumpmap_pars_fragment:mf,clipping_planes_fragment:gf,clipping_planes_pars_fragment:vf,clipping_planes_pars_vertex:_f,clipping_planes_vertex:xf,color_fragment:yf,color_pars_fragment:Mf,color_pars_vertex:Sf,color_vertex:bf,common:wf,cube_uv_reflection_fragment:Ef,defaultnormal_vertex:Tf,displacementmap_pars_vertex:Af,displacementmap_vertex:Cf,emissivemap_fragment:Rf,emissivemap_pars_fragment:Pf,colorspace_fragment:If,colorspace_pars_fragment:Lf,envmap_fragment:Df,envmap_common_pars_fragment:Uf,envmap_pars_fragment:Nf,envmap_pars_vertex:Ff,envmap_physical_pars_fragment:Yf,envmap_vertex:Bf,fog_vertex:Of,fog_pars_vertex:zf,fog_fragment:kf,fog_pars_fragment:Vf,gradientmap_pars_fragment:Hf,lightmap_pars_fragment:Gf,lights_lambert_fragment:Wf,lights_lambert_pars_fragment:Xf,lights_pars_begin:qf,lights_toon_fragment:$f,lights_toon_pars_fragment:Kf,lights_phong_fragment:Zf,lights_phong_pars_fragment:Jf,lights_physical_fragment:jf,lights_physical_pars_fragment:Qf,lights_fragment_begin:tp,lights_fragment_maps:ep,lights_fragment_end:np,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:sp,logdepthbuf_pars_vertex:rp,logdepthbuf_vertex:op,map_fragment:ap,map_pars_fragment:lp,map_particle_fragment:cp,map_particle_pars_fragment:hp,metalnessmap_fragment:up,metalnessmap_pars_fragment:dp,morphinstance_vertex:fp,morphcolor_vertex:pp,morphnormal_vertex:mp,morphtarget_pars_vertex:gp,morphtarget_vertex:vp,normal_fragment_begin:_p,normal_fragment_maps:xp,normal_pars_fragment:yp,normal_pars_vertex:Mp,normal_vertex:Sp,normalmap_pars_fragment:bp,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Ep,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:Ap,opaque_fragment:Cp,packing:Rp,premultiplied_alpha_fragment:Pp,project_vertex:Ip,dithering_fragment:Lp,dithering_pars_fragment:Dp,roughnessmap_fragment:Up,roughnessmap_pars_fragment:Np,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Bp,shadowmap_vertex:Op,shadowmask_pars_fragment:zp,skinbase_vertex:kp,skinning_pars_vertex:Vp,skinning_vertex:Hp,skinnormal_vertex:Gp,specularmap_fragment:Wp,specularmap_pars_fragment:Xp,tonemapping_fragment:qp,tonemapping_pars_fragment:Yp,transmission_fragment:$p,transmission_pars_fragment:Kp,uv_pars_fragment:Zp,uv_pars_vertex:Jp,uv_vertex:jp,worldpos_vertex:Qp,background_vert:tm,background_frag:em,backgroundCube_vert:nm,backgroundCube_frag:im,cube_vert:sm,cube_frag:rm,depth_vert:om,depth_frag:am,distanceRGBA_vert:lm,distanceRGBA_frag:cm,equirect_vert:hm,equirect_frag:um,linedashed_vert:dm,linedashed_frag:fm,meshbasic_vert:pm,meshbasic_frag:mm,meshlambert_vert:gm,meshlambert_frag:vm,meshmatcap_vert:_m,meshmatcap_frag:xm,meshnormal_vert:ym,meshnormal_frag:Mm,meshphong_vert:Sm,meshphong_frag:bm,meshphysical_vert:wm,meshphysical_frag:Em,meshtoon_vert:Tm,meshtoon_frag:Am,points_vert:Cm,points_frag:Rm,shadow_vert:Pm,shadow_frag:Im,sprite_vert:Lm,sprite_frag:Dm},lt={common:{diffuse:{value:new $(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new $(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},vn={basic:{uniforms:Ve([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Ve([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new $(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Ve([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new $(0)},specular:{value:new $(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Ve([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new $(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Ve([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new $(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Ve([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Ve([lt.points,lt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Ve([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Ve([lt.common,lt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Ve([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Ve([lt.sprite,lt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Ve([lt.common,lt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Ve([lt.lights,lt.fog,{color:{value:new $(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};vn.physical={uniforms:Ve([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new $(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new $(0)},specularColor:{value:new $(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const lr={r:0,b:0,g:0},ri=new gn,Um=new Ft;function Nm(r,t,e,n,i,s,o){const a=new $(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const T=g(y);T===null?m(a,l):T&&T.isColor&&(m(T,1),x=!0);const A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(y,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Dr)?(h===void 0&&(h=new st(new zt(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:ts(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ri.copy(x.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Um.makeRotationFromEuler(ri)),h.material.toneMapped=Kt.getTransfer(T.colorSpace)!==ne,(u!==T||f!==T.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new st(new De(2,2),new _e({name:"BackgroundMaterial",uniforms:ts(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(T.colorSpace)!==ne,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB(lr,Jc(r)),n.buffers.color.setClear(lr.r,lr.g,lr.b,x,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:v,addToRenderList:p,dispose:_}}function Fm(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,o=!1;function a(M,R,L,N,X){let q=!1;const z=u(N,L,R);s!==z&&(s=z,c(s.object)),q=d(M,N,L,X),q&&g(M,N,L,X),X!==null&&t.update(X,r.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,x(M,R,L,N),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,R,L){const N=L.wireframe===!0;let X=n[M.id];X===void 0&&(X={},n[M.id]=X);let q=X[R.id];q===void 0&&(q={},X[R.id]=q);let z=q[N];return z===void 0&&(z=f(l()),q[N]=z),z}function f(M){const R=[],L=[],N=[];for(let X=0;X<e;X++)R[X]=0,L[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:N,object:M,attributes:{},index:null}}function d(M,R,L,N){const X=s.attributes,q=R.attributes;let z=0;const K=L.getAttributes();for(const G in K)if(K[G].location>=0){const tt=X[G];let gt=q[G];if(gt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor)),tt===void 0||tt.attribute!==gt||gt&&tt.data!==gt.data)return!0;z++}return s.attributesNum!==z||s.index!==N}function g(M,R,L,N){const X={},q=R.attributes;let z=0;const K=L.getAttributes();for(const G in K)if(K[G].location>=0){let tt=q[G];tt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor));const gt={};gt.attribute=tt,tt&&tt.data&&(gt.data=tt.data),X[G]=gt,z++}s.attributes=X,s.attributesNum=z,s.index=N}function v(){const M=s.newAttributes;for(let R=0,L=M.length;R<L;R++)M[R]=0}function p(M){m(M,0)}function m(M,R){const L=s.newAttributes,N=s.enabledAttributes,X=s.attributeDivisors;L[M]=1,N[M]===0&&(r.enableVertexAttribArray(M),N[M]=1),X[M]!==R&&(r.vertexAttribDivisor(M,R),X[M]=R)}function _(){const M=s.newAttributes,R=s.enabledAttributes;for(let L=0,N=R.length;L<N;L++)R[L]!==M[L]&&(r.disableVertexAttribArray(L),R[L]=0)}function y(M,R,L,N,X,q,z){z===!0?r.vertexAttribIPointer(M,R,L,X,q):r.vertexAttribPointer(M,R,L,N,X,q)}function x(M,R,L,N){v();const X=N.attributes,q=L.getAttributes(),z=R.defaultAttributeValues;for(const K in q){const G=q[K];if(G.location>=0){let Q=X[K];if(Q===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){const tt=Q.normalized,gt=Q.itemSize,At=t.get(Q);if(At===void 0)continue;const kt=At.buffer,J=At.type,it=At.bytesPerElement,ht=J===r.INT||J===r.UNSIGNED_INT||Q.gpuType===Ca;if(Q.isInterleavedBufferAttribute){const rt=Q.data,Mt=rt.stride,Ht=Q.offset;if(rt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<G.locationSize;Rt++)m(G.location+Rt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Rt=0;Rt<G.locationSize;Rt++)p(G.location+Rt);r.bindBuffer(r.ARRAY_BUFFER,kt);for(let Rt=0;Rt<G.locationSize;Rt++)y(G.location+Rt,gt/G.locationSize,J,tt,Mt*it,(Ht+gt/G.locationSize*Rt)*it,ht)}else{if(Q.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)m(G.location+rt,Q.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let rt=0;rt<G.locationSize;rt++)p(G.location+rt);r.bindBuffer(r.ARRAY_BUFFER,kt);for(let rt=0;rt<G.locationSize;rt++)y(G.location+rt,gt/G.locationSize,J,tt,gt*it,gt/G.locationSize*rt*it,ht)}}else if(z!==void 0){const tt=z[K];if(tt!==void 0)switch(tt.length){case 2:r.vertexAttrib2fv(G.location,tt);break;case 3:r.vertexAttrib3fv(G.location,tt);break;case 4:r.vertexAttrib4fv(G.location,tt);break;default:r.vertexAttrib1fv(G.location,tt)}}}}_()}function T(){C();for(const M in n){const R=n[M];for(const L in R){const N=R[L];for(const X in N)h(N[X].object),delete N[X];delete R[L]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const L in R){const N=R[L];for(const X in N)h(N[X].object),delete N[X];delete R[L]}delete n[M.id]}function E(M){for(const R in n){const L=n[R];if(L[M.id]===void 0)continue;const N=L[M.id];for(const X in N)h(N[X].object),delete N[X];delete L[M.id]}}function C(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Bm(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Om(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==sn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Dn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==pn&&!C)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function zm(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Gn,a=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=r.get(u);if(!i||g===null||g.length===0||s&&!p)s?h(null):c();else{const _=s?0:n,y=_*4;let x=m.clippingState||null;l.value=x,x=h(g,f,y,d);for(let T=0;T!==y;++T)x[T]=e[T];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,x=d;y!==v;++y,x+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function km(r){let t=new WeakMap;function e(o,a){return a===Go?o.mapping=$i:a===Wo&&(o.mapping=Ki),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Go||a===Wo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ju(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Hi=4,Jl=[.125,.215,.35,.446,.526,.582],ui=20,Eo=new qa,jl=new $;let To=null,Ao=0,Co=0,Ro=!1;const ci=(1+Math.sqrt(5))/2,Oi=1/ci,Ql=[new P(-ci,Oi,0),new P(ci,Oi,0),new P(-Oi,0,ci),new P(Oi,0,ci),new P(0,ci,-Oi),new P(0,ci,Oi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Vm=new P;class ba{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:o=256,position:a=Vm}=s;To=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(To,Ao,Co),this._renderer.xr.enabled=Ro,t.scissorTest=!1,cr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),To=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:yn,format:sn,colorSpace:ji,depthBuffer:!1},i=tc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hm(s)),this._blurMaterial=Gm(s,t,e)}return i}_compileMaterial(t){const e=new st(this._lodPlanes[0],t);this._renderer.compile(e,Eo)}_sceneToCubeUV(t,e,n,i,s){const l=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(jl),u.toneMapping=qn,u.autoClear=!1;const g=new Kn({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),v=new st(new zt,g);let p=!1;const m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,p=!0):(g.color.copy(jl),p=!0);for(let _=0;_<6;_++){const y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));const x=this._cubeSize;cr(i,y*x,_>2?x:0,x,x),u.setRenderTarget(i),p&&u.render(v,l),u.render(t,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===$i||t.mapping===Ki;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ec());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;cr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Eo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ql[(i-s-1)%Ql.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new st(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ui-1),v=s/g,p=isFinite(s)?1+Math.floor(h*v):ui;p>ui&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ui}`);const m=[];let _=0;for(let E=0;E<ui;++E){const C=E/v,S=Math.exp(-C*C/2);m.push(S),E===0?_+=S:E<p&&(_+=2*S)}for(let E=0;E<m.length;E++)m[E]=m[E]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const x=this._sizeLods[i],T=3*x*(i>y-Hi?i-y+Hi:0),A=4*(this._cubeSize-x);cr(e,T,A,3*x,2*x),l.setRenderTarget(e),l.render(u,Eo)}}function Hm(r){const t=[],e=[],n=[];let i=r;const s=r-Hi+1+Jl.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Hi?l=Jl[o-r+Hi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,p=2,m=1,_=new Float32Array(v*g*d),y=new Float32Array(p*g*d),x=new Float32Array(m*g*d);for(let A=0;A<d;A++){const E=A%3*2/3-1,C=A>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];_.set(S,v*g*A),y.set(f,p*g*A);const M=[A,A,A,A,A,A];x.set(M,m*g*A)}const T=new he;T.setAttribute("position",new Be(_,v)),T.setAttribute("uv",new Be(y,p)),T.setAttribute("faceIndex",new Be(x,m)),t.push(T),i>Hi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tc(r,t,e){const n=new rn(r,t,e);return n.texture.mapping=Dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Gm(r,t,e){const n=new Float32Array(ui),i=new P(0,1,0);return new _e({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function ec(){return new _e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function nc(){return new _e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ka(),fragmentShader:`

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
	`}function Wm(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Go||l===Wo,h=l===$i||l===Ki;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ba(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new ba(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Xm(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&li("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function qm(r,t,e,n){const i={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],r.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let y=0,x=_.length;y<x;y+=3){const T=_[y+0],A=_[y+1],E=_[y+2];f.push(T,A,A,E,E,T)}}else if(g!==void 0){const _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const T=y+0,A=y+1,E=y+2;f.push(T,A,A,E,E,T)}}else return;const p=new(qc(f)?Zc:Nr)(f,1);p.version=v;const m=s.get(u);m&&t.remove(m),s.set(u,p)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ym(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,g);let m=0;for(let _=0;_<g;_++)m+=d[_]*v[_];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $m(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Km(r,t,e){const n=new WeakMap,i=new Zt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),p===!0&&(x=3);let T=a.attributes.position.count*x,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const E=new Float32Array(T*A*4*u),C=new Yc(E,T,A,u);C.type=pn,C.needsUpdate=!0;const S=x*4;for(let R=0;R<u;R++){const L=m[R],N=_[R],X=y[R],q=T*A*4*R;for(let z=0;z<L.count;z++){const K=z*S;g===!0&&(i.fromBufferAttribute(L,z),E[q+K+0]=i.x,E[q+K+1]=i.y,E[q+K+2]=i.z,E[q+K+3]=0),v===!0&&(i.fromBufferAttribute(N,z),E[q+K+4]=i.x,E[q+K+5]=i.y,E[q+K+6]=i.z,E[q+K+7]=0),p===!0&&(i.fromBufferAttribute(X,z),E[q+K+8]=i.x,E[q+K+9]=i.y,E[q+K+10]=i.z,E[q+K+11]=X.itemSize===4?i.w:1)}}f={count:u,texture:C,size:new ct(T,A)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Zm(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const fh=new Ne,ic=new rh(1,1),ph=new Yc,mh=new Fu,gh=new Qc,sc=[],rc=[],oc=new Float32Array(16),ac=new Float32Array(9),lc=new Float32Array(4);function rs(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=sc[i];if(s===void 0&&(s=new Float32Array(i),sc[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Se(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function be(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Vr(r,t){let e=rc[t];e===void 0&&(e=new Int32Array(t),rc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Jm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function jm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;r.uniform2fv(this.addr,t),be(e,t)}}function Qm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;r.uniform3fv(this.addr,t),be(e,t)}}function tg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;r.uniform4fv(this.addr,t),be(e,t)}}function eg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;lc.set(n),r.uniformMatrix2fv(this.addr,!1,lc),be(e,n)}}function ng(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;ac.set(n),r.uniformMatrix3fv(this.addr,!1,ac),be(e,n)}}function ig(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;oc.set(n),r.uniformMatrix4fv(this.addr,!1,oc),be(e,n)}}function sg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function rg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;r.uniform2iv(this.addr,t),be(e,t)}}function og(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;r.uniform3iv(this.addr,t),be(e,t)}}function ag(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;r.uniform4iv(this.addr,t),be(e,t)}}function lg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function cg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;r.uniform2uiv(this.addr,t),be(e,t)}}function hg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;r.uniform3uiv(this.addr,t),be(e,t)}}function ug(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;r.uniform4uiv(this.addr,t),be(e,t)}}function dg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(ic.compareFunction=Xc,s=ic):s=fh,e.setTexture2D(t||s,i)}function fg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||mh,i)}function pg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||gh,i)}function mg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ph,i)}function gg(r){switch(r){case 5126:return Jm;case 35664:return jm;case 35665:return Qm;case 35666:return tg;case 35674:return eg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return sg;case 35667:case 35671:return rg;case 35668:case 35672:return og;case 35669:case 35673:return ag;case 5125:return lg;case 36294:return cg;case 36295:return hg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}function vg(r,t){r.uniform1fv(this.addr,t)}function _g(r,t){const e=rs(t,this.size,2);r.uniform2fv(this.addr,e)}function xg(r,t){const e=rs(t,this.size,3);r.uniform3fv(this.addr,e)}function yg(r,t){const e=rs(t,this.size,4);r.uniform4fv(this.addr,e)}function Mg(r,t){const e=rs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Sg(r,t){const e=rs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function bg(r,t){const e=rs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function wg(r,t){r.uniform1iv(this.addr,t)}function Eg(r,t){r.uniform2iv(this.addr,t)}function Tg(r,t){r.uniform3iv(this.addr,t)}function Ag(r,t){r.uniform4iv(this.addr,t)}function Cg(r,t){r.uniform1uiv(this.addr,t)}function Rg(r,t){r.uniform2uiv(this.addr,t)}function Pg(r,t){r.uniform3uiv(this.addr,t)}function Ig(r,t){r.uniform4uiv(this.addr,t)}function Lg(r,t,e){const n=this.cache,i=t.length,s=Vr(e,i);Se(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||fh,s[o])}function Dg(r,t,e){const n=this.cache,i=t.length,s=Vr(e,i);Se(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||mh,s[o])}function Ug(r,t,e){const n=this.cache,i=t.length,s=Vr(e,i);Se(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||gh,s[o])}function Ng(r,t,e){const n=this.cache,i=t.length,s=Vr(e,i);Se(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ph,s[o])}function Fg(r){switch(r){case 5126:return vg;case 35664:return _g;case 35665:return xg;case 35666:return yg;case 35674:return Mg;case 35675:return Sg;case 35676:return bg;case 5124:case 35670:return wg;case 35667:case 35671:return Eg;case 35668:case 35672:return Tg;case 35669:case 35673:return Ag;case 5125:return Cg;case 36294:return Rg;case 36295:return Pg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}class Bg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gg(e.type)}}class Og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fg(e.type)}}class zg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Po=/(\w+)(\])?(\[|\.)?/g;function cc(r,t){r.seq.push(t),r.map[t.id]=t}function kg(r,t,e){const n=r.name,i=n.length;for(Po.lastIndex=0;;){const s=Po.exec(n),o=Po.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){cc(e,c===void 0?new Bg(a,r,t):new Og(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new zg(a),cc(e,u)),e=u}}}class _r{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);kg(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function hc(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Vg=37297;let Hg=0;function Gg(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const uc=new Nt;function Wg(r){Kt._getMatrix(uc,Kt.workingColorSpace,r);const t=`mat3( ${uc.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(r)){case br:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function dc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Gg(r.getShaderSource(t),o)}else return i}function Xg(r,t){const e=Wg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qg(r,t){let e;switch(t){case Cc:e="Linear";break;case Rc:e="Reinhard";break;case Pc:e="Cineon";break;case Aa:e="ACESFilmic";break;case Lc:e="AgX";break;case Dc:e="Neutral";break;case Ic:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const hr=new P;function Yg(){Kt.getLuminanceCoefficients(hr);const r=hr.x.toFixed(4),t=hr.y.toFixed(4),e=hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $g(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function Kg(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zg(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ms(r){return r!==""}function fc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wa(r){return r.replace(Jg,Qg)}const jg=new Map;function Qg(r,t){let e=Ot[t];if(e===void 0){const n=jg.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return wa(e)}const t0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mc(r){return r.replace(t0,e0)}function e0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function gc(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function n0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Ec?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Tc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function i0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case $i:case Ki:t="ENVMAP_TYPE_CUBE";break;case Dr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s0(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ki:t="ENVMAP_MODE_REFRACTION";break}return t}function r0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ac:t="ENVMAP_BLENDING_MULTIPLY";break;case Yh:t="ENVMAP_BLENDING_MIX";break;case $h:t="ENVMAP_BLENDING_ADD";break}return t}function o0(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function a0(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=n0(e),c=i0(e),h=s0(e),u=r0(e),f=o0(e),d=$g(e),g=Kg(s),v=i.createProgram();let p,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),m.length>0&&(m+=`
`)):(p=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),m=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==qn?qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Xg("linearToOutputTexel",e.outputColorSpace),Yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ms).join(`
`)),o=wa(o),o=fc(o,e),o=pc(o,e),a=wa(a),a=fc(a,e),a=pc(a,e),o=mc(o),a=mc(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=_+p+o,x=_+m+a,T=hc(i,i.VERTEX_SHADER,y),A=hc(i,i.FRAGMENT_SHADER,x);i.attachShader(v,T),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(R){if(r.debug.checkShaderErrors){const L=i.getProgramInfoLog(v).trim(),N=i.getShaderInfoLog(T).trim(),X=i.getShaderInfoLog(A).trim();let q=!0,z=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,T,A);else{const K=dc(i,T,"vertex"),G=dc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+K+`
`+G)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||X==="")&&(z=!1);z&&(R.diagnostics={runnable:q,programLog:L,vertexShader:{log:N,prefix:p},fragmentShader:{log:X,prefix:m}})}i.deleteShader(T),i.deleteShader(A),C=new _r(i,v),S=Zg(i,v)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,Vg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}let l0=0;class c0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new h0(t),e.set(t,n)),n}}class h0{constructor(t){this.id=l0++,this.code=t,this.usedTimes=0}}function u0(r,t,e,n,i,s,o){const a=new $c,l=new c0,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,M,R,L,N){const X=L.fog,q=N.geometry,z=S.isMeshStandardMaterial?L.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),G=K&&K.mapping===Dr?K.image.height:null,Q=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const tt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gt=tt!==void 0?tt.length:0;let At=0;q.morphAttributes.position!==void 0&&(At=1),q.morphAttributes.normal!==void 0&&(At=2),q.morphAttributes.color!==void 0&&(At=3);let kt,J,it,ht;if(Q){const ee=vn[Q];kt=ee.vertexShader,J=ee.fragmentShader}else kt=S.vertexShader,J=S.fragmentShader,l.update(S),it=l.getVertexShaderID(S),ht=l.getFragmentShaderID(S);const rt=r.getRenderTarget(),Mt=r.state.buffers.depth.getReversed(),Ht=N.isInstancedMesh===!0,Rt=N.isBatchedMesh===!0,fe=!!S.map,ue=!!S.matcap,Gt=!!K,D=!!S.aoMap,Oe=!!S.lightMap,Xt=!!S.bumpMap,Wt=!!S.normalMap,St=!!S.displacementMap,ae=!!S.emissiveMap,bt=!!S.metalnessMap,I=!!S.roughnessMap,b=S.anisotropy>0,k=S.clearcoat>0,B=S.dispersion>0,H=S.iridescence>0,Y=S.sheen>0,at=S.transmission>0,ot=b&&!!S.anisotropyMap,mt=k&&!!S.clearcoatMap,qt=k&&!!S.clearcoatNormalMap,nt=k&&!!S.clearcoatRoughnessMap,vt=H&&!!S.iridescenceMap,Et=H&&!!S.iridescenceThicknessMap,Ct=Y&&!!S.sheenColorMap,xt=Y&&!!S.sheenRoughnessMap,Yt=!!S.specularMap,Bt=!!S.specularColorMap,le=!!S.specularIntensityMap,U=at&&!!S.transmissionMap,ut=at&&!!S.thicknessMap,Z=!!S.gradientMap,j=!!S.alphaMap,pt=S.alphaTest>0,ft=!!S.alphaHash,Ut=!!S.extensions;let pe=qn;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(pe=r.toneMapping);const Ae={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:kt,fragmentShader:J,defines:S.defines,customVertexShaderID:it,customFragmentShaderID:ht,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Rt,batchingColor:Rt&&N._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&N.instanceColor!==null,instancingMorph:Ht&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?r.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ji,alphaToCoverage:!!S.alphaToCoverage,map:fe,matcap:ue,envMap:Gt,envMapMode:Gt&&K.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:Oe,bumpMap:Xt,normalMap:Wt,displacementMap:f&&St,emissiveMap:ae,normalMapObjectSpace:Wt&&S.normalMapType===iu,normalMapTangentSpace:Wt&&S.normalMapType===Wc,metalnessMap:bt,roughnessMap:I,anisotropy:b,anisotropyMap:ot,clearcoat:k,clearcoatMap:mt,clearcoatNormalMap:qt,clearcoatRoughnessMap:nt,dispersion:B,iridescence:H,iridescenceMap:vt,iridescenceThicknessMap:Et,sheen:Y,sheenColorMap:Ct,sheenRoughnessMap:xt,specularMap:Yt,specularColorMap:Bt,specularIntensityMap:le,transmission:at,transmissionMap:U,thicknessMap:ut,gradientMap:Z,opaque:S.transparent===!1&&S.blending===pi&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:pt,alphaHash:ft,combine:S.combine,mapUv:fe&&v(S.map.channel),aoMapUv:D&&v(S.aoMap.channel),lightMapUv:Oe&&v(S.lightMap.channel),bumpMapUv:Xt&&v(S.bumpMap.channel),normalMapUv:Wt&&v(S.normalMap.channel),displacementMapUv:St&&v(S.displacementMap.channel),emissiveMapUv:ae&&v(S.emissiveMap.channel),metalnessMapUv:bt&&v(S.metalnessMap.channel),roughnessMapUv:I&&v(S.roughnessMap.channel),anisotropyMapUv:ot&&v(S.anisotropyMap.channel),clearcoatMapUv:mt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:xt&&v(S.sheenRoughnessMap.channel),specularMapUv:Yt&&v(S.specularMap.channel),specularColorMapUv:Bt&&v(S.specularColorMap.channel),specularIntensityMapUv:le&&v(S.specularIntensityMap.channel),transmissionMapUv:U&&v(S.transmissionMap.channel),thicknessMapUv:ut&&v(S.thicknessMap.channel),alphaMapUv:j&&v(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Wt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(fe||j),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Mt,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:At,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:pe,decodeVideoTexture:fe&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===ne,decodeVideoTextureEmissive:ae&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===ne,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===We,flipSided:S.side===Ue,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ut&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&S.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function m(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(_(M,S),y(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const M=g[S.type];let R;if(M){const L=vn[M];R=es.clone(L.uniforms)}else R=S.uniforms;return R}function T(S,M){let R;for(let L=0,N=h.length;L<N;L++){const X=h[L];if(X.cacheKey===M){R=X,++R.usedTimes;break}}return R===void 0&&(R=new a0(r,M,S,s),h.push(R)),R}function A(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:C}}function d0(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function f0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function vc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function _c(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,v,p){let m=r[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},r[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,f,d,g,v,p){const m=o(u,f,d,g,v,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(u,f,d,g,v,p){const m=o(u,f,d,g,v,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||f0),n.length>1&&n.sort(f||vc),i.length>1&&i.sort(f||vc)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function p0(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new _c,r.set(n,[o])):i>=s.length?(o=new _c,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function m0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new $};break;case"SpotLight":e={position:new P,direction:new P,color:new $,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new $,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new $,groundColor:new $};break;case"RectAreaLight":e={color:new $,position:new P,halfWidth:new P,halfHeight:new P};break}return r[t.id]=e,e}}}function g0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let v0=0;function _0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function x0(r){const t=new m0,e=g0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,s=new Ft,o=new Ft;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,_=0,y=0,x=0,T=0,A=0,E=0;c.sort(_0);for(let S=0,M=c.length;S<M;S++){const R=c[S],L=R.color,N=R.intensity,X=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*N,u+=L.g*N,f+=L.b*N;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],N);E++}else if(R.isDirectionalLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const K=R.shadow,G=e.get(R);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=R.shadow.matrix,_++}n.directional[d]=z,d++}else if(R.isSpotLight){const z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(L).multiplyScalar(N),z.distance=X,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[v]=z;const K=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,K.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[v]=K.matrix,R.castShadow){const G=e.get(R);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=q,x++}v++}else if(R.isRectAreaLight){const z=t.get(R);z.color.copy(L).multiplyScalar(N),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=z,p++}else if(R.isPointLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const K=R.shadow,G=e.get(R);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=z,g++}else if(R.isHemisphereLight){const z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(N),z.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[m]=z,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==T||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=T,C.numLightProbes=E,n.version=v0++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const p=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){const y=c[m];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),u++}else if(y.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),d++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function xc(r){const t=new x0(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function y0(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new xc(r),t.set(i,[a])):s>=o.length?(a=new xc(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const M0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S0=`uniform sampler2D shadow_pass;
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
}`;function b0(r,t,e){let n=new za;const i=new ct,s=new ct,o=new Zt,a=new bd({depthPacking:nu}),l=new wd,c={},h=e.maxTextureSize,u={[Yn]:Ue,[Ue]:Yn,[We]:We},f=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:M0,fragmentShader:S0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new he;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new st(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ec;let m=this.type;this.render=function(A,E,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const S=r.getRenderTarget(),M=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),L=r.state;L.setBlending(Pn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=m!==Cn&&this.type===Cn,X=m===Cn&&this.type!==Cn;for(let q=0,z=A.length;q<z;q++){const K=A[q],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const Q=G.getFrameExtents();if(i.multiply(Q),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Q.x),i.x=s.x*Q.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Q.y),i.y=s.y*Q.y,G.mapSize.y=s.y)),G.map===null||N===!0||X===!0){const gt=this.type!==Cn?{minFilter:Ze,magFilter:Ze}:{};G.map!==null&&G.map.dispose(),G.map=new rn(i.x,i.y,gt),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const tt=G.getViewportCount();for(let gt=0;gt<tt;gt++){const At=G.getViewport(gt);o.set(s.x*At.x,s.y*At.y,s.x*At.z,s.y*At.w),L.viewport(o),G.updateMatrices(K,gt),n=G.getFrustum(),x(E,C,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===Cn&&_(G,C),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(S,M,R)};function _(A,E){const C=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new rn(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(E,null,C,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(E,null,C,d,v,null)}function y(A,E,C,S){let M=null;const R=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)M=R;else if(M=C.isPointLight===!0?l:a,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const L=M.uuid,N=E.uuid;let X=c[L];X===void 0&&(X={},c[L]=X);let q=X[N];q===void 0&&(q=M.clone(),X[N]=q,E.addEventListener("dispose",T)),M=q}if(M.visible=E.visible,M.wireframe=E.wireframe,S===Cn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const L=r.properties.get(M);L.light=C}return M}function x(A,E,C,S,M){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Cn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const N=t.update(A),X=A.material;if(Array.isArray(X)){const q=N.groups;for(let z=0,K=q.length;z<K;z++){const G=q[z],Q=X[G.materialIndex];if(Q&&Q.visible){const tt=y(A,Q,S,M);A.onBeforeShadow(r,A,E,C,N,tt,G),r.renderBufferDirect(C,null,N,tt,A,G),A.onAfterShadow(r,A,E,C,N,tt,G)}}}else if(X.visible){const q=y(A,X,S,M);A.onBeforeShadow(r,A,E,C,N,q,null),r.renderBufferDirect(C,null,N,q,A,null),A.onAfterShadow(r,A,E,C,N,q,null)}}const L=A.children;for(let N=0,X=L.length;N<X;N++)x(L[N],E,C,S,M)}function T(A){A.target.removeEventListener("dispose",T);for(const C in c){const S=c[C],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const w0={[Fo]:Bo,[Oo]:Vo,[zo]:Ho,[Yi]:ko,[Bo]:Fo,[Vo]:Oo,[Ho]:zo,[ko]:Yi};function E0(r,t){function e(){let U=!1;const ut=new Zt;let Z=null;const j=new Zt(0,0,0,0);return{setMask:function(pt){Z!==pt&&!U&&(r.colorMask(pt,pt,pt,pt),Z=pt)},setLocked:function(pt){U=pt},setClear:function(pt,ft,Ut,pe,Ae){Ae===!0&&(pt*=pe,ft*=pe,Ut*=pe),ut.set(pt,ft,Ut,pe),j.equals(ut)===!1&&(r.clearColor(pt,ft,Ut,pe),j.copy(ut))},reset:function(){U=!1,Z=null,j.set(-1,0,0,0)}}}function n(){let U=!1,ut=!1,Z=null,j=null,pt=null;return{setReversed:function(ft){if(ut!==ft){const Ut=t.get("EXT_clip_control");ut?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const pe=pt;pt=null,this.setClear(pe)}ut=ft},getReversed:function(){return ut},setTest:function(ft){ft?rt(r.DEPTH_TEST):Mt(r.DEPTH_TEST)},setMask:function(ft){Z!==ft&&!U&&(r.depthMask(ft),Z=ft)},setFunc:function(ft){if(ut&&(ft=w0[ft]),j!==ft){switch(ft){case Fo:r.depthFunc(r.NEVER);break;case Bo:r.depthFunc(r.ALWAYS);break;case Oo:r.depthFunc(r.LESS);break;case Yi:r.depthFunc(r.LEQUAL);break;case zo:r.depthFunc(r.EQUAL);break;case ko:r.depthFunc(r.GEQUAL);break;case Vo:r.depthFunc(r.GREATER);break;case Ho:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}j=ft}},setLocked:function(ft){U=ft},setClear:function(ft){pt!==ft&&(ut&&(ft=1-ft),r.clearDepth(ft),pt=ft)},reset:function(){U=!1,Z=null,j=null,pt=null,ut=!1}}}function i(){let U=!1,ut=null,Z=null,j=null,pt=null,ft=null,Ut=null,pe=null,Ae=null;return{setTest:function(ee){U||(ee?rt(r.STENCIL_TEST):Mt(r.STENCIL_TEST))},setMask:function(ee){ut!==ee&&!U&&(r.stencilMask(ee),ut=ee)},setFunc:function(ee,on,Sn){(Z!==ee||j!==on||pt!==Sn)&&(r.stencilFunc(ee,on,Sn),Z=ee,j=on,pt=Sn)},setOp:function(ee,on,Sn){(ft!==ee||Ut!==on||pe!==Sn)&&(r.stencilOp(ee,on,Sn),ft=ee,Ut=on,pe=Sn)},setLocked:function(ee){U=ee},setClear:function(ee){Ae!==ee&&(r.clearStencil(ee),Ae=ee)},reset:function(){U=!1,ut=null,Z=null,j=null,pt=null,ft=null,Ut=null,pe=null,Ae=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,_=null,y=null,x=null,T=null,A=null,E=new $(0,0,0),C=0,S=!1,M=null,R=null,L=null,N=null,X=null;const q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,K=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=K>=2);let Q=null,tt={};const gt=r.getParameter(r.SCISSOR_BOX),At=r.getParameter(r.VIEWPORT),kt=new Zt().fromArray(gt),J=new Zt().fromArray(At);function it(U,ut,Z,j){const pt=new Uint8Array(4),ft=r.createTexture();r.bindTexture(U,ft),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ut=0;Ut<Z;Ut++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(ut,0,r.RGBA,1,1,j,0,r.RGBA,r.UNSIGNED_BYTE,pt):r.texImage2D(ut+Ut,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,pt);return ft}const ht={};ht[r.TEXTURE_2D]=it(r.TEXTURE_2D,r.TEXTURE_2D,1),ht[r.TEXTURE_CUBE_MAP]=it(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[r.TEXTURE_2D_ARRAY]=it(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ht[r.TEXTURE_3D]=it(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(r.DEPTH_TEST),o.setFunc(Yi),Xt(!1),Wt(sl),rt(r.CULL_FACE),D(Pn);function rt(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function Mt(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Ht(U,ut){return u[U]!==ut?(r.bindFramebuffer(U,ut),u[U]=ut,U===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ut),U===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ut),!0):!1}function Rt(U,ut){let Z=d,j=!1;if(U){Z=f.get(ut),Z===void 0&&(Z=[],f.set(ut,Z));const pt=U.textures;if(Z.length!==pt.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let ft=0,Ut=pt.length;ft<Ut;ft++)Z[ft]=r.COLOR_ATTACHMENT0+ft;Z.length=pt.length,j=!0}}else Z[0]!==r.BACK&&(Z[0]=r.BACK,j=!0);j&&r.drawBuffers(Z)}function fe(U){return g!==U?(r.useProgram(U),g=U,!0):!1}const ue={[hi]:r.FUNC_ADD,[Ph]:r.FUNC_SUBTRACT,[Ih]:r.FUNC_REVERSE_SUBTRACT};ue[Lh]=r.MIN,ue[Dh]=r.MAX;const Gt={[Uh]:r.ZERO,[Nh]:r.ONE,[Fh]:r.SRC_COLOR,[Uo]:r.SRC_ALPHA,[Hh]:r.SRC_ALPHA_SATURATE,[kh]:r.DST_COLOR,[Oh]:r.DST_ALPHA,[Bh]:r.ONE_MINUS_SRC_COLOR,[No]:r.ONE_MINUS_SRC_ALPHA,[Vh]:r.ONE_MINUS_DST_COLOR,[zh]:r.ONE_MINUS_DST_ALPHA,[Gh]:r.CONSTANT_COLOR,[Wh]:r.ONE_MINUS_CONSTANT_COLOR,[Xh]:r.CONSTANT_ALPHA,[qh]:r.ONE_MINUS_CONSTANT_ALPHA};function D(U,ut,Z,j,pt,ft,Ut,pe,Ae,ee){if(U===Pn){v===!0&&(Mt(r.BLEND),v=!1);return}if(v===!1&&(rt(r.BLEND),v=!0),U!==Rh){if(U!==p||ee!==S){if((m!==hi||x!==hi)&&(r.blendEquation(r.FUNC_ADD),m=hi,x=hi),ee)switch(U){case pi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case $n:r.blendFunc(r.ONE,r.ONE);break;case rl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ol:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case pi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case $n:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case rl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ol:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,y=null,T=null,A=null,E.set(0,0,0),C=0,p=U,S=ee}return}pt=pt||ut,ft=ft||Z,Ut=Ut||j,(ut!==m||pt!==x)&&(r.blendEquationSeparate(ue[ut],ue[pt]),m=ut,x=pt),(Z!==_||j!==y||ft!==T||Ut!==A)&&(r.blendFuncSeparate(Gt[Z],Gt[j],Gt[ft],Gt[Ut]),_=Z,y=j,T=ft,A=Ut),(pe.equals(E)===!1||Ae!==C)&&(r.blendColor(pe.r,pe.g,pe.b,Ae),E.copy(pe),C=Ae),p=U,S=!1}function Oe(U,ut){U.side===We?Mt(r.CULL_FACE):rt(r.CULL_FACE);let Z=U.side===Ue;ut&&(Z=!Z),Xt(Z),U.blending===pi&&U.transparent===!1?D(Pn):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const j=U.stencilWrite;a.setTest(j),j&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ae(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?rt(r.SAMPLE_ALPHA_TO_COVERAGE):Mt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(U){M!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),M=U)}function Wt(U){U!==Ah?(rt(r.CULL_FACE),U!==R&&(U===sl?r.cullFace(r.BACK):U===Ch?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Mt(r.CULL_FACE),R=U}function St(U){U!==L&&(z&&r.lineWidth(U),L=U)}function ae(U,ut,Z){U?(rt(r.POLYGON_OFFSET_FILL),(N!==ut||X!==Z)&&(r.polygonOffset(ut,Z),N=ut,X=Z)):Mt(r.POLYGON_OFFSET_FILL)}function bt(U){U?rt(r.SCISSOR_TEST):Mt(r.SCISSOR_TEST)}function I(U){U===void 0&&(U=r.TEXTURE0+q-1),Q!==U&&(r.activeTexture(U),Q=U)}function b(U,ut,Z){Z===void 0&&(Q===null?Z=r.TEXTURE0+q-1:Z=Q);let j=tt[Z];j===void 0&&(j={type:void 0,texture:void 0},tt[Z]=j),(j.type!==U||j.texture!==ut)&&(Q!==Z&&(r.activeTexture(Z),Q=Z),r.bindTexture(U,ut||ht[U]),j.type=U,j.texture=ut)}function k(){const U=tt[Q];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function B(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(U){kt.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),kt.copy(U))}function xt(U){J.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),J.copy(U))}function Yt(U,ut){let Z=c.get(ut);Z===void 0&&(Z=new WeakMap,c.set(ut,Z));let j=Z.get(U);j===void 0&&(j=r.getUniformBlockIndex(ut,U.name),Z.set(U,j))}function Bt(U,ut){const j=c.get(ut).get(U);l.get(ut)!==j&&(r.uniformBlockBinding(ut,j,U.__bindingPointIndex),l.set(ut,j))}function le(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Q=null,tt={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,_=null,y=null,x=null,T=null,A=null,E=new $(0,0,0),C=0,S=!1,M=null,R=null,L=null,N=null,X=null,kt.set(0,0,r.canvas.width,r.canvas.height),J.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:rt,disable:Mt,bindFramebuffer:Ht,drawBuffers:Rt,useProgram:fe,setBlending:D,setMaterial:Oe,setFlipSided:Xt,setCullFace:Wt,setLineWidth:St,setPolygonOffset:ae,setScissorTest:bt,activeTexture:I,bindTexture:b,unbindTexture:k,compressedTexImage2D:B,compressedTexImage3D:H,texImage2D:vt,texImage3D:Et,updateUBOMapping:Yt,uniformBlockBinding:Bt,texStorage2D:qt,texStorage3D:nt,texSubImage2D:Y,texSubImage3D:at,compressedTexSubImage2D:ot,compressedTexSubImage3D:mt,scissor:Ct,viewport:xt,reset:le}}function T0(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return d?new OffscreenCanvas(I,b):Er("canvas")}function v(I,b,k){let B=1;const H=bt(I);if((H.width>k||H.height>k)&&(B=k/Math.max(H.width,H.height)),B<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Y=Math.floor(B*H.width),at=Math.floor(B*H.height);u===void 0&&(u=g(Y,at));const ot=b?g(Y,at):u;return ot.width=Y,ot.height=at,ot.getContext("2d").drawImage(I,0,0,Y,at),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+Y+"x"+at+")."),ot}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){r.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(I,b,k,B,H=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Y=b;if(b===r.RED&&(k===r.FLOAT&&(Y=r.R32F),k===r.HALF_FLOAT&&(Y=r.R16F),k===r.UNSIGNED_BYTE&&(Y=r.R8)),b===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.R8UI),k===r.UNSIGNED_SHORT&&(Y=r.R16UI),k===r.UNSIGNED_INT&&(Y=r.R32UI),k===r.BYTE&&(Y=r.R8I),k===r.SHORT&&(Y=r.R16I),k===r.INT&&(Y=r.R32I)),b===r.RG&&(k===r.FLOAT&&(Y=r.RG32F),k===r.HALF_FLOAT&&(Y=r.RG16F),k===r.UNSIGNED_BYTE&&(Y=r.RG8)),b===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.RG8UI),k===r.UNSIGNED_SHORT&&(Y=r.RG16UI),k===r.UNSIGNED_INT&&(Y=r.RG32UI),k===r.BYTE&&(Y=r.RG8I),k===r.SHORT&&(Y=r.RG16I),k===r.INT&&(Y=r.RG32I)),b===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),k===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),k===r.UNSIGNED_INT&&(Y=r.RGB32UI),k===r.BYTE&&(Y=r.RGB8I),k===r.SHORT&&(Y=r.RGB16I),k===r.INT&&(Y=r.RGB32I)),b===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),k===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),k===r.UNSIGNED_INT&&(Y=r.RGBA32UI),k===r.BYTE&&(Y=r.RGBA8I),k===r.SHORT&&(Y=r.RGBA16I),k===r.INT&&(Y=r.RGBA32I)),b===r.RGB&&k===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),b===r.RGBA){const at=H?br:Kt.getTransfer(B);k===r.FLOAT&&(Y=r.RGBA32F),k===r.HALF_FLOAT&&(Y=r.RGBA16F),k===r.UNSIGNED_BYTE&&(Y=at===ne?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(I,b){let k;return I?b===null||b===gi||b===Zi?k=r.DEPTH24_STENCIL8:b===pn?k=r.DEPTH32F_STENCIL8:b===Ts&&(k=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===gi||b===Zi?k=r.DEPTH_COMPONENT24:b===pn?k=r.DEPTH_COMPONENT32F:b===Ts&&(k=r.DEPTH_COMPONENT16),k}function T(I,b){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ze&&I.minFilter!==xn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function A(I){const b=I.target;b.removeEventListener("dispose",A),C(b),b.isVideoTexture&&h.delete(b)}function E(I){const b=I.target;b.removeEventListener("dispose",E),M(b)}function C(I){const b=n.get(I);if(b.__webglInit===void 0)return;const k=I.source,B=f.get(k);if(B){const H=B[b.__cacheKey];H.usedTimes--,H.usedTimes===0&&S(I),Object.keys(B).length===0&&f.delete(k)}n.remove(I)}function S(I){const b=n.get(I);r.deleteTexture(b.__webglTexture);const k=I.source,B=f.get(k);delete B[b.__cacheKey],o.memory.textures--}function M(I){const b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(b.__webglFramebuffer[B]))for(let H=0;H<b.__webglFramebuffer[B].length;H++)r.deleteFramebuffer(b.__webglFramebuffer[B][H]);else r.deleteFramebuffer(b.__webglFramebuffer[B]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[B])}else{if(Array.isArray(b.__webglFramebuffer))for(let B=0;B<b.__webglFramebuffer.length;B++)r.deleteFramebuffer(b.__webglFramebuffer[B]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let B=0;B<b.__webglColorRenderbuffer.length;B++)b.__webglColorRenderbuffer[B]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[B]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const k=I.textures;for(let B=0,H=k.length;B<H;B++){const Y=n.get(k[B]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(k[B])}n.remove(I)}let R=0;function L(){R=0}function N(){const I=R;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function X(I){const b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function q(I,b){const k=n.get(I);if(I.isVideoTexture&&St(I),I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){const B=I.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,I,b);return}}e.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+b)}function z(I,b){const k=n.get(I);if(I.version>0&&k.__version!==I.version){J(k,I,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+b)}function K(I,b){const k=n.get(I);if(I.version>0&&k.__version!==I.version){J(k,I,b);return}e.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+b)}function G(I,b){const k=n.get(I);if(I.version>0&&k.__version!==I.version){it(k,I,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+b)}const Q={[Ln]:r.REPEAT,[di]:r.CLAMP_TO_EDGE,[Xo]:r.MIRRORED_REPEAT},tt={[Ze]:r.NEAREST,[Zh]:r.NEAREST_MIPMAP_NEAREST,[Ds]:r.NEAREST_MIPMAP_LINEAR,[xn]:r.LINEAR,[qr]:r.LINEAR_MIPMAP_NEAREST,[fi]:r.LINEAR_MIPMAP_LINEAR},gt={[su]:r.NEVER,[hu]:r.ALWAYS,[ru]:r.LESS,[Xc]:r.LEQUAL,[ou]:r.EQUAL,[cu]:r.GEQUAL,[au]:r.GREATER,[lu]:r.NOTEQUAL};function At(I,b){if(b.type===pn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===xn||b.magFilter===qr||b.magFilter===Ds||b.magFilter===fi||b.minFilter===xn||b.minFilter===qr||b.minFilter===Ds||b.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,Q[b.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,Q[b.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,Q[b.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,tt[b.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,tt[b.minFilter]),b.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,gt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ze||b.minFilter!==Ds&&b.minFilter!==fi||b.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function kt(I,b){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",A));const B=b.source;let H=f.get(B);H===void 0&&(H={},f.set(B,H));const Y=X(b);if(Y!==I.__cacheKey){H[Y]===void 0&&(H[Y]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,k=!0),H[Y].usedTimes++;const at=H[I.__cacheKey];at!==void 0&&(H[I.__cacheKey].usedTimes--,at.usedTimes===0&&S(b)),I.__cacheKey=Y,I.__webglTexture=H[Y].texture}return k}function J(I,b,k){let B=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(B=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(B=r.TEXTURE_3D);const H=kt(I,b),Y=b.source;e.bindTexture(B,I.__webglTexture,r.TEXTURE0+k);const at=n.get(Y);if(Y.version!==at.__version||H===!0){e.activeTexture(r.TEXTURE0+k);const ot=Kt.getPrimaries(Kt.workingColorSpace),mt=b.colorSpace===Wn?null:Kt.getPrimaries(b.colorSpace),qt=b.colorSpace===Wn||ot===mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let nt=v(b.image,!1,i.maxTextureSize);nt=ae(b,nt);const vt=s.convert(b.format,b.colorSpace),Et=s.convert(b.type);let Ct=y(b.internalFormat,vt,Et,b.colorSpace,b.isVideoTexture);At(B,b);let xt;const Yt=b.mipmaps,Bt=b.isVideoTexture!==!0,le=at.__version===void 0||H===!0,U=Y.dataReady,ut=T(b,nt);if(b.isDepthTexture)Ct=x(b.format===Ji,b.type),le&&(Bt?e.texStorage2D(r.TEXTURE_2D,1,Ct,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,Ct,nt.width,nt.height,0,vt,Et,null));else if(b.isDataTexture)if(Yt.length>0){Bt&&le&&e.texStorage2D(r.TEXTURE_2D,ut,Ct,Yt[0].width,Yt[0].height);for(let Z=0,j=Yt.length;Z<j;Z++)xt=Yt[Z],Bt?U&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,xt.width,xt.height,vt,Et,xt.data):e.texImage2D(r.TEXTURE_2D,Z,Ct,xt.width,xt.height,0,vt,Et,xt.data);b.generateMipmaps=!1}else Bt?(le&&e.texStorage2D(r.TEXTURE_2D,ut,Ct,nt.width,nt.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,nt.width,nt.height,vt,Et,nt.data)):e.texImage2D(r.TEXTURE_2D,0,Ct,nt.width,nt.height,0,vt,Et,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Bt&&le&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ut,Ct,Yt[0].width,Yt[0].height,nt.depth);for(let Z=0,j=Yt.length;Z<j;Z++)if(xt=Yt[Z],b.format!==sn)if(vt!==null)if(Bt){if(U)if(b.layerUpdates.size>0){const pt=Zl(xt.width,xt.height,b.format,b.type);for(const ft of b.layerUpdates){const Ut=xt.data.subarray(ft*pt/xt.data.BYTES_PER_ELEMENT,(ft+1)*pt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,ft,xt.width,xt.height,1,vt,Ut)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,xt.width,xt.height,nt.depth,vt,xt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Z,Ct,xt.width,xt.height,nt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,xt.width,xt.height,nt.depth,vt,Et,xt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Z,Ct,xt.width,xt.height,nt.depth,0,vt,Et,xt.data)}else{Bt&&le&&e.texStorage2D(r.TEXTURE_2D,ut,Ct,Yt[0].width,Yt[0].height);for(let Z=0,j=Yt.length;Z<j;Z++)xt=Yt[Z],b.format!==sn?vt!==null?Bt?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,Z,0,0,xt.width,xt.height,vt,xt.data):e.compressedTexImage2D(r.TEXTURE_2D,Z,Ct,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?U&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,xt.width,xt.height,vt,Et,xt.data):e.texImage2D(r.TEXTURE_2D,Z,Ct,xt.width,xt.height,0,vt,Et,xt.data)}else if(b.isDataArrayTexture)if(Bt){if(le&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ut,Ct,nt.width,nt.height,nt.depth),U)if(b.layerUpdates.size>0){const Z=Zl(nt.width,nt.height,b.format,b.type);for(const j of b.layerUpdates){const pt=nt.data.subarray(j*Z/nt.data.BYTES_PER_ELEMENT,(j+1)*Z/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,vt,Et,pt)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,vt,Et,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ct,nt.width,nt.height,nt.depth,0,vt,Et,nt.data);else if(b.isData3DTexture)Bt?(le&&e.texStorage3D(r.TEXTURE_3D,ut,Ct,nt.width,nt.height,nt.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,vt,Et,nt.data)):e.texImage3D(r.TEXTURE_3D,0,Ct,nt.width,nt.height,nt.depth,0,vt,Et,nt.data);else if(b.isFramebufferTexture){if(le)if(Bt)e.texStorage2D(r.TEXTURE_2D,ut,Ct,nt.width,nt.height);else{let Z=nt.width,j=nt.height;for(let pt=0;pt<ut;pt++)e.texImage2D(r.TEXTURE_2D,pt,Ct,Z,j,0,vt,Et,null),Z>>=1,j>>=1}}else if(Yt.length>0){if(Bt&&le){const Z=bt(Yt[0]);e.texStorage2D(r.TEXTURE_2D,ut,Ct,Z.width,Z.height)}for(let Z=0,j=Yt.length;Z<j;Z++)xt=Yt[Z],Bt?U&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,vt,Et,xt):e.texImage2D(r.TEXTURE_2D,Z,Ct,vt,Et,xt);b.generateMipmaps=!1}else if(Bt){if(le){const Z=bt(nt);e.texStorage2D(r.TEXTURE_2D,ut,Ct,Z.width,Z.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,vt,Et,nt)}else e.texImage2D(r.TEXTURE_2D,0,Ct,vt,Et,nt);p(b)&&m(B),at.__version=Y.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function it(I,b,k){if(b.image.length!==6)return;const B=kt(I,b),H=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+k);const Y=n.get(H);if(H.version!==Y.__version||B===!0){e.activeTexture(r.TEXTURE0+k);const at=Kt.getPrimaries(Kt.workingColorSpace),ot=b.colorSpace===Wn?null:Kt.getPrimaries(b.colorSpace),mt=b.colorSpace===Wn||at===ot?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const qt=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,vt=[];for(let j=0;j<6;j++)!qt&&!nt?vt[j]=v(b.image[j],!0,i.maxCubemapSize):vt[j]=nt?b.image[j].image:b.image[j],vt[j]=ae(b,vt[j]);const Et=vt[0],Ct=s.convert(b.format,b.colorSpace),xt=s.convert(b.type),Yt=y(b.internalFormat,Ct,xt,b.colorSpace),Bt=b.isVideoTexture!==!0,le=Y.__version===void 0||B===!0,U=H.dataReady;let ut=T(b,Et);At(r.TEXTURE_CUBE_MAP,b);let Z;if(qt){Bt&&le&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ut,Yt,Et.width,Et.height);for(let j=0;j<6;j++){Z=vt[j].mipmaps;for(let pt=0;pt<Z.length;pt++){const ft=Z[pt];b.format!==sn?Ct!==null?Bt?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,ft.width,ft.height,Ct,ft.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,Yt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,ft.width,ft.height,Ct,xt,ft.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,Yt,ft.width,ft.height,0,Ct,xt,ft.data)}}}else{if(Z=b.mipmaps,Bt&&le){Z.length>0&&ut++;const j=bt(vt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ut,Yt,j.width,j.height)}for(let j=0;j<6;j++)if(nt){Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,vt[j].width,vt[j].height,Ct,xt,vt[j].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Yt,vt[j].width,vt[j].height,0,Ct,xt,vt[j].data);for(let pt=0;pt<Z.length;pt++){const Ut=Z[pt].image[j].image;Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,Ut.width,Ut.height,Ct,xt,Ut.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,Yt,Ut.width,Ut.height,0,Ct,xt,Ut.data)}}else{Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ct,xt,vt[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Yt,Ct,xt,vt[j]);for(let pt=0;pt<Z.length;pt++){const ft=Z[pt];Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,Ct,xt,ft.image[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,Yt,Ct,xt,ft.image[j])}}}p(b)&&m(r.TEXTURE_CUBE_MAP),Y.__version=H.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ht(I,b,k,B,H,Y){const at=s.convert(k.format,k.colorSpace),ot=s.convert(k.type),mt=y(k.internalFormat,at,ot,k.colorSpace),qt=n.get(b),nt=n.get(k);if(nt.__renderTarget=b,!qt.__hasExternalTextures){const vt=Math.max(1,b.width>>Y),Et=Math.max(1,b.height>>Y);H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?e.texImage3D(H,Y,mt,vt,Et,b.depth,0,at,ot,null):e.texImage2D(H,Y,mt,vt,Et,0,at,ot,null)}e.bindFramebuffer(r.FRAMEBUFFER,I),Wt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,B,H,nt.__webglTexture,0,Xt(b)):(H===r.TEXTURE_2D||H>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,B,H,nt.__webglTexture,Y),e.bindFramebuffer(r.FRAMEBUFFER,null)}function rt(I,b,k){if(r.bindRenderbuffer(r.RENDERBUFFER,I),b.depthBuffer){const B=b.depthTexture,H=B&&B.isDepthTexture?B.type:null,Y=x(b.stencilBuffer,H),at=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ot=Xt(b);Wt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ot,Y,b.width,b.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,ot,Y,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Y,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,at,r.RENDERBUFFER,I)}else{const B=b.textures;for(let H=0;H<B.length;H++){const Y=B[H],at=s.convert(Y.format,Y.colorSpace),ot=s.convert(Y.type),mt=y(Y.internalFormat,at,ot,Y.colorSpace),qt=Xt(b);k&&Wt(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,qt,mt,b.width,b.height):Wt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qt,mt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,mt,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Mt(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const B=n.get(b.depthTexture);B.__renderTarget=b,(!B.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const H=B.__webglTexture,Y=Xt(b);if(b.depthTexture.format===Gi)Wt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,H,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,H,0);else if(b.depthTexture.format===Ji)Wt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,H,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,H,0);else throw new Error("Unknown depthTexture format")}function Ht(I){const b=n.get(I),k=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){const B=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),B){const H=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,B.removeEventListener("dispose",H)};B.addEventListener("dispose",H),b.__depthDisposeCallback=H}b.__boundDepthTexture=B}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Mt(b.__webglFramebuffer,I)}else if(k){b.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[B]),b.__webglDepthbuffer[B]===void 0)b.__webglDepthbuffer[B]=r.createRenderbuffer(),rt(b.__webglDepthbuffer[B],I,!1);else{const H=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[B];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,H,r.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),rt(b.__webglDepthbuffer,I,!1);else{const B=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,H=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,H),r.framebufferRenderbuffer(r.FRAMEBUFFER,B,r.RENDERBUFFER,H)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Rt(I,b,k){const B=n.get(I);b!==void 0&&ht(B.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&Ht(I)}function fe(I){const b=I.texture,k=n.get(I),B=n.get(b);I.addEventListener("dispose",E);const H=I.textures,Y=I.isWebGLCubeRenderTarget===!0,at=H.length>1;if(at||(B.__webglTexture===void 0&&(B.__webglTexture=r.createTexture()),B.__version=b.version,o.memory.textures++),Y){k.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[ot]=[];for(let mt=0;mt<b.mipmaps.length;mt++)k.__webglFramebuffer[ot][mt]=r.createFramebuffer()}else k.__webglFramebuffer[ot]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let ot=0;ot<b.mipmaps.length;ot++)k.__webglFramebuffer[ot]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(at)for(let ot=0,mt=H.length;ot<mt;ot++){const qt=n.get(H[ot]);qt.__webglTexture===void 0&&(qt.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&Wt(I)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ot=0;ot<H.length;ot++){const mt=H[ot];k.__webglColorRenderbuffer[ot]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[ot]);const qt=s.convert(mt.format,mt.colorSpace),nt=s.convert(mt.type),vt=y(mt.internalFormat,qt,nt,mt.colorSpace,I.isXRRenderTarget===!0),Et=Xt(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Et,vt,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ot,r.RENDERBUFFER,k.__webglColorRenderbuffer[ot])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),rt(k.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture),At(r.TEXTURE_CUBE_MAP,b);for(let ot=0;ot<6;ot++)if(b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)ht(k.__webglFramebuffer[ot][mt],I,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,mt);else ht(k.__webglFramebuffer[ot],I,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);p(b)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){for(let ot=0,mt=H.length;ot<mt;ot++){const qt=H[ot],nt=n.get(qt);e.bindTexture(r.TEXTURE_2D,nt.__webglTexture),At(r.TEXTURE_2D,qt),ht(k.__webglFramebuffer,I,qt,r.COLOR_ATTACHMENT0+ot,r.TEXTURE_2D,0),p(qt)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let ot=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ot=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ot,B.__webglTexture),At(ot,b),b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)ht(k.__webglFramebuffer[mt],I,b,r.COLOR_ATTACHMENT0,ot,mt);else ht(k.__webglFramebuffer,I,b,r.COLOR_ATTACHMENT0,ot,0);p(b)&&m(ot),e.unbindTexture()}I.depthBuffer&&Ht(I)}function ue(I){const b=I.textures;for(let k=0,B=b.length;k<B;k++){const H=b[k];if(p(H)){const Y=_(I),at=n.get(H).__webglTexture;e.bindTexture(Y,at),m(Y),e.unbindTexture()}}}const Gt=[],D=[];function Oe(I){if(I.samples>0){if(Wt(I)===!1){const b=I.textures,k=I.width,B=I.height;let H=r.COLOR_BUFFER_BIT;const Y=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=n.get(I),ot=b.length>1;if(ot)for(let mt=0;mt<b.length;mt++)e.bindFramebuffer(r.FRAMEBUFFER,at.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,at.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(H|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(H|=r.STENCIL_BUFFER_BIT)),ot){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,at.__webglColorRenderbuffer[mt]);const qt=n.get(b[mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,qt,0)}r.blitFramebuffer(0,0,k,B,0,0,k,B,H,r.NEAREST),l===!0&&(Gt.length=0,D.length=0,Gt.push(r.COLOR_ATTACHMENT0+mt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Gt.push(Y),D.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,D)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ot)for(let mt=0;mt<b.length;mt++){e.bindFramebuffer(r.FRAMEBUFFER,at.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,at.__webglColorRenderbuffer[mt]);const qt=n.get(b[mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,at.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,qt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const b=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Xt(I){return Math.min(i.maxSamples,I.samples)}function Wt(I){const b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function St(I){const b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function ae(I,b){const k=I.colorSpace,B=I.format,H=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==ji&&k!==Wn&&(Kt.getTransfer(k)===ne?(B!==sn||H!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function bt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=z,this.setTexture3D=K,this.setTextureCube=G,this.rebindTextures=Rt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Wt}function A0(r,t){function e(n,i=Wn){let s;const o=Kt.getTransfer(i);if(n===Dn)return r.UNSIGNED_BYTE;if(n===Ra)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Pa)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Bc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return r.BYTE;if(n===Fc)return r.SHORT;if(n===Ts)return r.UNSIGNED_SHORT;if(n===Ca)return r.INT;if(n===gi)return r.UNSIGNED_INT;if(n===pn)return r.FLOAT;if(n===yn)return r.HALF_FLOAT;if(n===Oc)return r.ALPHA;if(n===zc)return r.RGB;if(n===sn)return r.RGBA;if(n===kc)return r.LUMINANCE;if(n===Vc)return r.LUMINANCE_ALPHA;if(n===Gi)return r.DEPTH_COMPONENT;if(n===Ji)return r.DEPTH_STENCIL;if(n===Ia)return r.RED;if(n===La)return r.RED_INTEGER;if(n===Hc)return r.RG;if(n===Da)return r.RG_INTEGER;if(n===Ua)return r.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(o===ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===fr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===fr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qo||n===Yo||n===$o||n===Ko)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===qo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===Jo||n===jo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Zo||n===Jo)return o===ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===jo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===da)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Qo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ta)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ea)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===na)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ia)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sa)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ra)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oa)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===aa)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===la)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ca)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ha)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ua)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===da)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vr||n===fa||n===pa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===vr)return o===ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===ma||n===ga||n===va)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===vr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ma)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===va)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const C0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R0=`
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

}`;class P0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ne,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new _e({vertexShader:C0,fragmentShader:R0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new st(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I0 extends vi{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=new P0,p=e.getContextAttributes();let m=null,_=null;const y=[],x=[],T=new ct;let A=null;const E=new Ge;E.viewport=new Zt;const C=new Ge;C.viewport=new Zt;const S=[E,C],M=new Od;let R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let it=y[J];return it===void 0&&(it=new po,y[J]=it),it.getTargetRaySpace()},this.getControllerGrip=function(J){let it=y[J];return it===void 0&&(it=new po,y[J]=it),it.getGripSpace()},this.getHand=function(J){let it=y[J];return it===void 0&&(it=new po,y[J]=it),it.getHandSpace()};function N(J){const it=x.indexOf(J.inputSource);if(it===-1)return;const ht=y[it];ht!==void 0&&(ht.update(J.inputSource,J.frame,c||o),ht.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",q);for(let J=0;J<y.length;J++){const it=x[J];it!==null&&(x[J]=null,y[J].disconnect(it))}R=null,L=null,v.reset(),t.setRenderTarget(m),d=null,f=null,u=null,i=null,_=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",X),i.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,rt=null,Mt=null;p.depth&&(Mt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=p.stencil?Ji:Gi,rt=p.stencil?Zi:gi);const Ht={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Ht),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new rn(f.textureWidth,f.textureHeight,{format:sn,type:Dn,depthTexture:new rh(f.textureWidth,f.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ht={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new rn(d.framebufferWidth,d.framebufferHeight,{format:sn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),kt.setContext(i),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(J){for(let it=0;it<J.removed.length;it++){const ht=J.removed[it],rt=x.indexOf(ht);rt>=0&&(x[rt]=null,y[rt].disconnect(ht))}for(let it=0;it<J.added.length;it++){const ht=J.added[it];let rt=x.indexOf(ht);if(rt===-1){for(let Ht=0;Ht<y.length;Ht++)if(Ht>=x.length){x.push(ht),rt=Ht;break}else if(x[Ht]===null){x[Ht]=ht,rt=Ht;break}if(rt===-1)break}const Mt=y[rt];Mt&&Mt.connect(ht)}}const z=new P,K=new P;function G(J,it,ht){z.setFromMatrixPosition(it.matrixWorld),K.setFromMatrixPosition(ht.matrixWorld);const rt=z.distanceTo(K),Mt=it.projectionMatrix.elements,Ht=ht.projectionMatrix.elements,Rt=Mt[14]/(Mt[10]-1),fe=Mt[14]/(Mt[10]+1),ue=(Mt[9]+1)/Mt[5],Gt=(Mt[9]-1)/Mt[5],D=(Mt[8]-1)/Mt[0],Oe=(Ht[8]+1)/Ht[0],Xt=Rt*D,Wt=Rt*Oe,St=rt/(-D+Oe),ae=St*-D;if(it.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ae),J.translateZ(St),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Mt[10]===-1)J.projectionMatrix.copy(it.projectionMatrix),J.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const bt=Rt+St,I=fe+St,b=Xt-ae,k=Wt+(rt-ae),B=ue*fe/I*bt,H=Gt*fe/I*bt;J.projectionMatrix.makePerspective(b,k,B,H,bt,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Q(J,it){it===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(it.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let it=J.near,ht=J.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(ht=v.depthFar)),M.near=C.near=E.near=it,M.far=C.far=E.far=ht,(R!==M.near||L!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,L=M.far),E.layers.mask=J.layers.mask|2,C.layers.mask=J.layers.mask|4,M.layers.mask=E.layers.mask|C.layers.mask;const rt=J.parent,Mt=M.cameras;Q(M,rt);for(let Ht=0;Ht<Mt.length;Ht++)Q(Mt[Ht],rt);Mt.length===2?G(M,E,C):M.projectionMatrix.copy(E.projectionMatrix),tt(J,M,rt)};function tt(J,it,ht){ht===null?J.matrix.copy(it.matrixWorld):(J.matrix.copy(ht.matrixWorld),J.matrix.invert(),J.matrix.multiply(it.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(it.projectionMatrix),J.projectionMatrixInverse.copy(it.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Qi*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let gt=null;function At(J,it){if(h=it.getViewerPose(c||o),g=it,h!==null){const ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let rt=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,rt=!0);for(let Rt=0;Rt<ht.length;Rt++){const fe=ht[Rt];let ue=null;if(d!==null)ue=d.getViewport(fe);else{const D=u.getViewSubImage(f,fe);ue=D.viewport,Rt===0&&(t.setRenderTargetTextures(_,D.colorTexture,f.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(_))}let Gt=S[Rt];Gt===void 0&&(Gt=new Ge,Gt.layers.enable(Rt),Gt.viewport=new Zt,S[Rt]=Gt),Gt.matrix.fromArray(fe.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(fe.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(ue.x,ue.y,ue.width,ue.height),Rt===0&&(M.matrix.copy(Gt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),rt===!0&&M.cameras.push(Gt)}const Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Rt=u.getDepthInformation(ht[0]);Rt&&Rt.isValid&&Rt.texture&&v.init(t,Rt,i.renderState)}}for(let ht=0;ht<y.length;ht++){const rt=x[ht],Mt=y[ht];rt!==null&&Mt!==void 0&&Mt.update(rt,it,c||o)}gt&&gt(J,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const kt=new dh;kt.setAnimationLoop(At),this.setAnimationLoop=function(J){gt=J},this.dispose=function(){}}}const oi=new gn,L0=new Ft;function D0(r,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Jc(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,_,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ue&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ue&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=t.get(m),y=_.envMap,x=_.envMapRotation;y&&(p.envMap.value=y,oi.copy(x),oi.x*=-1,oi.y*=-1,oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),p.envMapRotation.value.setFromMatrix4(L0.makeRotationFromEuler(oi)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ue&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function U0(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const x=y.program;n.uniformBlockBinding(_,x)}function c(_,y){let x=i[_.id];x===void 0&&(g(_),x=h(_),i[_.id]=x,_.addEventListener("dispose",p));const T=y.program;n.updateUBOMapping(_,T);const A=t.render.frame;s[_.id]!==A&&(f(_),s[_.id]=A)}function h(_){const y=u();_.__bindingPointIndex=y;const x=r.createBuffer(),T=_.__size,A=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,T,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=i[_.id],x=_.uniforms,T=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let A=0,E=x.length;A<E;A++){const C=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,M=C.length;S<M;S++){const R=C[S];if(d(R,A,S,T)===!0){const L=R.__offset,N=Array.isArray(R.value)?R.value:[R.value];let X=0;for(let q=0;q<N.length;q++){const z=N[q],K=v(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,L+X,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,X),X+=K.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(_,y,x,T){const A=_.value,E=y+"_"+x;if(T[E]===void 0)return typeof A=="number"||typeof A=="boolean"?T[E]=A:T[E]=A.clone(),!0;{const C=T[E];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return T[E]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(_){const y=_.uniforms;let x=0;const T=16;for(let E=0,C=y.length;E<C;E++){const S=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,R=S.length;M<R;M++){const L=S[M],N=Array.isArray(L.value)?L.value:[L.value];for(let X=0,q=N.length;X<q;X++){const z=N[X],K=v(z),G=x%T,Q=G%K.boundary,tt=G+Q;x+=Q,tt!==0&&T-tt<K.storage&&(x+=T-tt),L.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=K.storage}}}const A=x%T;return A>0&&(x+=T-A),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function p(_){const y=_.target;y.removeEventListener("dispose",p);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function m(){for(const _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}class N0{constructor(t={}){const{canvas:e=Au(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this.toneMapping=qn,this.toneMappingExposure=1;const x=this;let T=!1,A=0,E=0,C=null,S=-1,M=null;const R=new Zt,L=new Zt;let N=null;const X=new $(0);let q=0,z=e.width,K=e.height,G=1,Q=null,tt=null;const gt=new Zt(0,0,z,K),At=new Zt(0,0,z,K);let kt=!1;const J=new za;let it=!1,ht=!1;this.transmissionResolutionScale=1;const rt=new Ft,Mt=new Ft,Ht=new P,Rt=new Zt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function Gt(){return C===null?G:1}let D=n;function Oe(w,F){return e.getContext(w,F)}try{const w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ta}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),D===null){const F="webgl2";if(D=Oe(F,w),D===null)throw Oe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Xt,Wt,St,ae,bt,I,b,k,B,H,Y,at,ot,mt,qt,nt,vt,Et,Ct,xt,Yt,Bt,le,U;function ut(){Xt=new Xm(D),Xt.init(),Bt=new A0(D,Xt),Wt=new Om(D,Xt,t,Bt),St=new E0(D,Xt),Wt.reverseDepthBuffer&&f&&St.buffers.depth.setReversed(!0),ae=new $m(D),bt=new d0,I=new T0(D,Xt,St,bt,Wt,Bt,ae),b=new km(x),k=new Wm(x),B=new Qd(D),le=new Fm(D,B),H=new qm(D,B,ae,le),Y=new Zm(D,H,B,ae),Ct=new Km(D,Wt,I),nt=new zm(bt),at=new u0(x,b,k,Xt,Wt,le,nt),ot=new D0(x,bt),mt=new p0,qt=new y0(Xt),Et=new Nm(x,b,k,St,Y,d,l),vt=new b0(x,Y,Wt),U=new U0(D,ae,Wt,St),xt=new Bm(D,Xt,ae),Yt=new Ym(D,Xt,ae),ae.programs=at.programs,x.capabilities=Wt,x.extensions=Xt,x.properties=bt,x.renderLists=mt,x.shadowMap=vt,x.state=St,x.info=ae}ut();const Z=new I0(x,D);this.xr=Z,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=Xt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Xt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(z,K,!1))},this.getSize=function(w){return w.set(z,K)},this.setSize=function(w,F,V=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=w,K=F,e.width=Math.floor(w*G),e.height=Math.floor(F*G),V===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(z*G,K*G).floor()},this.setDrawingBufferSize=function(w,F,V){z=w,K=F,G=V,e.width=Math.floor(w*V),e.height=Math.floor(F*V),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(gt)},this.setViewport=function(w,F,V,W){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,F,V,W),St.viewport(R.copy(gt).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(At)},this.setScissor=function(w,F,V,W){w.isVector4?At.set(w.x,w.y,w.z,w.w):At.set(w,F,V,W),St.scissor(L.copy(At).multiplyScalar(G).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(w){St.setScissorTest(kt=w)},this.setOpaqueSort=function(w){Q=w},this.setTransparentSort=function(w){tt=w},this.getClearColor=function(w){return w.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,V=!0){let W=0;if(w){let O=!1;if(C!==null){const et=C.texture.format;O=et===Ua||et===Da||et===La}if(O){const et=C.texture.type,dt=et===Dn||et===gi||et===Ts||et===Zi||et===Ra||et===Pa,_t=Et.getClearColor(),yt=Et.getClearAlpha(),It=_t.r,Lt=_t.g,wt=_t.b;dt?(g[0]=It,g[1]=Lt,g[2]=wt,g[3]=yt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=It,v[1]=Lt,v[2]=wt,v[3]=yt,D.clearBufferiv(D.COLOR,0,v))}else W|=D.COLOR_BUFFER_BIT}F&&(W|=D.DEPTH_BUFFER_BIT),V&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Et.dispose(),mt.dispose(),qt.dispose(),bt.dispose(),b.dispose(),k.dispose(),Y.dispose(),le.dispose(),U.dispose(),at.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ja),Z.removeEventListener("sessionend",ja),jn.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=ae.autoReset,F=vt.enabled,V=vt.autoUpdate,W=vt.needsUpdate,O=vt.type;ut(),ae.autoReset=w,vt.enabled=F,vt.autoUpdate=V,vt.needsUpdate=W,vt.type=O}function ft(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ut(w){const F=w.target;F.removeEventListener("dispose",Ut),pe(F)}function pe(w){Ae(w),bt.remove(w)}function Ae(w){const F=bt.get(w).programs;F!==void 0&&(F.forEach(function(V){at.releaseProgram(V)}),w.isShaderMaterial&&at.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,V,W,O,et){F===null&&(F=fe);const dt=O.isMesh&&O.matrixWorld.determinant()<0,_t=Mh(w,F,V,W,O);St.setMaterial(W,dt);let yt=V.index,It=1;if(W.wireframe===!0){if(yt=H.getWireframeAttribute(V),yt===void 0)return;It=2}const Lt=V.drawRange,wt=V.attributes.position;let $t=Lt.start*It,Qt=(Lt.start+Lt.count)*It;et!==null&&($t=Math.max($t,et.start*It),Qt=Math.min(Qt,(et.start+et.count)*It)),yt!==null?($t=Math.max($t,0),Qt=Math.min(Qt,yt.count)):wt!=null&&($t=Math.max($t,0),Qt=Math.min(Qt,wt.count));const xe=Qt-$t;if(xe<0||xe===1/0)return;le.setup(O,W,_t,V,yt);let me,Jt=xt;if(yt!==null&&(me=B.get(yt),Jt=Yt,Jt.setIndex(me)),O.isMesh)W.wireframe===!0?(St.setLineWidth(W.wireframeLinewidth*Gt()),Jt.setMode(D.LINES)):Jt.setMode(D.TRIANGLES);else if(O.isLine){let Tt=W.linewidth;Tt===void 0&&(Tt=1),St.setLineWidth(Tt*Gt()),O.isLineSegments?Jt.setMode(D.LINES):O.isLineLoop?Jt.setMode(D.LINE_LOOP):Jt.setMode(D.LINE_STRIP)}else O.isPoints?Jt.setMode(D.POINTS):O.isSprite&&Jt.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)li("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Jt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Tt=O._multiDrawStarts,Ee=O._multiDrawCounts,te=O._multiDrawCount,an=yt?B.get(yt).bytesPerElement:1,xi=bt.get(W).currentProgram.getUniforms();for(let Ye=0;Ye<te;Ye++)xi.setValue(D,"_gl_DrawID",Ye),Jt.render(Tt[Ye]/an,Ee[Ye])}else if(O.isInstancedMesh)Jt.renderInstances($t,xe,O.count);else if(V.isInstancedBufferGeometry){const Tt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ee=Math.min(V.instanceCount,Tt);Jt.renderInstances($t,xe,Ee)}else Jt.render($t,xe)};function ee(w,F,V){w.transparent===!0&&w.side===We&&w.forceSinglePass===!1?(w.side=Ue,w.needsUpdate=!0,Ls(w,F,V),w.side=Yn,w.needsUpdate=!0,Ls(w,F,V),w.side=We):Ls(w,F,V)}this.compile=function(w,F,V=null){V===null&&(V=w),m=qt.get(V),m.init(F),y.push(m),V.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),w!==V&&w.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const W=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const et=O.material;if(et)if(Array.isArray(et))for(let dt=0;dt<et.length;dt++){const _t=et[dt];ee(_t,V,O),W.add(_t)}else ee(et,V,O),W.add(et)}),m=y.pop(),W},this.compileAsync=function(w,F,V=null){const W=this.compile(w,F,V);return new Promise(O=>{function et(){if(W.forEach(function(dt){bt.get(dt).currentProgram.isReady()&&W.delete(dt)}),W.size===0){O(w);return}setTimeout(et,10)}Xt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let on=null;function Sn(w){on&&on(w)}function Ja(){jn.stop()}function ja(){jn.start()}const jn=new dh;jn.setAnimationLoop(Sn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(w){on=w,Z.setAnimationLoop(w),w===null?jn.stop():jn.start()},Z.addEventListener("sessionstart",Ja),Z.addEventListener("sessionend",ja),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,F,C),m=qt.get(w,y.length),m.init(F),y.push(m),Mt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),J.setFromProjectionMatrix(Mt),ht=this.localClippingEnabled,it=nt.init(this.clippingPlanes,ht),p=mt.get(w,_.length),p.init(),_.push(p),Z.enabled===!0&&Z.isPresenting===!0){const et=x.xr.getDepthSensingMesh();et!==null&&Wr(et,F,-1/0,x.sortObjects)}Wr(w,F,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(Q,tt),ue=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ue&&Et.addToRenderList(p,w),this.info.render.frame++,it===!0&&nt.beginShadows();const V=m.state.shadowsArray;vt.render(V,w,F),it===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=p.opaque,O=p.transmissive;if(m.setupLights(),F.isArrayCamera){const et=F.cameras;if(O.length>0)for(let dt=0,_t=et.length;dt<_t;dt++){const yt=et[dt];tl(W,O,w,yt)}ue&&Et.render(w);for(let dt=0,_t=et.length;dt<_t;dt++){const yt=et[dt];Qa(p,w,yt,yt.viewport)}}else O.length>0&&tl(W,O,w,F),ue&&Et.render(w),Qa(p,w,F);C!==null&&E===0&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(x,w,F),le.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],it===!0&&nt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function Wr(w,F,V,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){W&&Rt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Mt);const dt=Y.update(w),_t=w.material;_t.visible&&p.push(w,dt,_t,V,Rt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){const dt=Y.update(w),_t=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Rt.copy(w.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Rt.copy(dt.boundingSphere.center)),Rt.applyMatrix4(w.matrixWorld).applyMatrix4(Mt)),Array.isArray(_t)){const yt=dt.groups;for(let It=0,Lt=yt.length;It<Lt;It++){const wt=yt[It],$t=_t[wt.materialIndex];$t&&$t.visible&&p.push(w,dt,$t,V,Rt.z,wt)}}else _t.visible&&p.push(w,dt,_t,V,Rt.z,null)}}const et=w.children;for(let dt=0,_t=et.length;dt<_t;dt++)Wr(et[dt],F,V,W)}function Qa(w,F,V,W){const O=w.opaque,et=w.transmissive,dt=w.transparent;m.setupLightsView(V),it===!0&&nt.setGlobalState(x.clippingPlanes,V),W&&St.viewport(R.copy(W)),O.length>0&&Is(O,F,V),et.length>0&&Is(et,F,V),dt.length>0&&Is(dt,F,V),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function tl(w,F,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new rn(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?yn:Dn,minFilter:fi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const et=m.state.transmissionRenderTarget[W.id],dt=W.viewport||R;et.setSize(dt.z*x.transmissionResolutionScale,dt.w*x.transmissionResolutionScale);const _t=x.getRenderTarget();x.setRenderTarget(et),x.getClearColor(X),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),ue&&Et.render(V);const yt=x.toneMapping;x.toneMapping=qn;const It=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),it===!0&&nt.setGlobalState(x.clippingPlanes,W),Is(w,V,W),I.updateMultisampleRenderTarget(et),I.updateRenderTargetMipmap(et),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let wt=0,$t=F.length;wt<$t;wt++){const Qt=F[wt],xe=Qt.object,me=Qt.geometry,Jt=Qt.material,Tt=Qt.group;if(Jt.side===We&&xe.layers.test(W.layers)){const Ee=Jt.side;Jt.side=Ue,Jt.needsUpdate=!0,el(xe,V,W,me,Jt,Tt),Jt.side=Ee,Jt.needsUpdate=!0,Lt=!0}}Lt===!0&&(I.updateMultisampleRenderTarget(et),I.updateRenderTargetMipmap(et))}x.setRenderTarget(_t),x.setClearColor(X,q),It!==void 0&&(W.viewport=It),x.toneMapping=yt}function Is(w,F,V){const W=F.isScene===!0?F.overrideMaterial:null;for(let O=0,et=w.length;O<et;O++){const dt=w[O],_t=dt.object,yt=dt.geometry,It=W===null?dt.material:W,Lt=dt.group;_t.layers.test(V.layers)&&el(_t,F,V,yt,It,Lt)}}function el(w,F,V,W,O,et){w.onBeforeRender(x,F,V,W,O,et),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(x,F,V,W,w,et),O.transparent===!0&&O.side===We&&O.forceSinglePass===!1?(O.side=Ue,O.needsUpdate=!0,x.renderBufferDirect(V,F,W,O,w,et),O.side=Yn,O.needsUpdate=!0,x.renderBufferDirect(V,F,W,O,w,et),O.side=We):x.renderBufferDirect(V,F,W,O,w,et),w.onAfterRender(x,F,V,W,O,et)}function Ls(w,F,V){F.isScene!==!0&&(F=fe);const W=bt.get(w),O=m.state.lights,et=m.state.shadowsArray,dt=O.state.version,_t=at.getParameters(w,O.state,et,F,V),yt=at.getProgramCacheKey(_t);let It=W.programs;W.environment=w.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(w.isMeshStandardMaterial?k:b).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,It===void 0&&(w.addEventListener("dispose",Ut),It=new Map,W.programs=It);let Lt=It.get(yt);if(Lt!==void 0){if(W.currentProgram===Lt&&W.lightsStateVersion===dt)return il(w,_t),Lt}else _t.uniforms=at.getUniforms(w),w.onBeforeCompile(_t,x),Lt=at.acquireProgram(_t,yt),It.set(yt,Lt),W.uniforms=_t.uniforms;const wt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(wt.clippingPlanes=nt.uniform),il(w,_t),W.needsLights=bh(w),W.lightsStateVersion=dt,W.needsLights&&(wt.ambientLightColor.value=O.state.ambient,wt.lightProbe.value=O.state.probe,wt.directionalLights.value=O.state.directional,wt.directionalLightShadows.value=O.state.directionalShadow,wt.spotLights.value=O.state.spot,wt.spotLightShadows.value=O.state.spotShadow,wt.rectAreaLights.value=O.state.rectArea,wt.ltc_1.value=O.state.rectAreaLTC1,wt.ltc_2.value=O.state.rectAreaLTC2,wt.pointLights.value=O.state.point,wt.pointLightShadows.value=O.state.pointShadow,wt.hemisphereLights.value=O.state.hemi,wt.directionalShadowMap.value=O.state.directionalShadowMap,wt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,wt.spotShadowMap.value=O.state.spotShadowMap,wt.spotLightMatrix.value=O.state.spotLightMatrix,wt.spotLightMap.value=O.state.spotLightMap,wt.pointShadowMap.value=O.state.pointShadowMap,wt.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Lt,W.uniformsList=null,Lt}function nl(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=_r.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function il(w,F){const V=bt.get(w);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Mh(w,F,V,W,O){F.isScene!==!0&&(F=fe),I.resetTextureUnits();const et=F.fog,dt=W.isMeshStandardMaterial?F.environment:null,_t=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ji,yt=(W.isMeshStandardMaterial?k:b).get(W.envMap||dt),It=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Lt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),wt=!!V.morphAttributes.position,$t=!!V.morphAttributes.normal,Qt=!!V.morphAttributes.color;let xe=qn;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(xe=x.toneMapping);const me=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Jt=me!==void 0?me.length:0,Tt=bt.get(W),Ee=m.state.lights;if(it===!0&&(ht===!0||w!==M)){const ze=w===M&&W.id===S;nt.setState(W,w,ze)}let te=!1;W.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Ee.state.version||Tt.outputColorSpace!==_t||O.isBatchedMesh&&Tt.batching===!1||!O.isBatchedMesh&&Tt.batching===!0||O.isBatchedMesh&&Tt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Tt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Tt.instancing===!1||!O.isInstancedMesh&&Tt.instancing===!0||O.isSkinnedMesh&&Tt.skinning===!1||!O.isSkinnedMesh&&Tt.skinning===!0||O.isInstancedMesh&&Tt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Tt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Tt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Tt.instancingMorph===!1&&O.morphTexture!==null||Tt.envMap!==yt||W.fog===!0&&Tt.fog!==et||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==nt.numPlanes||Tt.numIntersection!==nt.numIntersection)||Tt.vertexAlphas!==It||Tt.vertexTangents!==Lt||Tt.morphTargets!==wt||Tt.morphNormals!==$t||Tt.morphColors!==Qt||Tt.toneMapping!==xe||Tt.morphTargetsCount!==Jt)&&(te=!0):(te=!0,Tt.__version=W.version);let an=Tt.currentProgram;te===!0&&(an=Ls(W,F,O));let xi=!1,Ye=!1,as=!1;const de=an.getUniforms(),Je=Tt.uniforms;if(St.useProgram(an.program)&&(xi=!0,Ye=!0,as=!0),W.id!==S&&(S=W.id,Ye=!0),xi||M!==w){St.buffers.depth.getReversed()?(rt.copy(w.projectionMatrix),Ru(rt),Pu(rt),de.setValue(D,"projectionMatrix",rt)):de.setValue(D,"projectionMatrix",w.projectionMatrix),de.setValue(D,"viewMatrix",w.matrixWorldInverse);const Xe=de.map.cameraPosition;Xe!==void 0&&Xe.setValue(D,Ht.setFromMatrixPosition(w.matrixWorld)),Wt.logarithmicDepthBuffer&&de.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&de.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Ye=!0,as=!0)}if(O.isSkinnedMesh){de.setOptional(D,O,"bindMatrix"),de.setOptional(D,O,"bindMatrixInverse");const ze=O.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),de.setValue(D,"boneTexture",ze.boneTexture,I))}O.isBatchedMesh&&(de.setOptional(D,O,"batchingTexture"),de.setValue(D,"batchingTexture",O._matricesTexture,I),de.setOptional(D,O,"batchingIdTexture"),de.setValue(D,"batchingIdTexture",O._indirectTexture,I),de.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&de.setValue(D,"batchingColorTexture",O._colorsTexture,I));const je=V.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&Ct.update(O,V,an),(Ye||Tt.receiveShadow!==O.receiveShadow)&&(Tt.receiveShadow=O.receiveShadow,de.setValue(D,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Je.envMap.value=yt,Je.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Je.envMapIntensity.value=F.environmentIntensity),Ye&&(de.setValue(D,"toneMappingExposure",x.toneMappingExposure),Tt.needsLights&&Sh(Je,as),et&&W.fog===!0&&ot.refreshFogUniforms(Je,et),ot.refreshMaterialUniforms(Je,W,G,K,m.state.transmissionRenderTarget[w.id]),_r.upload(D,nl(Tt),Je,I)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(_r.upload(D,nl(Tt),Je,I),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&de.setValue(D,"center",O.center),de.setValue(D,"modelViewMatrix",O.modelViewMatrix),de.setValue(D,"normalMatrix",O.normalMatrix),de.setValue(D,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const ze=W.uniformsGroups;for(let Xe=0,Xr=ze.length;Xe<Xr;Xe++){const Qn=ze[Xe];U.update(Qn,an),U.bind(Qn,an)}}return an}function Sh(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function bh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,F,V){bt.get(w.texture).__webglTexture=F,bt.get(w.depthTexture).__webglTexture=V;const W=bt.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){const V=bt.get(w);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};const wh=D.createFramebuffer();this.setRenderTarget=function(w,F=0,V=0){C=w,A=F,E=V;let W=!0,O=null,et=!1,dt=!1;if(w){const yt=bt.get(w);if(yt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(yt.__webglFramebuffer===void 0)I.setupRenderTarget(w);else if(yt.__hasExternalTextures)I.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const wt=w.depthTexture;if(yt.__boundDepthTexture!==wt){if(wt!==null&&bt.has(wt)&&(w.width!==wt.image.width||w.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(w)}}const It=w.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(dt=!0);const Lt=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Lt[F])?O=Lt[F][V]:O=Lt[F],et=!0):w.samples>0&&I.useMultisampledRTT(w)===!1?O=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Lt)?O=Lt[V]:O=Lt,R.copy(w.viewport),L.copy(w.scissor),N=w.scissorTest}else R.copy(gt).multiplyScalar(G).floor(),L.copy(At).multiplyScalar(G).floor(),N=kt;if(V!==0&&(O=wh),St.bindFramebuffer(D.FRAMEBUFFER,O)&&W&&St.drawBuffers(w,O),St.viewport(R),St.scissor(L),St.setScissorTest(N),et){const yt=bt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,yt.__webglTexture,V)}else if(dt){const yt=bt.get(w.texture),It=F;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.__webglTexture,V,It)}else if(w!==null&&V!==0){const yt=bt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,yt.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(w,F,V,W,O,et,dt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(_t=_t[dt]),_t){St.bindFramebuffer(D.FRAMEBUFFER,_t);try{const yt=w.texture,It=yt.format,Lt=yt.type;if(!Wt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&V>=0&&V<=w.height-O&&D.readPixels(F,V,W,O,Bt.convert(It),Bt.convert(Lt),et)}finally{const yt=C!==null?bt.get(C).__webglFramebuffer:null;St.bindFramebuffer(D.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(w,F,V,W,O,et,dt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(_t=_t[dt]),_t){const yt=w.texture,It=yt.format,Lt=yt.type;if(!Wt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-W&&V>=0&&V<=w.height-O){St.bindFramebuffer(D.FRAMEBUFFER,_t);const wt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,wt),D.bufferData(D.PIXEL_PACK_BUFFER,et.byteLength,D.STREAM_READ),D.readPixels(F,V,W,O,Bt.convert(It),Bt.convert(Lt),0);const $t=C!==null?bt.get(C).__webglFramebuffer:null;St.bindFramebuffer(D.FRAMEBUFFER,$t);const Qt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Cu(D,Qt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,wt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,et),D.deleteBuffer(wt),D.deleteSync(Qt),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,V=0){w.isTexture!==!0&&(li("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);const W=Math.pow(2,-V),O=Math.floor(w.image.width*W),et=Math.floor(w.image.height*W),dt=F!==null?F.x:0,_t=F!==null?F.y:0;I.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,dt,_t,O,et),St.unbindTexture()};const Eh=D.createFramebuffer(),Th=D.createFramebuffer();this.copyTextureToTexture=function(w,F,V=null,W=null,O=0,et=null){w.isTexture!==!0&&(li("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],F=arguments[2],et=arguments[3]||0,V=null),et===null&&(O!==0?(li("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=O,O=0):et=0);let dt,_t,yt,It,Lt,wt,$t,Qt,xe;const me=w.isCompressedTexture?w.mipmaps[et]:w.image;if(V!==null)dt=V.max.x-V.min.x,_t=V.max.y-V.min.y,yt=V.isBox3?V.max.z-V.min.z:1,It=V.min.x,Lt=V.min.y,wt=V.isBox3?V.min.z:0;else{const je=Math.pow(2,-O);dt=Math.floor(me.width*je),_t=Math.floor(me.height*je),w.isDataArrayTexture?yt=me.depth:w.isData3DTexture?yt=Math.floor(me.depth*je):yt=1,It=0,Lt=0,wt=0}W!==null?($t=W.x,Qt=W.y,xe=W.z):($t=0,Qt=0,xe=0);const Jt=Bt.convert(F.format),Tt=Bt.convert(F.type);let Ee;F.isData3DTexture?(I.setTexture3D(F,0),Ee=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(I.setTexture2DArray(F,0),Ee=D.TEXTURE_2D_ARRAY):(I.setTexture2D(F,0),Ee=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const te=D.getParameter(D.UNPACK_ROW_LENGTH),an=D.getParameter(D.UNPACK_IMAGE_HEIGHT),xi=D.getParameter(D.UNPACK_SKIP_PIXELS),Ye=D.getParameter(D.UNPACK_SKIP_ROWS),as=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,It),D.pixelStorei(D.UNPACK_SKIP_ROWS,Lt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,wt);const de=w.isDataArrayTexture||w.isData3DTexture,Je=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){const je=bt.get(w),ze=bt.get(F),Xe=bt.get(je.__renderTarget),Xr=bt.get(ze.__renderTarget);St.bindFramebuffer(D.READ_FRAMEBUFFER,Xe.__webglFramebuffer),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,Xr.__webglFramebuffer);for(let Qn=0;Qn<yt;Qn++)de&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(w).__webglTexture,O,wt+Qn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(F).__webglTexture,et,xe+Qn)),D.blitFramebuffer(It,Lt,dt,_t,$t,Qt,dt,_t,D.DEPTH_BUFFER_BIT,D.NEAREST);St.bindFramebuffer(D.READ_FRAMEBUFFER,null),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||bt.has(w)){const je=bt.get(w),ze=bt.get(F);St.bindFramebuffer(D.READ_FRAMEBUFFER,Eh),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,Th);for(let Xe=0;Xe<yt;Xe++)de?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,je.__webglTexture,O,wt+Xe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,je.__webglTexture,O),Je?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ze.__webglTexture,et,xe+Xe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ze.__webglTexture,et),O!==0?D.blitFramebuffer(It,Lt,dt,_t,$t,Qt,dt,_t,D.COLOR_BUFFER_BIT,D.NEAREST):Je?D.copyTexSubImage3D(Ee,et,$t,Qt,xe+Xe,It,Lt,dt,_t):D.copyTexSubImage2D(Ee,et,$t,Qt,It,Lt,dt,_t);St.bindFramebuffer(D.READ_FRAMEBUFFER,null),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Je?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Ee,et,$t,Qt,xe,dt,_t,yt,Jt,Tt,me.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Ee,et,$t,Qt,xe,dt,_t,yt,Jt,me.data):D.texSubImage3D(Ee,et,$t,Qt,xe,dt,_t,yt,Jt,Tt,me):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,et,$t,Qt,dt,_t,Jt,Tt,me.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,et,$t,Qt,me.width,me.height,Jt,me.data):D.texSubImage2D(D.TEXTURE_2D,et,$t,Qt,dt,_t,Jt,Tt,me);D.pixelStorei(D.UNPACK_ROW_LENGTH,te),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,an),D.pixelStorei(D.UNPACK_SKIP_PIXELS,xi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ye),D.pixelStorei(D.UNPACK_SKIP_IMAGES,as),et===0&&F.generateMipmaps&&D.generateMipmap(Ee),St.unbindTexture()},this.copyTextureToTexture3D=function(w,F,V=null,W=null,O=0){return w.isTexture!==!0&&(li("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,w=arguments[2],F=arguments[3],O=arguments[4]||0),li('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,V,W,O)},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&I.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?I.setTextureCube(w,0):w.isData3DTexture?I.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?I.setTexture2DArray(w,0):I.setTexture2D(w,0),St.unbindTexture()},this.resetState=function(){A=0,E=0,C=null,St.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}const tn=900,_n=tn/2,nn=0,F0={mountains:{id:"mountains",label:"WESTERN GHATS",subtitle:"MUNNAR TEA HILLS"},offroad:{id:"offroad",label:"LATERITE FOREST",subtitle:"OFF-ROAD TRAIL"},town:{id:"town",label:"KERALA VILLAGE",subtitle:"MARKET & JUNCTION"},coast:{id:"coast",label:"MALABAR COAST",subtitle:"PALM BEACH HIGHWAY"}},qe=[{id:"camp_overlook",type:"camp",name:"Hilltop Ridge Camp",x:13.5,z:14,radius:11,description:"Scenic camping clearing overlooking the Arabian Coast."},{id:"camp_munnar",type:"camp",name:"Munnar Mist Viewpoint",x:-165,z:-125,radius:13,description:"High-altitude tea estate camp above the clouds."},{id:"camp_beach",type:"camp",name:"Kovalam Palm Camp",x:175,z:-48,radius:12,description:"Peaceful sandy cove beside swaying coconut palms."},{id:"market_village",type:"market",name:"Village Market & Chaya Kada",x:34,z:138,radius:15,description:"Sell hunted meat for ₹, buy sadya meals & camping rations."},{id:"garage_malabar",type:"garage",name:"Malabar Auto Garage",x:78,z:132,radius:15,description:"Unlock & switch between Bike, Auto, Jeep, Van & KSRTC Bus."},{id:"view_river",type:"viewpoint",name:"Periyar River Crossing",x:-18,z:-115,radius:18,description:"Shallow forest river ford — great spot for 4x4 crossing."}],B0=[{id:"main_trail",kind:"laterite",width:6.4,points:[[18,128],[10,92],[4,62],[0,38],[-2,16],[-5,-14],[-12,-52],[-22,-88],[-18,-120],[-4,-158],[34,-182],[88,-172],[148,-145],[172,-102]]},{id:"ghat_hairpin",kind:"laterite",width:5.8,points:[[-12,-52],[-52,-46],[-92,-32],[-124,-14],[-105,-52],[-74,-76],[-115,-96],[-158,-86],[-172,-118],[-165,-130]]},{id:"village_street",kind:"asphalt",width:8.6,points:[[-55,138],[-10,140],[18,140],[48,140],[82,140],[126,138],[164,124]]},{id:"coastal_highway",kind:"coastal",width:8,points:[[158,220],[166,175],[164,124],[174,72],[172,20],[176,-34],[174,-84],[172,-102],[170,-168],[158,-225]]},{id:"ridge_to_coast",kind:"laterite",width:5.6,points:[[4,62],[48,60],[96,62],[138,66],[174,72]]}],Io={x:.4,z:34,heading:.08},Cs=[{id:"commuter_150",name:"150cc Commuter Bike",shortLabel:"150CC BIKE",archetype:"bike",price:0,cargoCapacity:4,description:"Agile Kerala hill-road classic. Great fuel efficiency, tight hairpin leaning, light cargo.",plateNumber:"KL 06 B 1502",maxSpeedKmh:98,reverseSpeedKmh:12,engineForce:22,brakeForce:34,drag:.42,mass:145,steerAngle:.62,steerRate:6.5,gripRoad:9.2,gripOffroad:6.4,gripSand:4.5,offroadSpeedMult:.82,suspensionHeight:.08,suspensionStiffness:18,suspensionDamping:5.2,bodyRollFactor:-.44,bodyPitchFactor:.06,wheelRadius:.34,wheelCount:2,cameraDistance:5.6,cameraHeight:2.35,cameraLookHeight:1.15,headlightIntensity:18,engineBaseFreq:72},{id:"auto_rickshaw",name:"Malabar Auto-Rickshaw",shortLabel:"AUTO 3W",archetype:"auto",price:8e3,cargoCapacity:8,description:"Iconic yellow-black 3-wheeler. Unbeatable turning radius in narrow town streets and extra loot space.",plateNumber:"KL 11 R 4820",maxSpeedKmh:72,reverseSpeedKmh:16,engineForce:17,brakeForce:28,drag:.5,mass:380,steerAngle:.72,steerRate:5.8,gripRoad:7.4,gripOffroad:5.4,gripSand:3.8,offroadSpeedMult:.74,suspensionHeight:.1,suspensionStiffness:15,suspensionDamping:4.8,bodyRollFactor:.28,bodyPitchFactor:.07,wheelRadius:.24,wheelCount:3,cameraDistance:6.4,cameraHeight:2.9,cameraLookHeight:1.35,headlightIntensity:20,engineBaseFreq:60},{id:"offroad_jeep",name:"Wayanad 4x4 Jeep",shortLabel:"4X4 JEEP",archetype:"jeep",price:2e4,cargoCapacity:14,description:"Rugged plantation 4x4 with high ground clearance, superior red-laterite & river-crossing grip.",plateNumber:"KL 12 J 9001",maxSpeedKmh:112,reverseSpeedKmh:24,engineForce:24,brakeForce:32,drag:.36,mass:1480,steerAngle:.52,steerRate:4.6,gripRoad:8.8,gripOffroad:9,gripSand:7.6,offroadSpeedMult:.98,suspensionHeight:.14,suspensionStiffness:13,suspensionDamping:4.2,bodyRollFactor:.22,bodyPitchFactor:.055,wheelRadius:.44,wheelCount:4,cameraDistance:7.8,cameraHeight:3.25,cameraLookHeight:1.4,headlightIntensity:30,engineBaseFreq:48},{id:"cargo_van",name:"Highrange Expedition Van",shortLabel:"CARGO VAN",archetype:"van",price:32e3,cargoCapacity:24,description:"Spacious overland van ideal for bulk hunting hauls, group camping gear, and market runs.",plateNumber:"KL 05 V 3317",maxSpeedKmh:102,reverseSpeedKmh:20,engineForce:20,brakeForce:30,drag:.4,mass:2100,steerAngle:.48,steerRate:4,gripRoad:8.5,gripOffroad:6.8,gripSand:5.2,offroadSpeedMult:.85,suspensionHeight:.12,suspensionStiffness:12,suspensionDamping:4.4,bodyRollFactor:.25,bodyPitchFactor:.05,wheelRadius:.4,wheelCount:4,cameraDistance:8.8,cameraHeight:3.7,cameraLookHeight:1.65,headlightIntensity:28,engineBaseFreq:44},{id:"ksrtc_bus",name:"Classic Kerala Bus (KSRTC)",shortLabel:"KSRTC BUS",archetype:"bus",price:45e3,cargoCapacity:40,description:"The legend of the Western Ghats! Heavy red-and-cream diesel coach with massive presence & horn.",plateNumber:"KL 15 A 7742",maxSpeedKmh:88,reverseSpeedKmh:15,engineForce:15,brakeForce:26,drag:.34,mass:8500,steerAngle:.44,steerRate:3,gripRoad:8.2,gripOffroad:5.8,gripSand:4.1,offroadSpeedMult:.72,suspensionHeight:.16,suspensionStiffness:10,suspensionDamping:4.8,bodyRollFactor:.18,bodyPitchFactor:.04,wheelRadius:.56,wheelCount:4,cameraDistance:13.5,cameraHeight:5.1,cameraLookHeight:2.2,headlightIntensity:42,engineBaseFreq:34}];function Hr(r){return Cs.find(t=>t.id===r)??Cs[0]}class O0{listeners=new Map;on(t,e){return this.listeners.has(t)||this.listeners.set(t,new Set),this.listeners.get(t).add(e),()=>this.off(t,e)}off(t,e){this.listeners.get(t)?.delete(e)}emit(t,e){const n=this.listeners.get(t);if(n)for(const i of n)i(e)}}class z0{constructor(t){this.domElement=t,window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),t.addEventListener("mousedown",this.handleMouseDown),window.addEventListener("mouseup",this.handleMouseUp),window.addEventListener("mousemove",this.handleMouseMove),t.addEventListener("wheel",this.handleWheel,{passive:!0}),t.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",this.handlePointerLockChange)}keys=new Set;keyDownHandlers=new Map;mouseYawDelta=0;mousePitchDelta=0;isPointerDragging=!1;isPointerLocked=!1;wheelDelta=0;lastMouseX=0;lastMouseY=0;pointerDownPos={x:0,y:0};onPrimaryClick;enabled=!0;handleKeyDown=t=>{if(t.target instanceof HTMLInputElement||t.target instanceof HTMLTextAreaElement)return;["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault();const e=this.keys.has(t.code);if(this.keys.add(t.code),!e){const n=this.keyDownHandlers.get(t.code);n&&n.forEach(i=>i())}};handleKeyUp=t=>{this.keys.delete(t.code)};handleBlur=()=>{this.keys.clear(),this.isPointerDragging=!1};handleMouseDown=t=>{this.pointerDownPos={x:t.clientX,y:t.clientY},this.lastMouseX=t.clientX,this.lastMouseY=t.clientY,this.isPointerDragging=!0};handleMouseUp=t=>{const e=Math.hypot(t.clientX-this.pointerDownPos.x,t.clientY-this.pointerDownPos.y);this.isPointerDragging&&e<6&&t.button===0&&t.target===this.domElement&&this.onPrimaryClick?.(),this.isPointerDragging=!1};handleMouseMove=t=>{if(this.enabled){if(this.isPointerLocked)this.mouseYawDelta+=t.movementX*.0028,this.mousePitchDelta+=t.movementY*.0024;else if(this.isPointerDragging){const e=t.clientX-this.lastMouseX,n=t.clientY-this.lastMouseY;this.mouseYawDelta+=e*.0052,this.mousePitchDelta+=n*.004,this.lastMouseX=t.clientX,this.lastMouseY=t.clientY}}};handleWheel=t=>{this.wheelDelta+=Math.sign(t.deltaY)};handlePointerLockChange=()=>{this.isPointerLocked=document.pointerLockElement===this.domElement};onKey(t,e){this.keyDownHandlers.has(t)||this.keyDownHandlers.set(t,[]),this.keyDownHandlers.get(t).push(e)}setVirtualKey(t,e){e?this.keys.add(t):this.keys.delete(t)}isDown(t){return this.enabled?this.keys.has(t):!1}getThrottle(){if(!this.enabled)return 0;let t=0;return(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t-=1),t}getSteer(){if(!this.enabled)return 0;let t=0;return(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t+=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t-=1),t}consumeMouse(){const t={yaw:this.mouseYawDelta,pitch:this.mousePitchDelta,wheel:this.wheelDelta};return this.mouseYawDelta=0,this.mousePitchDelta=0,this.wheelDelta=0,t}}function re(r,t,e){return r<t?t:r>e?e:r}function ve(r,t,e){return r+(t-r)*e}function jt(r,t,e){const n=re((e-r)/(t-r),0,1);return n*n*(3-2*n)}function ge(r,t,e,n){return ve(r,t,1-Math.exp(-e*n))}function k0(r,t,e){let n=(t-r+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),r+n*e}function Ps(r){let t=r>>>0;return()=>{t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function ur(r,t){let e=r*374761393+t*668265263;return e=(e^e>>13)*1274126177,((e^e>>16)>>>0)/4294967295}function V0(r,t){const e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n,o=i*i*(3-2*i),a=s*s*(3-2*s),l=ur(e,n),c=ur(e+1,n),h=ur(e,n+1),u=ur(e+1,n+1);return ve(ve(l,c,o),ve(h,u,o),a)}function xs(r,t,e=4){let n=0,i=.5,s=1,o=0;for(let a=0;a<e;a++)n+=i*V0(r*s,t*s),o+=i,i*=.5,s*=2.02;return n/o}function qi(r,t,e,n){return Math.hypot(r-e,t-n)}class H0{ctx=null;masterGain=null;engineOsc=null;engineOsc2=null;engineGain=null;ambientGain=null;cricketTimer=0;muted=!1;unlocked=!1;unlock(){if(!this.unlocked)try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.34,this.masterGain.connect(this.ctx.destination),this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0;const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=260,this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.value=60,this.engineOsc.connect(e),this.engineOsc2=this.ctx.createOscillator(),this.engineOsc2.type="triangle",this.engineOsc2.frequency.value=120,this.engineOsc2.connect(e),e.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOsc.start(),this.engineOsc2.start();const n=this.ctx.sampleRate*2,i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),s=i.getChannelData(0);for(let l=0;l<n;l++)s[l]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=i,o.loop=!0;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=420,this.ambientGain=this.ctx.createGain(),this.ambientGain.gain.value=.06,o.connect(a),a.connect(this.ambientGain),this.ambientGain.connect(this.masterGain),o.start(),this.unlocked=!0}catch{}}setMuted(t){this.muted=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?0:.34,this.ctx.currentTime,.05)}isMuted(){return this.muted}update(t,e,n,i,s){if(!this.ctx||!this.engineOsc||!this.engineOsc2||!this.engineGain||!this.ambientGain||this.ctx.state==="suspended")return;const o=this.ctx.currentTime,a=re(Math.abs(e),0,1.3),l=n*(.95+a*2.15);this.engineOsc.frequency.setTargetAtTime(l,o,.06),this.engineOsc2.frequency.setTargetAtTime(l*1.98,o,.06),this.engineGain.gain.setTargetAtTime(.035+a*.095,o,.08),this.ambientGain.gain.setTargetAtTime(.05+s*.14,o,.3),i>.35&&!this.muted&&(this.cricketTimer-=t,this.cricketTimer<=0&&(this.cricketTimer=1.6+Math.random()*2.8,this.playCricket()))}playCricket(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.value=3950+Math.random()*400,n.gain.setValueAtTime(0,t);for(let i=0;i<3;i++){const s=t+i*.075;n.gain.linearRampToValueAtTime(.018,s+.015),n.gain.linearRampToValueAtTime(0,s+.055)}e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.25)}playHorn(t){if(this.unlock(),!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,n=t==="bus"?[185,232]:t==="jeep"?[340,415]:t==="auto"?[480]:[435,520],i=t==="bus"?.52:.28;for(const s of n){const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=t==="bus"?"sawtooth":"square",o.frequency.value=s,a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.11,e+.02),a.gain.setValueAtTime(.11,e+i-.04),a.gain.exponentialRampToValueAtTime(.001,e+i);const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=t==="bus"?900:1400,o.connect(l),l.connect(a),a.connect(this.masterGain),o.start(e),o.stop(e+i+.02)}}playRifleShot(){if(this.unlock(),!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=Math.floor(this.ctx.sampleRate*.28),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let c=0;c<e;c++)i[c]=(Math.random()*2-1)*Math.exp(-c/(this.ctx.sampleRate*.045));const s=this.ctx.createBufferSource();s.buffer=n;const o=this.ctx.createGain();o.gain.value=.55,s.connect(o),o.connect(this.masterGain),s.start(t);const a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(160,t),a.frequency.exponentialRampToValueAtTime(34,t+.18),l.gain.setValueAtTime(.45,t),l.gain.exponentialRampToValueAtTime(.001,t+.2),a.connect(l),l.connect(this.masterGain),a.start(t),a.stop(t+.22)}playCoin(){if(this.unlock(),!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;[880,1175].forEach((e,n)=>{const i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="sine",i.frequency.value=e;const o=t+n*.08;s.gain.setValueAtTime(.001,o),s.gain.linearRampToValueAtTime(.16,o+.015),s.gain.exponentialRampToValueAtTime(.001,o+.26),i.connect(s),s.connect(this.masterGain),i.start(o),i.stop(o+.28)})}playCampChime(){if(this.unlock(),!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;[440,554,659].forEach((e,n)=>{const i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="triangle",i.frequency.value=e;const o=t+n*.09;s.gain.setValueAtTime(.001,o),s.gain.linearRampToValueAtTime(.12,o+.02),s.gain.exponentialRampToValueAtTime(.001,o+.45),i.connect(s),s.connect(this.masterGain),i.start(o),i.stop(o+.48)})}}function dr(r,t,e,n){const i=(r%e+e)%e,s=(t%e+e)%e;let o=Math.imul(i,374761393)+Math.imul(s,668265263)+Math.imul(n,1442695041);return o=(o^o>>>13)>>>0,o=Math.imul(o,1274126177)>>>0,((o^o>>>16)>>>0)/4294967295}function G0(r,t,e,n=101){const i=r*e,s=t*e,o=Math.floor(i),a=Math.floor(s),l=i-o,c=s-a,h=l*l*(3-2*l),u=c*c*(3-2*c),f=dr(o,a,e,n),d=dr(o+1,a,e,n),g=dr(o,a+1,e,n),v=dr(o+1,a+1,e,n);return f+(d-f)*h+(g-f)*u+(f-d-g+v)*h*u}function W0(r,t,e=4,n=4,i=101){let s=0,o=.5,a=0,l=e;for(let c=0;c<n;c++)s+=G0(r,t,l,i+c*37)*o,a+=o,o*=.5,l*=2;return s/a}function Lo(r,t=2.6){const e=r.width,n=r.height,s=r.getContext("2d").getImageData(0,0,e,n).data,o=document.createElement("canvas");o.width=e,o.height=n;const a=o.getContext("2d"),l=a.createImageData(e,n),c=(u,f)=>{const d=(u%e+e)%e,g=(f%n+n)%n;return s[(g*e+d)*4]/255};for(let u=0;u<n;u++)for(let f=0;f<e;f++){const d=c(f-1,u-1),g=c(f,u-1),v=c(f+1,u-1),p=c(f-1,u),m=c(f+1,u),_=c(f-1,u+1),y=c(f,u+1),x=c(f+1,u+1),T=v+2*m+x-(d+2*p+_),A=_+2*y+x-(d+2*g+v);let E=-T*t,C=-A*t,S=1;const M=Math.hypot(E,C,S)||1;E/=M,C/=M,S/=M;const R=(u*e+f)*4;l.data[R]=Math.round((E*.5+.5)*255),l.data[R+1]=Math.round((C*.5+.5)*255),l.data[R+2]=Math.round((S*.5+.5)*255),l.data[R+3]=255}a.putImageData(l,0,0);const h=new fn(o);return h.wrapS=Ln,h.wrapT=Ln,h.needsUpdate=!0,h}function yc(r,t=.65){const e=r.width,n=r.height,i=r.getContext("2d").getImageData(0,0,e,n).data,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d"),a=o.createImageData(e,n);for(let c=0;c<i.length;c+=4){const h=i[c]/255,u=Math.max(.28,Math.min(1,1-(1-h)*t)),f=Math.round(u*255);a.data[c]=f,a.data[c+1]=f,a.data[c+2]=f,a.data[c+3]=255}o.putImageData(a,0,0);const l=new fn(s);return l.wrapS=Ln,l.wrapT=Ln,l.needsUpdate=!0,l}function Te(r,t){const e=document.createElement("canvas");e.width=r,e.height=t;const n=e.getContext("2d");return[e,n]}function un(r,t=1,e=1,n=!0){const i=new fn(r);return i.wrapS=Ln,i.wrapT=Ln,i.repeat.set(t,e),n&&(i.colorSpace=Me),i.needsUpdate=!0,i}function X0(){const r=Ps(4042),[t,e]=Te(512,512),n=e.createLinearGradient(0,0,512,0);n.addColorStop(0,"#44592c"),n.addColorStop(.11,"#5a6330"),n.addColorStop(.22,"#8b5733"),n.addColorStop(.32,"#9c6239"),n.addColorStop(.5,"#7c5332"),n.addColorStop(.68,"#9d6238"),n.addColorStop(.78,"#875530"),n.addColorStop(.89,"#566130"),n.addColorStop(1,"#405629"),e.fillStyle=n,e.fillRect(0,0,512,512),e.fillStyle="rgba(72, 92, 42, 0.25)",e.fillRect(228,0,56,512);for(let B=0;B<4800;B++){const H=r()*512,Y=r()*512;if(H<85||H>427)e.fillStyle=r()>.5?"rgba(65,102,38,0.45)":"rgba(92,124,48,0.38)",e.fillRect(H,Y,2+r()*5,2+r()*6);else{const ot=r()>.55;e.fillStyle=ot?"rgba(64,34,18,0.28)":"rgba(176,120,76,0.24)";const mt=1+r()*3.5;e.beginPath(),e.arc(H,Y,mt,0,Math.PI*2),e.fill()}}for(let B=0;B<12;B++){const H=(r()>.5?160:352)+(r()-.5)*28,Y=r()*512,at=e.createRadialGradient(H,Y,2,H,Y,26+r()*20);at.addColorStop(0,"rgba(110, 96, 82, 0.48)"),at.addColorStop(1,"rgba(110, 96, 82, 0)"),e.fillStyle=at,e.beginPath(),e.ellipse(H,Y,16+r()*14,30+r()*28,0,0,Math.PI*2),e.fill()}const i=un(t,1,1),[s,o]=Te(512,512);o.fillStyle="#36383b",o.fillRect(0,0,512,512),o.fillStyle="#7e5235",o.fillRect(0,0,26,512),o.fillRect(486,0,26,512);for(let B=0;B<5e3;B++){const H=r()*512,Y=r()*512,at=40+Math.floor(r()*34);o.fillStyle=`rgba(${at},${at},${at+3},0.35)`,o.fillRect(H,Y,2,2)}o.fillStyle="rgba(235, 232, 222, 0.78)",o.fillRect(36,0,8,512),o.fillRect(468,0,8,512),o.fillStyle="rgba(240, 198, 72, 0.85)";for(let B=16;B<512;B+=110)o.fillRect(251,B,10,56);const a=un(s,1,1),[l,c]=Te(512,512);c.fillStyle="#474a4f",c.fillRect(0,0,512,512),c.fillStyle="#cdb78c",c.fillRect(0,0,32,512),c.fillRect(480,0,32,512);for(let B=0;B<4e3;B++){const H=r()*512,Y=r()*512,at=H<68||H>444;c.fillStyle=at?"rgba(218,196,150,0.32)":"rgba(92,96,102,0.28)",c.fillRect(H,Y,2,3)}c.fillStyle="rgba(245,245,242,0.85)",c.fillRect(42,0,9,512),c.fillRect(461,0,9,512);for(let B=20;B<512;B+=120)c.fillRect(251,B,9,60);const h=un(l,1,1),[u,f]=Te(256,256);f.fillStyle="#808080",f.fillRect(0,0,256,256);for(let B=0;B<3e3;B++){const H=90+Math.floor(r()*80);f.fillStyle=`rgb(${H},${H},${H})`,f.fillRect(r()*256,r()*256,2,2)}const d=un(u,1,1,!1),[g,v]=Te(256,256);v.fillStyle="#2d5924",v.fillRect(0,0,256,256);for(let B=0;B<2e3;B++){const H=88+Math.floor(r()*72),Y=42+Math.floor(r()*44),at=22+Math.floor(r()*24);v.fillStyle=`rgba(${Y},${H},${at},0.65)`,v.beginPath(),v.ellipse(r()*256,r()*256,2+r()*4,1+r()*2.5,r()*Math.PI,0,Math.PI*2),v.fill()}const p=un(g,2,2),[m,_]=Te(128,256);_.fillStyle="#5a4a3a",_.fillRect(0,0,128,256);for(let B=0;B<256;B+=10)_.fillStyle=B%20===0?"rgba(40,30,22,0.45)":"rgba(130,115,98,0.28)",_.fillRect(0,B,128,4);for(let B=0;B<400;B++)_.fillStyle=r()>.5?"rgba(72,82,58,0.2)":"rgba(35,28,20,0.25)",_.fillRect(r()*128,r()*256,2,8);const y=un(m,1,4),[x,T]=Te(128,256);T.clearRect(0,0,128,256),T.strokeStyle="#58782d",T.lineWidth=6,T.beginPath(),T.moveTo(64,256),T.lineTo(64,8),T.stroke();for(let B=18;B<248;B+=9){const H=Math.sin(B/256*Math.PI)*56+6;T.strokeStyle=B%18===0?"#3e6e24":"#4f822b",T.lineWidth=4,T.beginPath(),T.moveTo(64,B),T.lineTo(64-H,B-14),T.moveTo(64,B),T.lineTo(64+H,B-14),T.stroke()}const A=new fn(x);A.colorSpace=Me;const[E,C]=Te(256,256);C.fillStyle="#9c4228",C.fillRect(0,0,256,256);for(let B=0;B<256;B+=24){C.fillStyle="rgba(52,18,8,0.4)",C.fillRect(0,B,256,4);for(let H=0;H<256;H+=24){const Y=140+Math.floor(r()*38);C.fillStyle=`rgba(${Y}, ${58+Math.floor(r()*20)}, 32, 0.55)`,C.fillRect(H+2,B+4,20,18)}}const S=un(E,2,2),[M,R]=Te(128,128),L=R.createRadialGradient(64,64,2,64,64,62);L.addColorStop(0,"rgba(255,255,240,1)"),L.addColorStop(.3,"rgba(255,180,70,0.8)"),L.addColorStop(.7,"rgba(255,110,20,0.22)"),L.addColorStop(1,"rgba(255,90,0,0)"),R.fillStyle=L,R.fillRect(0,0,128,128);const N=new fn(M);N.colorSpace=Me;const[X,q]=Te(128,128),z=q.createRadialGradient(64,64,6,64,64,60);z.addColorStop(0,"rgba(220,224,228,0.55)"),z.addColorStop(.6,"rgba(180,186,192,0.2)"),z.addColorStop(1,"rgba(180,186,192,0)"),q.fillStyle=z,q.fillRect(0,0,128,128);const K=new fn(X),[G,Q]=Te(1024,384);Q.fillStyle="#f2e4c4",Q.fillRect(0,0,1024,384),Q.fillStyle="#b91c1c",Q.fillRect(0,204,1024,180),Q.fillStyle="#f59e0b",Q.fillRect(0,192,1024,16),Q.fillStyle="#7f1d1d",Q.fillRect(0,336,1024,48),Q.fillStyle="#1b2730";for(let B=0;B<6;B++)Q.fillRect(48+B*154,48,128,118),Q.fillStyle="rgba(140,185,210,0.16)",Q.fillRect(54+B*154,54,42,106),Q.fillStyle="#1b2730";Q.fillStyle="#fff5df",Q.font="bold 46px Rajdhani, Arial, sans-serif",Q.fillText("K.S.R.T.C  •  SUPER FAST",250,274),Q.fillStyle="#fde68a",Q.font="bold 24px Inter, Arial, sans-serif",Q.fillText("MUNNAR  ⇄  KOCHI  ⇄  KOVALAM",300,314);const tt=new fn(G);tt.colorSpace=Me;const[gt,At]=Te(512,512),kt=At.createLinearGradient(0,0,512,0);kt.addColorStop(0,"#c8c8c8"),kt.addColorStop(.18,"#a0a0a0"),kt.addColorStop(.31,"#2a2a2a"),kt.addColorStop(.5,"#b8b8b8"),kt.addColorStop(.69,"#2a2a2a"),kt.addColorStop(.82,"#a0a0a0"),kt.addColorStop(1,"#c8c8c8"),At.fillStyle=kt,At.fillRect(0,0,512,512);for(let B=0;B<4200;B++){const H=r()*512,Y=r()*512,at=135+Math.floor(r()*115);At.fillStyle=`rgba(${at},${at},${at},0.48)`;const ot=1.5+r()*4.5;At.beginPath(),At.arc(H,Y,ot,0,Math.PI*2),At.fill()}const J=un(gt,1,1,!1),[it,ht]=Te(512,512);ht.fillStyle="#8a8a8a",ht.fillRect(0,0,512,512);for(let B=0;B<5200;B++){const H=60+Math.floor(r()*145);ht.fillStyle=`rgba(${H},${H},${H},0.42)`,ht.fillRect(r()*512,r()*512,2+r()*3,2+r()*3)}const rt=un(it,1,1,!1),[Mt,Ht]=Te(256,256);Ht.fillStyle="#383838",Ht.fillRect(0,0,256,256);for(let B=0;B<256;B+=24)for(let H=0;H<256;H+=24){const Y=Ht.createLinearGradient(H,B,H+24,B);Y.addColorStop(0,"#2a2a2a"),Y.addColorStop(.5,"#f0f0f0"),Y.addColorStop(1,"#2a2a2a"),Ht.fillStyle=Y,Ht.fillRect(H+1,B+3,22,18)}const Rt=un(Mt,2,2,!1),fe=Lo(gt,3.2),ue=Lo(it,2),Gt=Lo(Mt,3);Gt.repeat.set(2,2);const D=yc(gt,.7),Oe=yc(Mt,.65);Oe.repeat.set(2,2);const[Xt,Wt]=Te(512,512),St=Wt.createImageData(512,512);for(let B=0;B<512;B++)for(let H=0;H<512;H++){const Y=H/512,at=B/512,ot=W0(Y,at,6,4,707),mt=Math.exp(-Math.pow((Y-.31)/.055,2)),qt=Math.exp(-Math.pow((Y-.69)/.055,2)),nt=Math.max(mt,qt)*(ot>.48?.68:.15),vt=Math.max(.18,Math.min(.96,.88-nt+(ot-.5)*.14)),Et=Math.round(vt*255),Ct=(B*512+H)*4;St.data[Ct]=Et,St.data[Ct+1]=Et,St.data[Ct+2]=Et,St.data[Ct+3]=255}Wt.putImageData(St,0,0);const ae=un(Xt,1,1,!1),[bt,I]=Te(128,128),b=I.createRadialGradient(64,64,8,64,64,60);b.addColorStop(0,"rgba(0,0,0,0.62)"),b.addColorStop(.55,"rgba(0,0,0,0.28)"),b.addColorStop(1,"rgba(0,0,0,0)"),I.fillStyle=b,I.fillRect(0,0,128,128);const k=new fn(bt);return{lateriteRoad:i,asphaltRoad:a,coastalRoad:h,teaFoliage:p,bark:y,palmFrond:A,terracottaRoof:S,glowSprite:N,smokeSprite:K,busLivery:tt,roadBump:d,lateriteHeight:J,asphaltHeight:rt,terracottaHeight:Rt,lateriteNormal:fe,asphaltNormal:ue,terracottaNormal:Gt,lateriteRoughness:ae,lateriteAO:D,terracottaAO:Oe,contactShadow:k}}function q0(r){const[t,e]=Te(256,80);e.fillStyle="#f4f4f0",e.fillRect(0,0,256,80),e.strokeStyle="#1a1a1a",e.lineWidth=6,e.strokeRect(4,4,248,72),e.fillStyle="#111827",e.font="bold 34px Inter, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(r,128,42);const n=new fn(t);return n.colorSpace=Me,n}class Y0{constructor(t,e){this.renderer=t,this.scene=e,this.pmrem=new ba(t),this.pmrem.compileEquirectangularShader(),this.envScene=new th,this.mat=new _e({side:Ue,uniforms:{uZenith:{value:new $("#6f96b3")},uHorizon:{value:new $("#f7d09e")},uGroundBounce:{value:new $("#4a5c30")},uSunColor:{value:new $("#ffc97f")},uSunDir:{value:new P(-.6,.25,-.7).normalize()}},vertexShader:`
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
      `});const n=new st(new _i(20,24,14),this.mat);this.envScene.add(n)}pmrem;envScene;mat;currentRT=null;lastSignature="";update(t,e,n,i,s,o,a=!1){const l=`${Math.round(t.r*20)}_${Math.round(e.r*20)}_${Math.round(s.y*12)}_${Math.round(o*10)}`;if(!a&&l===this.lastSignature)return;this.lastSignature=l,this.mat.uniforms.uZenith.value.copy(t),this.mat.uniforms.uHorizon.value.copy(e),this.mat.uniforms.uGroundBounce.value.copy(n),this.mat.uniforms.uSunColor.value.copy(i),this.mat.uniforms.uSunDir.value.copy(s);const c=this.pmrem.fromScene(this.envScene,.04);this.currentRT&&this.currentRT.dispose(),this.currentRT=c,this.scene.environment=c.texture,this.scene.environmentIntensity=o}dispose(){this.currentRT?.dispose(),this.pmrem.dispose()}}const ai=[{hour:0,zenith:new $("#132445"),horizon:new $("#273e62"),fog:new $("#22344f"),sunColor:new $("#b0ceff"),sunIntensity:.78,hemiSky:new $("#5a79ad"),hemiGround:new $("#263628"),hemiIntensity:.95,exposure:1.12,nightFactor:1},{hour:5.5,zenith:new $("#1b2e52"),horizon:new $("#d9845d"),fog:new $("#9a7364"),sunColor:new $("#ffaa75"),sunIntensity:1.15,hemiSky:new $("#9b8cb0"),hemiGround:new $("#2f3023"),hemiIntensity:.72,exposure:1.02,nightFactor:.55},{hour:7.5,zenith:new $("#4a86c8"),horizon:new $("#efd3ae"),fog:new $("#c8c9b8"),sunColor:new $("#ffe2b5"),sunIntensity:2.1,hemiSky:new $("#b6d6f0"),hemiGround:new $("#465934"),hemiIntensity:.95,exposure:1.08,nightFactor:.08},{hour:12.5,zenith:new $("#3478c6"),horizon:new $("#cfe1ef"),fog:new $("#c4d8e2"),sunColor:new $("#fff6e5"),sunIntensity:2.65,hemiSky:new $("#c7e4ff"),hemiGround:new $("#4b6333"),hemiIntensity:1.08,exposure:1.1,nightFactor:0},{hour:16.5,zenith:new $("#4a7eb2"),horizon:new $("#edd1a0"),fog:new $("#cfc6ab"),sunColor:new $("#ffd392"),sunIntensity:2.35,hemiSky:new $("#d8cfbf"),hemiGround:new $("#4a542f"),hemiIntensity:.92,exposure:1.1,nightFactor:.12},{hour:17.7,zenith:new $("#6f96b3"),horizon:new $("#f7d09e"),fog:new $("#d2c5a6"),sunColor:new $("#ffc97f"),sunIntensity:2.85,hemiSky:new $("#ece0c5"),hemiGround:new $("#536336"),hemiIntensity:1.25,exposure:1.2,nightFactor:.3},{hour:19,zenith:new $("#293d68"),horizon:new $("#de825e"),fog:new $("#7c686e"),sunColor:new $("#ffaa70"),sunIntensity:1.35,hemiSky:new $("#8089b4"),hemiGround:new $("#343c2d"),hemiIntensity:1.05,exposure:1.14,nightFactor:.72},{hour:21,zenith:new $("#132445"),horizon:new $("#273e62"),fog:new $("#22344f"),sunColor:new $("#b0ceff"),sunIntensity:.78,hemiSky:new $("#5a79ad"),hemiGround:new $("#263628"),hemiIntensity:.95,exposure:1.12,nightFactor:1},{hour:24,zenith:new $("#132445"),horizon:new $("#273e62"),fog:new $("#22344f"),sunColor:new $("#b0ceff"),sunIntensity:.78,hemiSky:new $("#5a79ad"),hemiGround:new $("#263628"),hemiIntensity:.95,exposure:1.12,nightFactor:1}];class $0{constructor(t,e){this.scene=t,this.renderer=e,this.fog=new Oa("#c8bc9e",this.baseFogDensity),this.scene.fog=this.fog,this.hemiLight=new Ld("#dfd0b0","#3f4a28",.9),this.scene.add(this.hemiLight),this.sunLight=new Bd("#ffc478",2.4),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048);const n=90;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=280,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.04,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.skyUniforms={uZenith:{value:new $("#6b8fa8")},uHorizon:{value:new $("#f2c896")},uSunColor:{value:new $("#ffda96")},uSunDir:{value:new P(-.6,.25,-.75).normalize()},uNight:{value:.35},uTime:{value:0}};const i=new _e({side:Ue,depthWrite:!1,fog:!1,uniforms:this.skyUniforms,vertexShader:`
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
      `});this.skyMesh=new st(new _i(780,32,20),i),this.scene.add(this.skyMesh);const s=700,o=new Float32Array(s*3);for(let c=0;c<s;c++){const h=Math.random()*Math.PI*2,u=Math.acos(Math.random()*.85+.15),f=680;o[c*3]=f*Math.sin(u)*Math.cos(h),o[c*3+1]=f*Math.cos(u),o[c*3+2]=f*Math.sin(u)*Math.sin(h)}const a=new he;a.setAttribute("position",new Be(o,3));const l=new Pr({color:15134463,size:2.2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1});this.stars=new Sa(a,l),this.scene.add(this.stars),this.hdriEnv=new Y0(this.renderer,this.scene),this.applyLighting(new P(0,10,0))}timeOfDay=17.45;timeScale=.008;nightFactor=.25;paused=!1;sunLight;hemiLight;fog;skyMesh;skyUniforms;stars;baseFogDensity=.0024;fogDensityMult=1;hdriEnv;tmpZenith=new $;tmpHorizon=new $;tmpFog=new $;tmpSunCol=new $;tmpHemiSky=new $;tmpHemiGround=new $;sunDir=new P;lightReceivers=[];getSunDirection(){return this.sunDir}registerNightLightListener(t){this.lightReceivers.push(t)}setFogDensityMultiplier(t){this.fogDensityMult=t}setTime(t){this.timeOfDay=(t%24+24)%24}cyclePresetTime(){const t=[{h:6,label:"Dawn (06:00)"},{h:12.5,label:"Noon (12:30)"},{h:17.7,label:"Golden Dusk (17:42)"},{h:21.5,label:"Starry Night (21:30)"}],e=t.find(n=>n.h>this.timeOfDay+.6)??t[0];return this.timeOfDay=e.h,e.label}getPhase(){const t=this.timeOfDay;return t>=5&&t<7.5?"Dawn":t>=7.5&&t<16.8?"Day":t>=16.8&&t<19.3?"Dusk":"Night"}getFormattedTime(){const t=Math.floor(this.timeOfDay),e=Math.floor((this.timeOfDay-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}update(t,e,n){this.paused||(this.timeOfDay=(this.timeOfDay+t*this.timeScale)%24),this.skyUniforms.uTime.value=e,this.skyMesh.position.set(n.x,0,n.z),this.stars.position.set(n.x,0,n.z),this.applyLighting(n)}applyLighting(t){const e=this.timeOfDay;let n=ai[0],i=ai[1];for(let d=0;d<ai.length-1;d++)if(e>=ai[d].hour&&e<=ai[d+1].hour){n=ai[d],i=ai[d+1];break}const s=Math.max(1e-4,i.hour-n.hour),o=re((e-n.hour)/s,0,1);this.tmpZenith.copy(n.zenith).lerp(i.zenith,o),this.tmpHorizon.copy(n.horizon).lerp(i.horizon,o),this.tmpFog.copy(n.fog).lerp(i.fog,o),this.tmpSunCol.copy(n.sunColor).lerp(i.sunColor,o),this.tmpHemiSky.copy(n.hemiSky).lerp(i.hemiSky,o),this.tmpHemiGround.copy(n.hemiGround).lerp(i.hemiGround,o),this.nightFactor=ve(n.nightFactor,i.nightFactor,o);const a=(e-6)/12*Math.PI;e>=5.2&&e<=19.2?this.sunDir.set(Math.cos(a)*.85,Math.max(.14,Math.sin(a)*.9),-.55).normalize():this.sunDir.set(-.4,.55,.65).normalize(),this.skyUniforms.uZenith.value.copy(this.tmpZenith),this.skyUniforms.uHorizon.value.copy(this.tmpHorizon),this.skyUniforms.uSunColor.value.copy(this.tmpSunCol),this.skyUniforms.uSunDir.value.copy(this.sunDir),this.skyUniforms.uNight.value=this.nightFactor,this.fog.color.copy(this.tmpFog),this.fog.density=this.baseFogDensity*this.fogDensityMult*(1+this.nightFactor*.28);const c=1.5,h=Math.round(t.x/c)*c,u=Math.round(t.z/c)*c;this.sunLight.color.copy(this.tmpSunCol),this.sunLight.intensity=ve(n.sunIntensity,i.sunIntensity,o),this.sunLight.position.set(h+this.sunDir.x*115,t.y+this.sunDir.y*115,u+this.sunDir.z*115),this.sunLight.target.position.set(h,t.y,u),this.hemiLight.color.copy(this.tmpHemiSky),this.hemiLight.groundColor.copy(this.tmpHemiGround),this.hemiLight.intensity=ve(n.hemiIntensity,i.hemiIntensity,o),this.hdriEnv.update(this.tmpZenith,this.tmpHorizon,this.tmpHemiGround,this.tmpSunCol,this.sunDir,.58+(1-this.nightFactor)*.42),this.renderer.toneMappingExposure=ve(n.exposure,i.exposure,o);const f=this.stars.material;f.opacity=re((this.nightFactor-.45)*1.8,0,.95);for(const d of this.lightReceivers)d(this.nightFactor)}}const vh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class os{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const K0=new qa(-1,1,1,-1,0,1);class Z0 extends he{constructor(){super(),this.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Dt([0,2,0,0,2,0],2))}}const J0=new Z0;class Za{constructor(t){this._mesh=new st(J0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,K0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class _h extends os{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof _e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=es.clone(t.uniforms),this.material=new _e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Za(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Mc extends os{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class j0 extends os{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Q0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ct);this._width=n.width,this._height=n.height,e=new rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _h(vh),this.copyPass.material.blending=Pn,this.clock=new zd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Mc!==void 0&&(o instanceof Mc?n=!0:o instanceof j0&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class tv extends os{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new $}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const ev={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ns extends os{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new $(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new rn(s,o,{type:yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new rn(s,o,{type:yn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new rn(s,o,{type:yn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=ev;this.highPassUniforms=es.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _e({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ct(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=vh;this.copyUniforms=es.clone(h.uniforms),this.blendMaterial=new _e({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:$n,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new $,this.oldClearAlpha=1,this.basic=new Kn,this.fsQuad=new Za(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ct(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ns.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ns.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new _e({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new _e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ns.BlurDirectionX=new ct(1,0);ns.BlurDirectionY=new ct(0,1);const nv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class iv extends os{constructor(){super();const t=nv;this.uniforms=es.clone(t.uniforms),this.material=new Sd({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Za(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Cc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Aa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Dc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ic&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ea={low:{id:"low",label:"LOW",targetFps:30,pixelRatioCap:1,shadowMapSize:512,shadowsEnabled:!1,drawDistance:360,fogDensityMult:1.45,foliageDensity:.38,anisotropy:1,postProcessing:!1,bloomStrength:0,waterReflections:!1,particleDensity:.3,pomSteps:0},medium:{id:"medium",label:"MEDIUM",targetFps:60,pixelRatioCap:1.25,shadowMapSize:1024,shadowsEnabled:!0,drawDistance:520,fogDensityMult:1.18,foliageDensity:.65,anisotropy:4,postProcessing:!1,bloomStrength:0,waterReflections:!1,particleDensity:.6,pomSteps:6},high:{id:"high",label:"HIGH",targetFps:60,pixelRatioCap:1.65,shadowMapSize:2048,shadowsEnabled:!0,drawDistance:720,fogDensityMult:1,foliageDensity:.85,anisotropy:8,postProcessing:!0,bloomStrength:.22,waterReflections:!0,particleDensity:.85,pomSteps:12},ultra:{id:"ultra",label:"ULTRA",targetFps:60,pixelRatioCap:2,shadowMapSize:2048,shadowsEnabled:!0,drawDistance:960,fogDensityMult:.88,foliageDensity:1,anisotropy:16,postProcessing:!0,bloomStrength:.32,waterReflections:!0,particleDensity:1,pomSteps:20}},xr=["low","medium","high","ultra"],xh=[];function Sc(r){for(const t of xh)t.uPomSteps.value=r}function yr(r){const t=new Pt({map:r.map,normalMap:r.normalMap??null,normalScale:new ct(r.normalScale??1.15,r.normalScale??1.15),roughnessMap:r.roughnessMap??null,aoMap:r.aoMap??null,aoMapIntensity:r.aoMapIntensity??.65,color:r.color??16777215,roughness:r.roughness??.88,metalness:r.metalness??.04,polygonOffset:r.polygonOffset??!1,polygonOffsetFactor:r.polygonOffsetFactor??0,polygonOffsetUnits:r.polygonOffsetUnits??0}),e={uPomSteps:{value:12},uPomScale:{value:r.heightScale??.048}};return xh.push(e),t.onBeforeCompile=n=>{n.uniforms.uHeightMap={value:r.heightMap},n.uniforms.uPomScale=e.uPomScale,n.uniforms.uPomSteps=e.uPomSteps,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        #endif`)},t.customProgramCacheKey=()=>`kerala-pom-v2-${r.heightScale??.048}`,t}const sv={uniforms:{tDiffuse:{value:null},uMotionBlur:{value:0},uTintWarmth:{value:.14},uSaturation:{value:1.16},uContrast:{value:1.07},uVignette:{value:.24},uShadowTint:{value:new $("#1a2a30")},uHighlightTint:{value:new $("#fff2d6")}},vertexShader:`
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
  `};function rv(){return new _h(sv)}class ov{constructor(t,e,n,i,s){this.renderer=t,this.scene=e,this.camera=n,this.dayNight=i,this.onTierChange=s;const o=window.matchMedia?.("(pointer: coarse)").matches;this.currentTier=o?"medium":"high",this.setupComposer(),Sc(this.getPreset().pomSteps)}currentTier="high";composer=null;bloomPass=null;gradePass=null;foliageCallbacks=[];waterReflectCallbacks=[];particleDensityCallbacks=[];textureRegistry=[];onTierChange;setupComposer(){const t=new ct;this.renderer.getSize(t),this.composer=new Q0(this.renderer);const e=new tv(this.scene,this.camera);this.composer.addPass(e),this.bloomPass=new ns(new ct(Math.max(1,t.x),Math.max(1,t.y)),.25,.55,.88),this.composer.addPass(this.bloomPass),this.gradePass=rv(),this.composer.addPass(this.gradePass),this.composer.addPass(new iv)}registerWaterReflectScaler(t){this.waterReflectCallbacks.push(t),t(this.getPreset().waterReflections)}registerParticleScaler(t){this.particleDensityCallbacks.push(t),t(this.getPreset().particleDensity)}updatePostProcess(t,e,n){if(!this.gradePass)return;const i=Math.max(0,Math.min(1,(t-28)/85));this.gradePass.uniforms.uMotionBlur.value=i*(e?.024:.014),this.gradePass.uniforms.uTintWarmth.value=n>.55?-.18:.16*(1-Math.abs(n-.25)),this.gradePass.uniforms.uSaturation.value=n>.65?1.06:1.16}registerTextures(t){this.textureRegistry.push(...t),this.applyAnisotropy(this.getPreset().anisotropy)}registerFoliageScaler(t){this.foliageCallbacks.push(t),t(this.getPreset().foliageDensity)}getPreset(){return Ea[this.currentTier]}setTier(t){this.currentTier=t;const e=Ea[t],n=Math.min(window.devicePixelRatio||1,e.pixelRatioCap);this.renderer.setPixelRatio(n),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=e.shadowsEnabled,this.dayNight.sunLight.castShadow=e.shadowsEnabled,e.shadowsEnabled&&this.dayNight.sunLight.shadow.mapSize.set(e.shadowMapSize,e.shadowMapSize),this.scene.traverse(i=>{if(i.isMesh){const s=i.material;s&&!Array.isArray(s)&&(s.needsUpdate=!0)}}),this.camera.far=e.drawDistance,this.camera.updateProjectionMatrix(),this.dayNight.setFogDensityMultiplier(e.fogDensityMult),this.applyAnisotropy(e.anisotropy);for(const i of this.foliageCallbacks)i(e.foliageDensity);this.composer&&this.bloomPass&&(this.bloomPass.strength=e.bloomStrength,this.composer.setPixelRatio(n),this.composer.setSize(window.innerWidth,window.innerHeight)),Sc(e.pomSteps);for(const i of this.waterReflectCallbacks)i(e.waterReflections);for(const i of this.particleDensityCallbacks)i(e.particleDensity);return this.onTierChange?.(e),e}cycleTier(){const t=xr.indexOf(this.currentTier),e=xr[(t+1)%xr.length];return this.setTier(e)}resize(t,e){const n=this.getPreset(),i=Math.min(window.devicePixelRatio||1,n.pixelRatioCap);this.renderer.setPixelRatio(i),this.renderer.setSize(t,e),this.composer&&(this.composer.setPixelRatio(i),this.composer.setSize(t,e))}render(){this.getPreset().postProcessing&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}applyAnisotropy(t){const e=this.renderer.capabilities.getMaxAnisotropy(),n=Math.max(1,Math.min(e,t));for(const i of this.textureRegistry)i.anisotropy=n,i.needsUpdate=!0}}const Do="malabar_horizon_save_v1";class av{load(){try{const t=localStorage.getItem(Do);return t?JSON.parse(t):null}catch{return null}}save(t){try{localStorage.setItem(Do,JSON.stringify(t))}catch{}}clear(){try{localStorage.removeItem(Do)}catch{}}}class lv{constructor(t){this.bus=t}currency=5e3;unlockedVehicles=new Set(["commuter_150"]);activeVehicleId="commuter_150";meatCount=1;rationsCount=2;huntsCompleted=0;health=100;armor=75;stamina=90;food=92;MEAT_SELL_PRICE=1400;MEAL_BUY_PRICE=350;getActiveVehicle(){return Hr(this.activeVehicleId)}getCargoCapacity(){return this.getActiveVehicle().cargoCapacity}getCargoUsed(){return this.meatCount}addLoot(t,e){const n=Math.max(0,this.getCargoCapacity()-this.meatCount),i=Math.min(n,t);return this.huntsCompleted+=1,i>0?(this.meatCount+=i,this.bus.emit("notify",{title:`${e} Loot Collected (+${i})`,subtitle:`Cargo: ${this.meatCount}/${this.getCargoCapacity()} • Sell at Village Market (₹${this.MEAT_SELL_PRICE}/ea)`,icon:"boar",duration:4.5})):(this.currency+=400,this.bus.emit("notify",{title:"Cargo Full! Quick Bounty +₹400",subtitle:"Sell meat at Market or upgrade to a Van/Jeep/Bus for more space.",icon:"coin",duration:4.8})),i}sellAllMeat(){if(this.meatCount<=0)return{sold:0,earned:0};const t=this.meatCount,e=t*this.MEAT_SELL_PRICE;return this.meatCount=0,this.currency+=e,this.bus.emit("notify",{title:`Sold ${t} Harvested Meat (+₹${e.toLocaleString("en-IN")})`,subtitle:`Village Market paid top price. New balance: ₹${this.currency.toLocaleString("en-IN")}`,icon:"coin",duration:4.5}),{sold:t,earned:e}}buyMeal(){return this.currency<this.MEAL_BUY_PRICE?!1:(this.currency-=this.MEAL_BUY_PRICE,this.rationsCount+=1,this.food=re(this.food+28,0,100),this.health=re(this.health+20,0,100),this.bus.emit("notify",{title:"Fresh Kerala Meal & Chai (+1 Ration)",subtitle:`Hunger restored to ${Math.round(this.food)}%.`,icon:"market",duration:3.5}),!0)}eatRation(){return this.rationsCount<=0?(this.bus.emit("notify",{title:"No Rations Left",subtitle:"Buy food at Village Market or cook hunted meat at a Campfire.",icon:"info",duration:3.5}),!1):(this.rationsCount-=1,this.food=re(this.food+40,0,100),this.stamina=re(this.stamina+45,0,100),this.health=re(this.health+25,0,100),this.bus.emit("notify",{title:"Meal Consumed",subtitle:`Food ${Math.round(this.food)}% • Health ${Math.round(this.health)}%`,icon:"camp",duration:3}),!0)}cookAtCampfire(){return this.meatCount<=0?!1:(this.meatCount-=1,this.rationsCount+=2,this.food=re(this.food+35,0,100),this.health=re(this.health+30,0,100),this.bus.emit("notify",{title:"Cooked Fresh Roast at Campfire",subtitle:"Converted 1 raw meat into +2 Kerala camp rations.",icon:"camp",duration:3.8}),!0)}buyOrSelectVehicle(t){const e=Cs.find(n=>n.id===t);return e?this.unlockedVehicles.has(t)?(this.activeVehicleId=t,{ok:!0,purchased:!1,message:`Switched to ${e.name}.`}):this.currency<e.price?{ok:!1,purchased:!1,message:`Need ₹${(e.price-this.currency).toLocaleString("en-IN")} more to unlock ${e.name}.`}:(this.currency-=e.price,this.unlockedVehicles.add(t),this.activeVehicleId=t,this.bus.emit("notify",{title:`UNLOCKED: ${e.name}!`,subtitle:`Delivered with plate ${e.plateNumber} • Cargo cap: ${e.cargoCapacity}`,icon:"garage",duration:5}),{ok:!0,purchased:!0,message:`Unlocked ${e.name}!`}):{ok:!1,purchased:!1,message:"Vehicle not found."}}getNextLockedVehicleHint(){const t=Cs.find(e=>!this.unlockedVehicles.has(e.id));return t?`SHOP (G): ₹${t.price.toLocaleString("en-IN")} to unlock ${t.name}`:"All 5 Kerala vehicles unlocked! Press G to switch."}updateSurvival(t,e){if(this.food=re(this.food-t*.22,0,100),e)this.stamina=re(this.stamina-t*16,0,100);else{const n=this.food>25?11:4;this.stamina=re(this.stamina+t*n,0,100)}this.food<=2&&(this.health=re(this.health-t*1.2,15,100))}}class cv{constructor(t,e){this.landmarks=t,this.bus=e;for(const n of qe)n.type==="camp"&&this.spots.push({id:n.id,name:n.name,x:n.x,z:n.z,radius:n.radius,portable:!1})}spots=[];deployPortableCamp(t,e,n=!1){const i=this.getNearbyCamp(t,e,9);if(i)return i;this.landmarks.spawnCampSite(t,e);const s={id:`portable_${Date.now()}`,name:n?"Co-op Partner's Camp":"Portable Trail Camp",x:t,z:e,radius:10,portable:!0};return this.spots.push(s),n||this.bus.emit("notify",{title:"Portable Tent Pitched & Campfire Lit!",subtitle:"Press E at camp to Cook, Rest, Advance Time, or Save.",icon:"camp",duration:4.5}),s}getNearbyCamp(t,e,n=0){for(const i of this.spots)if(qi(t,e,i.x,i.z)<i.radius+n)return i;return null}getNearbyLandmark(t,e){for(const n of qe)if(qi(t,e,n.x,n.z)<n.radius+3)return n;return null}}function zi(r){const{minX:t,maxX:e,minZ:n,maxZ:i,radius:s,k:o=24,maxSamples:a=800,seed:l=5050,accept:c}=r,h=e-t,u=i-n;if(h<=0||u<=0||s<=0)return[];const f=Ps(l),d=s/Math.SQRT2,g=Math.ceil(h/d),v=Math.ceil(u/d),p=new Int32Array(g*v).fill(-1),m=[],_=[],y=s*s,x=(S,M)=>{const R=Math.floor((S-t)/d),L=Math.floor((M-n)/d);return R<0||R>=g||L<0||L>=v?-1:L*g+R},T=(S,M)=>{if(S<t||S>=e||M<n||M>=i)return!1;const R=Math.floor((S-t)/d),L=Math.floor((M-n)/d),N=Math.max(0,R-2),X=Math.min(g-1,R+2),q=Math.max(0,L-2),z=Math.min(v-1,L+2);for(let K=q;K<=z;K++)for(let G=N;G<=X;G++){const Q=p[K*g+G];if(Q===-1)continue;const tt=m[Q],gt=tt.x-S,At=tt.z-M;if(gt*gt+At*At<y)return!1}return!0},A=t+f()*h,E=n+f()*u;for(m.push({x:A,z:E}),p[x(A,E)]=0,_.push(0);_.length>0&&m.length<a*2;){const S=Math.floor(f()*_.length),M=m[_[S]];let R=!1;for(let L=0;L<o;L++){const N=f()*Math.PI*2,X=s*(1+f()),q=M.x+Math.cos(N)*X,z=M.z+Math.sin(N)*X;if(!T(q,z))continue;const K=m.length;m.push({x:q,z});const G=x(q,z);G!==-1&&(p[G]=K),_.push(K),R=!0;break}R||(_[S]=_[_.length-1],_.pop())}const C=[];for(let S=0;S<m.length&&C.length<a;S++){const M=m[S];(!c||c(M.x,M.z))&&C.push(M)}return C}function Ie(r,t,e,n,i,s,o,a,l,c,h,u,f,d,g=d,v,p=0,m=1){const _=new zt(o,a,l,2,2,2),y=_.attributes.position,x=_.attributes.normal,T=new $(f),A=r.length/3;for(let E=0;E<y.count;E++){const C=y.getX(E)+c,S=y.getY(E)+h,M=y.getZ(E)+u;r.push(C,S,M),t.push(x.getX(E),x.getY(E),x.getZ(E)),i.push(T.r,T.g,T.b);let R=0;v==="y"?R=As.clamp((S-p)/(m-p||1),0,1):v==="z"&&(R=As.clamp((M-p)/(m-p||1),0,1));const L=1-R,N=R;e.push(d,g,0,0),n.push(L,N,0,0)}if(_.index)for(let E=0;E<_.index.count;E++)s.push(A+_.index.getX(E));_.dispose()}function Pe(r,t,e){const n=[],i=new Fe,s=new gn;for(const[o,a,l]of e)s.set(o,a,l),i.setFromEuler(s),n.push(i.x,i.y,i.z,i.w);return new Rs(`${r}.quaternion`,t,n)}function hv(r){const t=r==="deer",e=t?1.02:.68,n=t?.86:.44,i=t?.68:.66,s=t?.52:.76,o=t?.18:.24,a=t?.48:.46,l=new He;l.name="root",l.position.set(0,e,0);const c=new He;c.name="spine",c.position.set(0,0,-.15),l.add(c);const h=new He;h.name="neck",h.position.set(0,t?.24:.08,t?-.44:-.48),c.add(h);const u=new He;u.name="head",u.position.set(0,t?.52:.02,t?-.22:-.28),h.add(u);const f=new He;f.name="legFL",f.position.set(-o,-.14,-a),l.add(f);const d=new He;d.name="legFR",d.position.set(o,-.14,-a),l.add(d);const g=new He;g.name="legRL",g.position.set(-o,-.14,a),l.add(g);const v=new He;v.name="legRR",v.position.set(o,-.14,a),l.add(v);const p=new He;p.name="tail",p.position.set(0,.12,i),l.add(p);const m=[l,c,h,u,f,d,g,v,p],_=[],y=[],x=[],T=[],A=[],E=[],C=t?"#b47b44":"#3d332c",S=t?"#edd6b6":"#2d2520",M=t?"#f5ead6":"#ebe4d1";if(Ie(_,y,x,T,A,E,s,t?.56:.68,1.38,0,e,0,C,0,1,"z",-.55,.45),t)for(const[ht,rt,Mt]of[[-.265,e+.12,-.25],[-.265,e+.16,.18],[.265,e+.12,-.2],[.265,e+.04,.25]])Ie(_,y,x,T,A,E,.03,.09,.11,ht,rt,Mt,M,0);else Ie(_,y,x,T,A,E,.64,.22,.68,0,e+.36,-.2,S,1);Ie(_,y,x,T,A,E,t?.24:.48,t?.64:.38,t?.26:.42,0,e+(t?.48:.05),t?-.6:-.64,C,1,2,"y",e+.18,e+.64);const R=e+(t?.78:-.02),L=t?-.8:-.92;Ie(_,y,x,T,A,E,t?.24:.36,t?.22:.28,.42,0,R,L,C,3),t?(Ie(_,y,x,T,A,E,.04,.38,.04,-.11,R+.25,L+.1,"#6c5a46",3),Ie(_,y,x,T,A,E,.04,.38,.04,.11,R+.25,L+.1,"#6c5a46",3)):(Ie(_,y,x,T,A,E,.05,.16,.05,-.15,R-.02,L-.22,M,3),Ie(_,y,x,T,A,E,.05,.16,.05,.15,R-.02,L-.22,M,3));const N=t?.1:.14,X=[[-o,-a,4],[o,-a,5],[-o,a,6],[o,a,7]];for(const[ht,rt,Mt]of X)Ie(_,y,x,T,A,E,N,n,N,ht,n*.5,rt,C,Mt,0,"y",n*.45,n*1.05);Ie(_,y,x,T,A,E,.12,.22,.1,0,e+.1,i+.06,S,8);const q=new he;q.setAttribute("position",new Dt(_,3)),q.setAttribute("normal",new Dt(y,3)),q.setAttribute("color",new Dt(A,3)),q.setAttribute("skinIndex",new Nr(x,4)),q.setAttribute("skinWeight",new Dt(T,4)),q.setIndex(E);const z=new Pt({vertexColors:!0,roughness:.88,metalness:0}),K=new nh(q,z);K.castShadow=!0,K.receiveShadow=!0,K.add(l);const G=new Fr(m);K.bind(G);const Q=new ce;Q.add(K);const tt=new uh(K),gt=new Xi("graze",3.4,[Pe("neck",[0,1.1,2.2,3.4],[[0,0,0],[t?.58:.28,.12,0],[t?.42:.18,-.1,0],[0,0,0]]),Pe("head",[0,1.1,2.2,3.4],[[0,0,0],[.24,0,0],[.12,.15,0],[0,0,0]]),Pe("tail",[0,.8,1.7,2.6,3.4],[[0,0,0],[.12,0,.22],[0,0,-.18],[.08,0,.2],[0,0,0]]),new mi("root.position",[0,1.7,3.4],[0,e,0,0,e-.025,0,0,e,0])]),At=new Xi("walk",.9,[Pe("legFL",[0,.225,.45,.675,.9],[[.42,0,0],[0,0,0],[-.42,0,0],[0,0,0],[.42,0,0]]),Pe("legRR",[0,.225,.45,.675,.9],[[.42,0,0],[0,0,0],[-.42,0,0],[0,0,0],[.42,0,0]]),Pe("legFR",[0,.225,.45,.675,.9],[[-.42,0,0],[0,0,0],[.42,0,0],[0,0,0],[-.42,0,0]]),Pe("legRL",[0,.225,.45,.675,.9],[[-.42,0,0],[0,0,0],[.42,0,0],[0,0,0],[-.42,0,0]]),Pe("spine",[0,.45,.9],[[.03,0,.03],[-.03,0,-.03],[.03,0,.03]]),Pe("neck",[0,.45,.9],[[-.08,0,0],[.08,0,0],[-.08,0,0]]),new mi("root.position",[0,.225,.45,.675,.9],[0,e,0,0,e+.04,0,0,e,0,0,e+.04,0,0,e,0])]),kt=new Xi("gallop",.46,[Pe("legFL",[0,.115,.23,.345,.46],[[.78,0,0],[.05,0,0],[-.72,0,0],[.08,0,0],[.78,0,0]]),Pe("legFR",[0,.115,.23,.345,.46],[[.7,0,0],[-.05,0,0],[-.76,0,0],[.04,0,0],[.7,0,0]]),Pe("legRL",[0,.115,.23,.345,.46],[[-.75,0,0],[0,0,0],[.78,0,0],[0,0,0],[-.75,0,0]]),Pe("legRR",[0,.115,.23,.345,.46],[[-.7,0,0],[.04,0,0],[.74,0,0],[-.04,0,0],[-.7,0,0]]),Pe("spine",[0,.23,.46],[[.14,0,0],[-.12,0,0],[.14,0,0]]),Pe("neck",[0,.23,.46],[[-.22,0,0],[.16,0,0],[-.22,0,0]]),new mi("root.position",[0,.115,.23,.345,.46],[0,e,0,0,e+(t?.22:.09),0,0,e+.03,0,0,e+(t?.16:.06),0,0,e,0])]),J={graze:tt.clipAction(gt),walk:tt.clipAction(At),gallop:tt.clipAction(kt)};return J.graze.play(),{root:Q,skinnedBody:K,mixer:tt,actions:J,currentAction:"graze",transitionTo(ht){if(this.currentAction===ht)return;const rt=this.actions[this.currentAction],Mt=this.actions[ht];Mt.reset().play(),rt.crossFadeTo(Mt,.22,!0),this.currentAction=ht}}}function uv(){const r=new ce,t=new He;t.name="pelvis",t.position.set(0,.96,.22);const e=new He;e.name="riderSpine",e.position.set(0,.06,-.02),t.add(e);const n=new He;n.name="riderHead",n.position.set(0,.56,-.08),e.add(n);const i=new He;i.name="shoulderL",i.position.set(-.22,.42,-.04),e.add(i);const s=new He;s.name="shoulderR",s.position.set(.22,.42,-.04),e.add(s);const o=[t,e,n,i,s],a=[],l=[],c=[],h=[],u=[],f=[];Ie(a,l,c,h,u,f,.34,.2,.26,0,.96,.22,"#2b4a6f",0),Ie(a,l,c,h,u,f,.13,.44,.16,-.2,.72,.04,"#2b4a6f",0),Ie(a,l,c,h,u,f,.13,.44,.16,.2,.72,.04,"#2b4a6f",0);const d=(y,x,T,A,E,C,S,M,R=M)=>{const L=new _i(1,10,8),N=L.attributes.position,X=L.attributes.normal,q=new $(S),z=a.length/3;for(let K=0;K<N.count;K++){const G=N.getX(K),Q=N.getY(K),tt=N.getZ(K);a.push(G*y+A,Q*x+E,tt*T+C),l.push(X.getX(K),X.getY(K),X.getZ(K)),u.push(q.r,q.g,q.b);const gt=M===R?0:As.clamp((Q+1)*.5,0,1);c.push(M,R,0,0),h.push(1-gt,gt,0,0)}if(L.index)for(let K=0;K<L.index.count;K++)f.push(z+L.index.getX(K));L.dispose()};d(.21,.28,.14,0,1.26,.14,"#5c6148",0,1),d(.11,.1,.1,-.21,1.44,.08,"#5c6148",3),d(.11,.1,.1,.21,1.44,.08,"#5c6148",4),Ie(a,l,c,h,u,f,.1,.1,.46,-.26,1.32,-.18,"#5c6148",3),Ie(a,l,c,h,u,f,.1,.1,.46,.26,1.32,-.18,"#5c6148",4),d(.135,.15,.14,0,1.63,.08,"#8d5b3e",2),d(.142,.1,.146,0,1.71,.09,"#191411",2);const g=new he;g.setAttribute("position",new Dt(a,3)),g.setAttribute("normal",new Dt(l,3)),g.setAttribute("color",new Dt(u,3)),g.setAttribute("skinIndex",new Nr(c,4)),g.setAttribute("skinWeight",new Dt(h,4)),g.setIndex(f);const v=new Pt({vertexColors:!0,roughness:.85}),p=new nh(g,v);p.castShadow=!0,p.add(t),p.bind(new Fr(o)),r.add(p);const m=new uh(p),_=new Xi("breathe",2.8,[Pe("riderSpine",[0,1.4,2.8],[[.2,0,0],[.24,0,0],[.2,0,0]])]);return m.clipAction(_).play(),{root:r,spineBone:e,headBone:n,shoulderL:i,shoulderR:s,mixer:m}}class dv{constructor(t){this.terrain=t;const e=Ps(7731);[["deer",-5.4,7.5,1.15],["deer",-4.2,1.8,1.45],["deer",-7.8,-2.5,.9],["boar",4.6,5.2,-1.25]].forEach(([a,l,c,h],u)=>this.spawnAnimal(`hero_${u}`,a,l,c,h)),zi({minX:-165,maxX:112,minZ:-175,maxZ:68,radius:28,maxSamples:22,seed:8821,accept:(a,l)=>{if(Math.hypot(a,l-12)<20)return!1;const c=t.getHeight(a,l);return c>=nn+2&&c<=55}}).forEach((a,l)=>{const c=e()>.48?"deer":"boar";this.spawnAnimal(`wild_${l}`,c,a.x,a.z,e()*Math.PI*2)});const s=new he().setFromPoints([new P,new P]),o=new sh({color:"#ffe58f",transparent:!0,opacity:.9});this.tracerLine=new od(s,o),this.tracerLine.visible=!1,this.group.add(this.tracerLine)}group=new ce;animals=[];tracerLine;tracerTimer=0;spawnAnimal(t,e,n,i,s){const o=hv(e),a=this.terrain.getHeight(n,i);o.root.position.set(n,a,i),o.root.rotation.y=s,o.mixer.setTime(Math.random()*3),this.group.add(o.root),this.animals.push({id:t,species:e,mesh:o.root,rig:o,x:n,z:i,heading:s,homeX:n,homeZ:i,targetX:n,targetZ:i,speed:0,hp:e==="boar"?2:1,maxHp:e==="boar"?2:1,lootUnits:e==="boar"?2:1,state:"graze",timer:2+Math.random()*4,hitFlash:0})}getNearestActiveAnimal(t,e,n=65){let i=null,s=n;for(const o of this.animals){if(o.state==="respawn")continue;const a=qi(t,e,o.x,o.z);a<s&&(s=a,i=o)}return i?{animal:i,dist:s}:null}fireShot(t,e){const n=e.clone().normalize();let i=null,s=1/0,o=t.clone().addScaledVector(n,85);for(const l of this.animals){if(l.state==="respawn")continue;const c=new P(l.x,this.terrain.getHeight(l.x,l.z)+1,l.z),h=c.clone().sub(t),u=h.dot(n);if(u<2||u>90)continue;const f=h.lengthSq()-u*u,d=2.6;f<d*d&&u<s&&(s=u,i=l,o=c)}const a=this.tracerLine.geometry.attributes.position;a.setXYZ(0,t.x,t.y-.15,t.z),a.setXYZ(1,o.x,o.y,o.z),a.needsUpdate=!0,this.tracerLine.visible=!0,this.tracerTimer=.14;for(const l of this.animals)if(l.state!=="respawn"&&l!==i&&qi(t.x,t.z,l.x,l.z)<42){l.state="flee",l.timer=4.5;const c=l.x-t.x,h=l.z-t.z,u=Math.hypot(c,h)||1;l.targetX=l.x+c/u*32,l.targetZ=l.z+h/u*32}if(!i)return{hit:!1,killed:!1};if(i.hp-=1,i.hitFlash=.25,i.hp<=0)return i.state="respawn",i.timer=28,i.mesh.visible=!1,{hit:!0,killed:!0,animal:i};{i.state="flee",i.timer=4;const l=i.x-t.x,c=i.z-t.z,h=Math.hypot(l,c)||1;return i.targetX=i.x+l/h*28,i.targetZ=i.z+c/h*28,{hit:!0,killed:!1,animal:i}}}update(t,e,n,i){this.tracerTimer>0&&(this.tracerTimer-=t,this.tracerTimer<=0&&(this.tracerLine.visible=!1));for(const s of this.animals){if(s.state==="respawn"){s.timer-=t,s.timer<=0&&(s.x=s.homeX+(Math.random()-.5)*18,s.z=s.homeZ+(Math.random()-.5)*18,s.hp=s.maxHp,s.state="graze",s.timer=3+Math.random()*4,s.rig.transitionTo("graze"),s.mesh.visible=!0);continue}if(qi(e,n,s.x,s.z)<11&&i>18&&s.state!=="flee"){s.state="flee",s.timer=3.2;const c=s.x-e,h=s.z-n,u=Math.hypot(c,h)||1;s.targetX=s.x+c/u*24,s.targetZ=s.z+h/u*24}if(s.timer-=t,s.state==="graze")s.speed=ge(s.speed,0,5,t),s.rig.transitionTo("graze"),s.timer<=0&&(s.state="wander",s.timer=3+Math.random()*4,s.targetX=s.homeX+(Math.random()-.5)*26,s.targetZ=s.homeZ+(Math.random()-.5)*26);else{const c=s.targetX-s.x,h=s.targetZ-s.z,u=Math.hypot(c,h),f=s.state==="flee"?s.species==="deer"?9.5:6.8:2.1;if(s.speed=ge(s.speed,u>1.5?f:0,5,t),s.rig.transitionTo(s.state==="flee"?"gallop":"walk"),u>1.5){let g=(Math.atan2(-c,-h)-s.heading+Math.PI)%(Math.PI*2)-Math.PI;g<-Math.PI&&(g+=Math.PI*2),s.heading+=g*Math.min(1,t*5),s.x+=-Math.sin(s.heading)*s.speed*t,s.z+=-Math.cos(s.heading)*s.speed*t}(u<2||s.timer<=0)&&(s.state="graze",s.timer=2.5+Math.random()*5)}const a=s.state==="flee"?1.25:s.state==="wander"?Math.max(.7,s.speed*.45):1;s.rig.mixer.update(t*a);const l=this.terrain.getHeight(s.x,s.z);s.mesh.position.set(s.x,Math.max(nn+.2,l),s.z),s.mesh.rotation.y=s.heading,s.hitFlash>0?(s.hitFlash-=t,s.mesh.scale.setScalar(1+Math.sin(s.hitFlash*40)*.08)):s.mesh.scale.setScalar(1)}}}function Hn(r,t){const e=new ce,n=new st(new Le(r,r,t,16),new Pt({color:"#1b1d1e",roughness:.92}));n.rotation.z=Math.PI/2,n.castShadow=!0,e.add(n);const i=new st(new Le(r*.56,r*.56,t+.02,12),new Pt({color:"#bfc5c9",metalness:.72,roughness:.3}));i.rotation.z=Math.PI/2,e.add(i);const s=new st(new zt(t+.04,r*.92,r*.14),new Pt({color:"#6b7280",metalness:.6,roughness:.4}));return e.add(s),e}function ys(r){const t=q0(r);return new st(new De(.42,.14),new Kn({map:t}))}function Lr(r,t){const e=new ce,n=new ce;e.add(n);const i=[],s=[],o=[],a=new Pt({color:"#ef4444",emissive:"#dc2626",emissiveIntensity:1.4});let l;const c=(g,v,p,m=.11)=>{const _=new Pt({color:"#fffbeb",emissive:"#fde68a",emissiveIntensity:.4});o.push(_);const y=new st(new Le(m,m,.08,12),_);y.rotation.x=Math.PI/2,y.position.set(g,v,p),n.add(y)};if(r.archetype==="bike"){const g=new ce;g.position.set(0,.34,-.74);const v=Hn(.34,.1);g.add(v),e.add(g),s.push(g),i.push(v);const p=Hn(.34,.12);p.position.set(0,.34,.72),e.add(p),i.push(p);const m=new Pt({color:"#1f2326",metalness:.45,roughness:.42}),_=new Pt({color:"#d4d8dc",metalness:.85,roughness:.22}),y=new Pt({color:"#181a1f",metalness:.6,roughness:.26}),x=new st(new zt(.28,.36,.56),new Pt({color:"#70777e",metalness:.65,roughness:.35}));x.position.set(0,.52,-.02),x.castShadow=!0,n.add(x);const T=new st(new _i(.24,14,10),y);T.scale.set(.76,.56,1.28),T.position.set(0,.87,-.22),T.castShadow=!0,n.add(T);for(const q of[-.42,.42]){const z=new st(new Le(.01,.01,.16,6),_);z.position.set(q*.88,1.15,-.52),z.rotation.z=q>0?-.35:.35,n.add(z);const K=new st(new Le(.055,.055,.02,10),_);K.rotation.x=Math.PI/2,K.position.set(q,1.22,-.52),n.add(K)}const A=new st(new zt(.34,.05,.5),_);A.position.set(0,.88,-.2),n.add(A);const E=new st(new zt(.28,.12,.78),new Pt({color:"#222222",roughness:.9}));E.position.set(0,.81,.38),E.castShadow=!0,n.add(E);const C=new st(new Ga(.18,.02,6,12,Math.PI),_);C.position.set(0,.88,.78),C.rotation.x=Math.PI/2,n.add(C);const S=new st(new zt(.24,.74,.08),_);S.position.set(0,.72,-.64),S.rotation.x=.25,n.add(S);const M=new st(new Le(.022,.022,.76,8),_);M.rotation.z=Math.PI/2,M.position.set(0,1.09,-.54),n.add(M),c(0,.98,-.74,.1);const R=new st(new zt(.22,.12,.42),m);R.position.set(0,.72,.84),R.rotation.x=-.3,n.add(R);const L=new st(new zt(.16,.09,.06),a);L.position.set(0,.76,.99),n.add(L);const N=ys(r.plateNumber);N.scale.set(.62,.78,1),N.position.set(0,.61,1.03),n.add(N);const X=new st(new Le(.04,.045,.92,8),_);X.rotation.x=Math.PI/2-.08,X.position.set(.2,.42,.42),n.add(X),l=uv(),n.add(l.root)}else if(r.archetype==="auto"){const g=new ce;g.position.set(0,.24,-.98);const v=Hn(.24,.14);g.add(v),e.add(g),s.push(g),i.push(v);for(const R of[-.62,.62]){const L=Hn(.24,.14);L.position.set(R,.24,.72),e.add(L),i.push(L)}const p=new Pt({color:"#1f2326",roughness:.45}),m=new Pt({color:"#f5b800",roughness:.4}),_=new Pt({color:"#18181b",roughness:.92}),y=new st(new zt(1.36,.68,2.05),p);y.position.set(0,.62,.05),y.castShadow=!0,n.add(y);const x=new st(new zt(1.39,.28,2.08),m);x.position.set(0,.86,.05),n.add(x);const T=new st(new Le(.42,.58,.72,10),m);T.position.set(0,.64,-.92),T.castShadow=!0,n.add(T);const A=new st(new zt(1.38,.24,1.92),_);A.position.set(0,1.84,.08),A.castShadow=!0,n.add(A);const E=new st(new De(1.05,.62),new Pt({color:"#9cc7e0",transparent:!0,opacity:.55,side:We}));E.position.set(0,1.38,-.82),E.rotation.x=.14,n.add(E);for(const R of[-.62,.62]){const L=new st(new zt(.06,.85,.06),p);L.position.set(R,1.4,-.8),n.add(L);const N=L.clone();N.position.z=.92,n.add(N)}c(0,.68,-1.26,.11);const C=new st(new zt(.18,.12,.06),a);C.position.set(-.46,.68,1.09),n.add(C);const S=C.clone();S.position.x=.46,n.add(S);const M=ys(r.plateNumber);M.position.set(0,.56,1.1),n.add(M)}else if(r.archetype==="jeep"){const g=[[-.86,-1.16,!0],[.86,-1.16,!0],[-.86,1.14,!1],[.86,1.14,!1]];for(const[C,S,M]of g){const R=new ce;R.position.set(C,.44,S);const L=Hn(.44,.28);R.add(L),e.add(R),i.push(L),M&&s.push(R)}const v=new Pt({color:"#53573f",roughness:.72,metalness:.18}),p=new Pt({color:"#262925",roughness:.85}),m=new st(new zt(1.74,.78,3.45),v);m.position.set(0,.88,0),m.castShadow=!0,m.receiveShadow=!0,n.add(m);const _=new st(new zt(1.52,.22,1.35),v);_.position.set(0,1.32,-.96),_.castShadow=!0,n.add(_);const y=new st(new zt(1.05,.44,.08),p);y.position.set(0,1.02,-1.73),n.add(y);const x=new st(new zt(1.66,.14,1.85),p);x.position.set(0,2.02,.52),x.castShadow=!0,n.add(x);for(const[C,S]of[[-.78,-.32],[.78,-.32],[-.78,1.36],[.78,1.36]]){const M=new st(new zt(.08,.78,.08),p);M.position.set(C,1.62,S),n.add(M)}const T=new st(new De(1.48,.62),new Pt({color:"#9ac0d6",transparent:!0,opacity:.5,side:We}));T.position.set(0,1.64,-.36),T.rotation.x=.08,n.add(T);const A=Hn(.4,.24);A.rotation.y=Math.PI/2,A.position.set(0,1.15,1.84),n.add(A),c(-.56,1.06,-1.74,.12),c(.56,1.06,-1.74,.12);for(const C of[-.66,.66]){const S=new st(new zt(.2,.14,.08),a);S.position.set(C,.94,1.74),n.add(S)}const E=ys(r.plateNumber);E.scale.set(1.1,1.1,1),E.position.set(0,.72,1.75),n.add(E)}else if(r.archetype==="van"){const g=[[-.9,-1.35,!0],[.9,-1.35,!0],[-.9,1.35,!1],[.9,1.35,!1]];for(const[C,S,M]of g){const R=new ce;R.position.set(C,.4,S);const L=Hn(.4,.24);R.add(L),e.add(R),i.push(L),M&&s.push(R)}const v=new Pt({color:"#e7e2d5",roughness:.48,metalness:.12}),p=new Pt({color:"#14532d",roughness:.55}),m=new Pt({color:"#1e293b",roughness:.2,metalness:.4}),_=new st(new zt(1.94,1.88,4.35),v);_.position.set(0,1.36,0),_.castShadow=!0,n.add(_);const y=new st(new zt(1.97,.28,4.38),p);y.position.set(0,.96,0),n.add(y);const x=new st(new De(1.72,.72),m);x.position.set(0,1.78,-2.19),x.rotation.y=Math.PI,n.add(x);const T=new st(new zt(1.96,.62,1.25),m);T.position.set(0,1.78,-1.05),n.add(T);const A=new st(new zt(1.66,.14,2.8),new Pt({color:"#374151"}));A.position.set(0,2.38,.35),n.add(A),c(-.68,.86,-2.19,.13),c(.68,.86,-2.19,.13);for(const C of[-.74,.74]){const S=new st(new zt(.18,.38,.08),a);S.position.set(C,.98,2.19),n.add(S)}const E=ys(r.plateNumber);E.position.set(0,.68,2.2),n.add(E)}else{const g=[[-1.18,-2.75,!0],[1.18,-2.75,!0],[-1.18,2.35,!1],[1.18,2.35,!1]];for(const[M,R,L]of g){const N=new ce;N.position.set(M,.56,R);const X=Hn(.56,.34);N.add(X),e.add(N),i.push(X),L&&s.push(N)}const v=new Pt({map:t.busLivery,roughness:.45,metalness:.12}),p=new Pt({color:"#b91c1c",roughness:.48}),m=new Pt({color:"#f2e4c4",roughness:.55}),_=new Pt({color:"#1b2730",roughness:.18,metalness:.4}),y=[v,v,m,p,p,p],x=new st(new zt(2.48,2.75,8.6),y);x.position.set(0,1.98,0),x.castShadow=!0,x.receiveShadow=!0,n.add(x);const T=new st(new zt(2.46,1.25,.08),m);T.position.set(0,2.7,-4.31),n.add(T);const A=new st(new De(2.26,.96),_);A.position.set(0,2.48,-4.36),A.rotation.y=Math.PI,n.add(A);const E=new st(new De(2.1,.92),_);E.position.set(0,2.52,4.32),n.add(E);const C=new st(new zt(2.2,.18,6.4),new Pt({color:"#4b5563"}));C.position.set(0,3.44,.3),n.add(C),c(-.88,1.02,-4.33,.15),c(.88,1.02,-4.33,.15);for(const M of[-.94,.94]){const R=new st(new zt(.24,.32,.08),a);R.position.set(M,1.08,4.33),n.add(R)}const S=ys(r.plateNumber);S.scale.set(1.4,1.4,1),S.position.set(0,.78,4.34),n.add(S)}const h=r.archetype==="bus"?[4.2,10.4]:r.archetype==="van"?[3.2,5.6]:r.archetype==="jeep"?[3,4.8]:r.archetype==="auto"?[2.3,3.4]:[1.35,2.7],u=new st(new De(h[0],h[1]),new Kn({map:t.contactShadow,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));u.rotation.x=-Math.PI/2,u.position.y=.08,e.add(u);let f=null,d=null;if(r.headlightIntensity>0){const g=r.archetype==="bus"?-4.4:-1.4,v=r.archetype==="bus"?1.4:1;f=new Ud("#fff0c8",0,48,.56,.55,1.3),f.position.set(0,v,g),f.target.position.set(0,.2,-18),n.add(f),n.add(f.target);const p=new Xn(3.8,16,16,1,!0);p.translate(0,-8,0),p.rotateX(Math.PI/2-.14);const m=new _e({transparent:!0,depthWrite:!1,blending:$n,side:We,uniforms:{uOpacity:{value:0}},vertexShader:`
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
      `});d=new st(p,m),d.position.set(0,v-.05,g),n.add(d)}return{root:e,bodyPivot:n,wheels:i,steerPivots:s,headlightBeam:f,headlightCone:d,headlightBulbs:o,tailLightMat:a,riderRig:l}}function fv(r){const t=document.createElement("canvas");t.width=256,t.height=64;const e=t.getContext("2d");e.fillStyle="rgba(12, 18, 16, 0.78)",e.beginPath(),e.roundRect(16,12,224,40,20),e.fill(),e.strokeStyle="rgba(245, 198, 92, 0.85)",e.lineWidth=3,e.stroke(),e.fillStyle="#fef3c7",e.font="bold 24px Inter, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(r,128,33);const n=new fn(t);n.colorSpace=Me;const i=new Ar({map:n,transparent:!0,depthTest:!1}),s=new ya(i);return s.scale.set(3.2,.8,1),s.position.set(0,3,0),s}class pv{constructor(t,e,n){this.scene=t,this.textures=e,this.bus=n,this.openBroadcastChannel()}maxPlayers=8;playerId=Math.random().toString(16).slice(2,8);playerName=`Rider-${this.playerId.slice(0,3).toUpperCase()}`;roomCode="KERALA";serverUrl="ws://127.0.0.1:8080";mode="local";connected=!1;isHost=!0;bc=null;ws=null;remotes=new Map;sendTimer=0;onRemoteCamp;onRemoteTime;getPlayerCount(){return Math.min(this.maxPlayers,1+this.remotes.size)}getPeers(){return Array.from(this.remotes.values()).map(t=>t.state)}openBroadcastChannel(){try{this.bc?.close(),this.bc=new BroadcastChannel(`malabar_horizon_${this.roomCode}`),this.bc.onmessage=t=>this.handlePacket(t.data),this.mode="local",this.connected=!0}catch{this.connected=!1}}setRoom(t,e){this.roomCode=(t||"KERALA").toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,12),e?.trim()&&(this.playerName=e.trim().slice(0,16)),this.clearRemotes(),this.ws&&this.disconnectWs(),this.openBroadcastChannel(),this.bus.emit("notify",{title:`Joined Room: ${this.roomCode}`,subtitle:"Local Wi-Fi/Tab sync ready. Open another tab or connect LAN relay.",icon:"mp",duration:3.5})}connectLanServer(t,e,n){return this.serverUrl=t.trim()||"ws://127.0.0.1:8080",this.roomCode=(e||"KERALA").toUpperCase().slice(0,12),n?.trim()&&(this.playerName=n.trim().slice(0,16)),this.disconnectWs(),this.clearRemotes(),new Promise(i=>{try{const s=new WebSocket(this.serverUrl);this.ws=s;const o=window.setTimeout(()=>{s.readyState!==WebSocket.OPEN&&(s.close(),this.openBroadcastChannel(),i("LAN relay unreachable — using instant local room mode."))},3500);s.onopen=()=>{window.clearTimeout(o),this.mode="ws",this.connected=!0,s.send(JSON.stringify({type:"join",room:this.roomCode,name:this.playerName})),this.bus.emit("notify",{title:`Connected to Wi-Fi/LAN Room ${this.roomCode}`,subtitle:this.serverUrl,icon:"mp",duration:4}),i(`Connected to ${this.serverUrl} (Room ${this.roomCode})`)},s.onmessage=a=>{try{const l=JSON.parse(String(a.data));l.type==="welcome"?this.isHost=!!l.isHost:this.handlePacket(l)}catch{}},s.onclose=()=>{this.ws===s&&(this.ws=null,this.mode="local",this.openBroadcastChannel())}}catch{this.openBroadcastChannel(),i("Invalid WebSocket URL — using local room mode.")}})}disconnectWs(){this.ws&&(this.ws.close(),this.ws=null),this.openBroadcastChannel()}sendCampPlaced(t,e){this.send({type:"camp",id:this.playerId,x:t,z:e})}sendTimeSync(t){this.send({type:"time",id:this.playerId,hour:t})}send(t){const e=JSON.stringify(t);this.mode==="ws"&&this.ws?.readyState===WebSocket.OPEN?this.ws.send(e):this.bc?.postMessage(t)}handlePacket(t){if(!t||typeof t!="object")return;const e=String(t.id||"");if(!(!e||e===this.playerId)){if(t.type==="leave"){const n=this.remotes.get(e);n&&(this.scene.remove(n.root),this.remotes.delete(e));return}if(t.type==="camp"&&typeof t.x=="number"&&typeof t.z=="number"){this.onRemoteCamp?.(t.x,t.z);return}if(t.type==="time"&&typeof t.hour=="number"){this.onRemoteTime?.(t.hour);return}if(t.type==="state"){if(!this.remotes.has(e)&&this.remotes.size>=this.maxPlayers-1)return;const n=String(t.vehicleId||"commuter_150"),i=String(t.name||"Rider"),s=Number(t.x||0),o=Number(t.y||0),a=Number(t.z||0),l=Number(t.heading||0),c=Number(t.speed||0);let h=this.remotes.get(e);if(!h||h.vehicleId!==n){h&&this.scene.remove(h.root);const u=Hr(n),f=Lr(u,this.textures),d=new ce;d.add(f.root);const g=fv(i);d.add(g),d.position.set(s,o,a),d.rotation.y=l,this.scene.add(d),h={state:{id:e,name:i,vehicleId:n,x:s,y:o,z:a,heading:l,speed:c,lastSeen:performance.now()},root:d,targetPos:new P(s,o,a),targetHeading:l,vehicleId:n,labelSprite:g},this.remotes.set(e,h),this.bus.emit("notify",{title:`${i} joined (${this.getPlayerCount()}/8)`,subtitle:`Riding ${u.name}`,icon:"mp",duration:3.5})}else h.targetPos.set(s,o,a),h.targetHeading=l,h.state.x=s,h.state.y=o,h.state.z=a,h.state.heading=l,h.state.speed=c,h.state.lastSeen=performance.now()}}}clearRemotes(){for(const t of this.remotes.values())this.scene.remove(t.root);this.remotes.clear()}update(t,e,n,i,s){this.sendTimer-=t,this.sendTimer<=0&&(this.sendTimer=.08,this.send({type:"state",id:this.playerId,name:this.playerName,vehicleId:s,x:Number(e.x.toFixed(2)),y:Number(e.y.toFixed(2)),z:Number(e.z.toFixed(2)),heading:Number(n.toFixed(3)),speed:Number(i.toFixed(1))}));const o=performance.now();for(const[a,l]of this.remotes){if(o-l.state.lastSeen>8e3){this.scene.remove(l.root),this.remotes.delete(a);continue}l.root.position.x=ge(l.root.position.x,l.targetPos.x,12,t),l.root.position.y=ge(l.root.position.y,l.targetPos.y,12,t),l.root.position.z=ge(l.root.position.z,l.targetPos.z,12,t),l.root.rotation.y=k0(l.root.rotation.y,l.targetHeading,1-Math.exp(-12*t))}}}class mv{constructor(t,e){this.textures=t,this.campCoords=e,this.dust=this.makePool(64,"#c49363",1.85,this.textures.smokeSprite,.42,!1),this.exhaust=this.makePool(42,"#cfd6dc",.92,this.textures.smokeSprite,.36,!1),this.embers=this.makePool(54,"#ffb347",.34,this.textures.glowSprite,.95,!0);const n=85,i=new Float32Array(n*3);this.fireflyBase=new Float32Array(n*3);for(let o=0;o<n;o++){const a=(Math.random()-.5)*68,l=.8+Math.random()*8.5,c=(Math.random()-.5)*68;i[o*3]=a,i[o*3+1]=l,i[o*3+2]=c,this.fireflyBase[o*3]=a,this.fireflyBase[o*3+1]=l,this.fireflyBase[o*3+2]=c}const s=new he;s.setAttribute("position",new Be(i,3)),this.fireflyMat=new Pr({color:"#ffe57f",size:.48,map:this.textures.glowSprite,transparent:!0,opacity:.5,blending:$n,depthWrite:!1}),this.fireflies=new Sa(s,this.fireflyMat),this.group.add(this.fireflies)}group=new ce;dust;exhaust;embers;fireflies;fireflyBase;fireflyMat;densityScale=1;makePool(t,e,n,i,s,o){const a=new Float32Array(t*3),l=new Float32Array(t*3),c=new Float32Array(t),h=new Float32Array(t);for(let g=0;g<t;g++)a[g*3+1]=-999,c[g]=0,h[g]=1;const u=new he;u.setAttribute("position",new Be(a,3));const f=new Pr({color:e,size:n,map:i,transparent:!0,opacity:s,blending:o?$n:pi,depthWrite:!1}),d=new Sa(u,f);return d.frustumCulled=!1,this.group.add(d),{points:d,pos:a,vel:l,life:c,maxLife:h,count:t}}setDensity(t){this.densityScale=t}update(t,e,n,i,s,o,a,l){const c=s>12&&(o==="laterite"||o==="sand");this.dust.points.material.color.set(o==="sand"?"#e5d4a8":"#b88255"),this.stepPool(this.dust,t,.35,c?24*this.densityScale:0,()=>({x:n.x-i.x*1.45+(Math.random()-.5)*1.15,y:n.y+.25,z:n.z-i.z*1.45+(Math.random()-.5)*1.15,vx:(Math.random()-.5)*1.6,vy:.9+Math.random()*1.1,vz:(Math.random()-.5)*1.6,life:1+Math.random()*.6}));const h=(l?20:11)*(s>4?1.5:.55)*this.densityScale;this.stepPool(this.exhaust,t,-.55,h,()=>({x:n.x-i.x*(l?3.8:1.05)+i.z*-.25,y:n.y+(l?.6:.42),z:n.z-i.z*(l?3.8:1.05)-i.x*-.25,vx:-i.x*1.4+(Math.random()-.5)*.4,vy:.6+Math.random()*.5,vz:-i.z*1.4+(Math.random()-.5)*.4,life:.75+Math.random()*.45})),this.stepPool(this.embers,t,-.2,16*this.densityScale,()=>{const f=this.campCoords[Math.floor(Math.random()*this.campCoords.length)];return{x:f[0]+1.15+(Math.random()-.5)*.65,y:f[1]+.65,z:f[2]+.65+(Math.random()-.5)*.65,vx:(Math.random()-.5)*.75,vy:1.8+Math.random()*1.8,vz:(Math.random()-.5)*.75,life:1.3+Math.random()*.9}}),this.fireflies.position.set(n.x,n.y,n.z);const u=this.fireflies.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setXYZ(f,this.fireflyBase[f*3]+Math.sin(e*.45+f*1.3)*1.8,this.fireflyBase[f*3+1]+Math.sin(e*.8+f*2.1)*.9,this.fireflyBase[f*3+2]+Math.cos(e*.38+f*.9)*1.8);u.needsUpdate=!0,this.fireflyMat.color.set(a>.45?"#b9ff70":"#ffe399"),this.fireflyMat.opacity=(.35+a*.55)*(.75+.25*Math.sin(e*3))}stepPool(t,e,n,i,s){let o=Math.random()<i*e?1:0;for(let a=0;a<t.count;a++)if(t.life[a]>0)t.life[a]-=e,t.life[a]<=0?t.pos[a*3+1]=-999:(t.vel[a*3+1]-=n*e,t.pos[a*3]+=t.vel[a*3]*e,t.pos[a*3+1]+=t.vel[a*3+1]*e,t.pos[a*3+2]+=t.vel[a*3+2]*e);else if(o>0){const l=s();t.pos[a*3]=l.x,t.pos[a*3+1]=l.y,t.pos[a*3+2]=l.z,t.vel[a*3]=l.vx,t.vel[a*3+1]=l.vy,t.vel[a*3+2]=l.vz,t.life[a]=l.life,t.maxLife[a]=l.life,o--}t.points.geometry.attributes.position.needsUpdate=!0}}class gv{group=new ce;uniforms;shafts=[];constructor(){this.uniforms={uColor:{value:new $("#ffd38b")},uOpacity:{value:.14},uTime:{value:0}};const t=new _e({transparent:!0,depthWrite:!1,blending:$n,side:We,uniforms:this.uniforms,vertexShader:`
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
      `}),e=new Le(2.6,11.5,58,12,1,!0),n=[[-14,28,-4],[8,29,-22],[-28,34,-46],[26,26,-8],[-4,30,8]];for(const[i,s,o]of n){const a=new st(e,t);a.position.set(i,s,o),this.shafts.push(a),this.group.add(a)}}update(t,e,n,i,s){if(this.group.visible=s&&i<.72,!this.group.visible)return;this.uniforms.uTime.value=t,this.uniforms.uColor.value.copy(n);const o=Math.max(0,1-Math.abs(i-.28)*2.2);this.uniforms.uOpacity.value=.045+o*.085;const a=new P(0,1,0),l=e.clone().normalize(),c=new Fe().setFromUnitVectors(a,l);for(const h of this.shafts)h.quaternion.copy(c)}}class vv{roads=[];group=new ce;allSamples=[];constructor(){for(const t of B0){const e=t.points.map(([a,l])=>new P(a,0,l)),n=new Va(e,!1,"catmullrom",.45),i=n.getLength(),s=Math.max(24,Math.ceil(i/2.2)),o=n.getPoints(s);this.roads.push({def:t,points:o,curve:n,length:i});for(const a of o)this.allSamples.push({x:a.x,z:a.z,halfW:t.width*.5,kind:t.kind})}}queryClosest(t,e){let n=1/0,i=3,s="laterite";for(let o=0;o<this.allSamples.length;o++){const a=this.allSamples[o],l=t-a.x,c=e-a.z,h=l*l+c*c;h<n&&(n=h,i=a.halfW,s=a.kind)}return{dist:Math.sqrt(n),halfWidth:i,kind:s}}isNearRoad(t,e,n=1.6){const i=this.queryClosest(t,e);return i.dist<i.halfWidth+n}buildMeshes(t,e){const n={laterite:yr({map:e.lateriteRoad,heightMap:e.lateriteHeight,normalMap:e.lateriteNormal,normalScale:1.45,roughnessMap:e.lateriteRoughness,aoMap:e.lateriteAO,aoMapIntensity:.72,heightScale:.068,roughness:1,metalness:.08,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),asphalt:yr({map:e.asphaltRoad,heightMap:e.asphaltHeight,normalMap:e.asphaltNormal,normalScale:.9,heightScale:.032,roughness:.76,metalness:.08,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),coastal:yr({map:e.coastalRoad,heightMap:e.asphaltHeight,normalMap:e.asphaltNormal,normalScale:.85,heightScale:.036,roughness:.74,metalness:.08,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})};for(const i of this.roads){const s=i.points.length,o=i.def.width*.52,a=[],l=[],c=[];let h=0;for(let d=0;d<s;d++){const g=i.points[d];d>0&&(h+=Math.hypot(g.x-i.points[d-1].x,g.z-i.points[d-1].z));const v=i.points[Math.max(0,d-1)],p=i.points[Math.min(s-1,d+1)];let m=p.x-v.x,_=p.z-v.z;const y=Math.hypot(m,_)||1;m/=y,_/=y;const x=-_,T=m,A=g.x+x*o,E=g.z+T*o,C=g.x-x*o,S=g.z-T*o,M=g.x,R=g.z,L=t(A,E)+.09,N=t(M,R)+.16,X=t(C,S)+.09;a.push(A,L,E,M,N,R,C,X,S);const q=h/11;if(l.push(0,q,.5,q,1,q),d<s-1){const z=d*3;c.push(z,z+3,z+1),c.push(z+1,z+3,z+4),c.push(z+1,z+4,z+2),c.push(z+2,z+4,z+5)}}const u=new he;u.setAttribute("position",new Dt(a,3)),u.setAttribute("uv",new Dt(l,2)),u.setIndex(c),u.computeVertexNormals();const f=new st(u,n[i.def.kind]);f.receiveShadow=!0,this.group.add(f)}}}class _v{constructor(t){this.roads=t,this.gridStep=tn/this.segments;const e=this.segments+1;this.heightCache=new Float32Array(e*e);const n=new De(tn,tn,this.segments,this.segments);n.rotateX(-Math.PI/2);const i=n.attributes.position,s=new Float32Array(i.count*3),o=new $("#476b2c"),a=new $("#326c28"),l=new $("#2f4a21"),c=new $("#8e5332"),h=new $("#5a564f"),u=new $("#d2bc8e"),f=new $("#9c865e"),d=new $;for(let p=0;p<i.count;p++){const m=i.getX(p),_=i.getZ(p),y=this.computeRawHeight(m,_);i.setY(p,y),this.heightCache[p]=y}n.computeVertexNormals();const g=n.attributes.normal;for(let p=0;p<i.count;p++){const m=i.getX(p),_=i.getZ(p),y=i.getY(p),T=1-g.getY(p),A=xs(m*.025,_*.025,3),E=this.roads.queryClosest(m,_);d.copy(o).lerp(l,jt(.38,.72,A));const C=this.getTeaZoneWeight(m,_);if(C>.01){const M=.5+.5*Math.sin(y*2.6);d.lerp(a,C*(.62+M*.3))}if(E.dist<E.halfWidth+4.8){const M=1-jt(E.halfWidth-.5,E.halfWidth+4.8,E.dist),R=E.kind==="coastal"?u:c;d.lerp(R,M*.85)}if(T>.24&&y>16&&d.lerp(h,jt(.24,.48,T)*.82),y<3.6||m>152){const M=Math.max(1-jt(.6,3.6,y),jt(154,186,m)*(1-jt(3.5,9,y))),R=y<.7?f:u;d.lerp(R,re(M,0,1))}const S=Math.abs(_-this.getRiverCenterZ(m));m<95&&m>-95&&S<12&&d.lerp(c,(1-jt(3,12,S))*.65),s[p*3]=d.r,s[p*3+1]=d.g,s[p*3+2]=d.b}n.setAttribute("color",new Be(s,3));const v=new Pt({vertexColors:!0,roughness:.94,metalness:.02,flatShading:!1});this.mesh=new st(n,v),this.mesh.receiveShadow=!0,this.mesh.castShadow=!1}mesh;segments=200;heightCache;gridStep;getRiverCenterZ(t){return-118+Math.sin(t*.028)*16+Math.cos(t*.055)*6}getTeaZoneWeight(t,e){const n=jt(-2,-46,t)*jt(-320,-190,t),i=jt(82,20,e)*jt(-270,-180,e),s=jt(-3,-24,t)*jt(68,30,e)*jt(-60,-10,e);return re(Math.max(n*i,s*.95),0,1)}computeRawHeight(t,e){const n=xs(t*.0085+1.3,e*.0085-2.1,4),i=xs(t*.032,e*.032,3);let s=11.5+(n-.45)*14+(i-.5)*2.2;const o=jt(-10,-240,t),a=jt(140,-220,e),l=Math.pow(xs(t*.006-4,e*.006+3.1,4),1.35);s+=o*(22+l*76)*(.45+.55*a);const c=jt(-175,-360,e)*jt(180,-40,t);s+=c*(34+xs(t*.009,e*.009,3)*48);const h=this.getTeaZoneWeight(t,e);if(h>.05){const M=Math.round(s/2.2)*2.2;s=ve(s,M,h*.22)}const u=jt(52,186,t),f=205+Math.sin(e*.015)*22+Math.cos(e*.032)*8,d=jt(148,f,t),g=-6.5*jt(f-4,f+56,t);s=ve(s,5.2+(i-.5)*.8,u*.65),s=ve(s,.9,d),t>f&&(s=ve(.9,g,jt(f,f+45,t)));const v=Math.hypot((t-48)/88,(e-142)/52),p=1-jt(.58,1.08,v);s=ve(s,9.5,p);const m=Math.hypot(t-0,e-28),_=1-jt(14,34,m);s=ve(s,14.5,_*.85);const y=Math.hypot(t-13.5,e-14),x=1-jt(8,22,y);s=ve(s,14.2,x*.92);const T=jt(18,52,t)*(1-jt(22,68,Math.abs(e-8)));s-=T*4.2;const A=this.getRiverCenterZ(t),E=Math.abs(e-A),C=jt(-105,-75,t)*jt(155,118,t);if(E<14&&C>.01){const M=(1-jt(2.5,14,E))*C;s=ve(s,.15,M*.82)}const S=this.roads.queryClosest(t,e);return S.dist<S.halfWidth+5&&S.kind==="coastal"&&(s=ve(s,Math.max(2.6,s),1-jt(S.halfWidth,S.halfWidth+4,S.dist))),Math.max(-8,s)}getHeight(t,e){const n=tn/2,i=re((t+n)/this.gridStep,0,this.segments-.001),s=re((e+n)/this.gridStep,0,this.segments-.001),o=Math.floor(i),a=Math.floor(s),l=i-o,c=s-a,h=this.segments+1,u=this.heightCache[a*h+o],f=this.heightCache[a*h+(o+1)],d=this.heightCache[(a+1)*h+o],g=this.heightCache[(a+1)*h+(o+1)];return ve(ve(u,f,l),ve(d,g,l),c)}getNormal(t,e,n=new P){const s=this.getHeight(t-1.4,e),o=this.getHeight(t+1.4,e),a=this.getHeight(t,e-1.4),l=this.getHeight(t,e+1.4);return n.set(s-o,1.4*2,a-l).normalize()}getSurface(t,e){const n=this.getHeight(t,e);if(n<nn+.35)return"water";const i=this.roads.queryClosest(t,e);return i.dist<i.halfWidth+.8?i.kind==="laterite"?"laterite":"road":t>164||n<2.2?"sand":"grass"}getBiome(t,e){return t>142?"coast":e>88&&t>-65&&t<142?"town":t<-38?"mountains":"offroad"}}class Gr extends st{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ge;const n=this,i=e.color!==void 0?new $(e.color):new $(8355711),s=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||Gr.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new Gn,u=new P,f=new P,d=new P,g=new Ft,v=new P(0,0,-1),p=new Zt,m=new P,_=new P,y=new Zt,x=new Ft,T=this.camera,A=new rn(s,o,{samples:c,type:yn}),E=new _e({name:l.name!==void 0?l.name:"unspecified",uniforms:es.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=A.texture,E.uniforms.color.value=i,E.uniforms.textureMatrix.value=x,this.material=E,this.onBeforeRender=function(C,S,M){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),m.subVectors(f,d),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(f),g.extractRotation(M.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(d),_.subVectors(f,v),_.reflect(u).negate(),_.add(f),T.position.copy(m),T.up.set(0,1,0),T.up.applyMatrix4(g),T.up.reflect(u),T.lookAt(_),T.far=M.far,T.updateMatrixWorld(),T.projectionMatrix.copy(M.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(T.projectionMatrix),x.multiply(T.matrixWorldInverse),x.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(T.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const L=T.projectionMatrix;y.x=(Math.sign(p.x)+L.elements[8])/L.elements[0],y.y=(Math.sign(p.y)+L.elements[9])/L.elements[5],y.z=-1,y.w=(1+L.elements[10])/L.elements[14],p.multiplyScalar(2/p.dot(y)),L.elements[2]=p.x,L.elements[6]=p.y,L.elements[10]=p.z+1-a,L.elements[14]=p.w,n.visible=!1;const N=C.getRenderTarget(),X=C.xr.enabled,q=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(A),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,T),C.xr.enabled=X,C.shadowMap.autoUpdate=q,C.setRenderTarget(N);const z=M.viewport;z!==void 0&&C.state.viewport(z),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()}}}Gr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};class xv{group=new ce;riverReflector;oceanUniforms;constructor(t){this.oceanUniforms={uTime:{value:0},uDeepColor:{value:new $("#1a4a5e")},uShallowColor:{value:new $("#3b868e")},uSunColor:{value:new $("#ffd391")},uSunDir:{value:new P(-.6,.25,-.7).normalize()},uFogColor:{value:new $("#c8bc9e")},uFogDensity:{value:.0024}};const e=new _e({transparent:!0,uniforms:this.oceanUniforms,vertexShader:`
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
      `}),n=new De(780,1200,56,56),i=new st(n,e);i.rotation.x=-Math.PI/2,i.position.set(510,nn+.15,0),this.group.add(i);const s=[],o=[],a=40;for(let u=0;u<=a;u++){const f=-105+u/a*260,d=t.getRiverCenterZ(f);if(s.push(f,.52,d-7.5,f,.52,d+7.5),u<a){const g=u*2;o.push(g,g+2,g+1,g+1,g+2,g+3)}}const l=new he;l.setAttribute("position",new Dt(s,3)),l.setIndex(o),l.computeVertexNormals();const c=new Pt({color:"#2e7d82",roughness:.14,metalness:.35,transparent:!0,opacity:.62});this.group.add(new st(l,c));const h=new De(180,26);this.riverReflector=new Gr(h,{clipBias:.004,textureWidth:512,textureHeight:512,color:7250856}),this.riverReflector.rotation.x=-Math.PI/2,this.riverReflector.position.set(12,.48,t.getRiverCenterZ(12)),this.group.add(this.riverReflector)}setReflectionsEnabled(t){this.riverReflector.visible=t}update(t,e,n,i){this.oceanUniforms.uTime.value=t,this.oceanUniforms.uSunColor.value.copy(e),this.oceanUniforms.uFogColor.value.copy(n),this.oceanUniforms.uFogDensity.value=i}}function yv(r,t,e,n){const i=new Map;for(const o of t)i.set(o.symbol,o);let s=r;for(let o=0;o<e;o++){let a="";for(let l=0;l<s.length;l++){const c=s[l],h=i.get(c);if(!h){a+=c;continue}const u=h.replacements.reduce((g,v)=>g+v.weight,0);let f=n()*u,d=h.replacements[0].text;for(const g of h.replacements)if(f-=g.weight,f<=0){d=g.text;break}a+=d}s=a}return s}function Mv(r,t,e,n,i,s,o,a,l,c,h){const u=new P().subVectors(s,i),f=u.length();if(f<.001)return;const d=u.clone().divideScalar(f),g=Math.abs(d.y)<.92?new P(0,1,0):new P(1,0,0),v=new P().crossVectors(g,d).normalize(),p=new P().crossVectors(d,v).normalize(),m=r.length/3;for(let _=0;_<=l;_++){const y=_/l,x=y*Math.PI*2,T=Math.cos(x),A=Math.sin(x),E=v.x*T+p.x*A,C=v.y*T+p.y*A,S=v.z*T+p.z*A;r.push(i.x+E*o,i.y+C*o,i.z+S*o),t.push(E,C,S),e.push(y,c),r.push(s.x+E*a,s.y+C*a,s.z+S*a),t.push(E,C,S),e.push(y,h)}for(let _=0;_<l;_++){const y=m+_*2;n.push(y,y+2,y+1),n.push(y+1,y+2,y+3)}}function Sv(r,t,e,n,i,s,o,a){const l=new Ha(1,1),c=l.attributes.position,h=l.attributes.normal,u=l.attributes.uv,f=r.length/3,d=a()*Math.PI*2,g=Math.cos(d),v=Math.sin(d);for(let p=0;p<c.count;p++){const m=c.getX(p),_=c.getY(p),y=c.getZ(p),x=.88+Math.sin(m*3.1+y*2.7+d)*.16,T=m*s*x,A=_*o*x,E=y*s*x,C=T*g-E*v,S=T*v+E*g;r.push(i.x+C,i.y+A,i.z+S);const M=h.getX(p),R=h.getY(p),L=h.getZ(p);t.push(M*g-L*v,R,M*v+L*g),e.push(u.getX(p),u.getY(p))}if(l.index){const p=l.index;for(let m=0;m<p.count;m++)n.push(f+p.getX(m))}else for(let p=0;p<c.count;p++)n.push(f+p);l.dispose()}function bc(r){const t=Ps(r.seed??1337),e=yv(r.axiom,r.rules,r.iterations,t),n=r.radialSegments??6,i=As.degToRad(r.angleDeg),s=As.degToRad(r.angleJitterDeg??7),o=r.tropism??new P(0,.08,0),a=[],l=[],c=[],h=[],u=[],f=[],d=[],g=[],v=[],p={pos:new P(0,0,0),quat:new Fe,len:r.branchLength,radius:r.baseRadius,depth:0},m=new P(1,0,0),_=new P(0,1,0),y=new P(0,0,1),x=new Fe,T=new P;let A=0;const E=()=>(t()-.5)*2*s;for(let M=0;M<e.length;M++)switch(e[M]){case"F":{T.set(0,1,0).applyQuaternion(p.quat),T.add(o).normalize();const L=p.pos.clone().addScaledVector(T,p.len),N=Math.max(.055,p.radius*r.radiusDecay);Mv(a,l,c,h,p.pos,L,p.radius,N,p.depth===0?Math.max(6,n):Math.max(5,n-1),p.depth*.6,(p.depth+1)*.6),p.pos.copy(L),p.radius=N,p.len*=r.lengthDecay,p.depth+=1;break}case"L":{const L=1.65+t()*.85,N=L*(.58+t()*.16);Sv(u,f,d,g,p.pos,L,N,t),A++;break}case"+":x.setFromAxisAngle(y,i+E()),p.quat.multiply(x);break;case"-":x.setFromAxisAngle(y,-(i+E())),p.quat.multiply(x);break;case"&":x.setFromAxisAngle(m,i+E()),p.quat.multiply(x);break;case"^":x.setFromAxisAngle(m,-(i+E())),p.quat.multiply(x);break;case"/":x.setFromAxisAngle(_,i*1.4+E()),p.quat.multiply(x);break;case"\\":x.setFromAxisAngle(_,-(i*1.4+E())),p.quat.multiply(x);break;case"[":v.push({pos:p.pos.clone(),quat:p.quat.clone(),len:p.len,radius:p.radius,depth:p.depth});break;case"]":{const L=v.pop();L&&(p.pos.copy(L.pos),p.quat.copy(L.quat),p.len=L.len,p.radius=L.radius,p.depth=L.depth);break}}const C=new he;C.setAttribute("position",new Dt(a,3)),C.setAttribute("normal",new Dt(l,3)),C.setAttribute("uv",new Dt(c,2)),C.setIndex(h);const S=new he;return S.setAttribute("position",new Dt(u,3)),S.setAttribute("normal",new Dt(f,3)),S.setAttribute("uv",new Dt(d,2)),S.setIndex(g),{woodGeometry:C,foliageGeometry:S,tipCount:A}}function bv(){const r=bc({axiom:"FA",rules:[{symbol:"A",replacements:[{text:"[+F/A][-F\\A][&F^L][^F/AL]",weight:.6},{text:"[+F\\AL][&F/A][^-FAL]",weight:.4}]}],iterations:2,branchLength:3.1,lengthDecay:.84,baseRadius:.46,radiusDecay:.68,angleDeg:32,angleJitterDeg:9,tropism:new P(0,.14,0),radialSegments:6,seed:1088}),t=bc({axiom:"FFB",rules:[{symbol:"B",replacements:[{text:"[+F/BL][-F\\B][&FL]",weight:.55},{text:"F[+FL][-F\\B][^F/BL]",weight:.45}]}],iterations:2,branchLength:2.55,lengthDecay:.88,baseRadius:.36,radiusDecay:.72,angleDeg:28,angleJitterDeg:8,tropism:new P(0,.24,0),radialSegments:6,seed:2049});return[r,t]}class wv{constructor(t,e,n){this.terrain=t,this.roads=e,this.textures=n;const i=Ps(912026);this.buildTeaTerraces(i),this.buildCoconutPalms(i),this.buildTropicalTrees(i),this.buildFernsAndRocks(i)}group=new ce;scalables=[];applyDensity(t){for(const e of this.scalables)e.mesh.count=Math.max(8,Math.round(e.maxCount*t))}register(t,e){this.group.add(t),this.scalables.push({mesh:t,maxCount:e})}isInsideLandmark(t,e,n=4){for(const i of qe)if(qi(t,e,i.x,i.z)<i.radius+n)return!0;return!1}buildTeaTerraces(t){const e=[],n=new $("#2d6a24"),i=new $("#40852a"),s=new $("#23541d");for(let h=-215;h<=-6;h+=4.2)for(let u=-155;u<=58;u+=3.6){if(this.terrain.getTeaZoneWeight(h,u)<.22)continue;const d=h+(t()-.5)*1.1,g=u+(t()-.5)*1;if(this.roads.isNearRoad(d,g,2.2)||this.isInsideLandmark(d,g,2))continue;const v=this.terrain.getHeight(d,g);if(v<6)continue;const p=new $().copy(n).lerp(t()>.45?i:s,t());e.push({x:d,y:v+.32,z:g,sx:1.7+t()*.9,sy:.65+t()*.28,sz:1.35+t()*.6,ry:.35+Math.sin(u*.06)*.4+(t()-.5)*.2,col:p})}const o=new _i(1,7,5);o.scale(1,.72,1);const a=new Pt({map:this.textures.teaFoliage,roughness:.9,metalness:0}),l=new ii(o,a,e.length);l.receiveShadow=!0,l.castShadow=!1;const c=new oe;e.forEach((h,u)=>{c.position.set(h.x,h.y,h.z),c.rotation.set(0,h.ry,0),c.scale.set(h.sx,h.sy,h.sz),c.updateMatrix(),l.setMatrixAt(u,c.matrix),l.setColorAt(u,h.col)}),l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),this.register(l,e.length)}buildCoconutPalms(t){const e=[],n=[[-10.5,6,1.15,.6],[-14.5,-18,1.05,1.4],[21,26,1.12,-.9],[24.5,8,1,-2.1],[19,-6,.96,-1.5],[33,18,1.08,.8],[-8,24,.95,1.9]];for(const[_,y,x,T]of n)e.push({x:_,y:this.terrain.getHeight(_,y),z:y,scale:x,rotY:T,lean:.16});const i=zi({minX:132,maxX:202,minZ:-220,maxZ:220,radius:9.5,maxSamples:190,seed:3101,accept:(_,y)=>{if(this.roads.isNearRoad(_,y,3.8)||this.isInsideLandmark(_,y,3.5))return!1;const x=this.terrain.getHeight(_,y);return x>=nn+.8&&x<=24}}),s=zi({minX:-48,maxX:138,minZ:-215,maxZ:215,radius:17.5,maxSamples:160,seed:3202,accept:(_,y)=>{if(this.roads.isNearRoad(_,y,4)||this.isInsideLandmark(_,y,4)||Math.hypot(_-0,y-30)<14)return!1;const x=this.terrain.getHeight(_,y);return x>=nn+1.2&&x<=26}});for(const _ of[...i,...s]){const y=this.terrain.getHeight(_.x,_.z);e.push({x:_.x,y:y-.15,z:_.z,scale:.82+t()*.52,rotY:t()*Math.PI*2,lean:.1+t()*.22})}const o=new Va([new P(0,0,0),new P(.45,3,.1),new P(1.15,6.2,.15),new P(1.7,9.2,0)]),a=new Wa(o,8,.23,6,!1),l=new Pt({map:this.textures.bark,roughness:.92}),c=new ii(a,l,e.length);c.castShadow=!0,c.receiveShadow=!0;const h=new De(1.85,5.4,2,7),u=h.attributes.position;for(let _=0;_<u.count;_++){const y=u.getX(_),x=(u.getY(_)+2.7)/5.4,T=x*4.85,A=Math.sin(x*Math.PI*.62)*1.15-x*x*2.55,E=-Math.abs(y)*.22;u.setX(_,y*(1-.15*x)),u.setY(_,A+E),u.setZ(_,T)}h.computeVertexNormals();const f=new Pt({map:this.textures.palmFrond,alphaTest:.38,side:We,roughness:.78}),d=7,g=new ii(h,f,e.length*d);g.castShadow=!0;const v=new oe,p=new oe,m=new $;e.forEach((_,y)=>{v.position.set(_.x,_.y,_.z),v.rotation.set(0,_.rotY,_.lean*.4),v.scale.setScalar(_.scale),v.updateMatrix(),c.setMatrixAt(y,v.matrix);const x=new P(1.7,9.2,0).applyMatrix4(v.matrix);m.setHSL(.26+t()*.04,.48,.34+t()*.1);for(let T=0;T<d;T++){p.position.copy(x);const A=T/d*Math.PI*2+_.rotY;p.rotation.set(.18+T%2*.18,A,0),p.scale.setScalar(_.scale*(.9+T%3*.08)),p.updateMatrix();const E=y*d+T;g.setMatrixAt(E,p.matrix),g.setColorAt(E,m)}}),c.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),this.register(c,e.length),this.register(g,e.length*d)}buildTropicalTrees(t){const e=[],n=[],i=[[11.5,4.5,1.05,0],[21.5,12,1.18,0],[27.5,20.5,1.02,1],[15.5,-10.5,.98,1],[-14.5,-36,1.08,0],[10,-28,1.06,1]];for(const[h,u,f,d]of i){const g={x:h,y:this.terrain.getHeight(h,u)-.25,z:u,sx:f,sy:f*1.06,ry:t()*Math.PI*2,col:new $(d===0?"#355f25":"#2d5323")};d===0?e.push(g):n.push(g)}const s=zi({minX:-275,maxX:162,minZ:-255,maxZ:245,radius:17.5,maxSamples:320,seed:4410,accept:(h,u)=>{if(this.terrain.getTeaZoneWeight(h,u)>.32&&t()>.16||this.roads.isNearRoad(h,u,4.8)||this.isInsideLandmark(h,u,5)||Math.hypot(h-0,u-24)<17||u>108&&u<174&&h>-28&&h<126)return!1;const f=this.terrain.getHeight(h,u);return f>=nn+1.5&&f<=72}});for(const h of s){const u=this.terrain.getHeight(h.x,h.z),f={x:h.x,y:u-.25,z:h.z,sx:.72+t()*.56,sy:.76+t()*.62,ry:t()*Math.PI*2,col:new $().setHSL(.24+t()*.06,.4+t()*.18,.26+t()*.12)};t()>.48?e.push(f):n.push(f)}const o=bv(),a=new Pt({map:this.textures.bark,roughness:.94}),l=new Pt({map:this.textures.teaFoliage,roughness:.88,metalness:0}),c=new oe;[e,n].forEach((h,u)=>{if(h.length===0)return;const f=o[u],d=new ii(f.woodGeometry,a,h.length);d.castShadow=!0,d.receiveShadow=!0;const g=new ii(f.foliageGeometry,l,h.length);g.castShadow=!0,g.receiveShadow=!0,h.forEach((v,p)=>{c.position.set(v.x,v.y,v.z),c.rotation.set(0,v.ry,0),c.scale.set(v.sx,v.sy,v.sx),c.updateMatrix(),d.setMatrixAt(p,c.matrix),g.setMatrixAt(p,c.matrix),g.setColorAt(p,v.col)}),d.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),this.register(d,h.length),this.register(g,h.length)})}buildFernsAndRocks(t){const e=zi({minX:-180,maxX:162,minZ:-180,maxZ:162,radius:8.5,maxSamples:460,seed:5510,accept:(f,d)=>{if(this.roads.isNearRoad(f,d,1.4))return!1;const g=this.terrain.getHeight(f,d);return g>=nn+1.2&&g<=55}}),n=new Xn(.95,1.15,5);n.scale(1.3,.7,1.1),n.translate(0,.3,0);const i=new Pt({roughness:.9}),s=new ii(n,i,e.length),o=new oe,a=new $;e.forEach((f,d)=>{const g=this.terrain.getHeight(f.x,f.z);o.position.set(f.x,g,f.z),o.rotation.set(0,t()*Math.PI*2,0);const v=.6+t()*.85;o.scale.set(v,v*(.65+t()*.45),v),o.updateMatrix(),s.setMatrixAt(d,o.matrix),a.setHSL(.25+t()*.05,.45,.25+t()*.12),s.setColorAt(d,a)}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),this.register(s,e.length);const l=zi({minX:-220,maxX:175,minZ:-215,maxZ:195,radius:19.5,maxSamples:130,seed:6620,accept:(f,d)=>this.roads.isNearRoad(f,d,2.8)?!1:this.terrain.getHeight(f,d)>=nn+.5}),c=new Or(1.15,1),h=new Pt({color:"#6b675e",roughness:.96}),u=new ii(c,h,l.length);u.castShadow=!0,u.receiveShadow=!0,l.forEach((f,d)=>{const g=this.terrain.getHeight(f.x,f.z);o.position.set(f.x,g+.15,f.z),o.rotation.set(t()*.5,t()*Math.PI*2,t()*.5),o.scale.set(.7+t()*1.4,.5+t()*.85,.7+t()*1.3),o.updateMatrix(),u.setMatrixAt(d,o.matrix)}),u.instanceMatrix.needsUpdate=!0,this.register(u,l.length)}}function wc(r,t,e,n){const i=document.createElement("canvas");i.width=512,i.height=128;const s=i.getContext("2d");s.fillStyle=e,s.fillRect(0,0,512,128),s.strokeStyle="#f59e0b",s.lineWidth=8,s.strokeRect(6,6,500,116),s.fillStyle=n,s.font="bold 42px Rajdhani, Arial, sans-serif",s.textAlign="center",s.fillText(r,256,58),s.fillStyle="#fde68a",s.font="600 22px Inter, Arial, sans-serif",s.fillText(t,256,98);const o=new fn(i);return o.colorSpace=Me,new st(new De(6.4,1.6),new Kn({map:o,side:We}))}class Ev{constructor(t,e){this.terrain=t,this.textures=e,this.buildDesignatedCamps(),this.buildParkedShowcaseJeep(),this.buildKeralaVillage(),this.buildStreetLights()}group=new ce;campVisuals=[];streetLightBulbs=[];streetLights=[];buildDesignatedCamps(){for(const t of qe)t.type==="camp"&&this.spawnCampSite(t.x,t.z)}spawnCampSite(t,e){const n=new ce,i=this.terrain.getHeight(t,e);n.position.set(t,i,e);const s=new Pt({color:"#9c9273",roughness:.9}),o=new st(new Xn(2.15,1.9,6),s);o.position.set(-2.3,.92,-.6),o.scale.set(1.1,1,1.35),o.castShadow=!0,o.receiveShadow=!0,n.add(o);const a=new st(new Xn(.75,1.25,3),new Kn({color:"#1b1d17"}));a.position.set(-2.1,.62,1.15),a.rotation.x=.2,n.add(a);const l=new Pt({color:"#5f5b55",roughness:.95});for(let v=0;v<9;v++){const p=v/9*Math.PI*2,m=new st(new Or(.24,0),l);m.position.set(1.15+Math.cos(p)*.72,.14,.65+Math.sin(p)*.72),m.scale.set(1.2,.7,1),n.add(m)}const c=new Pt({color:"#4c321f",roughness:.95});for(let v=0;v<3;v++){const p=new st(new Le(.08,.09,1.15,6),c);p.position.set(1.15,.22,.65),p.rotation.set(.32,v*Math.PI/3,1.15),n.add(p)}const h=new Kn({color:"#ff9928"}),u=new st(new Xn(.38,1.05,6),h);u.position.set(1.15,.62,.65),n.add(u);const f=new ya(new Ar({map:this.textures.glowSprite,transparent:!0,blending:$n,depthWrite:!1}));f.position.set(1.15,.85,.65),f.scale.set(2.8,2.8,1),n.add(f);const d=new $l("#ff9a38",12,20,1.5);d.position.set(1.15,1.3,.65),n.add(d);const g=[];for(let v=0;v<4;v++){const p=new ya(new Ar({map:this.textures.smokeSprite,transparent:!0,opacity:.35,depthWrite:!1}));p.position.set(1.15,1.5+v*1.1,.65),p.scale.setScalar(.9+v*.4),n.add(p),g.push(p)}for(const[v,p]of[[-.2,1.7],[2.6,1.5]]){const m=new st(new Le(.34,.4,.48,8),c);m.position.set(v,.22,p),m.castShadow=!0,n.add(m)}return this.group.add(n),this.campVisuals.push({flame:u,glow:f,light:d,smoke:g,basePos:new P(1.15,1,.65),phase:Math.random()*Math.PI*2}),n}buildParkedShowcaseJeep(){const t=Hr("offroad_jeep"),e=Lr(t,this.textures),n=19.2,i=14.5;e.root.position.set(n,this.terrain.getHeight(n,i)+.05,i),e.root.rotation.y=-.78,this.group.add(e.root)}buildKeralaBuilding(t,e,n,i,s,o,a=0,l){const c=new ce,h=this.terrain.getHeight(t,e);c.position.set(t,h,e),c.rotation.y=a;const u=new st(new zt(n,i,s),new Pt({color:o,roughness:.88}));u.position.y=i/2,u.castShadow=!0,u.receiveShadow=!0,c.add(u);const f=new st(new Xn(Math.max(n,s)*.78,i*.55,4),yr({map:this.textures.terracottaRoof,heightMap:this.textures.terracottaHeight,normalMap:this.textures.terracottaNormal,normalScale:1.3,aoMap:this.textures.terracottaAO,aoMapIntensity:.65,heightScale:.048,roughness:.82}));f.position.y=i+i*.25,f.rotation.y=Math.PI/4,f.scale.set(n/Math.max(n,s),1,s/Math.max(n,s)),f.castShadow=!0,c.add(f);const d=new st(new zt(n*1.02,.2,2.2),new Pt({color:"#8f3a20",roughness:.9}));d.position.set(0,i*.65,s/2+1),d.rotation.x=.22,c.add(d);const g=new st(new zt(1.6,2.4,.14),new Pt({color:"#3b2416",roughness:.9}));g.position.set(0,1.2,s/2+.04),c.add(g);const v=new Pt({color:"#fde68a",emissive:"#f59e0b",emissiveIntensity:.25});for(const p of[-n*.28,n*.28]){const m=new st(new zt(1.2,1.1,.12),v);m.position.set(p,i*.52,s/2+.04),c.add(m)}if(l){const p=wc(l.title,l.sub,l.bg,"#fff8e1");p.position.set(0,i*.86,s/2+.95),c.add(p)}this.group.add(c)}buildKeralaVillage(){this.buildKeralaBuilding(34,154,11.5,4.6,7.2,"#f1e4c8",Math.PI,{title:"VILLAGE MARKET",sub:"SELL MEAT (₹1,400) • SADYA & CHAI",bg:"#1c4532"}),this.buildKeralaBuilding(18,153,6.8,3.8,5.5,"#dbeafe",Math.PI,{title:"CHAYA KADA",sub:"HOT TEA • PAZHAMPORI • SNACKS",bg:"#1e3a8a"}),this.buildKeralaBuilding(78,155,14.5,5.4,8.5,"#f5d7a8",Math.PI,{title:"MALABAR GARAGE",sub:"BUY BIKE • AUTO • 4x4 • VAN • KSRTC",bg:"#7f1d1d"});const t=[[-10,154,8,4,6,"#e7e0cf",Math.PI],[-28,126,7.5,3.8,6,"#f6d5c4",0],[56,126,7.2,4.1,6.2,"#cfe4d5",0],[108,153,8.5,4.2,6.5,"#f3e7c6",Math.PI],[126,125,7,3.9,5.8,"#e3d1e8",0],[152,108,6.5,3.6,5.5,"#f7e4b5",-Math.PI/2]];for(const[a,l,c,h,u,f,d]of t)this.buildKeralaBuilding(a,l,c,h,u,f,d);const e=new ce,n=-20,i=-104;e.position.set(n,this.terrain.getHeight(n,i),i);const s=new st(new Le(.1,.1,3.2,6),new Pt({color:"#4b5563"}));s.position.y=1.6,e.add(s);const o=wc("PERIYAR FORD","4X4 RECOMMENDED • WATCH FOR WILDLIFE","#92400e","#fef3c7");o.scale.set(.55,.55,1),o.position.y=3.2,e.add(o),this.group.add(e)}buildStreetLights(){const t=[[-14,146],[8,146],[34,146],[58,146],[82,146],[110,146],[164,102],[168,52],[168,2],[170,-52]],e=new Pt({color:"#52525b",roughness:.7});for(const[n,i]of t){const s=new ce,o=this.terrain.getHeight(n,i);s.position.set(n,o,i);const a=new st(new Le(.1,.14,6.4,6),e);a.position.y=3.2,s.add(a);const l=new st(new zt(1.5,.1,.12),e);l.position.set(.65,6.3,0),s.add(l);const c=new Pt({color:"#ffe5a3",emissive:"#ffbe55",emissiveIntensity:.1}),h=new st(new zt(.65,.16,.34),c);if(h.position.set(1.25,6.2,0),s.add(h),this.streetLightBulbs.push(c),i>130){const u=new $l("#ffbd59",0,26,1.6);u.position.set(1.25,5.8,0),s.add(u),this.streetLights.push(u)}this.group.add(s)}}updateNightLights(t){const e=Math.max(.05,t*2.4);for(const i of this.streetLightBulbs)i.emissiveIntensity=e;const n=t>.25?t*18:0;for(const i of this.streetLights)i.intensity=n}update(t,e){for(const n of this.campVisuals){const i=.85+Math.sin(t*12+n.phase)*.15+Math.sin(t*23+n.phase)*.08;n.flame.scale.set(.92+i*.16,.85+i*.35,.92+i*.16),n.glow.scale.setScalar(2.3+i*.85),n.light.intensity=(10+e*18)*i,n.smoke.forEach((s,o)=>{const a=(t*.35+o*.25+n.phase)%1;s.position.set(n.basePos.x+Math.sin(t*.8+o)*.45*a,n.basePos.y+.4+a*4.5,n.basePos.z+a*.9),s.scale.setScalar(.7+a*1.9),s.material.opacity=(1-a)*.34})}}}class Tv{constructor(t,e,n,i,s,o,a){this.scene=t,this.terrain=e,this.textures=n,this.preset=i,this.visual=Lr(i,n),this.position.set(s,e.getHeight(s,o),o),this.heading=a,this.visual.root.position.copy(this.position),this.visual.root.rotation.y=a,this.scene.add(this.visual.root)}preset;visual;position=new P;heading=0;speed=0;speedKmh=0;steerValue=0;surface="laterite";bodyRoll=0;bodyPitch=0;wheelSpin=0;camYawOffset=0;camPitch=.24;camZoom=1;cameraMode=0;camPos=new P;camLook=new P;camInitialized=!1;cycleCameraMode(){return this.cameraMode=(this.cameraMode+1)%3,this.cameraMode===0?"Chase Camera":this.cameraMode===1?"Close Dynamic":"Cinematic Low"}terrainNormal=new P(0,1,0);tmpForward=new P;tmpTargetQuat=new Fe;tmpUp=new P(0,1,0);tmpYawQuat=new Fe;tmpAlignQuat=new Fe;setPreset(t){this.scene.remove(this.visual.root),this.preset=t,this.visual=Lr(t,this.textures),this.visual.root.position.copy(this.position),this.visual.root.rotation.y=this.heading,this.scene.add(this.visual.root)}teleport(t,e,n=this.heading){this.position.set(t,this.terrain.getHeight(t,e),e),this.heading=n,this.speed=0,this.speedKmh=0,this.camInitialized=!1}updateHeadlights(t){const e=t>.22;if(this.visual.headlightBeam&&(this.visual.headlightBeam.intensity=e?this.preset.headlightIntensity*t:0),this.visual.headlightCone){const n=this.visual.headlightCone.material;n.uniforms.uOpacity.value=e?Math.min(.14,(t-.18)*.18):0,this.visual.headlightCone.visible=e}for(const n of this.visual.headlightBulbs)n.emissiveIntensity=e?2.4*t:.25}getForwardVector(t=new P){return t.set(-Math.sin(this.heading),0,-Math.cos(this.heading))}update(t,e,n,i,s){const o=n.getThrottle(),a=n.getSteer(),l=n.isDown("Space"),c=s&&n.isDown("ShiftLeft")&&o>0;this.surface=this.terrain.getSurface(this.position.x,this.position.z);const h=this.preset.maxSpeedKmh/3.6*(c?1.24:1),u=this.preset.reverseSpeedKmh/3.6;let f=1,d=this.preset.gripRoad;this.surface==="laterite"||this.surface==="grass"?(f=this.preset.offroadSpeedMult,d=this.preset.gripOffroad):this.surface==="sand"?(f=Math.max(.6,this.preset.offroadSpeedMult*.88),d=this.preset.gripSand):this.surface==="water"&&(f=this.preset.archetype==="jeep"?.68:.48,d=this.preset.gripSand*.8);const g=h*f;o>0?this.speed+=this.preset.engineForce*(c?1.38:1)*o*t:o<0&&(this.speed>.8?this.speed-=this.preset.brakeForce*t:this.speed+=this.preset.engineForce*.65*o*t),l&&(this.speed=ge(this.speed,0,5.2,t)),this.terrain.getNormal(this.position.x,this.position.z,this.terrainNormal),this.getForwardVector(this.tmpForward);const v=this.tmpForward.dot(this.terrainNormal);this.speed+=v*8.5*t,this.speed-=this.speed*this.preset.drag*t,this.speed=re(this.speed,-u,g),Math.abs(o)<.01&&Math.abs(this.speed)<.18&&(this.speed=0),this.steerValue=ge(this.steerValue,a*this.preset.steerAngle,this.preset.steerRate,t);const p=re(Math.abs(this.speed)/7.5,0,1),m=this.speed>=-.05?1:-1,_=1/(1+Math.abs(this.speed)*.025),y=re(d/8.5,.55,1.15);this.heading+=this.steerValue*p*_*y*2.55*m*t,this.getForwardVector(this.tmpForward);const x=re(this.position.x+this.tmpForward.x*this.speed*t,-_n+28,_n-28),T=re(this.position.z+this.tmpForward.z*this.speed*t,-_n+28,_n-28),A=this.terrain.getHeight(x,T);A>nn-.85?(this.position.x=x,this.position.z=T,this.position.y=ge(this.position.y,Math.max(nn-.2,A),18,t)):this.speed*=.4,this.speedKmh=Math.abs(this.speed)*3.6,this.visual.root.position.copy(this.position),this.tmpAlignQuat.setFromUnitVectors(this.tmpUp,this.terrainNormal),this.tmpYawQuat.setFromAxisAngle(this.tmpUp,this.heading),this.tmpTargetQuat.copy(this.tmpAlignQuat).multiply(this.tmpYawQuat),this.visual.root.quaternion.slerp(this.tmpTargetQuat,1-Math.exp(-10*t));const E=-this.steerValue*p*this.preset.bodyRollFactor,C=(o>0?-1:o<0?1:0)*this.preset.bodyPitchFactor*(l?1.4:1);this.bodyRoll=ge(this.bodyRoll,E,this.preset.suspensionStiffness*.55,t),this.bodyPitch=ge(this.bodyPitch,C,this.preset.suspensionStiffness*.55,t);const S=(this.surface==="laterite"||this.surface==="grass")&&this.speedKmh>6?Math.sin(e*18+this.position.x*2)*.032*re(this.speedKmh/45,0,1):0;this.visual.bodyPivot.position.y=S+Math.sin(e*2.5)*.008,this.visual.bodyPivot.rotation.z=this.bodyRoll,this.visual.bodyPivot.rotation.x=this.bodyPitch,this.visual.tailLightMat.emissiveIntensity=o<0||l?3.2:1.25,this.wheelSpin-=this.speed/this.preset.wheelRadius*t;for(const tt of this.visual.wheels)tt.rotation.x=this.wheelSpin;for(const tt of this.visual.steerPivots)tt.rotation.y=this.steerValue*.72;if(this.visual.riderRig){const tt=this.visual.riderRig;tt.mixer.update(t),tt.headBone.rotation.y=ge(tt.headBone.rotation.y,this.steerValue*.55,8,t),tt.spineBone.rotation.z=ge(tt.spineBone.rotation.z,this.steerValue*p*.22,8,t),tt.shoulderL.rotation.x=ge(tt.shoulderL.rotation.x,-this.steerValue*.18,8,t),tt.shoulderR.rotation.x=ge(tt.shoulderR.rotation.x,this.steerValue*.18,8,t)}const M=n.consumeMouse();Math.abs(M.yaw)>1e-4?this.camYawOffset-=M.yaw:Math.abs(this.speed)>1.8&&(this.camYawOffset=ge(this.camYawOffset,0,1.8,t)),this.camPitch=re(this.camPitch+M.pitch,.06,.72),this.camZoom=re(this.camZoom+M.wheel*.1,.72,1.45);const R=this.heading+this.camYawOffset,L=this.cameraMode===1?.68:this.cameraMode===2?1.18:1,N=this.cameraMode===1?.86:this.cameraMode===2?.62:1,X=this.preset.cameraDistance*this.camZoom*L,q=this.speedKmh>18?Math.sin(e*22)*.018*re(this.speedKmh/80,0,1):0,z=new P(this.position.x+Math.sin(R)*X*Math.cos(this.camPitch),this.position.y+this.preset.cameraHeight*this.camZoom*N+Math.sin(this.camPitch)*X*.55+q,this.position.z+Math.cos(R)*X*Math.cos(this.camPitch)),K=this.terrain.getHeight(z.x,z.z)+1.4;z.y<K&&(z.y=K);const G=new P(this.position.x-Math.sin(this.heading)*3.8,this.position.y+this.preset.cameraLookHeight,this.position.z-Math.cos(this.heading)*3.8);this.camInitialized?(this.camPos.x=ge(this.camPos.x,z.x,7.5,t),this.camPos.y=ge(this.camPos.y,z.y,7.5,t),this.camPos.z=ge(this.camPos.z,z.z,7.5,t),this.camLook.x=ge(this.camLook.x,G.x,10,t),this.camLook.y=ge(this.camLook.y,G.y,10,t),this.camLook.z=ge(this.camLook.z,G.z,10,t)):(this.camPos.copy(z),this.camLook.copy(G),this.camInitialized=!0),i.position.copy(this.camPos),i.lookAt(this.camLook);const Q=ve(56,66,re((this.speedKmh-20)/95,0,1));return Math.abs(i.fov-Q)>.1&&(i.fov=ge(i.fov,Q,4.5,t),i.updateProjectionMatrix()),{isTurbo:c}}}class Av{constructor(t,e,n){this.canvas=t,this.terrain=e,this.roads=n,this.ctx=t.getContext("2d"),this.northEl=document.getElementById("minimap-north"),this.activeWaypoint=qe.find(i=>i.id==="market_village")??qe[0],this.terrainCanvas=this.prerenderWorldMap(360)}ctx;terrainCanvas;northEl;activeWaypoint;cycleWaypoint(){const t=qe.findIndex(e=>e.id===this.activeWaypoint.id);return this.activeWaypoint=qe[(t+1)%qe.length],this.activeWaypoint}setWaypointById(t){const e=qe.find(n=>n.id===t);e&&(this.activeWaypoint=e)}prerenderWorldMap(t){const e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),i=n.createImageData(t,t);for(let o=0;o<t;o++)for(let a=0;a<t;a++){const l=a/t*tn-_n,c=o/t*tn-_n,h=this.terrain.getHeight(l,c),u=(o*t+a)*4;let f=56,d=94,g=46;if(h<nn+.35)f=28,d=94,g=114;else if(l>165||h<2.2)f=202,d=180,g=132;else if(this.terrain.getTeaZoneWeight(l,c)>.25)f=46,d=116,g=48;else if(h>28){const v=Math.min(40,(h-28)*1.1);f=58+v,d=86+v,g=54+v}else c>105&&l>-45&&l<130&&(f=118,d=104,g=76);i.data[u]=f,i.data[u+1]=d,i.data[u+2]=g,i.data[u+3]=255}n.putImageData(i,0,0);const s=(o,a)=>({x:(o+_n)/tn*t,y:(a+_n)/tn*t});for(const o of this.roads.roads)n.beginPath(),o.points.forEach((a,l)=>{const c=s(a.x,a.z);l===0?n.moveTo(c.x,c.y):n.lineTo(c.x,c.y)}),n.lineCap="round",n.lineJoin="round",n.strokeStyle=o.def.kind==="laterite"?"#d9b583":"#e5e7eb",n.lineWidth=o.def.kind==="laterite"?2.8:3.6,n.stroke();return e}render(t,e,n,i,s){const o=this.canvas.width,a=this.canvas.height,l=o/2,c=a/2,h=o/2-2,u=1.65,f=this.terrainCanvas.width/tn*u,d=this.ctx;d.clearRect(0,0,o,a),d.save(),d.beginPath(),d.arc(l,c,h,0,Math.PI*2),d.clip(),d.fillStyle="#184452",d.fillRect(0,0,o,a),d.translate(l,c),d.rotate(n);const g=(t+_n)/tn*this.terrainCanvas.width,v=(e+_n)/tn*this.terrainCanvas.height;d.drawImage(this.terrainCanvas,-g*u,-v*u,this.terrainCanvas.width*u,this.terrainCanvas.height*u);const p=(_,y)=>({x:(_-t)*f,y:(y-e)*f}),m=p(this.activeWaypoint.x,this.activeWaypoint.z);d.beginPath(),d.setLineDash([5,4]),d.moveTo(0,0),d.lineTo(m.x,m.y),d.strokeStyle="#fbbf24",d.lineWidth=2.6,d.stroke(),d.setLineDash([]);for(const _ of s){if(_.state==="respawn")continue;const y=p(_.x,_.z);y.x*y.x+y.y*y.y>h*h||(d.fillStyle=_.species==="boar"?"#fb923c":"#fde047",d.beginPath(),d.arc(y.x,y.y,2.2,0,Math.PI*2),d.fill())}for(const _ of i){const y=p(_.x,_.z);d.fillStyle="#38bdf8",d.strokeStyle="#082f49",d.lineWidth=1.5,d.beginPath(),d.arc(y.x,y.y,4.4,0,Math.PI*2),d.fill(),d.stroke()}for(const _ of qe){const y=p(_.x,_.z);d.save(),d.translate(y.x,y.y),d.rotate(-n),_.type==="camp"?(d.fillStyle="#f59e0b",d.beginPath(),d.moveTo(0,-5.5),d.lineTo(5.5,4.5),d.lineTo(-5.5,4.5),d.closePath(),d.fill(),d.strokeStyle="#111",d.lineWidth=1,d.stroke()):_.type==="market"?(d.fillStyle="#22c55e",d.beginPath(),d.arc(0,0,5.2,0,Math.PI*2),d.fill(),d.strokeStyle="#052e16",d.lineWidth=1.2,d.stroke()):_.type==="garage"&&(d.fillStyle="#ef4444",d.fillRect(-4.6,-4.6,9.2,9.2),d.strokeStyle="#fff",d.lineWidth=1.1,d.strokeRect(-4.6,-4.6,9.2,9.2)),d.restore()}if(d.restore(),d.save(),d.translate(l,c),d.fillStyle="#ffffff",d.strokeStyle="#111827",d.lineWidth=1.6,d.beginPath(),d.moveTo(0,-8),d.lineTo(6,7),d.lineTo(0,3.8),d.lineTo(-6,7),d.closePath(),d.fill(),d.stroke(),d.restore(),this.northEl){const _=n-Math.PI/2,y=h-2;this.northEl.style.left=`${l+Math.cos(_)*y}px`,this.northEl.style.top=`${c+Math.sin(_)*y}px`}}}const Cv={0:{name:"Hunting Rifle",sub:"F / Click to Fire"},1:{name:"Camp Supplies",sub:"F to Pitch Tent & Fire"},2:{name:"Kerala Rations",sub:"F to Eat (+Food/HP)"},3:{name:"Cargo Manifest",sub:"View Meat Loot & Sell"}};class Rv{constructor(t,e,n,i,s,o,a){this.bus=t,this.economy=e,this.dayNight=n,this.graphics=i,this.network=s,this.minimap=o,this.cb=a,this.speedoCtx=this.speedoCanvas.getContext("2d"),this.bus.on("notify",l=>{l&&this.pushNotification(l)}),this.graphicsPill.addEventListener("click",()=>this.openSettingsModal()),document.getElementById("hud-mp-badge")?.addEventListener("click",()=>this.openMultiplayerModal()),document.getElementById("shop-banner")?.addEventListener("click",()=>this.openGarageModal()),document.getElementById("minimap-wrap")?.addEventListener("click",()=>this.openMapModal()),this.modalBackdrop.addEventListener("click",l=>{l.target===this.modalBackdrop&&this.closeModal()}),document.querySelectorAll(".wheel-icon").forEach(l=>{l.addEventListener("click",()=>{const c=Number(l.dataset.slot);this.setEquipSlot(c),this.cb.onSelectSlot(c)})}),this.setEquipSlot(0),this.updateGraphicsPill()}currencyEl=document.getElementById("hud-currency");foodPctEl=document.getElementById("hud-food-pct");timeTextEl=document.getElementById("hud-time-text");mpTextEl=document.getElementById("hud-mp-text");graphicsPill=document.getElementById("graphics-pill");speedValueEl=document.getElementById("speed-value");vehicleLabelEl=document.getElementById("vehicle-label");biomeChipEl=document.getElementById("biome-chip");barHealth=document.getElementById("bar-health");barArmor=document.getElementById("bar-armor");barStamina=document.getElementById("bar-stamina");notifWrap=document.getElementById("notifications");contextPrompt=document.getElementById("context-prompt");toolNameEl=document.getElementById("tool-name");toolSubEl=document.getElementById("tool-sub");shopBannerText=document.getElementById("shop-banner-text");crosshairEl=document.getElementById("crosshair");modalBackdrop=document.getElementById("modal-backdrop");modalPanel=document.getElementById("modal-panel");speedoCanvas=document.getElementById("speedo-canvas");speedoCtx;activeSlot=0;isModalOpen=!1;setEquipSlot(t){this.activeSlot=t;for(let n=0;n<4;n++)document.getElementById(`wedge-${n}`)?.classList.toggle("active",n===t);const e=Cv[t];this.toolNameEl.textContent=t===2?`Rations (${this.economy.rationsCount})`:t===3?`Cargo (${this.economy.meatCount}/${this.economy.getCargoCapacity()})`:e.name,this.toolSubEl.textContent=e.sub,this.crosshairEl.classList.toggle("hidden",t!==0||this.isModalOpen)}cycleEquipSlot(){const t=(this.activeSlot+1)%4;return this.setEquipSlot(t),t}updateGraphicsPill(){const t=this.graphics.getPreset();this.graphicsPill.textContent=`GRAPHICS: ${t.label} PRESET | ${t.targetFps} FPS`}setContextPrompt(t){t?(this.contextPrompt.textContent=t,this.contextPrompt.classList.remove("hidden")):this.contextPrompt.classList.add("hidden")}pushNotification(t){const e={camp:"▲",boar:"🐗",market:"🛒",garage:"🚗",info:"✦",coin:"₹",mp:"📶"},n=document.createElement("div");for(n.className="toast",n.innerHTML=`
      <div class="toast-icon">${e[t.icon]}</div>
      <div>
        <div class="toast-title">${t.title}</div>
        <div class="toast-sub">${t.subtitle}</div>
      </div>
    `,this.notifWrap.appendChild(n);this.notifWrap.children.length>3;)this.notifWrap.removeChild(this.notifWrap.firstChild);const i=(t.duration??4.2)*1e3;window.setTimeout(()=>{n.style.opacity="0",n.style.transition="opacity 0.35s ease",window.setTimeout(()=>n.remove(),360)},i)}update(t,e,n){this.currencyEl.textContent=`₹${this.economy.currency.toLocaleString("en-IN")}`,this.foodPctEl.textContent=`${Math.round(this.economy.food)}%`,this.timeTextEl.textContent=`${this.dayNight.getFormattedTime()} (${this.dayNight.getPhase()})`;const i=this.network.mode==="ws"?"LAN":"Wi-Fi";this.mpTextEl.textContent=`MULTIPLAYER (${i}: ${this.network.getPlayerCount()}/${this.network.maxPlayers} Players connected)`,this.barHealth.style.width=`${this.economy.health}%`,this.barArmor.style.width=`${this.economy.armor}%`,this.barStamina.style.width=`${this.economy.stamina}%`,this.speedValueEl.textContent=`${Math.round(t)}`,this.vehicleLabelEl.textContent=this.economy.getActiveVehicle().shortLabel,this.biomeChipEl.textContent=`${n.label} • ${n.subtitle}`,this.shopBannerText.textContent=this.economy.getNextLockedVehicleHint(),this.activeSlot===2?this.toolNameEl.textContent=`Rations (${this.economy.rationsCount})`:this.activeSlot===3&&(this.toolNameEl.textContent=`Cargo (${this.economy.meatCount}/${this.economy.getCargoCapacity()})`),this.drawSpeedometer(t,e)}drawSpeedometer(t,e){const n=this.speedoCtx,i=this.speedoCanvas.width,s=this.speedoCanvas.height,o=i/2,a=s/2,l=i/2-9;n.clearRect(0,0,i,s),n.beginPath(),n.arc(o,a,l+6,0,Math.PI*2),n.fillStyle="rgba(12, 16, 14, 0.7)",n.fill(),n.strokeStyle="rgba(255, 255, 255, 0.22)",n.lineWidth=1.5,n.stroke();const c=Math.PI*.75,h=Math.PI*1.5,u=Math.min(1,t/Math.max(40,e));n.beginPath(),n.arc(o,a,l,c,c+h),n.strokeStyle="rgba(255, 255, 255, 0.2)",n.lineWidth=6,n.lineCap="round",n.stroke(),n.beginPath(),n.arc(o,a,l,c+h*.82,c+h),n.strokeStyle="rgba(239, 68, 68, 0.75)",n.lineWidth=6,n.stroke(),u>.01&&(n.beginPath(),n.arc(o,a,l,c,c+h*u),n.strokeStyle=u>.82?"#ef4444":"#f8fafc",n.lineWidth=6,n.lineCap="round",n.stroke()),n.fillStyle="rgba(241, 245, 249, 0.75)",n.font="bold 9px Rajdhani, sans-serif",n.textAlign="center",n.textBaseline="middle";for(let f=0;f<=8;f++){const d=c+f/8*h;n.fillText(String(f),o+Math.cos(d)*(l-12),a+Math.sin(d)*(l-12))}}openModal(t){this.isModalOpen=!0,this.modalPanel.innerHTML=t,this.modalBackdrop.classList.remove("hidden"),this.crosshairEl.classList.add("hidden"),this.cb.onModalToggle(!0),this.modalPanel.querySelector(".modal-close")?.addEventListener("click",()=>this.closeModal())}closeModal(){this.isModalOpen=!1,this.modalBackdrop.classList.add("hidden"),this.crosshairEl.classList.toggle("hidden",this.activeSlot!==0),this.cb.onModalToggle(!1)}openGarageModal(){const t=Cs.map(e=>{const n=this.economy.unlockedVehicles.has(e.id),i=this.economy.activeVehicleId===e.id,s=this.economy.currency>=e.price,o=i?"EQUIPPED":n?"DRIVE":`BUY ₹${e.price.toLocaleString("en-IN")}`,a=i?"btn-sm success":n?"btn-sm secondary":"btn-sm";return`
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
    `),document.getElementById("btn-camp-cook")?.addEventListener("click",()=>{this.cb.onCookMeat(),this.openCampModal(t)}),document.getElementById("btn-camp-rest")?.addEventListener("click",()=>{this.cb.onRestAtCamp(),this.closeModal()}),this.modalPanel.querySelectorAll("[data-hr]").forEach(e=>{e.addEventListener("click",()=>{this.cb.onAdvanceTime(Number(e.dataset.hr)),this.openCampModal(t)})})}openSettingsModal(){const t=this.graphics.currentTier,e=this.graphics.getPreset(),n=xr.map(i=>`<button class="btn-sm ${i===t?"success":"secondary"}" data-tier="${i}">${Ea[i].label}</button>`).join("");this.openModal(`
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
    `),this.modalPanel.querySelectorAll("[data-wp]").forEach(e=>{e.addEventListener("click",()=>{this.cb.onSelectWaypoint(e.dataset.wp),this.openMapModal()})}),this.modalPanel.querySelectorAll("[data-tp]").forEach(e=>{e.addEventListener("click",()=>{this.cb.onTeleportToLandmark(e.dataset.tp),this.closeModal()})})}}class Pv{constructor(t){this.canvas=t,this.setLoadingProgress(15,"Initializing WebGL2 renderer…"),this.renderer=new N0({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=Aa,this.renderer.toneMappingExposure=1.1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Tc,this.scene=new th,this.camera=new Ge(56,window.innerWidth/window.innerHeight,.25,860),this.input=new z0(t),this.economy=new lv(this.bus),this.textures=X0(),this.setLoadingProgress(30,"Sculpting Western Ghats & Arabian coastline…"),this.roads=new vv,this.terrain=new _v(this.roads),this.scene.add(this.terrain.mesh),this.roads.buildMeshes((s,o)=>this.terrain.getHeight(s,o),this.textures),this.scene.add(this.roads.group),this.water=new xv(this.terrain),this.scene.add(this.water.group),this.setLoadingProgress(55,"Planting Munnar tea terraces & coconut palms…"),this.vegetation=new wv(this.terrain,this.roads,this.textures),this.scene.add(this.vegetation.group),this.landmarks=new Ev(this.terrain,this.textures),this.scene.add(this.landmarks.group),this.setLoadingProgress(75,"Spawning wildlife, vehicles & golden-hour sky…"),this.dayNight=new $0(this.scene,this.renderer),this.graphics=new ov(this.renderer,this.scene,this.camera,this.dayNight,()=>{this.hud?.updateGraphicsPill()}),this.graphics.registerTextures(Object.values(this.textures)),this.graphics.registerFoliageScaler(s=>this.vegetation.applyDensity(s)),this.graphics.registerWaterReflectScaler(s=>this.water.setReflectionsEnabled(s)),this.camping=new cv(this.landmarks,this.bus),this.wildlife=new dv(this.terrain),this.scene.add(this.wildlife.group),this.network=new pv(this.scene,this.textures,this.bus),this.network.onRemoteCamp=(s,o)=>this.camping.deployPortableCamp(s,o,!0),this.network.onRemoteTime=s=>this.dayNight.setTime(s);const e=this.saveMgr.load();e&&(typeof e.currency=="number"&&(this.economy.currency=e.currency),Array.isArray(e.unlockedVehicles)&&e.unlockedVehicles.forEach(s=>this.economy.unlockedVehicles.add(s)),e.activeVehicleId&&(this.economy.activeVehicleId=e.activeVehicleId),typeof e.meatCount=="number"&&(this.economy.meatCount=e.meatCount),typeof e.rationsCount=="number"&&(this.economy.rationsCount=e.rationsCount),typeof e.food=="number"&&(this.economy.food=e.food),typeof e.health=="number"&&(this.economy.health=e.health),e.quality&&this.graphics.setTier(e.quality));const n=Hr(this.economy.activeVehicleId);this.vehicle=new Tv(this.scene,this.terrain,this.textures,n,Io.x,Io.z,Io.heading),this.dayNight.registerNightLightListener(s=>{this.landmarks.updateNightLights(s),this.vehicle.updateHeadlights(s)}),this.volumetricLights=new gv,this.scene.add(this.volumetricLights.group);const i=qe.filter(s=>s.type==="camp").map(s=>[s.x,this.terrain.getHeight(s.x,s.z),s.z]);this.particles=new mv(this.textures,i),this.scene.add(this.particles.group),this.graphics.registerParticleScaler(s=>this.particles.setDensity(s)),this.setLoadingProgress(92,"Setting up radar minimap & HUD…"),this.minimap=new Av(document.getElementById("minimap-canvas"),this.terrain,this.roads),this.hud=new Rv(this.bus,this.economy,this.dayNight,this.graphics,this.network,this.minimap,{onSelectVehicle:s=>{const o=this.economy.buyOrSelectVehicle(s);o.ok?(this.vehicle.setPreset(this.economy.getActiveVehicle()),this.vehicle.updateHeadlights(this.dayNight.nightFactor),this.audio.playCoin(),this.saveProgress(!1)):this.bus.emit("notify",{title:"Garage",subtitle:o.message,icon:"garage"})},onSelectQuality:s=>{const o=this.graphics.setTier(s);this.bus.emit("notify",{title:`Graphics: ${o.label} (${o.targetFps} FPS)`,subtitle:`Draw ${o.drawDistance}m • Foliage ${Math.round(o.foliageDensity*100)}%`,icon:"info",duration:3}),this.saveProgress(!1)},onAdvanceTime:s=>{this.dayNight.setTime(s),this.network.sendTimeSync(s),this.audio.playCampChime(),this.bus.emit("notify",{title:`Time Advanced to ${this.dayNight.getFormattedTime()}`,subtitle:`Phase: ${this.dayNight.getPhase()}`,icon:"camp",duration:2.8})},onSaveGame:()=>this.saveProgress(!0),onSellMeat:()=>{this.economy.sellAllMeat().sold>0&&this.audio.playCoin(),this.saveProgress(!1)},onBuyMeal:()=>{this.economy.buyMeal()&&this.audio.playCoin()},onCookMeat:()=>{this.economy.cookAtCampfire()&&this.audio.playCampChime()},onRestAtCamp:()=>{this.economy.health=100,this.economy.stamina=100,this.economy.armor=Math.min(100,this.economy.armor+25),this.economy.food=Math.max(this.economy.food,80),this.audio.playCampChime(),this.saveProgress(!0)},onToggleMute:()=>{const s=!this.audio.isMuted();return this.audio.setMuted(s),s},onSelectWaypoint:s=>this.minimap.setWaypointById(s),onTeleportToLandmark:s=>{const o=qe.find(a=>a.id===s);o&&(this.vehicle.teleport(o.x,o.z,0),this.bus.emit("notify",{title:`Arrived at ${o.name}`,subtitle:o.description,icon:o.type==="camp"?"camp":o.type==="market"?"market":"garage"}))},onModalToggle:s=>{this.input.enabled=!s&&this.started},onSelectSlot:s=>{s===3&&this.hud.openMarketModal()}}),this.bindControls(),this.setupTouchControls(),window.addEventListener("resize",this.handleResize),this.dayNight.update(0,0,this.vehicle.position),this.vehicle.update(.016,0,this.input,this.camera,!0),this.wildlife.update(.016,this.vehicle.position.x,this.vehicle.position.z,0),this.graphics.render(),this.setLoadingProgress(100,"Welcome to Kerala!"),window.setTimeout(()=>{document.getElementById("loading-screen")?.classList.add("hidden"),document.getElementById("start-overlay")?.classList.remove("hidden")},350),document.getElementById("btn-start-game")?.addEventListener("click",()=>{this.started=!0,this.input.enabled=!0,this.audio.unlock(),document.getElementById("start-overlay")?.classList.add("hidden"),this.showWelcomeNotifications()}),this.lastFrameTime=performance.now(),requestAnimationFrame(this.loop)}renderer;scene;camera;bus=new O0;input;audio=new H0;saveMgr=new av;economy;textures;dayNight;graphics;roads;terrain;water;vegetation;landmarks;camping;wildlife;network;vehicle;minimap;hud;lastFrameTime=0;elapsed=0;accumFpsTime=0;autoSaveTimer=30;announcedCampId=null;announcedWildlife=!1;particles;volumetricLights;started=!1;setLoadingProgress(t,e){const n=document.getElementById("loading-bar-fill"),i=document.getElementById("loading-status");n&&(n.style.width=`${t}%`),i&&(i.textContent=e)}showWelcomeNotifications(){this.bus.emit("notify",{title:"CAMPING SPOT REACHED - HUNT & RESTOCK",subtitle:"Hilltop Ridge Camp on your right • Market & Garage South (follow yellow GPS).",icon:"camp",duration:6}),window.setTimeout(()=>{this.bus.emit("notify",{title:"Wild boar & deer spotted ahead",subtitle:"Aim & press F / Click to hunt, then sell meat at Village Market for ₹!",icon:"boar",duration:6.5})},800)}bindControls(){this.input.onKey("Tab",()=>{this.hud.isModalOpen||this.hud.cycleEquipSlot()}),this.input.onKey("Digit1",()=>this.hud.setEquipSlot(0)),this.input.onKey("Digit2",()=>this.hud.setEquipSlot(1)),this.input.onKey("Digit3",()=>this.hud.setEquipSlot(2)),this.input.onKey("Digit4",()=>this.hud.setEquipSlot(3)),this.input.onKey("KeyF",()=>this.useActiveEquipment()),this.input.onKey("KeyE",()=>this.interactNearby()),this.input.onKey("KeyG",()=>this.hud.isModalOpen?this.hud.closeModal():this.hud.openGarageModal()),this.input.onKey("KeyM",()=>this.hud.isModalOpen?this.hud.closeModal():this.hud.openMapModal()),this.input.onKey("KeyP",()=>{const t=this.graphics.cycleTier();this.hud.updateGraphicsPill(),this.bus.emit("notify",{title:`Graphics: ${t.label} Preset (${t.targetFps} FPS)`,subtitle:`Draw ${t.drawDistance}m • Bloom ${t.postProcessing?"On":"Off"}`,icon:"info",duration:2.5})}),this.input.onKey("KeyT",()=>{const t=this.dayNight.cyclePresetTime();this.network.sendTimeSync(this.dayNight.timeOfDay),this.bus.emit("notify",{title:`Time: ${t}`,subtitle:"Lighting & headlights updated.",icon:"camp",duration:2.5})}),this.input.onKey("KeyH",()=>this.audio.playHorn(this.vehicle.preset.archetype)),this.input.onKey("KeyC",()=>{const t=this.vehicle.cycleCameraMode();this.bus.emit("notify",{title:`Camera: ${t}`,subtitle:"Press C to cycle Chase / Close / Cinematic Low.",icon:"info",duration:2.2})}),this.input.onKey("Escape",()=>{this.hud.isModalOpen&&this.hud.closeModal()}),this.input.onPrimaryClick=()=>{this.started&&!this.hud.isModalOpen&&this.hud.activeSlot===0&&this.useActiveEquipment()}}setupTouchControls(){if(!window.matchMedia?.("(pointer: coarse)").matches)return;const e=document.getElementById("touch-controls");e?.classList.remove("hidden"),e?.querySelectorAll("[data-key]").forEach(n=>{const i=n.dataset.key;n.addEventListener("touchstart",s=>{s.preventDefault(),this.audio.unlock(),this.input.setVirtualKey(i,!0)}),n.addEventListener("touchend",s=>{s.preventDefault(),this.input.setVirtualKey(i,!1)})}),e?.querySelectorAll("[data-action]").forEach(n=>{const i=n.dataset.action;n.addEventListener("touchstart",s=>{s.preventDefault(),this.audio.unlock(),i==="interact"&&this.interactNearby(),i==="fire"&&this.useActiveEquipment()})})}useActiveEquipment(){if(!this.started||this.hud.isModalOpen)return;const t=this.hud.activeSlot;if(t===0){this.audio.playRifleShot();const e=new P;this.camera.getWorldDirection(e);const n=this.wildlife.fireShot(this.camera.position,e);if(n.killed&&n.animal){const i=n.animal.species==="boar"?"Wild Boar":"Spotted Deer";this.economy.addLoot(n.animal.lootUnits,i)}else n.hit&&n.animal&&this.bus.emit("notify",{title:"Boar Hit! One more shot!",subtitle:"Wild boars take 2 shots — track it before it escapes!",icon:"boar",duration:2.8})}else if(t===1){const e=this.vehicle.getForwardVector(),n=this.vehicle.position.x+e.z*4.5,i=this.vehicle.position.z-e.x*4.5,s=this.camping.deployPortableCamp(n,i);this.network.sendCampPlaced(s.x,s.z),this.audio.playCampChime()}else t===2?this.economy.eatRation()&&this.audio.playCampChime():t===3&&this.hud.openMarketModal()}interactNearby(){if(!this.started||this.hud.isModalOpen)return;const{x:t,z:e}=this.vehicle.position,n=this.camping.getNearbyCamp(t,e,5);if(n){this.hud.openCampModal(n.name);return}const i=this.camping.getNearbyLandmark(t,e);if(i?.type==="market"){this.hud.openMarketModal();return}if(i?.type==="garage"){this.hud.openGarageModal();return}this.bus.emit("notify",{title:"No Landmark Right Here",subtitle:"Select Slot 2 (Camp Supplies) + F to pitch a tent anywhere, or press G for Garage!",icon:"info",duration:3.5})}saveProgress(t){this.saveMgr.save({version:1,currency:this.economy.currency,unlockedVehicles:Array.from(this.economy.unlockedVehicles),activeVehicleId:this.economy.activeVehicleId,meatCount:this.economy.meatCount,rationsCount:this.economy.rationsCount,health:this.economy.health,armor:this.economy.armor,stamina:this.economy.stamina,food:this.economy.food,timeOfDay:this.dayNight.timeOfDay,quality:this.graphics.currentTier,playerX:this.vehicle.position.x,playerZ:this.vehicle.position.z,playerHeading:this.vehicle.heading,huntsCompleted:this.economy.huntsCompleted}),t&&this.bus.emit("notify",{title:"Progress Saved",subtitle:`₹${this.economy.currency.toLocaleString("en-IN")} • ${this.economy.unlockedVehicles.size}/5 vehicles unlocked.`,icon:"camp",duration:2.8})}handleResize=()=>{const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.graphics.resize(t,e)};loop=t=>{requestAnimationFrame(this.loop);const e=(t-this.lastFrameTime)/1e3;this.lastFrameTime=t;const n=this.graphics.getPreset().targetFps;if(this.accumFpsTime+=e,n===30&&this.accumFpsTime<1/31)return;const i=Math.min(.05,Math.max(.001,n===30?this.accumFpsTime:e));this.accumFpsTime=0,this.elapsed+=i;const{isTurbo:s}=this.vehicle.update(i,this.elapsed,this.input,this.camera,this.economy.stamina>8);this.started&&!this.hud.isModalOpen&&this.economy.updateSurvival(i,s),this.dayNight.update(i,this.elapsed,this.vehicle.position),this.water.update(this.elapsed,this.dayNight.sunLight.color,this.dayNight.fog.color,this.dayNight.fog.density),this.landmarks.update(this.elapsed,this.dayNight.nightFactor),this.wildlife.update(i,this.vehicle.position.x,this.vehicle.position.z,this.vehicle.speedKmh),this.volumetricLights.update(this.elapsed,this.dayNight.getSunDirection(),this.dayNight.sunLight.color,this.dayNight.nightFactor,this.graphics.getPreset().postProcessing),this.particles.update(i,this.elapsed,this.vehicle.position,this.vehicle.getForwardVector(),this.vehicle.speedKmh,this.vehicle.surface,this.dayNight.nightFactor,this.vehicle.preset.archetype==="bus"||this.vehicle.preset.archetype==="van"),this.graphics.updatePostProcess(this.vehicle.speedKmh,s,this.dayNight.nightFactor),this.network.update(i,this.vehicle.position,this.vehicle.heading,this.vehicle.speed,this.economy.activeVehicleId);const{x:o,z:a}=this.vehicle.position,l=this.camping.getNearbyCamp(o,a,5),c=this.camping.getNearbyLandmark(o,a);if(l)this.hud.setContextPrompt(`[E] ${l.name} — Cook / Rest / Advance Time`),this.started&&this.announcedCampId!==l.id&&(this.announcedCampId=l.id);else if(c?.type==="market")this.hud.setContextPrompt("[E] Village Market — Sell Meat & Buy Sadya Meals"),this.announcedCampId=null;else if(c?.type==="garage")this.hud.setContextPrompt("[E] Malabar Garage — Unlock Vehicles (Auto / 4x4 / Van / Bus)"),this.announcedCampId=null;else{const f=this.wildlife.getNearestActiveAnimal(o,a,28);if(f&&this.hud.activeSlot===0){const d=f.animal.species==="boar"?"Wild Boar":"Spotted Deer";this.hud.setContextPrompt(`[F / Click] Hunt ${d} (${Math.round(f.dist)}m)`),this.started&&!this.announcedWildlife&&(this.announcedWildlife=!0)}else this.hud.setContextPrompt(null);this.announcedCampId=null}const h=Math.max(0,Math.min(1,(o-105)/100));this.audio.update(i,this.vehicle.speedKmh/this.vehicle.preset.maxSpeedKmh,this.vehicle.preset.engineBaseFreq,this.dayNight.nightFactor,h),this.autoSaveTimer-=i,this.autoSaveTimer<=0&&this.started&&(this.autoSaveTimer=35,this.saveProgress(!1));const u=this.terrain.getBiome(o,a);this.hud.update(this.vehicle.speedKmh,this.vehicle.preset.maxSpeedKmh,F0[u]),this.minimap.render(o,a,this.vehicle.heading,this.network.getPeers(),this.wildlife.animals),this.graphics.render()}}const yh=document.getElementById("game-canvas");if(!yh)throw new Error("Missing #game-canvas element");new Pv(yh);
