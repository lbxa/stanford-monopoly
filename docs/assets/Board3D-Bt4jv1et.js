var wo=Object.defineProperty;var Co=(e,n,t)=>n in e?wo(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var ht=(e,n,t)=>Co(e,typeof n!="symbol"?n+"":n,t);import{r as sn,j as At,P as Po,t as un,h as br,p as Lo,S as Lt,i as Do,l as Uo,a as Io,b as yo,B as Wn,I as Xn,c as No,d as Oo}from"./index-DBk2IOrX.js";import{U as kt,c as Fo,N as Xt,S as Hn,C as et,R as Bo,e as ot,w as Ze,V as Ct,l as ca,M as Dt,F as Go,a as wr,W as fa,b as Bt,d as ct,L as Qt,H as Yt,D as Ot,B as Ut,f as On,g as ye,p as Ho,h as da,i as Vo,j as ko,A as Pn,O as zo,k as Wo,m as Xo,n as qo,o as Yo,q as Ko,r as Zo,s as $o,t as Qo,u as jo,v as Jo,x as es,y as ts,z as ns,Z as is,E as as,G as Pi,I as ki,J as hi,K as Ft,P as qn,Q as rs,T as ln,X as os,Y as ss,_ as Cr,$ as ls,a0 as Pr,a1 as cs,a2 as Lr,a3 as fs,a4 as ds,a5 as us,a6 as Kt,a7 as xt,a8 as _n,a9 as En,aa as st,ab as Nn,ac as ps,ad as Tn,ae as In,af as An,ag as pn,ah as jt,ai as Fn,aj as Dr,ak as hn,al as mn,am as hs,an as zi,ao as cn,ap as Rn,aq as at,ar as ms,as as mi,at as _s,au as _i,av as Jt,aw as gs,ax as Ur,ay as vs,az as xn,aA as ze,aB as Ir,aC as yr,aD as Nr,aE as Or,aF as ti,aG as Fr,aH as Br,aI as Ss,aJ as xs,aK as Es,aL as Ms,aM as Ts,aN as As,aO as Rs,aP as bs,aQ as ua,aR as ws,aS as Jn,aT as Cs,aU as pa,aV as ha,aW as ma,aX as Ps,aY as _a,aZ as Ls,a_ as tn,a$ as Li,b0 as gn,b1 as Gr,b2 as Hr,b3 as Di,b4 as Vr,b5 as Ds,b6 as Us,b7 as Is,b8 as ys,b9 as kr,ba as Ns,bb as Os,bc as Fs,bd as gi,be as vi,bf as Si,bg as xi,bh as ga,bi as va,bj as Sa,bk as xa,bl as Ea,bm as Ma,bn as Ta,bo as Aa,bp as Ra,bq as Ui,br as ba,bs as wa,bt as Ca,bu as Pa,bv as La,bw as Da,bx as Ua,by as Ia,bz as ya,bA as Na,bB as Oa,bC as Fa,bD as Ba,bE as Ga,bF as Ha,bG as Va,bH as ka,bI as za,bJ as Wa,bK as Xa,bL as Ii,bM as qa,bN as zr,bO as Ya,bP as Wr,bQ as Bs,bR as Gs,bS as Ka,bT as Pt,bU as Hs,bV as Xr,bW as qr,bX as Yr,bY as Kr,bZ as Zr,b_ as $r,b$ as Qr,c0 as Ei,c1 as Mi,c2 as jr,c3 as ni,c4 as Bn,c5 as Vs,c6 as ks,c7 as zs,c8 as Ws,c9 as Xs,ca as qs,cb as Ys,cc as Ks,cd as Zs,ce as $s,cf as Wi,cg as Za,ch as Qs,ci as yi,cj as Gn,ck as Wt,cl as Xi,cm as Jr,cn as eo,co as js,cp as nn,cq as Js,cr as el,cs as tl,ct as to,cu as ft,cv as Ni,cw as nl,cx as Ti,cy as il,cz as no,cA as io,cB as ao,cC as $a,cD as al,cE as rl,cF as ol}from"./three-core-De5F9IlB.js";var sl=Object.defineProperty,ro=(e,n)=>sl(e,"name",{value:n,configurable:!0}),qi={Horizontal:"horizontal",Vertical:"vertical"},Qa=qi.Horizontal,ll=Object.values(qi),cl=sn.forwardRef(ro(function(n,t){const{decorative:i,orientation:r=Qa,...a}=n,o=oo(r)?r:Qa,c=o===qi.Vertical?o:void 0,h=i?{role:"none"}:{"aria-orientation":c,role:"separator"};return At.jsx(Po.div,{"data-orientation":o,...h,...a,ref:t})},"Separator"));function oo(e){return ll.includes(e)}ro(oo,"isValidOrientation");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function so(){let e=null,n=!1,t=null,i=null;function r(a,o){i=e.requestAnimationFrame(r),t(a,o)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function fl(e){const n=new WeakMap;function t(c,h){const p=c.array,A=c.usage,g=p.byteLength,x=e.createBuffer();e.bindBuffer(h,x),e.bufferData(h,p,A),c.onUploadCallback();let m;if(p instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)m=e.HALF_FLOAT;else if(p instanceof Uint16Array)c.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(p instanceof Int16Array)m=e.SHORT;else if(p instanceof Uint32Array)m=e.UNSIGNED_INT;else if(p instanceof Int32Array)m=e.INT;else if(p instanceof Int8Array)m=e.BYTE;else if(p instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:m,bytesPerElement:p.BYTES_PER_ELEMENT,version:c.version,size:g}}function i(c,h,p){const A=h.array,g=h.updateRanges;if(e.bindBuffer(p,c),g.length===0)e.bufferSubData(p,0,A);else{g.sort((m,M)=>m.start-M.start);let x=0;for(let m=1;m<g.length;m++){const M=g[x],b=g[m];b.start<=M.start+M.count+1?M.count=Math.max(M.count,b.start+b.count-M.start):(++x,g[x]=b)}g.length=x+1;for(let m=0,M=g.length;m<M;m++){const b=g[m];e.bufferSubData(p,b.start*A.BYTES_PER_ELEMENT,A,b.start,b.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(e.deleteBuffer(h.buffer),n.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const A=n.get(c);(!A||A.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const p=n.get(c);if(p===void 0)n.set(c,t(c,h));else if(p.version<c.version){if(p.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,c,h),p.version=c.version}}return{get:r,remove:a,update:o}}var dl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ul=`#ifdef USE_ALPHAHASH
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
#endif`,pl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ml=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_l=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gl=`#ifdef USE_AOMAP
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
#endif`,vl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sl=`#ifdef USE_BATCHING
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
#endif`,xl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,El=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ml=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Al=`#ifdef USE_IRIDESCENCE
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
#endif`,Rl=`#ifdef USE_BUMPMAP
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
#endif`,bl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ll=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ul=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Il=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yl=`#define PI 3.141592653589793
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
} // validated`,Nl=`vec3 transformedNormal = objectNormal;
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
#endif`,Ol=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hl="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kl=`#ifdef USE_ENVMAP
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
#endif`,zl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wl=`#ifdef USE_ENVMAP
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
#endif`,Xl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ql=`#ifdef USE_ENVMAP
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
#endif`,Yl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$l=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ql=`#ifdef USE_GRADIENTMAP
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
}`,jl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ec=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tc=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nc=`#ifdef USE_ENVMAP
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
#endif`,ic=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ac=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sc=`PhysicalMaterial material;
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
#endif`,lc=`uniform sampler2D dfgLUT;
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
}`,cc=`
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
#endif`,fc=`#if defined( RE_IndirectDiffuse )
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
#endif`,dc=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uc=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_c=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xc=`#if defined( USE_POINTS_UV )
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
#endif`,Ec=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ac=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bc=`#ifdef USE_MORPHTARGETS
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
#endif`,wc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ic=`#ifdef USE_NORMALMAP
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
#endif`,yc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Oc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zc=`float getShadowMask() {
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
}`,$c=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qc=`#ifdef USE_SKINNING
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
#endif`,jc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jc=`#ifdef USE_SKINNING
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
#endif`,ef=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,af=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rf=`#ifdef USE_TRANSMISSION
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
#endif`,of=`#ifdef USE_TRANSMISSION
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
#endif`,sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const df=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uf=`uniform sampler2D t2D;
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
}`,pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hf=`uniform float backgroundBlurriness;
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
}`,mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_f=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gf=`#include <common>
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
}`,vf=`#if DEPTH_PACKING == 3200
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
}`,Sf=`#define DISTANCE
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
}`,xf=`#define DISTANCE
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
}`,Ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tf=`uniform float scale;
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
}`,Af=`uniform vec3 diffuse;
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
}`,Rf=`#include <common>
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
}`,bf=`uniform vec3 diffuse;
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
}`,wf=`#define LAMBERT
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
}`,Cf=`#define LAMBERT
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
}`,Pf=`#define MATCAP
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
}`,Lf=`#define MATCAP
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
}`,Df=`#define NORMAL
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
}`,Uf=`#define NORMAL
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
}`,If=`#define PHONG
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
}`,yf=`#define PHONG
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
}`,Nf=`#define STANDARD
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
}`,Of=`#define STANDARD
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
}`,Ff=`#define TOON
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
}`,Bf=`#define TOON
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
}`,Gf=`uniform float size;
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
}`,Hf=`uniform vec3 diffuse;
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
}`,Vf=`#include <common>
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
}`,kf=`uniform vec3 color;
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
}`,zf=`uniform float rotation;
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
}`,Wf=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:dl,alphahash_pars_fragment:ul,alphamap_fragment:pl,alphamap_pars_fragment:hl,alphatest_fragment:ml,alphatest_pars_fragment:_l,aomap_fragment:gl,aomap_pars_fragment:vl,batching_pars_vertex:Sl,batching_vertex:xl,begin_vertex:El,beginnormal_vertex:Ml,bsdfs:Tl,iridescence_fragment:Al,bumpmap_pars_fragment:Rl,clipping_planes_fragment:bl,clipping_planes_pars_fragment:wl,clipping_planes_pars_vertex:Cl,clipping_planes_vertex:Pl,color_fragment:Ll,color_pars_fragment:Dl,color_pars_vertex:Ul,color_vertex:Il,common:yl,defaultnormal_vertex:Nl,displacementmap_pars_vertex:Ol,displacementmap_vertex:Fl,emissivemap_fragment:Bl,emissivemap_pars_fragment:Gl,colorspace_fragment:Hl,colorspace_pars_fragment:Vl,envmap_fragment:kl,envmap_common_pars_fragment:zl,envmap_pars_fragment:Wl,envmap_pars_vertex:Xl,envmap_physical_pars_fragment:nc,envmap_vertex:ql,fog_vertex:Yl,fog_pars_vertex:Kl,fog_fragment:Zl,fog_pars_fragment:$l,gradientmap_pars_fragment:Ql,lightmap_pars_fragment:jl,lights_lambert_fragment:Jl,lights_lambert_pars_fragment:ec,lights_pars_begin:tc,lights_toon_fragment:ic,lights_toon_pars_fragment:ac,lights_phong_fragment:rc,lights_phong_pars_fragment:oc,lights_physical_fragment:sc,lights_physical_pars_fragment:lc,lights_fragment_begin:cc,lights_fragment_maps:fc,lights_fragment_end:dc,lightprobes_pars_fragment:uc,logdepthbuf_fragment:pc,logdepthbuf_pars_fragment:hc,logdepthbuf_pars_vertex:mc,logdepthbuf_vertex:_c,map_fragment:gc,map_pars_fragment:vc,map_particle_fragment:Sc,map_particle_pars_fragment:xc,metalnessmap_fragment:Ec,metalnessmap_pars_fragment:Mc,morphinstance_vertex:Tc,morphcolor_vertex:Ac,morphnormal_vertex:Rc,morphtarget_pars_vertex:bc,morphtarget_vertex:wc,normal_fragment_begin:Cc,normal_fragment_maps:Pc,normal_pars_fragment:Lc,normal_pars_vertex:Dc,normal_vertex:Uc,normalmap_pars_fragment:Ic,clearcoat_normal_fragment_begin:yc,clearcoat_normal_fragment_maps:Nc,clearcoat_pars_fragment:Oc,iridescence_pars_fragment:Fc,opaque_fragment:Bc,packing:Gc,premultiplied_alpha_fragment:Hc,project_vertex:Vc,dithering_fragment:kc,dithering_pars_fragment:zc,roughnessmap_fragment:Wc,roughnessmap_pars_fragment:Xc,shadowmap_pars_fragment:qc,shadowmap_pars_vertex:Yc,shadowmap_vertex:Kc,shadowmask_pars_fragment:Zc,skinbase_vertex:$c,skinning_pars_vertex:Qc,skinning_vertex:jc,skinnormal_vertex:Jc,specularmap_fragment:ef,specularmap_pars_fragment:tf,tonemapping_fragment:nf,tonemapping_pars_fragment:af,transmission_fragment:rf,transmission_pars_fragment:of,uv_pars_fragment:sf,uv_pars_vertex:lf,uv_vertex:cf,worldpos_vertex:ff,background_vert:df,background_frag:uf,backgroundCube_vert:pf,backgroundCube_frag:hf,cube_vert:mf,cube_frag:_f,depth_vert:gf,depth_frag:vf,distance_vert:Sf,distance_frag:xf,equirect_vert:Ef,equirect_frag:Mf,linedashed_vert:Tf,linedashed_frag:Af,meshbasic_vert:Rf,meshbasic_frag:bf,meshlambert_vert:wf,meshlambert_frag:Cf,meshmatcap_vert:Pf,meshmatcap_frag:Lf,meshnormal_vert:Df,meshnormal_frag:Uf,meshphong_vert:If,meshphong_frag:yf,meshphysical_vert:Nf,meshphysical_frag:Of,meshtoon_vert:Ff,meshtoon_frag:Bf,points_vert:Gf,points_frag:Hf,shadow_vert:Vf,shadow_frag:kf,sprite_vert:zf,sprite_frag:Wf},he={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Vt={basic:{uniforms:Pt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Pt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Pt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Pt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Pt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new et(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Pt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Pt([he.points,he.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Pt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Pt([he.common,he.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Pt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Pt([he.sprite,he.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Pt([he.common,he.displacementmap,{referencePosition:{value:new ye},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Pt([he.lights,he.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Vt.physical={uniforms:Pt([Vt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Yn={r:0,b:0,g:0},Xf=new Dt,lo=new ze;lo.set(-1,0,0,0,1,0,0,0,1);function qf(e,n,t,i,r,a){const o=new et(0);let c=r===!0?0:1,h,p,A=null,g=0,x=null;function m(S){let L=S.isScene===!0?S.background:null;if(L&&L.isTexture){const E=S.backgroundBlurriness>0;L=n.get(L,E)}return L}function M(S){let L=!1;const E=m(S);E===null?f(o,c):E&&E.isColor&&(f(E,1),L=!0);const P=e.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function b(S,L){const E=m(L);E&&E.isCubeTexture?(p===void 0&&(p=new st(new tn(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Li(Vt.backgroundCube.uniforms),vertexShader:Vt.backgroundCube.vertexShader,fragmentShader:Vt.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(P,T,s){this.matrixWorld.copyPosition(s.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(p)),p.material.uniforms.envMap.value=E,p.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Xf.makeRotationFromEuler(L.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(lo),p.material.toneMapped=ct.getTransfer(E.colorSpace)!==at,(A!==E||g!==E.version||x!==e.toneMapping)&&(p.material.needsUpdate=!0,A=E,g=E.version,x=e.toneMapping),p.layers.enableAll(),S.unshift(p,p.geometry,p.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new st(new gn(2,2),new Kt({name:"BackgroundMaterial",uniforms:Li(Vt.background.uniforms),vertexShader:Vt.background.vertexShader,fragmentShader:Vt.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.toneMapped=ct.getTransfer(E.colorSpace)!==at,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(A!==E||g!==E.version||x!==e.toneMapping)&&(h.material.needsUpdate=!0,A=E,g=E.version,x=e.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function f(S,L){S.getRGB(Yn,Gr(e)),t.buffers.color.setClear(Yn.r,Yn.g,Yn.b,L,a)}function l(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,L=1){o.set(S),c=L,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,f(o,c)},render:M,addToRenderList:b,dispose:l}}function Yf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=x(null);let a=r,o=!1;function c(I,V,$,D,Q){let Y=!1;const G=g(I,D,$,V);a!==G&&(a=G,p(a.object)),Y=m(I,D,$,Q),Y&&M(I,D,$,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,E(I,V,$,D),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function h(){return e.createVertexArray()}function p(I){return e.bindVertexArray(I)}function A(I){return e.deleteVertexArray(I)}function g(I,V,$,D){const Q=D.wireframe===!0;let Y=i[V.id];Y===void 0&&(Y={},i[V.id]=Y);const G=I.isInstancedMesh===!0?I.id:0;let ee=Y[G];ee===void 0&&(ee={},Y[G]=ee);let q=ee[$.id];q===void 0&&(q={},ee[$.id]=q);let B=q[Q];return B===void 0&&(B=x(h()),q[Q]=B),B}function x(I){const V=[],$=[],D=[];for(let Q=0;Q<t;Q++)V[Q]=0,$[Q]=0,D[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:$,attributeDivisors:D,object:I,attributes:{},index:null}}function m(I,V,$,D){const Q=a.attributes,Y=V.attributes;let G=0;const ee=$.getAttributes();for(const q in ee)if(ee[q].location>=0){const J=Q[q];let ge=Y[q];if(ge===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor)),J===void 0||J.attribute!==ge||ge&&J.data!==ge.data)return!0;G++}return a.attributesNum!==G||a.index!==D}function M(I,V,$,D){const Q={},Y=V.attributes;let G=0;const ee=$.getAttributes();for(const q in ee)if(ee[q].location>=0){let J=Y[q];J===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));const ge={};ge.attribute=J,J&&J.data&&(ge.data=J.data),Q[q]=ge,G++}a.attributes=Q,a.attributesNum=G,a.index=D}function b(){const I=a.newAttributes;for(let V=0,$=I.length;V<$;V++)I[V]=0}function f(I){l(I,0)}function l(I,V){const $=a.newAttributes,D=a.enabledAttributes,Q=a.attributeDivisors;$[I]=1,D[I]===0&&(e.enableVertexAttribArray(I),D[I]=1),Q[I]!==V&&(e.vertexAttribDivisor(I,V),Q[I]=V)}function S(){const I=a.newAttributes,V=a.enabledAttributes;for(let $=0,D=V.length;$<D;$++)V[$]!==I[$]&&(e.disableVertexAttribArray($),V[$]=0)}function L(I,V,$,D,Q,Y,G){G===!0?e.vertexAttribIPointer(I,V,$,Q,Y):e.vertexAttribPointer(I,V,$,D,Q,Y)}function E(I,V,$,D){b();const Q=D.attributes,Y=$.getAttributes(),G=V.defaultAttributeValues;for(const ee in Y){const q=Y[ee];if(q.location>=0){let B=Q[ee];if(B===void 0&&(ee==="instanceMatrix"&&I.instanceMatrix&&(B=I.instanceMatrix),ee==="instanceColor"&&I.instanceColor&&(B=I.instanceColor)),B!==void 0){const J=B.normalized,ge=B.itemSize,Le=n.get(B);if(Le===void 0)continue;const W=Le.buffer,ue=Le.type,me=Le.bytesPerElement,Te=ue===e.INT||ue===e.UNSIGNED_INT||B.gpuType===kr;if(B.isInterleavedBufferAttribute){const oe=B.data,we=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,tt=B.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Re=0;Re<q.locationSize;Re++)l(q.location+Re,oe.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Re=0;Re<q.locationSize;Re++)f(q.location+Re);e.bindBuffer(e.ARRAY_BUFFER,W);for(let Re=0;Re<q.locationSize;Re++)L(q.location+Re,ge/q.locationSize,ue,J,we*me,(tt+ge/q.locationSize*Re)*me,Te)}else{if(B.isInstancedBufferAttribute){for(let oe=0;oe<q.locationSize;oe++)l(q.location+oe,B.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let oe=0;oe<q.locationSize;oe++)f(q.location+oe);e.bindBuffer(e.ARRAY_BUFFER,W);for(let oe=0;oe<q.locationSize;oe++)L(q.location+oe,ge/q.locationSize,ue,J,ge*me,ge/q.locationSize*oe*me,Te)}}else if(G!==void 0){const J=G[ee];if(J!==void 0)switch(J.length){case 2:e.vertexAttrib2fv(q.location,J);break;case 3:e.vertexAttrib3fv(q.location,J);break;case 4:e.vertexAttrib4fv(q.location,J);break;default:e.vertexAttrib1fv(q.location,J)}}}}S()}function P(){k();for(const I in i){const V=i[I];for(const $ in V){const D=V[$];for(const Q in D){const Y=D[Q];for(const G in Y)A(Y[G].object),delete Y[G];delete D[Q]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;const V=i[I.id];for(const $ in V){const D=V[$];for(const Q in D){const Y=D[Q];for(const G in Y)A(Y[G].object),delete Y[G];delete D[Q]}}delete i[I.id]}function s(I){for(const V in i){const $=i[V];for(const D in $){const Q=$[D];if(Q[I.id]===void 0)continue;const Y=Q[I.id];for(const G in Y)A(Y[G].object),delete Y[G];delete Q[I.id]}}}function v(I){for(const V in i){const $=i[V],D=I.isInstancedMesh===!0?I.id:0,Q=$[D];if(Q!==void 0){for(const Y in Q){const G=Q[Y];for(const ee in G)A(G[ee].object),delete G[ee];delete Q[Y]}delete $[D],Object.keys($).length===0&&delete i[V]}}}function k(){U(),o=!0,a!==r&&(a=r,p(a.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:k,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:s,initAttributes:b,enableAttribute:f,disableUnusedAttributes:S}}function Kf(e,n,t){let i;function r(h){i=h}function a(h,p){e.drawArrays(i,h,p),t.update(p,i,1)}function o(h,p,A){A!==0&&(e.drawArraysInstanced(i,h,p,A),t.update(p,i,A))}function c(h,p,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,p,0,A);let x=0;for(let m=0;m<A;m++)x+=p[m];t.update(x,i,1)}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=c}function Zf(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const s=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(s){return!(s!==Jt&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(s){const v=s===Yt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(s!==kt&&s!==jt&&!v&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function h(s){if(s==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";s="mediump"}return s==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const A=h(p);A!==p&&(Ze("WebGLRenderer:",p,"not supported, using",A,"instead."),p=A);const g=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),x=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),l=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),L=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:c,precision:p,logarithmicDepthBuffer:x,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:M,maxTextureSize:b,maxCubemapSize:f,maxAttributes:l,maxVertexUniforms:S,maxVaryings:L,maxFragmentUniforms:E,maxSamples:P,samples:T}}function $f(e){const n=this;let t=null,i=0,r=!1,a=!1;const o=new Ir,c=new ze,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const m=g.length!==0||x||i!==0||r;return r=x,i=g.length,m},this.beginShadows=function(){a=!0,A(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,x){t=A(g,x,0)},this.setState=function(g,x,m){const M=g.clippingPlanes,b=g.clipIntersection,f=g.clipShadows,l=e.get(g);if(!r||M===null||M.length===0||a&&!f)a?A(null):p();else{const S=a?0:i,L=S*4;let E=l.clippingState||null;h.value=E,E=A(M,x,L,m);for(let P=0;P!==L;++P)E[P]=t[P];l.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function A(g,x,m,M){const b=g!==null?g.length:0;let f=null;if(b!==0){if(f=h.value,M!==!0||f===null){const l=m+b*4,S=x.matrixWorldInverse;c.getNormalMatrix(S),(f===null||f.length<l)&&(f=new Float32Array(l));for(let L=0,E=m;L!==b;++L,E+=4)o.copy(g[L]).applyMatrix4(S,c),o.normal.toArray(f,E),f[E+3]=o.constant}h.value=f,h.needsUpdate=!0}return n.numPlanes=b,n.numIntersection=0,f}}class Yi extends Bt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new Hr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tn(5,5,5),a=new Kt({name:"CubemapFromEquirect",uniforms:Li(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ut,blending:Tn});a.uniforms.tEquirect.value=t;const o=new st(r,a),c=t.minFilter;return t.minFilter===Qt&&(t.minFilter=Ft),new Di(1,10,this).update(n,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){const a=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,r);n.setRenderTarget(a)}}const ja=256,Qf=3,jf=20,co=256,fo=16,Jf=3,ed=new ye,td=new et;class ii{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Di(1,10,null),this._boxMesh=new st(new tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,a={}){const{size:o=256,position:c=ed}=a,h=this._renderer;this._setSize(o);const p=this._allocateTarget(),A=this._getSourceTarget(!0);t>0&&(A.texture.mipmapsAutoUpdate=!1);const g=h.autoClear,x=h.autoClearColor,m=h.autoClearDepth,M=h.autoClearStencil,b=n.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,b===null&&(n.background=h.getClearColor(td));const f=new Di(i,r,A);return f.position.copy(c),f.update(h,n),h.autoClear=g,h.autoClearColor=x,h.autoClearDepth=m,h.autoClearStencil=M,n.background=b,t>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=er(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(ja,Vs(n))}_fromTexture(n,t){n.mapping===ni||n.mapping===Bn?this._setSize(n.image.length===0?ja:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Ja(n,!1,!1),i=Math.log2(n)-Qf;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ja(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=n,a.activeMipmapLevel=t;const o=n.width>>t;n.viewport.set(0,0,o,o),a.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===ni||n.mapping===Bn?(this._cubemapMaterial===null&&(this._cubemapMaterial=tr()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=er()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=nd(),this._integrationMaterial=id());const t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/fo);for(let o=0;o<=i;o++){const c=ii.lodToRoughness(o,i);if(o>i-Jf)a.roughness.value=c,this._renderCube(n,o,this._integrationMaterial);else{const h=c>0?Math.log2(t)+.5*Math.log2(6/(co*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=h,this._renderCube(n,o,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=ad());const i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(n,0,i),r.envMap.value=n.texture,this._renderCube(a,0,i)}}function Ja(e,n,t){return new Yi(e,{minFilter:Qt,generateMipmaps:n,type:Yt,colorSpace:jr,depthBuffer:t})}function Vn(e,n,t){return new Kt({name:e,uniforms:n,vertexShader:Ge.cube_vert,fragmentShader:t,side:Ut,blending:Tn,depthTest:!1,depthWrite:!1})}function nd(){return Vn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${co}u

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
	`)}function id(){return Vn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fo}},`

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
	`)}function ad(){return Vn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jf}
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
	`)}function er(){return Vn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tr(){return Vn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rd(e){let n=new WeakMap,t=new WeakMap,i=null;function r(x,m=!1){return x==null?null:m?o(x):a(x)}function a(x){if(x&&x.isTexture){const m=x.mapping;if(m===Ei||m===Mi)if(n.has(x)){const M=n.get(x).texture;return c(M,x.mapping)}else{const M=x.image;if(M&&M.height>0){const b=new Yi(M.height);return b.fromEquirectangularTexture(e,x),n.set(x,b),x.addEventListener("dispose",p),c(b.texture,x.mapping)}else return null}}return x}function o(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const m=x.mapping,M=m===Ei||m===Mi,b=m===ni||m===Bn;if(M||b){let f=t.get(x);const l=f!==void 0?f.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==l)return i===null&&(i=new ii(e)),f=M?i.fromEquirectangular(x,f):i.fromCubemap(x,f),f.texture.pmremVersion=x.pmremVersion,t.set(x,f),f.texture;if(f!==void 0)return f.texture;{const S=x.image;return M&&S&&S.height>0||b&&S&&h(S)?(i===null&&(i=new ii(e)),f=M?i.fromEquirectangular(x):i.fromCubemap(x),f.texture.pmremVersion=x.pmremVersion,t.set(x,f),x.addEventListener("dispose",A),f.texture):null}}}return x}function c(x,m){return m===Ei?x.mapping=ni:m===Mi&&(x.mapping=Bn),x}function h(x){let m=0;const M=6;for(let b=0;b<M;b++)x[b]!==void 0&&m++;return m===M}function p(x){const m=x.target;m.removeEventListener("dispose",p);const M=n.get(m);M!==void 0&&(n.delete(m),M.dispose())}function A(x){const m=x.target;m.removeEventListener("dispose",A);const M=t.get(m);M!==void 0&&(t.delete(m),M.dispose())}function g(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:g}}function od(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&vs("WebGLRenderer: "+i+" extension not supported."),r}}}function sd(e,n,t,i){const r={},a=new WeakMap,o=new FinalizationRegistry(M=>delete r[M]);function c(M){h(M.target)}function h(M){M.index!==null&&n.remove(M.index);for(const f in M.attributes)n.remove(M.attributes[f]);M.removeEventListener("dispose",c),delete r[M.id],o.unregister(M);const b=a.get(M);b&&(n.remove(b),a.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function p(M,b){return r[b.id]!==void 0||(b.addEventListener("dispose",c),r[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function A(M){const b=M.attributes;for(const f in b)n.update(b[f],e.ARRAY_BUFFER)}function g(M){const b=M.index,f=M.attributes.position;let l=0;if(f===void 0)return;const S=b!==null?b.array.length:f.array.length/3-1,L=f.count>=65535?Bs:Gs,E=new L(Math.ceil(S/3)*6,1),P=E.array;if(b!==null){const s=b.array;l=b.version;for(let v=0,k=0;v<S;v+=3){const U=s[v+0],I=s[v+1],V=s[v+2];P[k++]=U,P[k++]=I,P[k++]=I,P[k++]=V,P[k++]=V,P[k++]=U}}else{l=f.version;for(let s=0,v=0;s<S;s+=3){const k=s+0,U=s+1,I=s+2;P[v++]=k,P[v++]=U,P[v++]=U,P[v++]=I,P[v++]=I,P[v++]=k}}E.version=l;const T=a.get(M);T&&n.remove(T),a.set(M,E)}function x(M){const b=a.get(M);if(b){const f=M.index;f!==null&&b.version<f.version&&g(M)}else g(M);return a.get(M)}function m(){for(const M in r){const b=r[M].deref();b!==void 0&&h(b)}}return{get:p,update:A,getWireframeAttribute:x,dispose:m}}function ld(e,n,t){let i;function r(g){i=g}let a,o;function c(g){a=g.type,o=g.bytesPerElement}function h(g,x){e.drawElements(i,x,a,g*o),t.update(x,i,1)}function p(g,x,m){m!==0&&(e.drawElementsInstanced(i,x,a,g*o,m),t.update(x,i,m))}function A(g,x,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,a,g,0,m);let b=0;for(let f=0;f<m;f++)b+=x[f];t.update(b,i,1)}this.setMode=r,this.setIndex=c,this.render=h,this.renderInstances=p,this.renderMultiDraw=A}function cd(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,c){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=c*(a/3);break;case e.LINES:t.lines+=c*(a/2);break;case e.LINE_STRIP:t.lines+=c*(a-1);break;case e.LINE_LOOP:t.lines+=c*a;break;case e.POINTS:t.points+=c*a;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function fd(e,n,t){const i=new WeakMap,r=new Ct;function a(o,c,h){const p=o.morphTargetInfluences,A=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=A!==void 0?A.length:0;let x=i.get(c);if(x===void 0||x.count!==g){let k=function(){s.dispose(),i.delete(c),c.removeEventListener("dispose",k)};x!==void 0&&x.texture.dispose();const m=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,b=c.morphAttributes.color!==void 0,f=c.morphAttributes.position||[],l=c.morphAttributes.normal||[],S=c.morphAttributes.color||[];let L=0;m===!0&&(L=1),M===!0&&(L=2),b===!0&&(L=3);let E=c.attributes.position.count*L,P=1;E>n.maxTextureSize&&(P=Math.ceil(E/n.maxTextureSize),E=n.maxTextureSize);const T=new Float32Array(E*P*4*g),s=new zr(T,E,P,g);s.type=jt,s.needsUpdate=!0;const v=L*4;for(let U=0;U<g;U++){const I=f[U],V=l[U],$=S[U],D=E*P*4*U;for(let Q=0;Q<I.count;Q++){const Y=Q*v;m===!0&&(r.fromBufferAttribute(I,Q),T[D+Y+0]=r.x,T[D+Y+1]=r.y,T[D+Y+2]=r.z,T[D+Y+3]=0),M===!0&&(r.fromBufferAttribute(V,Q),T[D+Y+4]=r.x,T[D+Y+5]=r.y,T[D+Y+6]=r.z,T[D+Y+7]=0),b===!0&&(r.fromBufferAttribute($,Q),T[D+Y+8]=r.x,T[D+Y+9]=r.y,T[D+Y+10]=r.z,T[D+Y+11]=$.itemSize===4?r.w:1)}}x={count:g,texture:s,size:new xt(E,P)},i.set(c,x),c.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let m=0;for(let b=0;b<p.length;b++)m+=p[b];const M=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(e,"morphTargetBaseInfluence",M),h.getUniforms().setValue(e,"morphTargetInfluences",p)}h.getUniforms().setValue(e,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(e,"morphTargetsTextureSize",x.size)}return{update:a}}function dd(e,n,t,i,r){let a=new WeakMap;function o(p){const A=r.render.frame,g=p.geometry,x=n.get(p,g);if(a.get(x)!==A&&(n.update(x),a.set(x,A)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),a.get(p)!==A&&(t.update(p.instanceMatrix,e.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,e.ARRAY_BUFFER),a.set(p,A))),p.isSkinnedMesh){const m=p.skeleton;a.get(m)!==A&&(m.update(),a.set(m,A))}return x}function c(){a=new WeakMap}function h(p){const A=p.target;A.removeEventListener("dispose",h),i.releaseStatesOfObject(A),t.remove(A.instanceMatrix),A.instanceColor!==null&&t.remove(A.instanceColor)}return{update:o,dispose:c}}const ud={[Qr]:"LINEAR_TONE_MAPPING",[$r]:"REINHARD_TONE_MAPPING",[Zr]:"CINEON_TONE_MAPPING",[Kr]:"ACES_FILMIC_TONE_MAPPING",[Yr]:"AGX_TONE_MAPPING",[qr]:"NEUTRAL_TONE_MAPPING",[Xr]:"CUSTOM_TONE_MAPPING"};function pd(e,n,t,i,r,a){const o=new Bt(n,t,{type:e,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let c=null,h=null,p=null;const A=new _n;A.setAttribute("position",new mn([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new mn([0,2,0,0,2,0],2));const g=new hs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new st(A,g),m=new zi(-1,1,1,-1,0,1);let M=null,b=null,f=!1,l,S=null,L=[],E=!1;this.setSize=function(P,T){o.setSize(P,T),c!==null&&c.setSize(P,T),h!==null&&h.setSize(P,T);for(let s=0;s<L.length;s++){const v=L[s];v.setSize&&v.setSize(P,T)}},this.setEffects=function(P){L=P,E=L.length>0&&L[0].isRenderPass===!0;const T=o.width,s=o.height;L.length>0&&c===null&&(c=new Bt(T,s,{type:Yt,depthBuffer:!1,stencilBuffer:!1}),h=new Bt(T,s,{type:Yt,depthBuffer:!1,stencilBuffer:!1}));const v=r===!0&&L.some(k=>k.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&p===null&&(p=new pn(T,s),a===!0&&(p.format=cn,p.type=Rn)),o.dispose(),o.depthTexture=v?p:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let k=0;k<L.length;k++){const U=L[k];U.setSize&&U.setSize(T,s),v&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(p)}},this.begin=function(P,T){if(f||P.toneMapping===Xt&&L.length===0)return!1;if(S=T,T!==null){const s=T.width,v=T.height;(o.width!==s||o.height!==v)&&this.setSize(s,v)}return E===!1&&P.setRenderTarget(o),l=P.toneMapping,P.toneMapping=Xt,!0},this.hasRenderPass=function(){return E},this.end=function(P,T){P.toneMapping=l,f=!0;let s=o,v=c;for(let k=0;k<L.length;k++){const U=L[k];U.enabled!==!1&&(U.render(P,v,s,T),U.needsSwap!==!1&&(s=v,v=v===c?h:c))}if(M!==P.outputColorSpace||b!==P.toneMapping){M=P.outputColorSpace,b=P.toneMapping,g.defines={},ct.getTransfer(M)===at&&(g.defines.SRGB_TRANSFER="");const k=ud[b];k&&(g.defines[k]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=s.texture,P.setRenderTarget(S),P.render(x,m),S=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),A.dispose(),g.dispose()}}const uo=new Ys,po=new pn(1,1),ho=new Dr(1),mo=new zr,_o=new qs,go=new Hr,nr=[],ir=[],ar=new Float32Array(16),rr=new Float32Array(9),or=new Float32Array(4);function wn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let a=nr[r];if(a===void 0&&(a=new Float32Array(r),nr[r]=a),n!==0){i.toArray(a,0);for(let o=1,c=0;o!==n;++o)c+=t,e[o].toArray(a,c)}return a}function mt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function _t(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function li(e,n){let t=ir[n];t===void 0&&(t=new Int32Array(n),ir[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function hd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function md(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(mt(t,n))return;e.uniform2fv(this.addr,n),_t(t,n)}}function _d(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(mt(t,n))return;e.uniform3fv(this.addr,n),_t(t,n)}}function gd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(mt(t,n))return;e.uniform4fv(this.addr,n),_t(t,n)}}function vd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(mt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),_t(t,n)}else{if(mt(t,i))return;or.set(i),e.uniformMatrix2fv(this.addr,!1,or),_t(t,i)}}function Sd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(mt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),_t(t,n)}else{if(mt(t,i))return;rr.set(i),e.uniformMatrix3fv(this.addr,!1,rr),_t(t,i)}}function xd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(mt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),_t(t,n)}else{if(mt(t,i))return;ar.set(i),e.uniformMatrix4fv(this.addr,!1,ar),_t(t,i)}}function Ed(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Md(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(mt(t,n))return;e.uniform2iv(this.addr,n),_t(t,n)}}function Td(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(mt(t,n))return;e.uniform3iv(this.addr,n),_t(t,n)}}function Ad(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(mt(t,n))return;e.uniform4iv(this.addr,n),_t(t,n)}}function Rd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function bd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(mt(t,n))return;e.uniform2uiv(this.addr,n),_t(t,n)}}function wd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(mt(t,n))return;e.uniform3uiv(this.addr,n),_t(t,n)}}function Cd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(mt(t,n))return;e.uniform4uiv(this.addr,n),_t(t,n)}}function ci(e){return e.version===0&&(e.compareFunction=Lr,e.needsUpdate=!0),e}function Pd(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?a=ci(po):a=uo,t.setTexture2D(n||a,r)}function Ld(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||_o,r)}function Dd(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=ci(ho):a=go,t.setTextureCube(n||a,r)}function Ud(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||mo,r)}function Id(e){switch(e){case 5126:return hd;case 35664:return md;case 35665:return _d;case 35666:return gd;case 35674:return vd;case 35675:return Sd;case 35676:return xd;case 5124:case 35670:return Ed;case 35667:case 35671:return Md;case 35668:case 35672:return Td;case 35669:case 35673:return Ad;case 5125:return Rd;case 36294:return bd;case 36295:return wd;case 36296:return Cd;case 35678:case 36198:case 36298:case 36306:case 35682:return Pd;case 35679:case 36299:case 36307:return Ld;case 35680:case 36300:case 36308:case 36293:return Dd;case 36289:case 36303:case 36311:case 36292:return Ud}}function yd(e,n){e.uniform1fv(this.addr,n)}function Nd(e,n){const t=wn(n,this.size,2);e.uniform2fv(this.addr,t)}function Od(e,n){const t=wn(n,this.size,3);e.uniform3fv(this.addr,t)}function Fd(e,n){const t=wn(n,this.size,4);e.uniform4fv(this.addr,t)}function Bd(e,n){const t=wn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Gd(e,n){const t=wn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Hd(e,n){const t=wn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Vd(e,n){e.uniform1iv(this.addr,n)}function kd(e,n){e.uniform2iv(this.addr,n)}function zd(e,n){e.uniform3iv(this.addr,n)}function Wd(e,n){e.uniform4iv(this.addr,n)}function Xd(e,n){e.uniform1uiv(this.addr,n)}function qd(e,n){e.uniform2uiv(this.addr,n)}function Yd(e,n){e.uniform3uiv(this.addr,n)}function Kd(e,n){e.uniform4uiv(this.addr,n)}function Zd(e,n,t){const i=this.cache,r=n.length,a=li(t,r);mt(i,a)||(e.uniform1iv(this.addr,a),_t(i,a));let o;this.type===e.SAMPLER_2D_SHADOW?o=ci(po):o=uo;for(let c=0;c!==r;++c)t.setTexture2D(n[c]||o,a[c])}function $d(e,n,t){const i=this.cache,r=n.length,a=li(t,r);mt(i,a)||(e.uniform1iv(this.addr,a),_t(i,a));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||_o,a[o])}function Qd(e,n,t){const i=this.cache,r=n.length,a=li(t,r);mt(i,a)||(e.uniform1iv(this.addr,a),_t(i,a));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=ci(ho):o=go;for(let c=0;c!==r;++c)t.setTextureCube(n[c]||o,a[c])}function jd(e,n,t){const i=this.cache,r=n.length,a=li(t,r);mt(i,a)||(e.uniform1iv(this.addr,a),_t(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||mo,a[o])}function Jd(e){switch(e){case 5126:return yd;case 35664:return Nd;case 35665:return Od;case 35666:return Fd;case 35674:return Bd;case 35675:return Gd;case 35676:return Hd;case 5124:case 35670:return Vd;case 35667:case 35671:return kd;case 35668:case 35672:return zd;case 35669:case 35673:return Wd;case 5125:return Xd;case 36294:return qd;case 36295:return Yd;case 36296:return Kd;case 35678:case 36198:case 36298:case 36306:case 35682:return Zd;case 35679:case 36299:case 36307:return $d;case 35680:case 36300:case 36308:case 36293:return Qd;case 36289:case 36303:case 36311:case 36292:return jd}}class eu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Id(t.type)}}class tu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jd(t.type)}}class nu{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const c=r[a];c.setValue(n,t[c.id],i)}}}const Ai=/(\w+)(\])?(\[|\.)?/g;function sr(e,n){e.seq.push(n),e.map[n.id]=n}function iu(e,n,t){const i=e.name,r=i.length;for(Ai.lastIndex=0;;){const a=Ai.exec(i),o=Ai.lastIndex;let c=a[1];const h=a[2]==="]",p=a[3];if(h&&(c=c|0),p===void 0||p==="["&&o+2===r){sr(t,p===void 0?new eu(c,e,n):new tu(c,e,n));break}else{let g=t.map[c];g===void 0&&(g=new nu(c),sr(t,g)),t=g}}}class ei{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const c=n.getActiveUniform(t,o),h=n.getUniformLocation(t,c.name);iu(c,h,this)}const r=[],a=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(n,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,o=t.length;a!==o;++a){const c=t[a],h=i[c.id];h.needsUpdate!==!1&&c.setValue(n,h.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.id in t&&i.push(o)}return i}}function lr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const au=37297;let ru=0;function ou(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let o=r;o<a;o++){const c=o+1;i.push(`${c===n?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}const cr=new ze;function su(e){ct._getMatrix(cr,ct.workingColorSpace,e);const n=`mat3( ${cr.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(e)){case Wr:return[n,"LinearTransferOETF"];case at:return[n,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function fr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+ou(e.getShaderSource(n),c)}else return a}function lu(e,n){const t=su(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const cu={[Qr]:"Linear",[$r]:"Reinhard",[Zr]:"Cineon",[Kr]:"ACESFilmic",[Yr]:"AgX",[qr]:"Neutral",[Xr]:"Custom"};function fu(e,n){const t=cu[n];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Kn=new ye;function du(){ct.getLuminanceCoefficients(Kn);const e=Kn.x.toFixed(4),n=Kn.y.toFixed(4),t=Kn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yn).join(`
`)}function pu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function hu(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(n,r),o=a.name;let c=1;a.type===e.FLOAT_MAT2&&(c=2),a.type===e.FLOAT_MAT3&&(c=3),a.type===e.FLOAT_MAT4&&(c=4),t[o]={type:a.type,location:e.getAttribLocation(n,o),locationSize:c}}return t}function yn(e){return e!==""}function dr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function ur(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const mu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oi(e){return e.replace(mu,_u)}function _u(e,n){const t=Ge[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Oi(t)}const gu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pr(e){return e.replace(gu,vu)}function vu(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function hr(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const Su={[Nn]:"SHADOWMAP_TYPE_PCF",[In]:"SHADOWMAP_TYPE_VSM"};function xu(e){return Su[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Eu={[Bn]:"ENVMAP_MODE_REFRACTION"};function Mu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Eu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Tu={[Xs]:"ENVMAP_BLENDING_MULTIPLY",[Ws]:"ENVMAP_BLENDING_MIX",[zs]:"ENVMAP_BLENDING_ADD"};function Au(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Tu[e.combine]||"ENVMAP_BLENDING_NONE"}function Ru(e,n,t,i){const r=e.getContext(),a=t.defines;let o=t.vertexShader,c=t.fragmentShader;const h=xu(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=Mu(t),g=Au(t),x=uu(t),m=pu(a),M=r.createProgram();let b,f,l=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(yn).join(`
`),b.length>0&&(b+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(yn).join(`
`),f.length>0&&(f+=`
`)):(b=[hr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yn).join(`
`),f=[hr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+A:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xt?"#define TONE_MAPPING":"",t.toneMapping!==Xt?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Xt?fu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,lu("linearToOutputTexel",t.outputColorSpace),du(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yn).join(`
`)),o=Oi(o),o=dr(o,t),o=ur(o,t),c=Oi(c),c=dr(c,t),c=ur(c,t),o=pr(o),c=pr(c),t.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,b=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,f=["#define varying in",t.glslVersion===Ka?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ka?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=l+b+o,L=l+f+c,E=lr(r,r.VERTEX_SHADER,S),P=lr(r,r.FRAGMENT_SHADER,L);r.attachShader(M,E),r.attachShader(M,P),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function T(U){if(e.debug.checkShaderErrors){const I=r.getProgramInfoLog(M)||"",V=r.getShaderInfoLog(E)||"",$=r.getShaderInfoLog(P)||"",D=I.trim(),Q=V.trim(),Y=$.trim();let G=!0,ee=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,M,E,P);else{const q=fr(r,E,"vertex"),B=fr(r,P,"fragment");ot("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+D+`
`+q+`
`+B)}else D!==""?Ze("WebGLProgram: Program Info Log:",D):(Q===""||Y==="")&&(ee=!1);ee&&(U.diagnostics={runnable:G,programLog:D,vertexShader:{log:Q,prefix:b},fragmentShader:{log:Y,prefix:f}})}r.deleteShader(E),r.deleteShader(P),s=new ei(r,M),v=hu(r,M)}let s;this.getUniforms=function(){return s===void 0&&T(this),s};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=r.getProgramParameter(M,au)),k},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ru++,this.cacheKey=n,this.usedTimes=1,this.program=M,this.vertexShader=E,this.fragmentShader=P,this}let bu=0;class wu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Cu(n),t.set(n,i)),i}}class Cu{constructor(n){this.id=bu++,this.code=n,this.usedTimes=0}}function Pu(e){return e===An||e===Ui||e===Ii}function Lu(e,n,t,i,r,a){const o=new Hs,c=new wu,h=new Set,p=[],A=new Map,g=i.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(s){return h.add(s),s===0?"uv":`uv${s}`}function M(s,v,k,U,I,V){const $=U.fog,D=I.geometry,Q=s.isMeshStandardMaterial||s.isMeshLambertMaterial||s.isMeshPhongMaterial?U.environment:null,Y=s.isMeshStandardMaterial||s.isMeshLambertMaterial&&!s.envMap||s.isMeshPhongMaterial&&!s.envMap,G=n.get(s.envMap||Q,Y),ee=x[s.type];let q=i.precision;s.precision!==null&&(q=i.getMaxPrecision(s.precision),q!==s.precision&&Ze("WebGLProgram.getParameters:",s.precision,"not supported, using",q,"instead."));const B=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,J=B!==void 0?B.length:0;let ge=0;D.morphAttributes.position!==void 0&&(ge=1),D.morphAttributes.normal!==void 0&&(ge=2),D.morphAttributes.color!==void 0&&(ge=3);let Le,W,ue,me;if(ee){const pe=Vt[ee];Le=pe.vertexShader,W=pe.fragmentShader}else{Le=s.vertexShader,W=s.fragmentShader;const pe=c.getVertexShaderStage(s),Ke=c.getFragmentShaderStage(s);c.update(s,pe,Ke),ue=pe.id,me=Ke.id}const Te=e.getRenderTarget(),oe=e.state.buffers.depth.getReversed(),we=I.isInstancedMesh===!0,tt=I.isBatchedMesh===!0,Re=!!s.map,We=!!s.matcap,Ne=!!G,Ue=Ne&&G.isPMREMTexture===!0,rt=!!s.aoMap,$e=!!s.lightMap,dt=!!s.bumpMap&&s.wireframe===!1,Qe=!!s.normalMap,Rt=!!s.displacementMap,ut=!!s.emissiveMap,ve=!!s.metalnessMap,De=!!s.roughnessMap,je=s.anisotropy>0,w=s.clearcoat>0,Je=s.diffuseRoughness>0,He=s.dispersion>0,Oe=s.retroreflectivity>0,ae=s.iridescence>0,Ye=s.sheen>0,xe=s.transmission>0,Pe=je&&!!s.anisotropyMap,_=w&&!!s.clearcoatMap,d=w&&!!s.clearcoatNormalMap,y=w&&!!s.clearcoatRoughnessMap,j=Je&&!!s.diffuseRoughnessMap,Z=ae&&!!s.iridescenceMap,ie=ae&&!!s.iridescenceThicknessMap,fe=Ye&&!!s.sheenColorMap,z=Ye&&!!s.sheenRoughnessMap,X=!!s.specularMap,se=!!s.specularColorMap,R=!!s.specularIntensityMap,K=xe&&!!s.transmissionMap,H=xe&&!!s.thicknessMap,le=!!s.gradientMap,ne=!!s.alphaMap,re=s.alphaTest>0,be=!!s.alphaHash,Be=!!s.extensions;let te=Xt;s.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(te=e.toneMapping);const Ce=Ue?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Fe={shaderID:ee,shaderType:s.type,shaderName:s.name,vertexShader:Le,fragmentShader:W,defines:s.defines,customVertexShaderID:ue,customFragmentShaderID:me,isRawShaderMaterial:s.isRawShaderMaterial===!0,glslVersion:s.glslVersion,precision:q,batching:tt,batchingColor:tt&&I._colorsTexture!==null,instancing:we,instancingColor:we&&I.instanceColor!==null,instancingMorph:we&&I.morphTexture!==null,outputColorSpace:Te===null?e.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!s.alphaToCoverage,map:Re,matcap:We,envMap:Ne,envMapMode:Ne&&G.mapping,envMapPMREM:Ue,envMapMaxLod:Ue?Ce.length-1:null,envMapSize:Ue?Ce[0].width:null,aoMap:rt,lightMap:$e,bumpMap:dt,normalMap:Qe,displacementMap:Rt,emissiveMap:ut,normalMapObjectSpace:Qe&&s.normalMapType===Ls,normalMapTangentSpace:Qe&&s.normalMapType===_a,packedNormalMap:Qe&&s.normalMapType===_a&&Pu(s.normalMap.format),metalnessMap:ve,roughnessMap:De,anisotropy:je,anisotropyMap:Pe,clearcoat:w,clearcoatMap:_,clearcoatNormalMap:d,clearcoatRoughnessMap:y,diffuseRoughness:Je,diffuseRoughnessMap:j,dispersion:He,retroreflection:Oe,iridescence:ae,iridescenceMap:Z,iridescenceThicknessMap:ie,sheen:Ye,sheenColorMap:fe,sheenRoughnessMap:z,specularMap:X,specularColorMap:se,specularIntensityMap:R,transmission:xe,transmissionMap:K,thicknessMap:H,gradientMap:le,opaque:s.transparent===!1&&s.blending===Jn&&s.alphaToCoverage===!1,alphaMap:ne,alphaTest:re,alphaHash:be,combine:s.combine,mapUv:Re&&m(s.map.channel),aoMapUv:rt&&m(s.aoMap.channel),lightMapUv:$e&&m(s.lightMap.channel),bumpMapUv:dt&&m(s.bumpMap.channel),normalMapUv:Qe&&m(s.normalMap.channel),displacementMapUv:Rt&&m(s.displacementMap.channel),emissiveMapUv:ut&&m(s.emissiveMap.channel),metalnessMapUv:ve&&m(s.metalnessMap.channel),roughnessMapUv:De&&m(s.roughnessMap.channel),anisotropyMapUv:Pe&&m(s.anisotropyMap.channel),clearcoatMapUv:_&&m(s.clearcoatMap.channel),clearcoatNormalMapUv:d&&m(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:y&&m(s.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&m(s.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&m(s.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&m(s.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&m(s.sheenColorMap.channel),sheenRoughnessMapUv:z&&m(s.sheenRoughnessMap.channel),specularMapUv:X&&m(s.specularMap.channel),specularColorMapUv:se&&m(s.specularColorMap.channel),specularIntensityMapUv:R&&m(s.specularIntensityMap.channel),transmissionMapUv:K&&m(s.transmissionMap.channel),thicknessMapUv:H&&m(s.thicknessMap.channel),alphaMapUv:ne&&m(s.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Qe||je),vertexNormals:!!D.attributes.normal,vertexColors:s.vertexColors,vertexAlphas:s.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Re||ne),fog:!!$,useFog:s.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:s.wireframe===!1&&(s.flatShading===!0||D.attributes.normal===void 0&&Qe===!1&&(s.isMeshLambertMaterial||s.isMeshPhongMaterial||s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),sizeAttenuation:s.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:oe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ge,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:V.filter(pe=>pe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:s.dithering,shadowMapEnabled:e.shadowMap.enabled&&k.length>0,shadowMapType:e.shadowMap.type,toneMapping:te,decodeVideoTexture:Re&&s.map.isVideoTexture===!0&&ct.getTransfer(s.map.colorSpace)===at,decodeVideoTextureEmissive:ut&&s.emissiveMap.isVideoTexture===!0&&ct.getTransfer(s.emissiveMap.colorSpace)===at,premultipliedAlpha:s.premultipliedAlpha,doubleSided:s.side===Ot,flipSided:s.side===Ut,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionClipCullDistance:Be&&s.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&s.extensions.multiDraw===!0||tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()};return Fe.vertexUv1s=h.has(1),Fe.vertexUv2s=h.has(2),Fe.vertexUv3s=h.has(3),h.clear(),Fe}function b(s){const v=[];if(s.shaderID?v.push(s.shaderID):(v.push(s.customVertexShaderID),v.push(s.customFragmentShaderID)),s.defines!==void 0)for(const k in s.defines)v.push(k),v.push(s.defines[k]);return s.isRawShaderMaterial===!1&&(f(v,s),l(v,s),v.push(e.outputColorSpace)),v.push(s.customProgramCacheKey),v.join()}function f(s,v){s.push(v.precision),s.push(v.outputColorSpace),s.push(v.envMapMode),s.push(v.envMapPMREM),s.push(v.envMapMaxLod),s.push(v.envMapSize),s.push(v.mapUv),s.push(v.alphaMapUv),s.push(v.lightMapUv),s.push(v.aoMapUv),s.push(v.bumpMapUv),s.push(v.normalMapUv),s.push(v.displacementMapUv),s.push(v.emissiveMapUv),s.push(v.metalnessMapUv),s.push(v.roughnessMapUv),s.push(v.anisotropyMapUv),s.push(v.clearcoatMapUv),s.push(v.clearcoatNormalMapUv),s.push(v.clearcoatRoughnessMapUv),s.push(v.diffuseRoughnessMapUv),s.push(v.iridescenceMapUv),s.push(v.iridescenceThicknessMapUv),s.push(v.sheenColorMapUv),s.push(v.sheenRoughnessMapUv),s.push(v.specularMapUv),s.push(v.specularColorMapUv),s.push(v.specularIntensityMapUv),s.push(v.transmissionMapUv),s.push(v.thicknessMapUv),s.push(v.combine),s.push(v.fogExp2),s.push(v.sizeAttenuation),s.push(v.morphTargetsCount),s.push(v.numSunLights),s.push(v.numDirLights),s.push(v.numPointLights),s.push(v.numSpotLights),s.push(v.numSpotLightMaps),s.push(v.numHemiLights),s.push(v.numRectAreaLights),s.push(v.numSunLightShadows),s.push(v.numDirLightShadows),s.push(v.numPointLightShadows),s.push(v.numSpotLightShadows),s.push(v.numSpotLightShadowsWithMaps),s.push(v.numLightProbes),s.push(v.numLightProbeGrids),s.push(v.shadowMapType),s.push(v.toneMapping),s.push(v.numClippingPlanes),s.push(v.numClipIntersection),s.push(v.depthPacking)}function l(s,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),s.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),s.push(o.mask)}function S(s){const v=x[s.type];let k;if(v){const U=Vt[v];k=Ps.clone(U.uniforms)}else k=s.uniforms;return k}function L(s,v){let k=A.get(v);return k!==void 0?++k.usedTimes:(k=new Ru(e,v,s,r),p.push(k),A.set(v,k)),k}function E(s){if(--s.usedTimes===0){const v=p.indexOf(s);p[v]=p[p.length-1],p.pop(),A.delete(s.cacheKey),s.destroy()}}function P(s){c.remove(s)}function T(){c.dispose()}return{getParameters:M,getProgramCacheKey:b,getUniforms:S,acquireProgram:L,releaseProgram:E,releaseShaderCache:P,programs:p,dispose:T}}function Du(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let c=e.get(o);return c===void 0&&(c={},e.set(o,c)),c}function i(o){e.delete(o)}function r(o,c,h){e.get(o)[c]=h}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function Uu(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function mr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function _r(){const e=[];let n=0;const t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function o(x){let m=0;return x.isInstancedMesh&&(m+=2),x.isSkinnedMesh&&(m+=1),m}function c(x,m,M,b,f,l){let S=e[n];return S===void 0?(S={id:x.id,object:x,geometry:m,material:M,materialVariant:o(x),groupOrder:b,renderOrder:x.renderOrder,z:f,group:l},e[n]=S):(S.id=x.id,S.object=x,S.geometry=m,S.material=M,S.materialVariant=o(x),S.groupOrder=b,S.renderOrder=x.renderOrder,S.z=f,S.group=l),n++,S}function h(x,m,M,b,f,l,S){S.reversedDepth===!0&&(f=-f);const L=c(x,m,M,b,f,l);M.transmission>0?i.push(L):M.transparent===!0?r.push(L):t.push(L)}function p(x,m,M,b,f,l){const S=c(x,m,M,b,f,l);M.transmission>0?i.unshift(S):M.transparent===!0?r.unshift(S):t.unshift(S)}function A(x,m){t.length>1&&t.sort(x||Uu),i.length>1&&i.sort(m||mr),r.length>1&&r.sort(m||mr)}function g(){for(let x=n,m=e.length;x<m;x++){const M=e[x];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:h,unshift:p,finish:g,sort:A}}function Iu(){let e=new WeakMap;function n(i,r){const a=e.get(i);let o;return a===void 0?(o=new _r,e.set(i,[o])):r>=a.length?(o=new _r,a.push(o)):o=a[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function yu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ye,color:new et};break;case"SpotLight":t={position:new ye,direction:new ye,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ye,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ye,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new ye,halfWidth:new ye,halfHeight:new ye};break}return e[n.id]=t,t}}}function Nu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Ou=0;function Fu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Bu(e){const n=new yu,t=Nu(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)i.probe.push(new ye);const r=new ye,a=new Dt,o=new Dt;function c(p){let A=0,g=0,x=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let m=0,M=0,b=0,f=0,l=0,S=0,L=0,E=0,P=0,T=0,s=0,v=0,k=0,U=0;p.sort(Fu);for(let V=0,$=p.length;V<$;V++){const D=p[V],Q=D.color,Y=D.intensity,G=D.distance;let ee=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===An?ee=D.shadow.map.texture:ee=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)A+=Q.r*Y,g+=Q.g*Y,x+=Q.b*Y;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],Y);U++}else if(D.isSunLight){const q=n.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const B=D.shadow,J=t.get(D);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[M]=J,i.sunShadowMap[M]=ee;const ge=B.getViewportCount();for(let Le=0;Le<ge;Le++)i.sunShadowMatrix[b+Le]=B.getMatrix(Le),i.sunShadowCascade[b+Le]=B._cascadeData[Le];b+=ge,M++}i.sun[m]=q,m++}else if(D.isDirectionalLight){const q=n.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const B=D.shadow,J=t.get(D);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,i.directionalShadow[f]=J,i.directionalShadowMap[f]=ee,i.directionalShadowMatrix[f]=D.shadow.matrix,P++}i.directional[f]=q,f++}else if(D.isSpotLight){const q=n.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(Q).multiplyScalar(Y),q.distance=G,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[S]=q;const B=D.shadow;if(D.map&&(i.spotLightMap[v]=D.map,v++,B.updateMatrices(D),D.castShadow&&k++),i.spotLightMatrix[S]=B.matrix,D.castShadow){const J=t.get(D);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,i.spotShadow[S]=J,i.spotShadowMap[S]=ee,s++}S++}else if(D.isRectAreaLight){const q=n.get(D);q.color.copy(Q).multiplyScalar(Y),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[L]=q,L++}else if(D.isPointLight){const q=n.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){const B=D.shadow,J=t.get(D);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,J.shadowCameraNear=B.camera.near,J.shadowCameraFar=B.camera.far,i.pointShadow[l]=J,i.pointShadowMap[l]=ee,i.pointShadowMatrix[l]=D.shadow.matrix,T++}i.point[l]=q,l++}else if(D.isHemisphereLight){const q=n.get(D);q.skyColor.copy(D.color).multiplyScalar(Y),q.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[E]=q,E++}}L>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=g,i.ambient[2]=x;const I=i.hash;(I.sunLength!==m||I.directionalLength!==f||I.pointLength!==l||I.spotLength!==S||I.rectAreaLength!==L||I.hemiLength!==E||I.numSunShadows!==M||I.numDirectionalShadows!==P||I.numPointShadows!==T||I.numSpotShadows!==s||I.numSpotMaps!==v||I.numLightProbes!==U)&&(i.sun.length=m,i.directional.length=f,i.spot.length=S,i.rectArea.length=L,i.point.length=l,i.hemi.length=E,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=s,i.spotShadowMap.length=s,i.spotLightMatrix.length=s+v-k,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=U,I.sunLength=m,I.directionalLength=f,I.pointLength=l,I.spotLength=S,I.rectAreaLength=L,I.hemiLength=E,I.numSunShadows=M,I.numDirectionalShadows=P,I.numPointShadows=T,I.numSpotShadows=s,I.numSpotMaps=v,I.numLightProbes=U,i.version=Ou++)}function h(p,A){let g=0,x=0,m=0,M=0,b=0,f=0;const l=A.matrixWorldInverse;for(let S=0,L=p.length;S<L;S++){const E=p[S];if(E.isSunLight){const P=i.sun[g];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(l),g++}else if(E.isDirectionalLight){const P=i.directional[x];P.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(l),x++}else if(E.isSpotLight){const P=i.spot[M];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(l),P.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(l),M++}else if(E.isRectAreaLight){const P=i.rectArea[b];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(l),o.identity(),a.copy(E.matrixWorld),a.premultiply(l),o.extractRotation(a),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),b++}else if(E.isPointLight){const P=i.point[m];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(l),m++}else if(E.isHemisphereLight){const P=i.hemi[f];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(l),f++}}}return{setup:c,setupView:h,state:i}}function gr(e){const n=new Bu(e),t=[],i=[],r=[];function a(g){A.camera=g,t.length=0,i.length=0,r.length=0}function o(g){g.isLightProbeGrid?r.push(g):t.push(g)}function c(g){i.push(g)}function h(){n.setup(t),r.sort((g,x)=>g.priority-x.priority||g.id-x.id)}function p(g){n.setupView(t,g)}const A={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:A,setupLights:h,setupLightsView:p,pushLight:o,pushShadow:c}}function Gu(e){let n=new WeakMap;function t(r,a=0){const o=n.get(r);let c;return o===void 0?(c=new gr(e),n.set(r,[c])):a>=o.length?(c=new gr(e),o.push(c)):c=o[a],c}function i(){n=new WeakMap}return{get:t,dispose:i}}const Hu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vu=`uniform sampler2D shadow_pass;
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
}`,ku=[new ye(1,0,0),new ye(-1,0,0),new ye(0,1,0),new ye(0,-1,0),new ye(0,0,1),new ye(0,0,-1)],zu=[new ye(0,-1,0),new ye(0,-1,0),new ye(0,0,1),new ye(0,0,-1),new ye(0,-1,0),new ye(0,-1,0)],vr=new Dt,Ln=new ye,Ri=new ye;function Wu(e,n,t){let i=new wr;const r=new xt,a=new xt,o=new Ct,c=new ds,h=new us,p={},A=t.maxTextureSize,g={[On]:Ut,[Ut]:On,[Ot]:Ot},x=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Hu,fragmentShader:Vu}),m=x.clone();m.defines.HORIZONTAL_PASS=1;const M=new _n;M.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new st(M,x),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nn;let l=this.type;this.render=function(T,s,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===ps&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nn);const k=e.getRenderTarget(),U=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),V=e.state;V.setBlending(Tn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const $=l!==this.type;$&&s.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(Q=>Q.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,Q=T.length;D<Q;D++){const Y=T[D],G=Y.shadow;if(G===void 0){Ze("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const ee=G.getFrameExtents();r.multiply(ee),a.copy(G.mapSize),(r.x>A||r.y>A)&&(r.x>A&&(a.x=Math.floor(A/ee.x),r.x=a.x*ee.x,G.mapSize.x=a.x),r.y>A&&(a.y=Math.floor(A/ee.y),r.y=a.y*ee.y,G.mapSize.y=a.y));const q=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||$===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===In){if(Y.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Bt(r.x,r.y,{format:An,type:Yt,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new pn(r.x,r.y,jt),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=Fn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ln,G.map.depthTexture.magFilter=ln}else Y.isPointLight?(G.map=new Yi(r.x),G.map.depthTexture=new Dr(r.x,hn)):(G.map=new Bt(r.x,r.y),G.map.depthTexture=new pn(r.x,r.y,hn)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=Fn,this.type===Nn?(G.map.depthTexture.compareFunction=q?Cr:Pr,G.map.depthTexture.minFilter=Ft,G.map.depthTexture.magFilter=Ft):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ln,G.map.depthTexture.magFilter=ln);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const B=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,v);const J=G.camera.layers.mask&4294967294?G.camera.layers:v.layers;for(let ge=0;ge<B;ge++){const Le=G.getCamera(ge);if(Y.isPointLight){const W=G.camera,ue=G.matrix,me=Y.distance||W.far;me!==W.far&&(W.far=me,W.updateProjectionMatrix()),Ln.setFromMatrixPosition(Y.matrixWorld),W.position.copy(Ln),Ri.copy(W.position),Ri.add(ku[ge]),W.up.copy(zu[ge]),W.lookAt(Ri),W.updateMatrixWorld(),ue.makeTranslation(-Ln.x,-Ln.y,-Ln.z),vr.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),G._frustum.setFromProjectionMatrix(vr,W.coordinateSystem,W.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,ge),e.clear();else{ge===0&&(e.setRenderTarget(G.map),e.clear());const W=G.getViewport(ge);o.set(a.x*W.x,a.y*W.y,a.x*W.z,a.y*W.w),V.viewport(o)}i=G.getFrustum(ge),E(s,v,Le,Y,J,this.type)}G.isPointLightShadow!==!0&&this.type===In&&S(G,v),G.needsUpdate=!1}l=this.type,f.needsUpdate=!1,e.setRenderTarget(k,U,I)};function S(T,s){const v=n.update(b);x.defines.VSM_SAMPLES!==T.blurSamples&&(x.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,x.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new Bt(r.x,r.y,{format:An,type:Yt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),x.uniforms.shadow_pass.value=T.map.depthTexture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(s,null,v,x,b,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(s,null,v,m,b,null)}function L(T,s,v,k){let U=null;const I=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)U=I;else if(U=v.isPointLight===!0?h:c,e.localClippingEnabled&&s.clipShadows===!0&&Array.isArray(s.clippingPlanes)&&s.clippingPlanes.length!==0||s.displacementMap&&s.displacementScale!==0||s.alphaMap&&s.alphaTest>0||s.map&&s.alphaTest>0||s.alphaToCoverage===!0){const V=U.uuid,$=s.uuid;let D=p[V];D===void 0&&(D={},p[V]=D);let Q=D[$];Q===void 0&&(Q=U.clone(),D[$]=Q,s.addEventListener("dispose",P)),U=Q}if(U.visible=s.visible,U.wireframe=s.wireframe,k===In?U.side=s.shadowSide!==null?s.shadowSide:s.side:U.side=s.shadowSide!==null?s.shadowSide:g[s.side],U.alphaMap=s.alphaMap,U.alphaTest=s.alphaToCoverage===!0?.5:s.alphaTest,U.map=s.map,U.clipShadows=s.clipShadows,U.clippingPlanes=s.clippingPlanes,U.clipIntersection=s.clipIntersection,U.displacementMap=s.displacementMap,U.displacementScale=s.displacementScale,U.displacementBias=s.displacementBias,U.wireframeLinewidth=s.wireframeLinewidth,U.linewidth=s.linewidth,v.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const V=e.properties.get(U);V.light=v}return U}function E(T,s,v,k,U,I){if(T.visible===!1)return;if(T.layers.test(U)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===In)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);const D=n.update(T),Q=T.material;if(Array.isArray(Q)){const Y=D.groups;for(let G=0,ee=Y.length;G<ee;G++){const q=Y[G],B=Q[q.materialIndex];if(B&&B.visible){const J=L(T,B,k,I);T.onBeforeShadow(e,T,s,v,D,J,q),e.renderBufferDirect(v,null,D,J,T,q),T.onAfterShadow(e,T,s,v,D,J,q)}}}else if(Q.visible){const Y=L(T,Q,k,I);T.onBeforeShadow(e,T,s,v,D,Y,null),e.renderBufferDirect(v,null,D,Y,T,null),T.onAfterShadow(e,T,s,v,D,Y,null)}}const $=T.children;for(let D=0,Q=$.length;D<Q;D++)E($[D],s,v,k,U,I)}function P(T){T.target.removeEventListener("dispose",P);for(const v in p){const k=p[v],U=T.target.uuid;U in k&&(k[U].dispose(),delete k[U])}}}function Xu(e,n){function t(){let R=!1;const K=new Ct;let H=null;const le=new Ct(0,0,0,0);return{setMask:function(ne){H!==ne&&!R&&(e.colorMask(ne,ne,ne,ne),H=ne)},setLocked:function(ne){R=ne},setClear:function(ne,re,be,Be,te){te===!0&&(ne*=Be,re*=Be,be*=Be),K.set(ne,re,be,Be),le.equals(K)===!1&&(e.clearColor(ne,re,be,Be),le.copy(K))},reset:function(){R=!1,H=null,le.set(-1,0,0,0)}}}function i(){let R=!1,K=!1,H=null,le=null,ne=null;return{setReversed:function(re){if(K!==re){const be=n.get("EXT_clip_control");re?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),K=re;const Be=ne;ne=null,this.setClear(Be)}},getReversed:function(){return K},setTest:function(re){re?oe(e.DEPTH_TEST):we(e.DEPTH_TEST)},setMask:function(re){H!==re&&!R&&(e.depthMask(re),H=re)},setFunc:function(re){if(K&&(re=Ks[re]),le!==re){switch(re){case Rs:e.depthFunc(e.NEVER);break;case As:e.depthFunc(e.ALWAYS);break;case Ts:e.depthFunc(e.LESS);break;case da:e.depthFunc(e.LEQUAL);break;case Ms:e.depthFunc(e.EQUAL);break;case Es:e.depthFunc(e.GEQUAL);break;case xs:e.depthFunc(e.GREATER);break;case Ss:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=re}},setLocked:function(re){R=re},setClear:function(re){ne!==re&&(ne=re,K&&(re=1-re),e.clearDepth(re))},reset:function(){R=!1,H=null,le=null,ne=null,K=!1}}}function r(){let R=!1,K=null,H=null,le=null,ne=null,re=null,be=null,Be=null,te=null;return{setTest:function(Ce){R||(Ce?oe(e.STENCIL_TEST):we(e.STENCIL_TEST))},setMask:function(Ce){K!==Ce&&!R&&(e.stencilMask(Ce),K=Ce)},setFunc:function(Ce,Fe,pe){(H!==Ce||le!==Fe||ne!==pe)&&(e.stencilFunc(Ce,Fe,pe),H=Ce,le=Fe,ne=pe)},setOp:function(Ce,Fe,pe){(re!==Ce||be!==Fe||Be!==pe)&&(e.stencilOp(Ce,Fe,pe),re=Ce,be=Fe,Be=pe)},setLocked:function(Ce){R=Ce},setClear:function(Ce){te!==Ce&&(e.clearStencil(Ce),te=Ce)},reset:function(){R=!1,K=null,H=null,le=null,ne=null,re=null,be=null,Be=null,te=null}}}const a=new t,o=new i,c=new r;let h={};const p=new WeakMap;let A={},g={},x={},m=new WeakMap,M=[],b=null,f=!1,l=null,S=null,L=null,E=null,P=null,T=null,s=null,v=new et(0,0,0),k=0,U=!1,I=null,V=null,$=null,D=null,Q=null;const Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ee=0;const q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=ee>=1):q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=ee>=2);let B=null,J={};const ge=e.getParameter(e.SCISSOR_BOX),Le=e.getParameter(e.VIEWPORT),W=new Ct().fromArray(ge),ue=new Ct().fromArray(Le);function me(R,K,H,le){const ne=new Uint8Array(4),re=e.createTexture();e.bindTexture(R,re),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let be=0;be<H;be++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(K,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,ne):e.texImage2D(K+be,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ne);return re}const Te={};Te[e.TEXTURE_2D]=me(e.TEXTURE_2D,e.TEXTURE_2D,1),Te[e.TEXTURE_CUBE_MAP]=me(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[e.TEXTURE_2D_ARRAY]=me(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Te[e.TEXTURE_3D]=me(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),c.setClear(0),oe(e.DEPTH_TEST),o.setFunc(da),dt(!1),Qe(ua),oe(e.CULL_FACE),rt(Tn);function oe(R){A[R]!==!0&&(e.enable(R),A[R]=!0)}function we(R){A[R]!==!1&&(e.disable(R),A[R]=!1)}function tt(R,K){return x[R]!==K?(e.bindFramebuffer(R,K),x[R]=K,R===e.DRAW_FRAMEBUFFER&&(x[e.FRAMEBUFFER]=K),R===e.FRAMEBUFFER&&(x[e.DRAW_FRAMEBUFFER]=K),!0):!1}function Re(R,K){let H=M,le=!1;if(R){H=m.get(K),H===void 0&&(H=[],m.set(K,H));const ne=R.textures;if(H.length!==ne.length||H[0]!==e.COLOR_ATTACHMENT0){for(let re=0,be=ne.length;re<be;re++)H[re]=e.COLOR_ATTACHMENT0+re;H.length=ne.length,le=!0}}else H[0]!==e.BACK&&(H[0]=e.BACK,le=!0);le&&e.drawBuffers(H)}function We(R){return b!==R?(e.useProgram(R),b=R,!0):!1}const Ne={[Pn]:e.FUNC_ADD,[ko]:e.FUNC_SUBTRACT,[Vo]:e.FUNC_REVERSE_SUBTRACT};Ne[Zs]=e.MIN,Ne[$s]=e.MAX;const Ue={[is]:e.ZERO,[ns]:e.ONE,[ts]:e.SRC_COLOR,[es]:e.SRC_ALPHA,[Jo]:e.SRC_ALPHA_SATURATE,[jo]:e.DST_COLOR,[Qo]:e.DST_ALPHA,[$o]:e.ONE_MINUS_SRC_COLOR,[Zo]:e.ONE_MINUS_SRC_ALPHA,[Ko]:e.ONE_MINUS_DST_COLOR,[Yo]:e.ONE_MINUS_DST_ALPHA,[qo]:e.CONSTANT_COLOR,[Xo]:e.ONE_MINUS_CONSTANT_COLOR,[Wo]:e.CONSTANT_ALPHA,[zo]:e.ONE_MINUS_CONSTANT_ALPHA};function rt(R,K,H,le,ne,re,be,Be,te,Ce){if(R===Tn){f===!0&&(we(e.BLEND),f=!1);return}if(f===!1&&(oe(e.BLEND),f=!0),R!==Cs){if(R!==l||Ce!==U){if((S!==Pn||P!==Pn)&&(e.blendEquation(e.FUNC_ADD),S=Pn,P=Pn),Ce)switch(R){case Jn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ma:e.blendFunc(e.ONE,e.ONE);break;case ha:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case pa:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ot("WebGLState: Invalid blending: ",R);break}else switch(R){case Jn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ma:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ha:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pa:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",R);break}L=null,E=null,T=null,s=null,v.set(0,0,0),k=0,l=R,U=Ce}return}ne=ne||K,re=re||H,be=be||le,(K!==S||ne!==P)&&(e.blendEquationSeparate(Ne[K],Ne[ne]),S=K,P=ne),(H!==L||le!==E||re!==T||be!==s)&&(e.blendFuncSeparate(Ue[H],Ue[le],Ue[re],Ue[be]),L=H,E=le,T=re,s=be),(Be.equals(v)===!1||te!==k)&&(e.blendColor(Be.r,Be.g,Be.b,te),v.copy(Be),k=te),l=R,U=!1}function $e(R,K){R.side===Ot?we(e.CULL_FACE):oe(e.CULL_FACE);let H=R.side===Ut;K&&(H=!H),dt(H),R.blending===Jn&&R.transparent===!1?rt(Tn):rt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),a.setMask(R.colorWrite);const le=R.stencilWrite;c.setTest(le),le&&(c.setMask(R.stencilWriteMask),c.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),c.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ut(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):we(e.SAMPLE_ALPHA_TO_COVERAGE)}function dt(R){I!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),I=R)}function Qe(R){R!==bs?(oe(e.CULL_FACE),R!==V&&(R===ua?e.cullFace(e.BACK):R===ws?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):we(e.CULL_FACE),V=R}function Rt(R){R!==$&&(G&&e.lineWidth(R),$=R)}function ut(R,K,H){R?(oe(e.POLYGON_OFFSET_FILL),(D!==K||Q!==H)&&(D=K,Q=H,o.getReversed()&&(K=-K,H=-H),e.polygonOffset(K,H))):we(e.POLYGON_OFFSET_FILL)}function ve(R){R?oe(e.SCISSOR_TEST):we(e.SCISSOR_TEST)}function De(R){R===void 0&&(R=e.TEXTURE0+Y-1),B!==R&&(e.activeTexture(R),B=R)}function je(R,K,H){H===void 0&&(B===null?H=e.TEXTURE0+Y-1:H=B);let le=J[H];le===void 0&&(le={type:void 0,texture:void 0},J[H]=le),(le.type!==R||le.texture!==K)&&(B!==H&&(e.activeTexture(H),B=H),e.bindTexture(R,K||Te[R]),le.type=R,le.texture=K)}function w(){const R=J[B];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Je(){try{e.compressedTexImage2D(...arguments)}catch(R){ot("WebGLState:",R)}}function He(){try{e.compressedTexImage3D(...arguments)}catch(R){ot("WebGLState:",R)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(R){ot("WebGLState:",R)}}function ae(){try{e.texSubImage3D(...arguments)}catch(R){ot("WebGLState:",R)}}function Ye(){try{e.compressedTexSubImage2D(...arguments)}catch(R){ot("WebGLState:",R)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(R){ot("WebGLState:",R)}}function Pe(){try{e.texStorage2D(...arguments)}catch(R){ot("WebGLState:",R)}}function _(){try{e.texStorage3D(...arguments)}catch(R){ot("WebGLState:",R)}}function d(){try{e.texImage2D(...arguments)}catch(R){ot("WebGLState:",R)}}function y(){try{e.texImage3D(...arguments)}catch(R){ot("WebGLState:",R)}}function j(R){return g[R]!==void 0?g[R]:e.getParameter(R)}function Z(R,K){g[R]!==K&&(e.pixelStorei(R,K),g[R]=K)}function ie(R){W.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),W.copy(R))}function fe(R){ue.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),ue.copy(R))}function z(R,K){let H=p.get(K);H===void 0&&(H=new WeakMap,p.set(K,H));let le=H.get(R);le===void 0&&(le=e.getUniformBlockIndex(K,R.name),e.uniformBlockBinding(K,le,le),H.set(R,le))}function X(R,K,H){const ne=p.get(K).get(R);h[ne]!==H&&(e.bindBufferBase(e.UNIFORM_BUFFER,ne,H),h[ne]=H)}function se(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),A={},g={},B=null,J={},x={},h={},m=new WeakMap,M=[],b=null,f=!1,l=null,S=null,L=null,E=null,P=null,T=null,s=null,v=new et(0,0,0),k=0,U=!1,I=null,V=null,$=null,D=null,Q=null,W.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),c.reset()}return{buffers:{color:a,depth:o,stencil:c},enable:oe,disable:we,bindFramebuffer:tt,drawBuffers:Re,useProgram:We,setBlending:rt,setMaterial:$e,setFlipSided:dt,setCullFace:Qe,setLineWidth:Rt,setPolygonOffset:ut,setScissorTest:ve,activeTexture:De,bindTexture:je,unbindTexture:w,compressedTexImage2D:Je,compressedTexImage3D:He,texImage2D:d,texImage3D:y,pixelStorei:Z,getParameter:j,updateUBOMapping:z,uniformBlockBinding:X,texStorage2D:Pe,texStorage3D:_,texSubImage2D:Oe,texSubImage3D:ae,compressedTexSubImage2D:Ye,compressedTexSubImage3D:xe,scissor:ie,viewport:fe,reset:se}}function qu(e,n,t,i,r,a,o){const c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new xt,A=new WeakMap,g=new Set;let x;const m=new WeakMap,M=new Set,b=new FinalizationRegistry(_=>M.delete(_));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(_,d){return f?new OffscreenCanvas(_,d):ks("canvas")}function S(_,d,y){let j=1;const Z=Pe(_);if((Z.width>y||Z.height>y)&&(j=y/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){const ie=Math.floor(j*Z.width),fe=Math.floor(j*Z.height);x===void 0&&(x=l(ie,fe));const z=d?l(ie,fe):x;return z.width=ie,z.height=fe,z.getContext("2d").drawImage(_,0,0,ie,fe),Ze("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ie+"x"+fe+")."),z}else return"data"in _&&Ze("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),_;return _}function L(_){return _.generateMipmaps}function E(_){e.generateMipmap(_)}function P(_){return _.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?e.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(_,d,y,j,Z,ie=!1){if(_!==null){if(e[_]!==void 0)return e[_];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let fe;j&&(fe=n.get("EXT_texture_norm16"),fe||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=d;if(d===e.RED&&(y===e.FLOAT&&(z=e.R32F),y===e.HALF_FLOAT&&(z=e.R16F),y===e.UNSIGNED_BYTE&&(z=e.R8),y===e.UNSIGNED_SHORT&&fe&&(z=fe.R16_EXT),y===e.SHORT&&fe&&(z=fe.R16_SNORM_EXT)),d===e.RED_INTEGER&&(y===e.UNSIGNED_BYTE&&(z=e.R8UI),y===e.UNSIGNED_SHORT&&(z=e.R16UI),y===e.UNSIGNED_INT&&(z=e.R32UI),y===e.BYTE&&(z=e.R8I),y===e.SHORT&&(z=e.R16I),y===e.INT&&(z=e.R32I)),d===e.RG&&(y===e.FLOAT&&(z=e.RG32F),y===e.HALF_FLOAT&&(z=e.RG16F),y===e.UNSIGNED_BYTE&&(z=e.RG8),y===e.UNSIGNED_SHORT&&fe&&(z=fe.RG16_EXT),y===e.SHORT&&fe&&(z=fe.RG16_SNORM_EXT)),d===e.RG_INTEGER&&(y===e.UNSIGNED_BYTE&&(z=e.RG8UI),y===e.UNSIGNED_SHORT&&(z=e.RG16UI),y===e.UNSIGNED_INT&&(z=e.RG32UI),y===e.BYTE&&(z=e.RG8I),y===e.SHORT&&(z=e.RG16I),y===e.INT&&(z=e.RG32I)),d===e.RGB_INTEGER&&(y===e.UNSIGNED_BYTE&&(z=e.RGB8UI),y===e.UNSIGNED_SHORT&&(z=e.RGB16UI),y===e.UNSIGNED_INT&&(z=e.RGB32UI),y===e.BYTE&&(z=e.RGB8I),y===e.SHORT&&(z=e.RGB16I),y===e.INT&&(z=e.RGB32I)),d===e.RGBA_INTEGER&&(y===e.UNSIGNED_BYTE&&(z=e.RGBA8UI),y===e.UNSIGNED_SHORT&&(z=e.RGBA16UI),y===e.UNSIGNED_INT&&(z=e.RGBA32UI),y===e.BYTE&&(z=e.RGBA8I),y===e.SHORT&&(z=e.RGBA16I),y===e.INT&&(z=e.RGBA32I)),d===e.RGB&&(y===e.UNSIGNED_SHORT&&fe&&(z=fe.RGB16_EXT),y===e.SHORT&&fe&&(z=fe.RGB16_SNORM_EXT),y===e.UNSIGNED_INT_5_9_9_9_REV&&(z=e.RGB9_E5),y===e.UNSIGNED_INT_10F_11F_11F_REV&&(z=e.R11F_G11F_B10F)),d===e.RGBA){const X=ie?Wr:ct.getTransfer(Z);y===e.FLOAT&&(z=e.RGBA32F),y===e.HALF_FLOAT&&(z=e.RGBA16F),y===e.UNSIGNED_BYTE&&(z=X===at?e.SRGB8_ALPHA8:e.RGBA8),y===e.UNSIGNED_SHORT&&fe&&(z=fe.RGBA16_EXT),y===e.SHORT&&fe&&(z=fe.RGBA16_SNORM_EXT),y===e.UNSIGNED_SHORT_4_4_4_4&&(z=e.RGBA4),y===e.UNSIGNED_SHORT_5_5_5_1&&(z=e.RGB5_A1)}return(z===e.R16F||z===e.R32F||z===e.RG16F||z===e.RG32F||z===e.RGBA16F||z===e.RGBA32F)&&n.get("EXT_color_buffer_float"),z}function s(_,d){let y;return _?d===null||d===hn||d===Rn?y=e.DEPTH24_STENCIL8:d===jt?y=e.DEPTH32F_STENCIL8:d===ti&&(y=e.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):d===null||d===hn||d===Rn?y=e.DEPTH_COMPONENT24:d===jt?y=e.DEPTH_COMPONENT32F:d===ti&&(y=e.DEPTH_COMPONENT16),y}function v(_,d){return L(_)===!0||_.isFramebufferTexture&&_.minFilter!==ln&&_.minFilter!==Ft?Math.log2(Math.max(d.width,d.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?d.mipmaps.length:1}function k(_){const d=new WeakRef(_);i.get(_).__ref=d,M.add(d),b.register(_,d,d)}function U(_){const d=i.get(_).__ref;d!==void 0&&(M.delete(d),b.unregister(d))}function I(_){$(_.target)}function V(_){D(_.target)}function $(_){_.removeEventListener("dispose",I),U(_),Y(_),_.isVideoTexture&&A.delete(_),_.isHTMLTexture&&g.delete(_)}function D(_){_.removeEventListener("dispose",V),U(_),ee(_)}function Q(){for(const _ of M){const d=_.deref();d!==void 0&&(d.isRenderTarget===!0?D(d):$(d))}M.clear(),g.clear()}function Y(_){const d=i.get(_);if(d.__webglInit===void 0)return;const y=_.source,j=m.get(y);if(j){const Z=j[d.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&G(_),Object.keys(j).length===0&&m.delete(y)}i.remove(_)}function G(_){const d=i.get(_);e.deleteTexture(d.__webglTexture);const y=_.source,j=m.get(y);delete j[d.__cacheKey],o.memory.textures--}function ee(_){const d=i.get(_);d.__depthDisposeCallback&&d.__depthDisposeCallback();const y=_.depthTexture;if(y&&y.renderTarget===_&&$(y),_.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(d.__webglFramebuffer[Z]))for(let ie=0;ie<d.__webglFramebuffer[Z].length;ie++)e.deleteFramebuffer(d.__webglFramebuffer[Z][ie]);else e.deleteFramebuffer(d.__webglFramebuffer[Z]);d.__webglDepthbuffer&&e.deleteRenderbuffer(d.__webglDepthbuffer[Z])}else{if(Array.isArray(d.__webglFramebuffer))for(let Z=0;Z<d.__webglFramebuffer.length;Z++)e.deleteFramebuffer(d.__webglFramebuffer[Z]);else e.deleteFramebuffer(d.__webglFramebuffer);if(d.__webglDepthbuffer&&e.deleteRenderbuffer(d.__webglDepthbuffer),d.__webglMultisampledFramebuffer&&e.deleteFramebuffer(d.__webglMultisampledFramebuffer),d.__webglColorRenderbuffer)for(let Z=0;Z<d.__webglColorRenderbuffer.length;Z++)d.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(d.__webglColorRenderbuffer[Z]);d.__webglDepthRenderbuffer&&e.deleteRenderbuffer(d.__webglDepthRenderbuffer)}const j=_.textures;for(let Z=0,ie=j.length;Z<ie;Z++){const fe=i.get(j[Z]);fe.__webglTexture&&(e.deleteTexture(fe.__webglTexture),o.memory.textures--),i.remove(j[Z])}i.remove(_)}let q=0;function B(){q=0}function J(){return q}function ge(_){q=_}function Le(){const _=q;return _>=r.maxTextures&&Ze("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,_}function W(_){const d=[];return d.push(_.wrapS),d.push(_.wrapT),d.push(_.wrapR||0),d.push(_.magFilter),d.push(_.minFilter),d.push(_.anisotropy),d.push(_.internalFormat),d.push(_.format),d.push(_.type),d.push(_.generateMipmaps),d.push(_.mipmapsAutoUpdate),d.push(_.premultiplyAlpha),d.push(_.flipY),d.push(_.unpackAlignment),d.push(_.colorSpace),d.join()}function ue(_,d){const y=i.get(_);if(_.isVideoTexture&&Ye(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&y.__version!==_.version){const j=_.image;if(j===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{$e(y,_,d);return}}else _.isExternalTexture&&(y.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,y.__webglTexture,e.TEXTURE0+d)}function me(_,d){const y=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&y.__version!==_.version){$e(y,_,d);return}else _.isExternalTexture&&(y.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,y.__webglTexture,e.TEXTURE0+d)}function Te(_,d){const y=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&y.__version!==_.version){$e(y,_,d);return}t.bindTexture(e.TEXTURE_3D,y.__webglTexture,e.TEXTURE0+d)}function oe(_,d){const y=i.get(_);if(_.version>0&&y.__version!==_.version){dt(y,_,d);return}t.bindTexture(e.TEXTURE_CUBE_MAP,y.__webglTexture,e.TEXTURE0+d)}const we={[ki]:e.REPEAT,[Pi]:e.CLAMP_TO_EDGE,[as]:e.MIRRORED_REPEAT},tt={[ln]:e.NEAREST,[rs]:e.NEAREST_MIPMAP_NEAREST,[qn]:e.NEAREST_MIPMAP_LINEAR,[Ft]:e.LINEAR,[hi]:e.LINEAR_MIPMAP_NEAREST,[Qt]:e.LINEAR_MIPMAP_LINEAR},Re={[fs]:e.NEVER,[Lr]:e.ALWAYS,[cs]:e.LESS,[Pr]:e.LEQUAL,[ls]:e.EQUAL,[Cr]:e.GEQUAL,[ss]:e.GREATER,[os]:e.NOTEQUAL};function We(_,d){if(d.type===jt&&n.has("OES_texture_float_linear")===!1&&(d.magFilter===Ft||d.magFilter===hi||d.magFilter===qn||d.magFilter===Qt||d.minFilter===Ft||d.minFilter===hi||d.minFilter===qn||d.minFilter===Qt)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(_,e.TEXTURE_WRAP_S,we[d.wrapS]),e.texParameteri(_,e.TEXTURE_WRAP_T,we[d.wrapT]),(_===e.TEXTURE_3D||_===e.TEXTURE_2D_ARRAY)&&e.texParameteri(_,e.TEXTURE_WRAP_R,we[d.wrapR]),e.texParameteri(_,e.TEXTURE_MAG_FILTER,tt[d.magFilter]),e.texParameteri(_,e.TEXTURE_MIN_FILTER,tt[d.minFilter]),d.compareFunction&&(e.texParameteri(_,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(_,e.TEXTURE_COMPARE_FUNC,Re[d.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(d.magFilter===ln||d.minFilter!==qn&&d.minFilter!==Qt||d.type===jt&&n.has("OES_texture_float_linear")===!1)return;if(d.anisotropy>1||i.get(d).__currentAnisotropy){const y=n.get("EXT_texture_filter_anisotropic");e.texParameterf(_,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(d.anisotropy,r.getMaxAnisotropy())),i.get(d).__currentAnisotropy=d.anisotropy}}}function Ne(_,d){let y=!1;_.__webglInit===void 0&&(_.__webglInit=!0,d.addEventListener("dispose",I),k(d));const j=d.source;let Z=m.get(j);Z===void 0&&(Z={},m.set(j,Z));const ie=W(d);if(ie!==_.__cacheKey){Z[ie]===void 0&&(Z[ie]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,y=!0),Z[ie].usedTimes++;const fe=Z[_.__cacheKey];fe!==void 0&&(Z[_.__cacheKey].usedTimes--,fe.usedTimes===0&&G(d)),_.__cacheKey=ie,_.__webglTexture=Z[ie].texture}return y}function Ue(_,d,y){return Math.floor(Math.floor(_/y)/d)}function rt(_,d,y,j){const ie=_.updateRanges;if(ie.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,d.width,d.height,y,j,d.data);else{ie.sort((R,K)=>R.start-K.start);let fe=0;for(let R=1;R<ie.length;R++){const K=ie[fe],H=ie[R],le=K.start+K.count,ne=Ue(H.start,d.width,4),re=Ue(K.start,d.width,4);H.start<=le+1&&ne===re&&Ue(H.start+H.count-1,d.width,4)===ne?K.count=Math.max(K.count,H.start+H.count-K.start):(++fe,ie[fe]=H)}ie.length=fe+1;const z=t.getParameter(e.UNPACK_ROW_LENGTH),X=t.getParameter(e.UNPACK_SKIP_PIXELS),se=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,d.width);for(let R=0,K=ie.length;R<K;R++){const H=ie[R],le=Math.floor(H.start/4),ne=Math.ceil(H.count/4),re=le%d.width,be=Math.floor(le/d.width),Be=ne,te=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,re),t.pixelStorei(e.UNPACK_SKIP_ROWS,be),t.texSubImage2D(e.TEXTURE_2D,0,re,be,Be,te,y,j,d.data)}_.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,z),t.pixelStorei(e.UNPACK_SKIP_PIXELS,X),t.pixelStorei(e.UNPACK_SKIP_ROWS,se)}}function $e(_,d,y){let j=e.TEXTURE_2D;(d.isDataArrayTexture||d.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),d.isData3DTexture&&(j=e.TEXTURE_3D);const Z=Ne(_,d),ie=d.source;t.bindTexture(j,_.__webglTexture,e.TEXTURE0+y);const fe=i.get(ie);if(ie.version!==fe.__version||Z===!0){if(t.activeTexture(e.TEXTURE0+y),(typeof ImageBitmap<"u"&&d.image instanceof ImageBitmap)===!1){const te=ct.getPrimaries(ct.workingColorSpace),Ce=d.colorSpace===xn?null:ct.getPrimaries(d.colorSpace),Fe=d.colorSpace===xn||te===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,d.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(e.UNPACK_ALIGNMENT,d.unpackAlignment);let X=S(d.image,!1,r.maxTextureSize);X=xe(d,X);const se=a.convert(d.format,d.colorSpace),R=a.convert(d.type);let K=T(d.internalFormat,se,R,d.normalized,d.colorSpace,d.isVideoTexture);We(j,d);let H;const le=d.mipmaps,ne=d.isVideoTexture!==!0,re=fe.__version===void 0||Z===!0,be=ie.dataReady,Be=v(d,X);if(d.isDepthTexture)K=s(d.format===cn,d.type),re&&(ne?t.texStorage2D(e.TEXTURE_2D,1,K,X.width,X.height):t.texImage2D(e.TEXTURE_2D,0,K,X.width,X.height,0,se,R,null));else if(d.isDataTexture)if(le.length>0){ne&&re&&t.texStorage2D(e.TEXTURE_2D,Be,K,le[0].width,le[0].height);for(let te=0,Ce=le.length;te<Ce;te++)H=le[te],ne?be&&t.texSubImage2D(e.TEXTURE_2D,te,0,0,H.width,H.height,se,R,H.data):t.texImage2D(e.TEXTURE_2D,te,K,H.width,H.height,0,se,R,H.data);d.generateMipmaps=!1}else ne?(re&&t.texStorage2D(e.TEXTURE_2D,Be,K,X.width,X.height),be&&rt(d,X,se,R)):t.texImage2D(e.TEXTURE_2D,0,K,X.width,X.height,0,se,R,X.data);else if(d.isCompressedTexture)if(d.isCompressedArrayTexture){ne&&re&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Be,K,le[0].width,le[0].height,X.depth);for(let te=0,Ce=le.length;te<Ce;te++)if(H=le[te],d.format!==Jt)if(se!==null)if(ne){if(be)if(d.layerUpdates.size>0){const Fe=Ya(H.width,H.height,d.format,d.type);for(const pe of d.layerUpdates){const Ke=H.data.subarray(pe*Fe/H.data.BYTES_PER_ELEMENT,(pe+1)*Fe/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,pe,H.width,H.height,1,se,Ke)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,H.width,H.height,X.depth,se,H.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,te,K,H.width,H.height,X.depth,0,H.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?be&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,H.width,H.height,X.depth,se,R,H.data):t.texImage3D(e.TEXTURE_2D_ARRAY,te,K,H.width,H.height,X.depth,0,se,R,H.data);d.layerUpdates.size>0&&d.clearLayerUpdates()}else{ne&&re&&t.texStorage2D(e.TEXTURE_2D,Be,K,le[0].width,le[0].height);for(let te=0,Ce=le.length;te<Ce;te++)H=le[te],d.format!==Jt?se!==null?ne?be&&t.compressedTexSubImage2D(e.TEXTURE_2D,te,0,0,H.width,H.height,se,H.data):t.compressedTexImage2D(e.TEXTURE_2D,te,K,H.width,H.height,0,H.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?be&&t.texSubImage2D(e.TEXTURE_2D,te,0,0,H.width,H.height,se,R,H.data):t.texImage2D(e.TEXTURE_2D,te,K,H.width,H.height,0,se,R,H.data)}else if(d.isDataArrayTexture)if(ne){if(re&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Be,K,X.width,X.height,X.depth),be)if(d.layerUpdates.size>0){const te=Ya(X.width,X.height,d.format,d.type);for(const Ce of d.layerUpdates){const Fe=X.data.subarray(Ce*te/X.data.BYTES_PER_ELEMENT,(Ce+1)*te/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ce,X.width,X.height,1,se,R,Fe)}d.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,se,R,X.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,K,X.width,X.height,X.depth,0,se,R,X.data);else if(d.isData3DTexture)ne?(re&&t.texStorage3D(e.TEXTURE_3D,Be,K,X.width,X.height,X.depth),be&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,se,R,X.data)):t.texImage3D(e.TEXTURE_3D,0,K,X.width,X.height,X.depth,0,se,R,X.data);else if(d.isFramebufferTexture){if(re)if(ne)t.texStorage2D(e.TEXTURE_2D,Be,K,X.width,X.height);else{let te=X.width,Ce=X.height;for(let Fe=0;Fe<Be;Fe++)t.texImage2D(e.TEXTURE_2D,Fe,K,te,Ce,0,se,R,null),te>>=1,Ce>>=1}}else if(d.isHTMLTexture){if("texElementImage2D"in e){const te=e.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),X.parentNode!==te){te.appendChild(X),g.add(d),te.onpaint=Ce=>{const Fe=Ce.changedElements;for(const pe of g)Fe.includes(pe.image)&&(pe.needsUpdate=!0)},te.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,X);else{const Fe=e.RGBA,pe=e.RGBA,Ke=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Fe,pe,Ke,X)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(le.length>0){if(ne&&re){const te=Pe(le[0]);t.texStorage2D(e.TEXTURE_2D,Be,K,te.width,te.height)}for(let te=0,Ce=le.length;te<Ce;te++)H=le[te],ne?be&&t.texSubImage2D(e.TEXTURE_2D,te,0,0,se,R,H):t.texImage2D(e.TEXTURE_2D,te,K,se,R,H);d.generateMipmaps=!1}else if(ne){if(re){const te=Pe(X);t.texStorage2D(e.TEXTURE_2D,Be,K,te.width,te.height)}be&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,se,R,X)}else t.texImage2D(e.TEXTURE_2D,0,K,se,R,X);L(d)&&d.mipmapsAutoUpdate===!0&&E(j),fe.__version=ie.version,d.onUpdate&&d.onUpdate(d)}_.__version=d.version}function dt(_,d,y){if(d.image.length!==6)return;const j=Ne(_,d),Z=d.source;t.bindTexture(e.TEXTURE_CUBE_MAP,_.__webglTexture,e.TEXTURE0+y);const ie=i.get(Z);if(Z.version!==ie.__version||j===!0){t.activeTexture(e.TEXTURE0+y);const fe=ct.getPrimaries(ct.workingColorSpace),z=d.colorSpace===xn?null:ct.getPrimaries(d.colorSpace),X=d.colorSpace===xn||fe===z?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,d.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,d.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const se=d.isCompressedTexture||d.image[0].isCompressedTexture,R=d.image[0]&&d.image[0].isDataTexture,K=[];for(let pe=0;pe<6;pe++)!se&&!R?K[pe]=S(d.image[pe],!0,r.maxCubemapSize):K[pe]=R?d.image[pe].image:d.image[pe],K[pe]=xe(d,K[pe]);const H=K[0],le=a.convert(d.format,d.colorSpace),ne=a.convert(d.type);let re=T(d.internalFormat,le,ne,d.normalized,d.colorSpace);const be=d.isVideoTexture!==!0,Be=ie.__version===void 0||j===!0,te=Z.dataReady;let Ce=v(d,H);We(e.TEXTURE_CUBE_MAP,d);let Fe;if(d.isDepthTexture){if(re=s(d.format===cn,d.type),Be)if(be)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,re,H.width,H.height);else for(let pe=0;pe<6;pe++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,re,H.width,H.height,0,le,ne,null)}else if(se){be&&Be&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Ce,re,H.width,H.height);for(let pe=0;pe<6;pe++){Fe=K[pe].mipmaps;for(let Ke=0;Ke<Fe.length;Ke++){const gt=Fe[Ke];d.format!==Jt?le!==null?be?te&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke,0,0,gt.width,gt.height,le,gt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke,re,gt.width,gt.height,0,gt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke,0,0,gt.width,gt.height,le,ne,gt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke,re,gt.width,gt.height,0,le,ne,gt.data)}}}else{if(Fe=d.mipmaps,be&&Be){Fe.length>0&&Ce++;const pe=Pe(K[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Ce,re,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(R){be?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,K[pe].width,K[pe].height,le,ne,K[pe].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,re,K[pe].width,K[pe].height,0,le,ne,K[pe].data);for(let Ke=0;Ke<Fe.length;Ke++){const Zt=Fe[Ke].image[pe].image;be?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke+1,0,0,Zt.width,Zt.height,le,ne,Zt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke+1,re,Zt.width,Zt.height,0,le,ne,Zt.data)}}else{be?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,le,ne,K[pe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,re,le,ne,K[pe]);for(let Ke=0;Ke<Fe.length;Ke++){const gt=Fe[Ke];be?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke+1,0,0,le,ne,gt.image[pe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke+1,re,le,ne,gt.image[pe])}}}L(d)&&d.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),ie.__version=Z.version,d.onUpdate&&d.onUpdate(d)}_.__version=d.version}function Qe(_,d,y,j,Z,ie){const fe=a.convert(y.format,y.colorSpace),z=a.convert(y.type),X=T(y.internalFormat,fe,z,y.normalized,y.colorSpace),se=i.get(d),R=i.get(y);if(R.__renderTarget=d,!se.__hasExternalTextures){const K=Math.max(1,d.width>>ie),H=Math.max(1,d.height>>ie);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?t.texImage3D(Z,ie,X,K,H,d.depth,0,fe,z,null):t.texImage2D(Z,ie,X,K,H,0,fe,z,null)}t.bindFramebuffer(e.FRAMEBUFFER,_),ae(d)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,Z,R.__webglTexture,0,Oe(d)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,Z,R.__webglTexture,ie),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Rt(_,d,y){if(e.bindRenderbuffer(e.RENDERBUFFER,_),d.depthBuffer){const j=d.depthTexture,Z=j&&j.isDepthTexture?j.type:null,ie=s(d.stencilBuffer,Z),fe=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ae(d)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(d),ie,d.width,d.height):y?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(d),ie,d.width,d.height):e.renderbufferStorage(e.RENDERBUFFER,ie,d.width,d.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,fe,e.RENDERBUFFER,_)}else{const j=d.textures;for(let Z=0;Z<j.length;Z++){const ie=j[Z],fe=a.convert(ie.format,ie.colorSpace),z=a.convert(ie.type),X=T(ie.internalFormat,fe,z,ie.normalized,ie.colorSpace);ae(d)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(d),X,d.width,d.height):y?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(d),X,d.width,d.height):e.renderbufferStorage(e.RENDERBUFFER,X,d.width,d.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ut(_,d,y){const j=d.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,_),!(d.depthTexture&&d.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=i.get(d.depthTexture);Z.__renderTarget=d;const ie=j?d.depthTexture.image[0]:d.depthTexture.image;(!Z.__webglTexture||ie.width!==d.width||ie.height!==d.height)&&(ie.width=d.width,ie.height=d.height,d.depthTexture.needsUpdate=!0),j?oe(d.depthTexture,0):ue(d.depthTexture,0);const fe=Z.__webglTexture,z=Oe(d),X=j?e.TEXTURE_CUBE_MAP_POSITIVE_X+y:e.TEXTURE_2D,se=d.depthTexture.format===cn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(d.depthTexture.format===Fn)ae(d)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,X,fe,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,se,X,fe,0);else if(d.depthTexture.format===cn)ae(d)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,X,fe,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,se,X,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(_){const d=i.get(_),y=_.isWebGLCubeRenderTarget===!0;if(d.__boundDepthTexture!==_.depthTexture){const j=_.depthTexture;if(d.__depthDisposeCallback&&d.__depthDisposeCallback(),j){const Z=()=>{delete d.__boundDepthTexture,delete d.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),d.__depthDisposeCallback=Z}d.__boundDepthTexture=j}if(_.depthTexture&&!d.__autoAllocateDepthBuffer)if(y)for(let j=0;j<6;j++)ut(d.__webglFramebuffer[j],_,j);else _.texture.mipmaps.length>0?ut(d.__webglFramebuffer[0],_,0):ut(d.__webglFramebuffer,_,0);else if(y){d.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer[j]),d.__webglDepthbuffer[j]===void 0)d.__webglDepthbuffer[j]=e.createRenderbuffer(),Rt(d.__webglDepthbuffer[j],_,!1);else{const Z=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=d.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,ie)}}else if(_.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer),d.__webglDepthbuffer===void 0)d.__webglDepthbuffer=e.createRenderbuffer(),Rt(d.__webglDepthbuffer,_,!1);else{const Z=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=d.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,ie)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function De(_,d,y){const j=i.get(_);d!==void 0&&Qe(j.__webglFramebuffer,_,_.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),y!==void 0&&ve(_)}function je(_){const d=_.texture,y=i.get(_),j=i.get(d);_.addEventListener("dispose",V),k(_);const Z=_.textures,ie=_.isWebGLCubeRenderTarget===!0,fe=Z.length>1;if(fe||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=d.version,o.memory.textures++),ie){y.__webglFramebuffer=[];for(let z=0;z<6;z++)if(d.mipmaps.length>0){y.__webglFramebuffer[z]=[];for(let X=0;X<d.mipmaps.length;X++)y.__webglFramebuffer[z][X]=e.createFramebuffer()}else y.__webglFramebuffer[z]=e.createFramebuffer()}else{if(d.mipmaps.length>0){y.__webglFramebuffer=[];for(let z=0;z<d.mipmaps.length;z++)y.__webglFramebuffer[z]=e.createFramebuffer()}else y.__webglFramebuffer=e.createFramebuffer();if(fe)for(let z=0,X=Z.length;z<X;z++){const se=i.get(Z[z]);se.__webglTexture===void 0&&(se.__webglTexture=e.createTexture(),o.memory.textures++)}if(_.samples>0&&ae(_)===!1){y.__webglMultisampledFramebuffer=e.createFramebuffer(),y.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let z=0;z<Z.length;z++){const X=Z[z];y.__webglColorRenderbuffer[z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,y.__webglColorRenderbuffer[z]);const se=a.convert(X.format,X.colorSpace),R=a.convert(X.type),K=T(X.internalFormat,se,R,X.normalized,X.colorSpace,_.isXRRenderTarget===!0),H=Oe(_);e.renderbufferStorageMultisample(e.RENDERBUFFER,H,K,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+z,e.RENDERBUFFER,y.__webglColorRenderbuffer[z])}e.bindRenderbuffer(e.RENDERBUFFER,null),_.depthBuffer&&(y.__webglDepthRenderbuffer=e.createRenderbuffer(),Rt(y.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ie){t.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),We(e.TEXTURE_CUBE_MAP,d);for(let z=0;z<6;z++)if(d.mipmaps.length>0)for(let X=0;X<d.mipmaps.length;X++)Qe(y.__webglFramebuffer[z][X],_,d,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,X);else Qe(y.__webglFramebuffer[z],_,d,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);L(d)?E(e.TEXTURE_CUBE_MAP):d.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,d.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let z=0,X=Z.length;z<X;z++){const se=Z[z],R=i.get(se);let K=e.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(K=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(K,R.__webglTexture),We(K,se),Qe(y.__webglFramebuffer,_,se,e.COLOR_ATTACHMENT0+z,K,0),L(se)&&E(K)}t.unbindTexture()}else{let z=e.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(z=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(z,j.__webglTexture),We(z,d),d.mipmaps.length>0)for(let X=0;X<d.mipmaps.length;X++)Qe(y.__webglFramebuffer[X],_,d,e.COLOR_ATTACHMENT0,z,X);else Qe(y.__webglFramebuffer,_,d,e.COLOR_ATTACHMENT0,z,0);L(d)?E(z):d.mipmaps.length>0&&e.texParameteri(z,e.TEXTURE_MAX_LEVEL,d.mipmaps.length-1),t.unbindTexture()}_.depthBuffer&&ve(_)}function w(_){const d=_.textures;for(let y=0,j=d.length;y<j;y++){const Z=d[y];if(L(Z)&&Z.mipmapsAutoUpdate===!0){const ie=P(_),fe=i.get(Z).__webglTexture;t.bindTexture(ie,fe),E(ie),t.unbindTexture()}}}const Je=[];function He(_){if(_.samples>0){if(ae(_)===!1){const d=_.textures,y=_.width,j=_.height;let Z=e.COLOR_BUFFER_BIT;const ie=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=i.get(_),z=d.length>1;if(z)for(let se=0;se<d.length;se++)t.bindFramebuffer(e.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+se,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,fe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+se,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let se=0;se<d.length;se++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,fe.__webglColorRenderbuffer[se]);const R=i.get(d[se]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,R,0)}e.blitFramebuffer(0,0,y,j,0,0,y,j,Z,e.NEAREST),h===!0&&(Je.length=0,Je.push(e.COLOR_ATTACHMENT0+se),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Je.push(ie),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Je))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),z)for(let se=0;se<d.length;se++){t.bindFramebuffer(e.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+se,e.RENDERBUFFER,fe.__webglColorRenderbuffer[se]);const R=i.get(d[se]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,fe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+se,e.TEXTURE_2D,R,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&h){const d=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[d])}}}function Oe(_){return Math.min(r.maxSamples,_.samples)}function ae(_){const d=i.get(_);return _.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&d.__useRenderToTexture!==!1}function Ye(_){const d=o.render.frame;A.get(_)!==d&&(A.set(_,d),_.update())}function xe(_,d){const y=_.colorSpace,j=_.format,Z=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||y!==jr&&y!==xn&&(ct.getTransfer(y)===at?(j!==Jt||Z!==kt)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",y)),d}function Pe(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(p.width=_.naturalWidth||_.width,p.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(p.width=_.displayWidth,p.height=_.displayHeight):(p.width=_.width,p.height=_.height),p}this.allocateTextureUnit=Le,this.resetTextureUnits=B,this.getTextureUnits=J,this.setTextureUnits=ge,this.setTexture2D=ue,this.setTexture2DArray=me,this.setTexture3D=Te,this.setTextureCube=oe,this.rebindTextures=De,this.setupRenderTarget=je,this.updateRenderTargetMipmap=w,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=Qe,this.useMultisampledRTT=ae,this.dispose=Q}function Yu(e,n){function t(i,r=xn){let a;const o=ct.getTransfer(r);if(i===kt)return e.UNSIGNED_BYTE;if(i===Fr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Br)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ds)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Us)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Is)return e.BYTE;if(i===ys)return e.SHORT;if(i===ti)return e.UNSIGNED_SHORT;if(i===kr)return e.INT;if(i===hn)return e.UNSIGNED_INT;if(i===jt)return e.FLOAT;if(i===Yt)return e.HALF_FLOAT;if(i===Ns)return e.ALPHA;if(i===Os)return e.RGB;if(i===Jt)return e.RGBA;if(i===Fn)return e.DEPTH_COMPONENT;if(i===cn)return e.DEPTH_STENCIL;if(i===Fs)return e.RED;if(i===Or)return e.RED_INTEGER;if(i===An)return e.RG;if(i===Nr)return e.RG_INTEGER;if(i===yr)return e.RGBA_INTEGER;if(i===gi||i===vi||i===Si||i===xi)if(o===at)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===gi)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vi)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Si)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xi)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===gi)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vi)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Si)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xi)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ga||i===va||i===Sa||i===xa)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ga)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===va)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sa)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xa)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ea||i===Ma||i===Ta||i===Aa||i===Ra||i===Ui||i===ba)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ea||i===Ma)return o===at?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ta)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Aa)return a.COMPRESSED_R11_EAC;if(i===Ra)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Ui)return a.COMPRESSED_RG11_EAC;if(i===ba)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wa||i===Ca||i===Pa||i===La||i===Da||i===Ua||i===Ia||i===ya||i===Na||i===Oa||i===Fa||i===Ba||i===Ga||i===Ha)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===wa)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ca)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pa)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===La)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Da)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ua)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ia)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ya)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Na)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oa)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fa)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ba)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ga)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ha)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Va||i===ka||i===za)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===Va)return o===at?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ka)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===za)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wa||i===Xa||i===Ii||i===qa)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===Wa)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Xa)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ii)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qa)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Ku=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zu=`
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

}`;class $u{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Vr(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Kt({vertexShader:Ku,fragmentShader:Zu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qu extends ms{constructor(n,t){super();const i=this;let r=null,a=1,o=null,c="local-floor",h=1,p=null,A=null,g=null,x=null,m=null,M=null;const b=typeof XRWebGLBinding<"u",f=new $u,l={},S=t.getContextAttributes();let L=null,E=null;const P=[],T=[],s=new xt;let v=null,k=null;const U=new mi;U.viewport=new Ct;const I=new mi;I.viewport=new Ct;const V=[U,I],$=new _s;let D=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ue=P[W];return ue===void 0&&(ue=new _i,P[W]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(W){let ue=P[W];return ue===void 0&&(ue=new _i,P[W]=ue),ue.getGripSpace()},this.getHand=function(W){let ue=P[W];return ue===void 0&&(ue=new _i,P[W]=ue),ue.getHandSpace()};function Y(W){const ue=T.indexOf(W.inputSource);if(ue===-1)return;const me=P[ue];me!==void 0&&(me.update(W.inputSource,W.frame,p||o),me.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",ee);for(let W=0;W<P.length;W++){const ue=T[W];ue!==null&&(T[W]=null,P[W].disconnect(ue))}D=null,Q=null,f.reset();for(const W in l)delete l[W];if(n.setRenderTarget(L),m=null,x=null,g=null,r=null,E=null,Le.stop(),i.isPresenting=!1,n.setPixelRatio(v),n.setSize(s.width,s.height,!1),k!==null){const W=k.camera;W.fov=k.fov,W.zoom=k.zoom,W.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){c=W,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||o},this.setReferenceSpace=function(W){p=W},this.getBaseLayer=function(){return x!==null?x:m},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(r,t)),g},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(L=n.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",G),r.addEventListener("inputsourceschange",ee),S.xrCompatible!==!0&&await t.makeXRCompatible(),v=n.getPixelRatio(),n.getSize(s),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Te=null,oe=null;S.depth&&(oe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=S.stencil?cn:Fn,Te=S.stencil?Rn:hn);const we={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:a};g=this.getBinding(),x=g.createProjectionLayer(we),r.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),E=new Bt(x.textureWidth,x.textureHeight,{format:Jt,type:kt,depthTexture:new pn(x.textureWidth,x.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:S.stencil,colorSpace:n.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:m}),n.setPixelRatio(1),n.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Bt(m.framebufferWidth,m.framebufferHeight,{format:Jt,type:kt,colorSpace:n.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(h),p=null,o=await r.requestReferenceSpace(c),Le.setContext(r),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ee(W){for(let ue=0;ue<W.removed.length;ue++){const me=W.removed[ue],Te=T.indexOf(me);Te>=0&&(T[Te]=null,P[Te].disconnect(me))}for(let ue=0;ue<W.added.length;ue++){const me=W.added[ue];let Te=T.indexOf(me);if(Te===-1){for(let we=0;we<P.length;we++)if(we>=T.length){T.push(me),Te=we;break}else if(T[we]===null){T[we]=me,Te=we;break}if(Te===-1)break}const oe=P[Te];oe&&oe.connect(me)}}function q(W,ue){ue===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ue.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let ue=W.near,me=W.far;f.texture!==null&&(f.depthNear>0&&(ue=f.depthNear),f.depthFar>0&&(me=f.depthFar)),$.near=I.near=U.near=ue,$.far=I.far=U.far=me,(D!==$.near||Q!==$.far)&&(r.updateRenderState({depthNear:$.near,depthFar:$.far}),D=$.near,Q=$.far),$.layers.mask=W.layers.mask|6,U.layers.mask=$.layers.mask&-5,I.layers.mask=$.layers.mask&-3;const Te=W.parent,oe=$.cameras;q($,Te);for(let we=0;we<oe.length;we++)q(oe[we],Te);$.projectionMatrix.copy(U.projectionMatrix),$.projectionMatrixInverse.copy(U.projectionMatrixInverse),k===null&&W.isPerspectiveCamera&&(k={camera:W,fov:W.fov,zoom:W.zoom}),B(W,$,Te)};function B(W,ue,me){me===null?W.matrix.copy(ue.matrixWorld):(W.matrix.copy(me.matrixWorld),W.matrix.invert(),W.matrix.multiply(ue.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ue.projectionMatrix),W.projectionMatrixInverse.copy(ue.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=gs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(x===null&&m===null))return h},this.setFoveation=function(W){h=W,x!==null&&(x.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh($)},this.getCameraTexture=function(W){return l[W]};let J=null;function ge(W,ue){if(A=ue.getViewerPose(p||o),M=ue,A!==null){const me=A.views;m!==null&&(n.setRenderTargetFramebuffer(E,m.framebuffer),n.setRenderTarget(E));let Te=!1;me.length!==$.cameras.length&&($.cameras.length=0,Te=!0);for(let Re=0;Re<me.length;Re++){const We=me[Re];let Ne=null;if(m!==null)Ne=m.getViewport(We);else{const rt=g.getViewSubImage(x,We);Ne=rt.viewport,Re===0&&(n.setRenderTargetTextures(E,rt.colorTexture,rt.depthStencilTexture),n.setRenderTarget(E))}let Ue=V[Re];Ue===void 0&&(Ue=new mi,Ue.layers.enable(Re),Ue.viewport=new Ct,V[Re]=Ue),Ue.matrix.fromArray(We.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(We.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Re===0&&($.matrix.copy(Ue.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Te===!0&&$.cameras.push(Ue)}const oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){g=i.getBinding();const Re=g.getDepthInformation(me[0]);Re&&Re.isValid&&Re.texture&&f.init(Re,r.renderState)}if(oe&&oe.includes("camera-access")&&b){n.state.unbindTexture(),g=i.getBinding();for(let Re=0;Re<me.length;Re++){const We=me[Re].camera;if(We){let Ne=l[We];Ne||(Ne=new Vr,l[We]=Ne);const Ue=g.getCameraImage(We);Ne.sourceTexture=Ue}}}}for(let me=0;me<P.length;me++){const Te=T[me],oe=P[me];Te!==null&&oe!==void 0&&oe.update(Te,ue,p||o)}J&&J(W,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),M=null}const Le=new so;Le.setAnimationLoop(ge),this.setAnimationLoop=function(W){J=W},this.dispose=function(){}}}const ju=new Dt,vo=new ze;vo.set(-1,0,0,0,1,0,0,0,1);function Ju(e,n){function t(f,l){f.matrixAutoUpdate===!0&&f.updateMatrix(),l.value.copy(f.matrix)}function i(f,l){l.color.getRGB(f.fogColor.value,Gr(e)),l.isFog?(f.fogNear.value=l.near,f.fogFar.value=l.far):l.isFogExp2&&(f.fogDensity.value=l.density)}function r(f,l,S,L,E){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?a(f,l):l.isMeshLambertMaterial?(a(f,l),l.envMap&&(f.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(a(f,l),g(f,l)):l.isMeshPhongMaterial?(a(f,l),A(f,l),l.envMap&&(f.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(a(f,l),x(f,l),l.isMeshPhysicalMaterial&&m(f,l,E)):l.isMeshMatcapMaterial?(a(f,l),M(f,l)):l.isMeshDepthMaterial?a(f,l):l.isMeshDistanceMaterial?(a(f,l),b(f,l)):l.isMeshNormalMaterial?a(f,l):l.isLineBasicMaterial?(o(f,l),l.isLineDashedMaterial&&c(f,l)):l.isPointsMaterial?h(f,l,S,L):l.isSpriteMaterial?p(f,l):l.isShadowMaterial?(f.color.value.copy(l.color),f.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function a(f,l){f.opacity.value=l.opacity,l.color&&f.diffuse.value.copy(l.color),l.emissive&&f.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(f.map.value=l.map,t(l.map,f.mapTransform)),l.alphaMap&&(f.alphaMap.value=l.alphaMap,t(l.alphaMap,f.alphaMapTransform)),l.bumpMap&&(f.bumpMap.value=l.bumpMap,t(l.bumpMap,f.bumpMapTransform),f.bumpScale.value=l.bumpScale,l.side===Ut&&(f.bumpScale.value*=-1)),l.normalMap&&(f.normalMap.value=l.normalMap,t(l.normalMap,f.normalMapTransform),f.normalScale.value.copy(l.normalScale),l.side===Ut&&f.normalScale.value.negate()),l.displacementMap&&(f.displacementMap.value=l.displacementMap,t(l.displacementMap,f.displacementMapTransform),f.displacementScale.value=l.displacementScale,f.displacementBias.value=l.displacementBias),l.emissiveMap&&(f.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,f.emissiveMapTransform)),l.specularMap&&(f.specularMap.value=l.specularMap,t(l.specularMap,f.specularMapTransform)),l.alphaTest>0&&(f.alphaTest.value=l.alphaTest);const S=n.get(l),L=S.envMap,E=S.envMapRotation;L&&(f.envMap.value=L,f.envMapRotation.value.setFromMatrix4(ju.makeRotationFromEuler(E)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(vo),f.reflectivity.value=l.reflectivity,f.ior.value=l.ior,f.refractionRatio.value=l.refractionRatio),l.lightMap&&(f.lightMap.value=l.lightMap,f.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,f.lightMapTransform)),l.aoMap&&(f.aoMap.value=l.aoMap,f.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,f.aoMapTransform))}function o(f,l){f.diffuse.value.copy(l.color),f.opacity.value=l.opacity,l.map&&(f.map.value=l.map,t(l.map,f.mapTransform))}function c(f,l){f.dashSize.value=l.dashSize,f.totalSize.value=l.dashSize+l.gapSize,f.scale.value=l.scale}function h(f,l,S,L){f.diffuse.value.copy(l.color),f.opacity.value=l.opacity,f.size.value=l.size*S,f.scale.value=L*.5,l.map&&(f.map.value=l.map,t(l.map,f.uvTransform)),l.alphaMap&&(f.alphaMap.value=l.alphaMap,t(l.alphaMap,f.alphaMapTransform)),l.alphaTest>0&&(f.alphaTest.value=l.alphaTest)}function p(f,l){f.diffuse.value.copy(l.color),f.opacity.value=l.opacity,f.rotation.value=l.rotation,l.map&&(f.map.value=l.map,t(l.map,f.mapTransform)),l.alphaMap&&(f.alphaMap.value=l.alphaMap,t(l.alphaMap,f.alphaMapTransform)),l.alphaTest>0&&(f.alphaTest.value=l.alphaTest)}function A(f,l){f.specular.value.copy(l.specular),f.shininess.value=Math.max(l.shininess,1e-4)}function g(f,l){l.gradientMap&&(f.gradientMap.value=l.gradientMap)}function x(f,l){f.metalness.value=l.metalness,l.metalnessMap&&(f.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,f.metalnessMapTransform)),f.roughness.value=l.roughness,l.roughnessMap&&(f.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,f.roughnessMapTransform)),l.envMap&&(f.envMapIntensity.value=l.envMapIntensity)}function m(f,l,S){f.ior.value=l.ior,l.diffuseRoughness>0&&(f.diffuseRoughness.value=l.diffuseRoughness,l.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=l.diffuseRoughnessMap,t(l.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),l.sheen>0&&(f.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),f.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(f.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,f.sheenColorMapTransform)),l.sheenRoughnessMap&&(f.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,f.sheenRoughnessMapTransform))),l.clearcoat>0&&(f.clearcoat.value=l.clearcoat,f.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(f.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,f.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(f.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===Ut&&f.clearcoatNormalScale.value.negate())),l.dispersion>0&&(f.dispersion.value=l.dispersion),l.retroreflectivity>0&&(f.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(f.iridescence.value=l.iridescence,f.iridescenceIOR.value=l.iridescenceIOR,f.iridescenceThicknessMinimum.value=l.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=l.iridescenceThicknessMaximum,l.iridescenceMap&&(f.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,f.iridescenceMapTransform)),l.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),l.transmission>0&&(f.transmission.value=l.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),l.transmissionMap&&(f.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,f.transmissionMapTransform)),f.thickness.value=l.thickness,l.thicknessMap&&(f.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=l.attenuationDistance,f.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(f.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(f.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=l.specularIntensity,f.specularColor.value.copy(l.specularColor),l.specularColorMap&&(f.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,f.specularColorMapTransform)),l.specularIntensityMap&&(f.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,f.specularIntensityMapTransform))}function M(f,l){l.matcap&&(f.matcap.value=l.matcap)}function b(f,l){const S=n.get(l).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ep(e,n,t,i){let r={},a={};function o(S,L){const E=L.program;i.uniformBlockBinding(S,E,r[S.id])}function c(S,L){let E=r[S.id];E===void 0&&(M(S),E=h(S),r[S.id]=E,S.addEventListener("dispose",f));const P=L.program;i.updateUBOMapping(S,P);const T=n.render.frame;a[S.id]!==T&&(p(S),a[S.id]=T)}function h(S){const L=e.createBuffer(),E=S.__size,P=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,L),e.bufferData(e.UNIFORM_BUFFER,E,P),e.bindBuffer(e.UNIFORM_BUFFER,null),L}function p(S){const L=r[S.id],E=S.uniforms,P=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,L);for(let T=0,s=E.length;T<s;T++){const v=E[T];if(Array.isArray(v))for(let k=0,U=v.length;k<U;k++)A(v[k],T,k,P);else A(v,T,0,P)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function A(S,L,E,P){if(x(S,L,E,P)===!0){const T=S.__offset,s=S.value;if(Array.isArray(s)){let v=0;for(let k=0;k<s.length;k++){const U=s[k],I=b(U,!0);g(U,S.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else g(s,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,S.__data)}}function g(S,L,E){typeof S=="number"||typeof S=="boolean"?L[E]=S:S.isMatrix3?(L[E]=S.elements[0],L[E+1]=S.elements[1],L[E+2]=S.elements[2],L[E+3]=0,L[E+4]=S.elements[3],L[E+5]=S.elements[4],L[E+6]=S.elements[5],L[E+7]=0,L[E+8]=S.elements[6],L[E+9]=S.elements[7],L[E+10]=S.elements[8],L[E+11]=0):ArrayBuffer.isView(S)?L.set(S.subarray(0,L.length-E),E):S.toArray(L,E)}function x(S,L,E,P){const T=S.value,s=L+"_"+E;if(Array.isArray(T)){P[s]===void 0&&(P[s]=[]);const v=P[s];let k=!1;for(let U=0;U<T.length;U++)m(T[U],v,U)===!0&&(k=!0);return k}return m(T,P,s)}function m(S,L,E){if(L[E]===void 0)return typeof S=="number"||typeof S=="boolean"?L[E]=S:ArrayBuffer.isView(S)?L[E]=S.slice():L[E]=S.clone(),!0;{const P=L[E];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return L[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(P.equals(S)===!1)return P.copy(S),!0}}return!1}function M(S){const L=S.uniforms;let E=0;const P=16;for(let s=0,v=L.length;s<v;s++){const k=Array.isArray(L[s])?L[s]:[L[s]];for(let U=0,I=k.length;U<I;U++){const V=k[U],$=Array.isArray(V.value)?V.value:[V.value],D=Array.isArray(L[s])||Array.isArray(V.value);let Q=E;for(let G=0,ee=$.length;G<ee;G++){const q=$[G],B=b(q,D),J=E%P,ge=J%B.boundary,Le=J+ge;E+=ge,Le!==0&&P-Le<B.storage&&(E+=P-Le),G===0&&(Q=E),E+=B.storage}const Y=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Y((E-Q)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Q}}const T=E%P;return T>0&&(E+=P-T),S.__size=E,S.__cache={},this}function b(S,L){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",S),L===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function f(S){const L=S.target;L.removeEventListener("dispose",f),e.deleteBuffer(r[L.id]),delete r[L.id],delete a[L.id]}function l(){for(const S in r)e.deleteBuffer(r[S]);r={},a={}}return{bind:o,update:c,dispose:l}}const tp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ht=null;function np(){return Ht===null&&(Ht=new Ur(tp,16,16,An,Yt),Ht.name="DFG_LUT",Ht.minFilter=Ft,Ht.magFilter=Ft,Ht.wrapS=Pi,Ht.wrapT=Pi,Ht.generateMipmaps=!1,Ht.needsUpdate=!0),Ht}class ip{constructor(n={}){const{canvas:t=Fo(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1,outputBufferType:m=kt}=n;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=o;const b=m,f=new Set([yr,Nr,Or]),l=new Set([kt,hn,ti,Rn,Fr,Br]),S=new Uint32Array(4),L=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let P=null,T=null;const s=[],v=[];let k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let I=!1,V=null,$=null,D=null,Q=null;this._outputColorSpace=Hn;let Y=0,G=0,ee=null,q=-1,B=null;const J=new Ct,ge=new Ct;let Le=null;const W=new et(0);let ue=0,me=t.width,Te=t.height,oe=1,we=null,tt=null;const Re=new Ct(0,0,me,Te),We=new Ct(0,0,me,Te);let Ne=!1;const Ue=new wr,rt=new Go;let $e=!1,dt=!1;const Qe=new Dt,Rt=new ye,ut=new Ct,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let De=!1;function je(){return ee===null?oe:1}let w=i;function Je(u,C){return t.getContext(u,C)}let He,Oe,ae,Ye,xe,Pe,_,d,y,j,Z,ie,fe,z,X,se,R,K,H,le,ne,re,be;try{const u={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:A,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bo}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",pe,!1),w===null){const C="webgl2";if(w=Je(C,u),w===null)throw Je(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(u){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ot("WebGLRenderer: "+u.message),u}function Be(){He=new od(w),He.init(),ne=new Yu(w,He),Oe=new Zf(w,He,n,ne),ae=new Xu(w,He),Oe.reversedDepthBuffer&&x&&ae.buffers.depth.setReversed(!0),$=w.createFramebuffer(),D=w.createFramebuffer(),Q=w.createFramebuffer(),Ye=new cd(w),xe=new Du,Pe=new qu(w,He,ae,xe,Oe,ne,Ye),_=new rd(U),d=new fl(w),re=new Yf(w,d),y=new sd(w,d,Ye,re),j=new dd(w,y,d,re,Ye),K=new fd(w,Oe,Pe),X=new $f(xe),Z=new Lu(U,_,He,Oe,re,X),ie=new Ju(U,xe),fe=new Iu,z=new Gu(He),R=new qf(U,_,ae,j,M,h),se=new Wu(U,j,Oe),be=new ep(w,Ye,Oe,ae),H=new Kf(w,He,Ye),le=new ld(w,He,Ye),Ye.programs=Z.programs,U.capabilities=Oe,U.extensions=He,U.properties=xe,U.renderLists=fe,U.shadowMap=se,U.state=ae,U.info=Ye}b!==kt&&(k=new pd(b,t.width,t.height,c,r,a));const te=new Qu(U,w);this.xr=te,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const u=He.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){const u=He.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(u){u!==void 0&&(oe=u,this.setSize(me,Te,!1))},this.getSize=function(u){return u.set(me,Te)},this.setSize=function(u,C,F=!0){if(te.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}me=u,Te=C,t.width=Math.floor(u*oe),t.height=Math.floor(C*oe),F===!0&&(t.style.width=u+"px",t.style.height=C+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,u,C)},this.getDrawingBufferSize=function(u){return u.set(me*oe,Te*oe).floor()},this.setDrawingBufferSize=function(u,C,F){me=u,Te=C,oe=F,t.width=Math.floor(u*F),t.height=Math.floor(C*F),this.setViewport(0,0,u,C)},this.setEffects=function(u){if(b===kt){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(u){for(let C=0;C<u.length;C++)if(u[C].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(u||[])},this.getCurrentViewport=function(u){return u.copy(J)},this.getViewport=function(u){return u.copy(Re)},this.setViewport=function(u,C,F,N){u.isVector4?Re.set(u.x,u.y,u.z,u.w):Re.set(u,C,F,N),ae.viewport(J.copy(Re).multiplyScalar(je()).round())},this.getScissor=function(u){return u.copy(We)},this.setScissor=function(u,C,F,N){u.isVector4?We.set(u.x,u.y,u.z,u.w):We.set(u,C,F,N),ae.scissor(ge.copy(We).multiplyScalar(je()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(u){ae.setScissorTest(Ne=u)},this.setOpaqueSort=function(u){we=u},this.setTransparentSort=function(u){tt=u},this.getClearColor=function(u){return u.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(u=!0,C=!0,F=!0){let N=0;if(u){let O=!1;if(ee!==null){const de=ee.texture.format;O=f.has(de)}if(O){const de=ee.texture.type,Se=l.has(de),ce=R.getClearColor(),_e=R.getClearAlpha(),Ae=ce.r,Ie=ce.g,Ve=ce.b;Se?(S[0]=Ae,S[1]=Ie,S[2]=Ve,S[3]=_e,w.clearBufferuiv(w.COLOR,0,S)):(L[0]=Ae,L[1]=Ie,L[2]=Ve,L[3]=_e,w.clearBufferiv(w.COLOR,0,L))}else N|=w.COLOR_BUFFER_BIT}C&&(N|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),F&&(N|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&w.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(u){u.setRenderer(this),V=u},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),R.dispose(),fe.dispose(),z.dispose(),Pe.dispose(),xe.dispose(),_.dispose(),j.dispose(),y.dispose(),re.dispose(),be.dispose(),Z.dispose(),te.dispose(),te.removeEventListener("sessionstart",Ji),te.removeEventListener("sessionend",ea),an.stop()};function Ce(u){u.preventDefault(),ca("WebGLRenderer: Context Lost."),I=!0}function Fe(){ca("WebGLRenderer: Context Restored."),I=!1;const u=Ye.autoReset,C=se.enabled,F=se.autoUpdate,N=se.needsUpdate,O=se.type;Be(),Ye.autoReset=u,se.enabled=C,se.autoUpdate=F,se.needsUpdate=N,se.type=O}function pe(u){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function Ke(u){const C=u.target;C.removeEventListener("dispose",Ke),gt(C)}function gt(u){Zt(u),xe.remove(u)}function Zt(u){const C=xe.get(u).programs;C!==void 0&&(C.forEach(function(F){Z.releaseProgram(F)}),u.isShaderMaterial&&Z.releaseShaderCache(u))}this.renderBufferDirect=function(u,C,F,N,O,de){C===null&&(C=ve);const Se=O.isMesh&&O.matrixWorld.determinantAffine()<0,ce=Ao(u,C,F,N,O);ae.setMaterial(N,Se);let _e=F.index,Ae=1;if(N.wireframe===!0){if(_e=y.getWireframeAttribute(F),_e===void 0)return;Ae=2}const Ie=F.drawRange,Ve=F.attributes.position;let Ee=Ie.start*Ae,ke=(Ie.start+Ie.count)*Ae;de!==null&&(Ee=Math.max(Ee,de.start*Ae),ke=Math.min(ke,(de.start+de.count)*Ae)),_e!==null?(Ee=Math.max(Ee,0),ke=Math.min(ke,_e.count)):Ve!=null&&(Ee=Math.max(Ee,0),ke=Math.min(ke,Ve.count));const pt=ke-Ee;if(pt<0||pt===1/0)return;re.setup(O,N,ce,F,_e);let it,nt=H;if(_e!==null&&(it=d.get(_e),nt=le,nt.setIndex(it)),O.isMesh)N.wireframe===!0?(ae.setLineWidth(N.wireframeLinewidth*je()),nt.setMode(w.LINES)):nt.setMode(w.TRIANGLES);else if(O.isLine){let Mt=N.linewidth;Mt===void 0&&(Mt=1),ae.setLineWidth(Mt*je()),O.isLineSegments?nt.setMode(w.LINES):O.isLineLoop?nt.setMode(w.LINE_LOOP):nt.setMode(w.LINE_STRIP)}else O.isPoints?nt.setMode(w.POINTS):O.isSprite&&nt.setMode(w.TRIANGLES);if(O.isBatchedMesh)if(He.get("WEBGL_multi_draw"))nt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Mt=O._multiDrawStarts,Me=O._multiDrawCounts,bt=O._multiDrawCount,qe=_e?d.get(_e).bytesPerElement:1,rn=xe.get(N).currentProgram.getUniforms();for(let Tt=0;Tt<bt;Tt++)rn.setValue(w,"_gl_DrawID",Tt),nt.render(Mt[Tt]/qe,Me[Tt])}else if(O.isInstancedMesh)nt.renderInstances(Ee,pt,O.count);else if(F.isInstancedBufferGeometry){const Mt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Me=Math.min(F.instanceCount,Mt);nt.renderInstances(Ee,pt,Me)}else nt.render(Ee,pt)};function ji(u,C,F,N){V!==null&&u.isNodeMaterial&&V.setObject(N,u),$e===!0&&X.setState(u,F,!1),u.transparent===!0&&u.side===Ot&&u.forceSinglePass===!1?(u.side=Ut,u.needsUpdate=!0,Cn(u,C,N),u.side=On,u.needsUpdate=!0,Cn(u,C,N),u.side=Ot):Cn(u,C,N)}this.compile=function(u,C,F=null){F===null&&(F=u),V!==null&&V.renderStart(u,C,F),T=z.get(F),T.init(C),v.push(T),F.traverseVisible(function(O){O.isLight&&O.layers.test(C.layers)&&(T.pushLight(O),O.castShadow&&T.pushShadow(O))}),u!==F&&u.traverseVisible(function(O){O.isLight&&O.layers.test(C.layers)&&(T.pushLight(O),O.castShadow&&T.pushShadow(O))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),dt=this.localClippingEnabled,$e=X.init(this.clippingPlanes,dt),$e===!0&&X.setGlobalState(this.clippingPlanes,C),V!==null&&se.render(T.state.shadowsArray,F,C);const N=new Set;return u.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const de=O.material;if(de)if(Array.isArray(de))for(let Se=0;Se<de.length;Se++){const ce=de[Se];ji(ce,F,C,O),N.add(ce)}else ji(de,F,C,O),N.add(de)}),T=v.pop(),V!==null&&V.renderEnd(),N},this.compileAsync=function(u,C,F=null){const N=this.compile(u,C,F);return new Promise(O=>{function de(){if(N.forEach(function(Se){const _e=xe.get(Se).currentProgram;(_e===void 0||_e.isReady())&&N.delete(Se)}),N.size===0){O(u);return}setTimeout(de,10)}He.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let ui=null;function Mo(u){ui&&ui(u)}function Ji(){an.stop()}function ea(){an.start()}const an=new so;an.setAnimationLoop(Mo),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(u){ui=u,te.setAnimationLoop(u),u===null?an.stop():an.start()},te.addEventListener("sessionstart",Ji),te.addEventListener("sessionend",ea),this.render=function(u,C){if(C!==void 0&&C.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;V!==null&&V.renderStart(u,C);const F=te.enabled===!0&&te.isPresenting===!0,N=k!==null&&(ee===null||F)&&k.begin(U,ee);if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(C),C=te.getCamera()),u.isScene===!0&&u.onBeforeRender(U,u,C,ee),T=z.get(u,v.length),T.init(C),T.state.textureUnits=Pe.getTextureUnits(),v.push(T),Qe.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?rt.setFromArrayCamera(C):Ue.setFromProjectionMatrix(Qe,fa,C.reversedDepth),dt=this.localClippingEnabled,$e=X.init(this.clippingPlanes,dt),P=fe.get(u,s.length),P.init(),s.push(P),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){const Se=U.xr.getDepthSensingMesh();Se!==null&&pi(Se,C,-1/0,U.sortObjects)}pi(u,C,0,U.sortObjects),P.finish(),V!==null&&V.updateLights(T.state.lightsArray),U.sortObjects===!0&&P.sort(we,tt),De=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,De&&R.addToRenderList(P,u),this.info.autoReset===!0&&this.info.reset(),$e===!0&&X.beginShadows();const O=T.state.shadowsArray;if(se.render(O,u,C),$e===!0&&X.endShadows(),(N&&k.hasRenderPass())===!1){const Se=P.opaque,ce=P.transmissive;if(T.setupLights(),C.isArrayCamera){const _e=C.cameras;if(ce.length>0)for(let Ae=0,Ie=_e.length;Ae<Ie;Ae++){const Ve=_e[Ae];na(Se,ce,u,Ve)}De&&R.render(u);for(let Ae=0,Ie=_e.length;Ae<Ie;Ae++){const Ve=_e[Ae];ta(P,u,Ve,Ve.viewport)}}else ce.length>0&&na(Se,ce,u,C),De&&R.render(u),ta(P,u,C)}ee!==null&&G===0&&(Pe.updateMultisampleRenderTarget(ee),Pe.updateRenderTargetMipmap(ee)),N&&k.end(U),u.isScene===!0&&u.onAfterRender(U,u,C),re.resetDefaultState(),q=-1,B=null,v.pop(),v.length>0?(T=v[v.length-1],Pe.setTextureUnits(T.state.textureUnits),$e===!0&&X.setGlobalState(U.clippingPlanes,T.state.camera)):T=null,s.pop(),s.length>0?P=s[s.length-1]:P=null,V!==null&&V.renderEnd()};function pi(u,C,F,N){if(u.visible===!1)return;if(u.layers.test(C.layers)){if(u.isGroup)F=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(C);else if(u.isLight)T.pushLight(u),u.castShadow&&T.pushShadow(u);else if(u.isSprite){const Se=C.isArrayCamera?rt:Ue;if(!u.frustumCulled||u.intersectsFrustum(Se)){N&&ut.setFromMatrixPosition(u.matrixWorld).applyMatrix4(Qe);const ce=j.update(u),_e=u.material;_e.visible&&P.push(u,ce,_e,F,ut.z,null,C)}}else if(u.isMesh||u.isLine||u.isPoints){const Se=C.isArrayCamera?rt:Ue;if(!u.frustumCulled||u.intersectsFrustum(Se)){const ce=j.update(u),_e=u.material;if(N&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),ut.copy(u.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),ut.copy(ce.boundingSphere.center)),ut.applyMatrix4(u.matrixWorld).applyMatrix4(Qe)),Array.isArray(_e)){const Ae=ce.groups;for(let Ie=0,Ve=Ae.length;Ie<Ve;Ie++){const Ee=Ae[Ie],ke=_e[Ee.materialIndex];ke&&ke.visible&&P.push(u,ce,ke,F,ut.z,Ee,C)}}else _e.visible&&P.push(u,ce,_e,F,ut.z,null,C)}}}const de=u.children;for(let Se=0,ce=de.length;Se<ce;Se++)pi(de[Se],C,F,N)}function ta(u,C,F,N){const{opaque:O,transmissive:de,transparent:Se}=u;T.setupLightsView(F),$e===!0&&X.setGlobalState(U.clippingPlanes,F),N&&ae.viewport(J.copy(N)),O.length>0&&kn(O,C,F),de.length>0&&kn(de,C,F),Se.length>0&&kn(Se,C,F),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function na(u,C,F,N){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[N.id]===void 0){const Ee=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[N.id]=new Bt(1,1,{generateMipmaps:!0,type:Ee?Yt:kt,minFilter:Qt,samples:Math.max(4,Oe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const de=T.state.transmissionRenderTarget[N.id],Se=N.viewport||J;de.setSize(Se.z*U.transmissionResolutionScale,Se.w*U.transmissionResolutionScale);const ce=U.getRenderTarget(),_e=U.getActiveCubeFace(),Ae=U.getActiveMipmapLevel();U.setRenderTarget(de),U.getClearColor(W),ue=U.getClearAlpha(),ue<1&&U.setClearColor(16777215,.5),U.clear(),De&&R.render(F);const Ie=U.toneMapping;U.toneMapping=Xt;const Ve=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),T.setupLightsView(N),$e===!0&&X.setGlobalState(U.clippingPlanes,N),kn(u,F,N),Pe.updateMultisampleRenderTarget(de),Pe.updateRenderTargetMipmap(de),He.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let ke=0,pt=C.length;ke<pt;ke++){const it=C[ke],{object:nt,geometry:Mt,material:Me,group:bt}=it;if(Me.side===Ot&&nt.layers.test(N.layers)){const qe=Me.side;Me.side=Ut,Me.needsUpdate=!0,ia(nt,F,N,Mt,Me,bt),Me.side=qe,Me.needsUpdate=!0,Ee=!0}}Ee===!0&&(Pe.updateMultisampleRenderTarget(de),Pe.updateRenderTargetMipmap(de))}U.setRenderTarget(ce,_e,Ae),U.setClearColor(W,ue),Ve!==void 0&&(N.viewport=Ve),U.toneMapping=Ie}function kn(u,C,F){const N=C.isScene===!0?C.overrideMaterial:null;for(let O=0,de=u.length;O<de;O++){const Se=u[O],{object:ce,geometry:_e,group:Ae}=Se;let Ie=Se.material;Ie.allowOverride===!0&&N!==null&&(Ie=N),ce.layers.test(F.layers)&&ia(ce,C,F,_e,Ie,Ae)}}function ia(u,C,F,N,O,de){V!==null&&O.isNodeMaterial&&V.setObject(u,O),u.onBeforeRender(U,C,F,N,O,de),u.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),O.onBeforeRender(U,C,F,N,u,de),O.transparent===!0&&O.side===Ot&&O.forceSinglePass===!1?(O.side=Ut,O.needsUpdate=!0,U.renderBufferDirect(F,C,N,O,u,de),O.side=On,O.needsUpdate=!0,U.renderBufferDirect(F,C,N,O,u,de),O.side=Ot):U.renderBufferDirect(F,C,N,O,u,de),u.onAfterRender(U,C,F,N,O,de)}function aa(u){let C=0;for(const F of u)F.texture!==null&&C++;return C}function Cn(u,C,F){C.isScene!==!0&&(C=ve);const N=xe.get(u),O=T.state.lights,de=T.state.shadowsArray,Se=O.state.version,ce=Z.getParameters(u,O.state,de,C,F,T.state.lightProbeGridArray),_e=Z.getProgramCacheKey(ce);let Ae=N.programs;N.environment=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?C.environment:null,N.fog=C.fog;const Ie=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap;N.envMap=_.get(u.envMap||N.environment,Ie),N.envMapRotation=N.environment!==null&&u.envMap===null?C.environmentRotation:u.envMapRotation,Ae===void 0&&(u.addEventListener("dispose",Ke),Ae=new Map,N.programs=Ae,N.programVariants=new Map);let Ve=Ae.get(_e);if(Ve!==void 0){if(N.currentProgram===Ve&&N.lightsStateVersion===Se)return oa(u,ce),Ve}else ce.uniforms=Z.getUniforms(u),V!==null&&u.isNodeMaterial&&V.build(u,F,ce),u.onBeforeCompile(ce,U),Ve=Z.acquireProgram(ce,_e),Ae.set(_e,Ve),N.uniforms=ce.uniforms;const Ee=N.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(Ee.clippingPlanes=X.uniform),oa(u,ce),N.needsLights=bo(u),N.lightsStateVersion=Se,N.needsLights&&(Ee.ambientLightColor.value=O.state.ambient,Ee.lightProbe.value=O.state.probe,Ee.sunLights.value=O.state.sun,Ee.sunLightShadows.value=O.state.sunShadow,Ee.directionalLights.value=O.state.directional,Ee.directionalLightShadows.value=O.state.directionalShadow,Ee.spotLights.value=O.state.spot,Ee.spotLightShadows.value=O.state.spotShadow,Ee.rectAreaLights.value=O.state.rectArea,Ee.ltc_1.value=O.state.rectAreaLTC1,Ee.ltc_2.value=O.state.rectAreaLTC2,Ee.pointLights.value=O.state.point,Ee.pointLightShadows.value=O.state.pointShadow,Ee.hemisphereLights.value=O.state.hemi,Ee.sunShadowMatrix.value=O.state.sunShadowMatrix,Ee.sunShadowCascade.value=O.state.sunShadowCascade,Ee.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ee.spotLightMatrix.value=O.state.spotLightMatrix,Ee.spotLightMap.value=O.state.spotLightMap,Ee.pointShadowMatrix.value=O.state.pointShadowMatrix),N.numLightProbeGrids=aa(T.state.lightProbeGridArray),N.currentProgram=Ve,N.uniformsList=null,Ve}function To(u,C,F,N,O){const de=xe.get(u),Se=de.currentProgram.id+","+N+","+O;let ce=de.programVariants.get(Se);return ce===void 0?(ce=Cn(u,C,F),de.programVariants.set(Se,ce)):(de.currentProgram=ce,de.uniformsList=null,de.outputColorSpace=N,de.toneMapping=O),ce}function ra(u){if(u.uniformsList===null){const C=u.currentProgram.getUniforms();u.uniformsList=ei.seqWithValue(C.seq,u.uniforms)}return u.uniformsList}function oa(u,C){const F=xe.get(u);F.outputColorSpace=C.outputColorSpace,F.batching=C.batching,F.batchingColor=C.batchingColor,F.instancing=C.instancing,F.instancingColor=C.instancingColor,F.instancingMorph=C.instancingMorph,F.skinning=C.skinning,F.morphTargets=C.morphTargets,F.morphNormals=C.morphNormals,F.morphColors=C.morphColors,F.morphTargetsCount=C.morphTargetsCount,F.numClippingPlanes=C.numClippingPlanes,F.numIntersection=C.numClipIntersection,F.vertexAlphas=C.vertexAlphas,F.vertexTangents=C.vertexTangents,F.toneMapping=C.toneMapping}function Ao(u,C,F,N,O){C.isScene!==!0&&(C=ve),Pe.resetTextureUnits();const de=C.fog,Se=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?C.environment:null,ce=ee===null?U.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ct.workingColorSpace,_e=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,Ae=_.get(N.envMap||Se,_e),Ie=N.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ve=!!F.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Ee=!!F.morphAttributes.position,ke=!!F.morphAttributes.normal,pt=!!F.morphAttributes.color;let it=Xt;N.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(it=U.toneMapping);const nt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Mt=nt!==void 0?nt.length:0,Me=xe.get(N),bt=T.state.lights;if($e===!0&&(dt===!0||u!==B)){const lt=u===B&&N.id===q;X.setState(N,u,lt)}let qe=!1,rn=!1;N.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==bt.state.version||O.isBatchedMesh&&Me.batching===!1||!O.isBatchedMesh&&Me.batching===!0||O.isBatchedMesh&&Me.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Me.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Me.instancing===!1||!O.isInstancedMesh&&Me.instancing===!0||O.isSkinnedMesh&&Me.skinning===!1||!O.isSkinnedMesh&&Me.skinning===!0||O.isInstancedMesh&&Me.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Me.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Me.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Me.instancingMorph===!1&&O.morphTexture!==null||Me.envMap!==Ae||N.fog===!0&&Me.fog!==de||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==X.numPlanes||Me.numIntersection!==X.numIntersection)||Me.vertexAlphas!==Ie||Me.vertexTangents!==Ve||Me.morphTargets!==Ee||Me.morphNormals!==ke||Me.morphColors!==pt||Me.morphTargetsCount!==Mt||Me.numLightProbeGrids!==aa(T.state.lightProbeGridArray)?qe=!0:(Me.outputColorSpace!==ce||Me.toneMapping!==it)&&(rn=!0):(qe=!0,Me.__version=N.version);let Tt=Me.currentProgram;(qe===!0||rn===!0)&&(Tt=rn===!0?To(N,C,O,ce,it):Cn(N,C,O),V&&N.isNodeMaterial&&V.onUpdateProgram(N,Tt,Me));let zn=!1,$t=!1,on=!1;const Xe=Tt.getUniforms(),Et=Me.uniforms;if(ae.useProgram(Tt.program)&&(zn=!0,$t=!0,on=!0),N.id!==q&&(q=N.id,$t=!0),zn||B!==u){ae.buffers.depth.getReversed()&&u.reversedDepth!==!0&&(u._reversedDepth=!0,u.updateProjectionMatrix()),Xe.setValue(w,"projectionMatrix",u.projectionMatrix),Xe.setValue(w,"viewMatrix",u.matrixWorldInverse);const vt=Xe.map.cameraPosition;vt!==void 0&&vt.setValue(w,Rt.setFromMatrixPosition(u.matrixWorld)),Oe.logarithmicDepthBuffer&&Xe.setValue(w,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&Xe.setValue(w,"isOrthographic",u.isOrthographicCamera===!0),B!==u&&(B=u,$t=!0,on=!0)}if(Me.needsLights&&(bt.state.sunShadowMap.length>0&&Xe.setValue(w,"sunShadowMap",bt.state.sunShadowMap,Pe),bt.state.directionalShadowMap.length>0&&Xe.setValue(w,"directionalShadowMap",bt.state.directionalShadowMap,Pe),bt.state.spotShadowMap.length>0&&Xe.setValue(w,"spotShadowMap",bt.state.spotShadowMap,Pe),bt.state.pointShadowMap.length>0&&Xe.setValue(w,"pointShadowMap",bt.state.pointShadowMap,Pe)),O.isSkinnedMesh){Xe.setOptional(w,O,"bindMatrix"),Xe.setOptional(w,O,"bindMatrixInverse");const lt=O.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),Xe.setValue(w,"boneTexture",lt.boneTexture,Pe))}O.isBatchedMesh&&(Xe.setOptional(w,O,"batchingTexture"),Xe.setValue(w,"batchingTexture",O._matricesTexture,Pe),Xe.setOptional(w,O,"batchingIdTexture"),Xe.setValue(w,"batchingIdTexture",O._indirectTexture,Pe),Xe.setOptional(w,O,"batchingColorTexture"),O._colorsTexture!==null&&Xe.setValue(w,"batchingColorTexture",O._colorsTexture,Pe));const Gt=F.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&K.update(O,F,Tt),($t||Me.receiveShadow!==O.receiveShadow)&&(Me.receiveShadow=O.receiveShadow,Xe.setValue(w,"receiveShadow",O.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&C.environment!==null&&(Et.envMapIntensity.value=C.environmentIntensity),Et.dfgLUT!==void 0&&(Et.dfgLUT.value=np()),$t){if(Xe.setValue(w,"toneMappingExposure",U.toneMappingExposure),Me.needsLights&&Ro(Et,on),de&&N.fog===!0&&ie.refreshFogUniforms(Et,de),ie.refreshMaterialUniforms(Et,N,oe,Te,T.state.transmissionRenderTarget[u.id]),Me.needsLights&&Me.numLightProbeGrids>0){const lt=E;let vt=0;for(const zt of T.state.lightProbeGridArray)zt.texture!==null&&(lt.textures[vt]=zt.texture,lt.min[vt]=zt.boundingBox.min,lt.max[vt]=zt.boundingBox.max,lt.resolution[vt]=zt.resolution,vt++);for(const zt in lt)lt[zt].length=vt;Et.probesSH.value=lt.textures,Et.probesMin.value=lt.min,Et.probesMax.value=lt.max,Et.probesResolution.value=lt.resolution}ei.upload(w,ra(Me),Et,Pe)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(ei.upload(w,ra(Me),Et,Pe),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&Xe.setValue(w,"center",O.center),Xe.setValue(w,"modelViewMatrix",O.modelViewMatrix),Xe.setValue(w,"normalMatrix",O.normalMatrix),Xe.setValue(w,"modelMatrix",O.matrixWorld),N.uniformsGroups!==void 0){const lt=N.uniformsGroups;for(let vt=0,zt=lt.length;vt<zt;vt++){const la=lt[vt];be.update(la,Tt),be.bind(la,Tt)}}return Tt}function Ro(u,C){u.ambientLightColor.needsUpdate=C,u.lightProbe.needsUpdate=C,u.sunLights.needsUpdate=C,u.sunLightShadows.needsUpdate=C,u.directionalLights.needsUpdate=C,u.directionalLightShadows.needsUpdate=C,u.pointLights.needsUpdate=C,u.pointLightShadows.needsUpdate=C,u.spotLights.needsUpdate=C,u.spotLightShadows.needsUpdate=C,u.rectAreaLights.needsUpdate=C,u.hemisphereLights.needsUpdate=C}function bo(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(u,C,F){const N=xe.get(u);N.__autoAllocateDepthBuffer=u.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),xe.get(u.texture).__webglTexture=C,xe.get(u.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:F,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(u,C){const F=xe.get(u);F.__webglFramebuffer=C,F.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(u,C=0,F=0){ee=u,Y=C,G=F;let N=null,O=!1,de=!1;if(u){const ce=xe.get(u);if(ce.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(w.FRAMEBUFFER,ce.__webglFramebuffer),J.copy(u.viewport),ge.copy(u.scissor),Le=u.scissorTest,ae.viewport(J),ae.scissor(ge),ae.setScissorTest(Le),q=-1;return}else if(ce.__webglFramebuffer===void 0)Pe.setupRenderTarget(u);else if(ce.__hasExternalTextures)Pe.rebindTextures(u,xe.get(u.texture).__webglTexture,xe.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){const Ie=u.depthTexture;if(ce.__boundDepthTexture!==Ie){if(Ie!==null&&xe.has(Ie)&&(u.width!==Ie.image.width||u.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(u)}}const _e=u.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(de=!0);const Ae=xe.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(Ae[C])?N=Ae[C][F]:N=Ae[C],O=!0):u.samples>0&&Pe.useMultisampledRTT(u)===!1?N=xe.get(u).__webglMultisampledFramebuffer:Array.isArray(Ae)?N=Ae[F]:N=Ae,J.copy(u.viewport),ge.copy(u.scissor),Le=u.scissorTest}else J.copy(Re).multiplyScalar(oe).floor(),ge.copy(We).multiplyScalar(oe).floor(),Le=Ne;if(F!==0&&(N=$),ae.bindFramebuffer(w.FRAMEBUFFER,N)&&ae.drawBuffers(u,N),ae.viewport(J),ae.scissor(ge),ae.setScissorTest(Le),O){const ce=xe.get(u.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+C,ce.__webglTexture,F)}else if(de){const ce=C;for(let _e=0;_e<u.textures.length;_e++){const Ae=xe.get(u.textures[_e]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+_e,Ae.__webglTexture,F,ce)}}else if(u!==null&&F!==0){const ce=xe.get(u.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,ce.__webglTexture,F)}q=-1};function sa(u){const C=xe.get(u);return(C.__readFormat!==u.format||C.__readType!==u.type)&&(C.__readFormat=u.format,C.__readType=u.type,C.__formatReadable=Oe.textureFormatReadable(u.format),C.__typeReadable=Oe.textureTypeReadable(u.type)),C}this.readRenderTargetPixels=function(u,C,F,N,O,de,Se,ce=0){if(!(u&&u.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=xe.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se],Array.isArray(_e)&&(_e=_e[0])),_e){ae.bindFramebuffer(w.FRAMEBUFFER,_e);try{const Ae=u.textures[ce],Ie=Ae.format,Ve=Ae.type;u.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+ce);const Ee=sa(Ae);if(Ee.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=u.width-N&&F>=0&&F<=u.height-O&&w.readPixels(C,F,N,O,ne.convert(Ie),ne.convert(Ve),de)}finally{const Ae=ee!==null?xe.get(ee).__webglFramebuffer:null;ae.bindFramebuffer(w.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(u,C,F,N,O,de,Se,ce=0){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=xe.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se],Array.isArray(_e)&&(_e=_e[0])),_e)if(C>=0&&C<=u.width-N&&F>=0&&F<=u.height-O){ae.bindFramebuffer(w.FRAMEBUFFER,_e);const Ae=u.textures[ce],Ie=Ae.format,Ve=Ae.type;u.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+ce);const Ee=sa(Ae);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,ke),w.bufferData(w.PIXEL_PACK_BUFFER,de.byteLength,w.STREAM_READ),w.readPixels(C,F,N,O,ne.convert(Ie),ne.convert(Ve),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null);const pt=ee!==null?xe.get(ee).__webglFramebuffer:null;ae.bindFramebuffer(w.FRAMEBUFFER,pt);const it=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Ho(w,it,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,ke),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,de),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(ke),w.deleteSync(it),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(u,C=null,F=0){const N=Math.pow(2,-F),O=Math.floor(u.image.width*N),de=Math.floor(u.image.height*N),Se=C!==null?C.x:0,ce=C!==null?C.y:0;Pe.setTexture2D(u,0),w.copyTexSubImage2D(w.TEXTURE_2D,F,0,0,Se,ce,O,de),ae.unbindTexture()},this.copyTextureToTexture=function(u,C,F=null,N=null,O=0,de=0){let Se,ce,_e,Ae,Ie,Ve,Ee,ke,pt;const it=u.isCompressedTexture?u.mipmaps[de]:u.image;if(F!==null)Se=F.max.x-F.min.x,ce=F.max.y-F.min.y,_e=F.isBox3?F.max.z-F.min.z:1,Ae=F.min.x,Ie=F.min.y,Ve=F.isBox3?F.min.z:0;else{const Xe=Math.pow(2,-O);Se=Math.floor(it.width*Xe),ce=Math.floor(it.height*Xe),u.isDataArrayTexture?_e=it.depth:u.isData3DTexture?_e=Math.floor(it.depth*Xe):_e=1,Ae=0,Ie=0,Ve=0}N!==null?(Ee=N.x,ke=N.y,pt=N.z):(Ee=0,ke=0,pt=0);const nt=ne.convert(C.format),Mt=ne.convert(C.type);let Me;C.isData3DTexture?(Pe.setTexture3D(C,0),Me=w.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(Pe.setTexture2DArray(C,0),Me=w.TEXTURE_2D_ARRAY):(Pe.setTexture2D(C,0),Me=w.TEXTURE_2D),ae.activeTexture(w.TEXTURE0),ae.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,C.flipY),ae.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),ae.pixelStorei(w.UNPACK_ALIGNMENT,C.unpackAlignment);const bt=ae.getParameter(w.UNPACK_ROW_LENGTH),qe=ae.getParameter(w.UNPACK_IMAGE_HEIGHT),rn=ae.getParameter(w.UNPACK_SKIP_PIXELS),Tt=ae.getParameter(w.UNPACK_SKIP_ROWS),zn=ae.getParameter(w.UNPACK_SKIP_IMAGES);ae.pixelStorei(w.UNPACK_ROW_LENGTH,it.width),ae.pixelStorei(w.UNPACK_IMAGE_HEIGHT,it.height),ae.pixelStorei(w.UNPACK_SKIP_PIXELS,Ae),ae.pixelStorei(w.UNPACK_SKIP_ROWS,Ie),ae.pixelStorei(w.UNPACK_SKIP_IMAGES,Ve);const $t=u.isDataArrayTexture||u.isData3DTexture,on=C.isDataArrayTexture||C.isData3DTexture;if(u.isDepthTexture){const Xe=xe.get(u),Et=xe.get(C),Gt=xe.get(Xe.__renderTarget),lt=xe.get(Et.__renderTarget);ae.bindFramebuffer(w.READ_FRAMEBUFFER,Gt.__webglFramebuffer),ae.bindFramebuffer(w.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let vt=0;vt<_e;vt++)$t&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,xe.get(u).__webglTexture,O,Ve+vt),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,xe.get(C).__webglTexture,de,pt+vt)),w.blitFramebuffer(Ae,Ie,Ae+Se,Ie+ce,Ee,ke,Ee+Se,ke+ce,w.DEPTH_BUFFER_BIT,w.NEAREST);ae.bindFramebuffer(w.READ_FRAMEBUFFER,null),ae.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(O!==0||u.isRenderTargetTexture||xe.has(u)){const Xe=xe.get(u),Et=xe.get(C);ae.bindFramebuffer(w.READ_FRAMEBUFFER,D),ae.bindFramebuffer(w.DRAW_FRAMEBUFFER,Q);for(let Gt=0;Gt<_e;Gt++)$t?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Xe.__webglTexture,O,Ve+Gt):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Xe.__webglTexture,O),on?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Et.__webglTexture,de,pt+Gt):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Et.__webglTexture,de),O!==0?w.blitFramebuffer(Ae,Ie,Ae+Se,Ie+ce,Ee,ke,Ee+Se,ke+ce,w.COLOR_BUFFER_BIT,w.NEAREST):on?w.copyTexSubImage3D(Me,de,Ee,ke,pt+Gt,Ae,Ie,Se,ce):w.copyTexSubImage2D(Me,de,Ee,ke,Ae,Ie,Se,ce);ae.bindFramebuffer(w.READ_FRAMEBUFFER,null),ae.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else on?u.isDataTexture||u.isData3DTexture?w.texSubImage3D(Me,de,Ee,ke,pt,Se,ce,_e,nt,Mt,it.data):C.isCompressedArrayTexture?w.compressedTexSubImage3D(Me,de,Ee,ke,pt,Se,ce,_e,nt,it.data):w.texSubImage3D(Me,de,Ee,ke,pt,Se,ce,_e,nt,Mt,it):u.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,de,Ee,ke,Se,ce,nt,Mt,it.data):u.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,de,Ee,ke,it.width,it.height,nt,it.data):w.texSubImage2D(w.TEXTURE_2D,de,Ee,ke,Se,ce,nt,Mt,it);ae.pixelStorei(w.UNPACK_ROW_LENGTH,bt),ae.pixelStorei(w.UNPACK_IMAGE_HEIGHT,qe),ae.pixelStorei(w.UNPACK_SKIP_PIXELS,rn),ae.pixelStorei(w.UNPACK_SKIP_ROWS,Tt),ae.pixelStorei(w.UNPACK_SKIP_IMAGES,zn),de===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&w.generateMipmap(Me),ae.unbindTexture()},this.initRenderTarget=function(u){xe.get(u).__webglFramebuffer===void 0&&Pe.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?Pe.setTextureCube(u,0):u.isData3DTexture?Pe.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?Pe.setTexture2DArray(u,0):Pe.setTexture2D(u,0),ae.unbindTexture()},this.resetState=function(){Y=0,G=0,ee=null,ae.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(n),t.unpackColorSpace=ct._getUnpackColorSpace()}}function ap(e){return At.jsx("div",{role:"group","data-slot":"button-group",...e})}function rp(){return At.jsx(cl,{"data-slot":"button-group-separator",orientation:"vertical",decorative:!0})}const ai=2*Math.PI,Mn=8.76;function fi(e){const n=document.createElement("canvas");n.width=n.height=e;const t=n.getContext("2d"),i=new Wi(n);return i.colorSpace=Hn,i.anisotropy=4,{ctx:t,map:i}}function op(e){const{ctx:n,map:t}=fi(128);n.fillStyle="#c4caae",n.fillRect(0,0,128,128);for(let i=0;i<1260;i++){const r=.98+e()*4.2;n.fillStyle=["#546143a8","#708550aa","#dfe7adb6","#ffffe0cc"][i%4],n.beginPath(),n.ellipse(128*e(),128*e(),r,r*.61,ai*e(),0,ai),n.fill()}return t}function sp(e){const{ctx:n,map:t}=fi(256);n.fillStyle="#dfc9bc",n.fillRect(0,0,256,256);for(let r=0;r<16;r++)for(let a=-(r%2)*16;a<256;a+=32){const o=238+Math.floor(18*e());n.fillStyle=`rgb(${o},${o-2},${o-4})`,n.fillRect(a,16*r,31,15)}const i=n.createLinearGradient(0,0,0,256);return i.addColorStop(0,"#702c134a"),i.addColorStop(.16,"#66331600"),i.addColorStop(.8,"#78421600"),i.addColorStop(1,"#55320f3b"),n.fillStyle=i,n.fillRect(0,0,256,256),t}function Sr(e){const{ctx:n,map:t}=fi(256);t.wrapS=t.wrapT=ki;for(let i=0;i<256;i+=16){const r=n.createLinearGradient(i,0,i+16,0);r.addColorStop(0,"#7e281b"),r.addColorStop(.17,"#b4492e"),r.addColorStop(.45,"#f68959"),r.addColorStop(.8,"#da5933"),r.addColorStop(1,"#942f1c");for(let a=0;a<256;a+=32)n.fillStyle=r,n.fillRect(i,a,16,32),n.fillStyle=`rgba(74, 16, 2, ${e()*.32})`,n.fillRect(i,a,16,32),n.fillStyle="#64110099",n.fillRect(i,a+30,16,2)}return t}function lp(e,n){const{ctx:i,map:r}=fi(1024);i.translate(1024/2,1024/2),i.scale(1024/Mn,1024/Mn),i.lineCap="round";function a(h,p,A,g,x){i.fillStyle=x,i.beginPath(),i.ellipse(h,p,A,g,0,0,ai),i.fill()}function o(h,p,A,g,x,m="#e4ceab"){i.strokeStyle=m,i.lineWidth=x,i.beginPath(),i.moveTo(h,p),i.lineTo(A,g),i.stroke()}i.fillStyle="#829948",i.fillRect(-4.38,-4.38,Mn,Mn);for(let h=0;h<2200;h++){const p=.025+.23*n();a(9*n()-4.5,9*n()-4.5,p,p,h%2?"#30391916":"#ecd96a14")}i.fillStyle="#dfc7a3",i.fillRect(-3.45,-3.63,6.9,4.36);for(let h=-20;h<=4;h++)o(-3.45,h*.18,3.45,h*.18,.009,"#76503b42");for(let h=-19;h<=19;h++)o(h*.18,-3.63,h*.18,.73,.009,"#76503b42");o(-4.38,.86,4.38,.86,.31),o(-4.38,-3.89,4.38,-3.89,.16);for(let h=0;h<8;h++){const p=h*.035;o(-3.305,.506,3.305,.506,.337+p,"#401e0c16"),o(1.718,-1.018,2.544,-1.018,1.13+p,"#3e230e1c"),o(-3.17,-2.74,3.17,-2.74,.797+p,"#4729141a");for(const A of[-1,1])o(A*2.903,-2.75,A*2.903,.341,.859+p,"#30170719"),o(A*.656,-1.6,A*.656,-2.77,.378+p,"#391c0f1c")}for(const h of[-1,1]){o(h*3.69,-4.38,h*3.69,4.38,.16),o(h*2.13,0,h*2.13,4.38,.13),o(0,2.42,h*4.38,2.42,.13),o(h*1.4,3,h*3.72,4.38,.13),o(h*3.83,1.1,h*2.7,3.56,.11),o(h*2.1,2.5,h*4.38,3.92,.1);for(const p of[-.96,-.06])a(h*.98,p,.36,.34,"#aa8c64"),a(h*.98,p,.3,.28,"#779145");a(h*2.86,2.43,.55,.55,"#e8d4b5")}o(0,3.35,0,4.38,.8),o(0,3.35,0,4.38,.51,"#756859"),o(0,3.35,0,4.38,.095,"#bfd276");for(const[h,p]of[[.33,"#e3cda5"],[.225,"#f7e1c0"],[.195,"#796c5d"],[.06,"#f4dbb1"],[0,"#99b74d"]])a(0,2.45,1.49+h,1.14+h,p);i.save(),i.clip();for(let h=-7;h<8;h++)o(-2,h*.32+1.27,2,h*.32+3.63,.16,"#476d3026");i.restore(),o(0,.44,0,3.6,.17),o(-1.55,2.45,1.55,2.45,.095),a(0,2.45,.68,.52,"#ecd2a2"),a(0,2.45,.59,.44,"#566426"),a(0,2.45,.54,.4,"#b11e25"),i.fillStyle="#fff1d4",i.font="bold .8px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText("S",0,2.485);for(let h=0;h<120;h++){const p=ai*h/120;a(.56*Math.sin(p),2.45+.42*Math.cos(p),.018,.018,h%2?"#ffdf71":"#fff1d6")}for(const[h,p,A]of e){const g=i.createRadialGradient(h,p,0,h,p,A);g.addColorStop(0,"#18230795"),g.addColorStop(.48,"#23331249"),g.addColorStop(1,"#23331200"),i.fillStyle=g,i.fillRect(h-A,p-A,A*2,A*2)}const c=i.getImageData(0,0,1024,1024);for(let h=0;h<c.data.length;h+=4){const p=32*(n()-.5);c.data[h]+=p,c.data[h+1]+=p,c.data[h+2]+=p}return i.putImageData(c,0,0),r}function cp(){const e=new Jr;return e.moveTo(-.5,0),e.lineTo(-.5,.55),e.lineTo(.5,.55),e.lineTo(.5,0),e.absarc(0,0,.416,0,Math.PI,!1),e.closePath(),new eo(e,{depth:1,bevelEnabled:!1,curveSegments:6}).translate(0,0,-.5)}function fp(){const e=new Jr;return e.moveTo(-.5,0),e.lineTo(0,1),e.lineTo(.5,0),e.closePath(),new eo(e,{depth:1,bevelEnabled:!1}).translate(0,0,-.5)}function dp(){const e=new js(1,1),n=e.getAttribute("position");for(let t=0;t<n.count;t++){const i=n.getX(t),r=n.getY(t),a=n.getZ(t),o=1+.181*Math.sin(19*i+23*r+33*a);n.setXYZ(t,i*o,r*o,a*o)}return e.computeVertexNormals(),e}function up(){const e=[],n=[];for(let i=0;i<=9;i++){const r=i/9,a=.14*Math.sin(r*Math.PI),o=1.38*r-1.78*r*r;e.push(-a,o-a*.43,r,0,o,r,a,o-a*.43,r);const c=3*i;i&&n.push(c-3,c,c+1,c+1,c-2,c-3,c-2,c+1,c+2,c+2,c-1,c-2)}const t=new _n;return t.setAttribute("position",new mn(e,3)),t.setIndex(n),t.computeVertexNormals(),t}class pp{constructor(){ht(this,"block",new tn);ht(this,"ashlar",new tn);ht(this,"drum",new Za(1,1,1,24));ht(this,"trunk",new Za(.7,1,1,7));ht(this,"cone",new Qs(1,1,12));ht(this,"globe",new yi(1,12,8));ht(this,"dome",new yi(1,32,16,0,Math.PI*2,0,Math.PI/2));ht(this,"arch",cp());ht(this,"triangle",fp());ht(this,"leaves",dp());ht(this,"frond",up());ht(this,"shade",[]);ht(this,"batches",new Map);ht(this,"coordinates",new Dt);ht(this,"roofPositions",[]);ht(this,"roofUVs",[]);ht(this,"seed",1891);ht(this,"random",()=>(this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296))}at(n,t,i,r){const a=this.coordinates;this.coordinates=new Dt().makeRotationY(i).setPosition(n,0,t).premultiply(a),r(),this.coordinates=a}place(n,t,i,r,a,o,c,h,p=0){const A=new Dt().makeRotationY(p).scale(new ye(o,c,h));A.setPosition(i,r,a).premultiply(this.coordinates),this.batches.has(n)||this.batches.set(n,[]),this.batches.get(n).push({matrix:A,color:t})}box(n,t,i,r,a,o,c){const h=o>.32&&Math.max(a,c)>.22;this.place(h?this.ashlar:this.block,n,t,i+o/2,r,a,o,c)}column(n,t,i,r,a,o){this.place(this.drum,n,t,i+o/2,r,a,o,a)}roof(n,t,i,r,a,o,c=!0){const h=r/2-(c?Math.min(r,o)*.5:0),p=(l,S)=>new ye(n+l,t,i+S),A=p(-r/2,o/2),g=p(r/2,o/2),x=p(r/2,-o/2),m=p(-r/2,-o/2),M=new ye(n-h,t+a,i),b=new ye(n+h,t+a,i),f=(l,S,L,E)=>{const P=S.clone().sub(l).normalize(),T=L.clone().sub(l).projectOnPlane(P).normalize();for(const s of E?[l,S,L,L,E,l]:[l,S,L]){const v=s.clone().sub(l);this.roofUVs.push(v.dot(P)/.48,v.dot(T)/.46),this.roofPositions.push(...s.clone().applyMatrix4(this.coordinates).toArray())}};f(A,g,b,h?M:void 0),f(x,m,M,h?b:void 0),c&&(f(g,x,b),f(m,A,M)),this.box(7617577,n,t-.029,i,r,.03,o),h&&this.box(14052167,n,t+a-.01,i,2*h+.02,.025,.032)}finish(){const n=new Gn,t=new Wt,i=new Wt({map:sp(this.random)}),r=new Wt({map:op(this.random)}),a=new Wt({side:Ot}),o=Sr(this.random);o.repeat.set(5,2);const c=new Wt({map:o});for(const[g,x]of this.batches){let m=t;g===this.frond&&(m=a),g===this.leaves&&(m=r),g===this.dome&&(m=c),(g===this.ashlar||g===this.arch||g===this.triangle)&&(m=i);const M=new Xi(g,m,x.length);x.forEach(({matrix:b,color:f},l)=>{M.setMatrixAt(l,b),M.setColorAt(l,new et(f))}),M.castShadow=M.receiveShadow=!0,n.add(M)}const h=new _n;h.setAttribute("position",new mn(this.roofPositions,3)),h.setAttribute("uv",new mn(this.roofUVs,2)),h.computeVertexNormals();const p=new st(h,new Wt({map:Sr(this.random)}));p.castShadow=p.receiveShadow=!0,n.add(p);const A=new st(new gn(Mn,Mn).rotateX(-Math.PI/2),new Wt({map:lp(this.shade,this.random)}));return A.position.y=.008,A.receiveShadow=!0,n.add(A),n}}const wt=14859655,St=16769194,Fi=16772555,fn=10646610,ri=3550249,en=Math.PI/2;function Nt(e,n,t,i,r,a,o){const c=t/n,h=a-.55*c;for(let p=0;p<n;p++){const A=(p+.5)*c-t/2;e.place(e.arch,wt,A,i+h,r,c,c,o),e.box(St,A,i+a-.028,r,c,.032,o+.02)}for(let p=0;p<=n;p++){const A=p*c-t/2;e.box(wt,A,i,r,c*.16,h,o);for(const g of[i,i+h-.034])e.box(St,A,g,r,c*.23,.035,o+.018)}}function hp(e){e.box(fn,0,0,0,1.16,.07,1.16),e.box(wt,0,.07,0,1.04,.09,1.04),e.box(14135167,0,.15,0,.77,2.5,.77);for(let t=0;t<4;t++)e.at(0,0,t*en,()=>{e.box(16770747,0,.15,.39,.35,2.08,.055),e.box(wt,0,.15,.42,.297,.26,.053),e.box(ri,0,.15,.449,.149,.21,.027),e.box(St,0,.409,.417,.321,.035,.073);for(const i of[-1,1])e.box(16045743,.244*i,.15,.39,.097,2.48,.072),e.box(16770747,.337*i,.15,.386,.06,2.34,.047),e.box(fn,.182*i,.16,.409,.012,1.98,.021),e.box(ri,.055*i,2.28,.39,.045,.107,.01);e.box(wt,0,2.45,.39,.352,.2,.056),e.box(Fi,0,2.425,.39,.362,.036,.064),e.box(fn,.34,2.56,.34,.145,.18,.145),e.box(16770747,.34,2.64,.34,.14,.14,.14),e.place(e.cone,wt,.34,2.872,.34,.095,.19,.095),Nt(e,1,.37,2.66,.323,.428,.105)});e.box(16770747,0,2.622,0,.84,.048,.84),e.column(4206631,0,2.67,0,.26,.4),e.column(Fi,0,3.07,0,.397,.06),e.column(11159853,0,3.12,0,.364,.055),e.place(e.dome,16758190,0,3.165,0,.358,.298,.358),e.column(16769204,0,3.443,0,.103,.035),e.column(6636594,0,3.474,0,.068,.119);for(let t=0;t<8;t++)e.column(16770747,.07*Math.cos(t*en/2),3.478,.07*Math.sin(t*en/2),.013,.115);e.place(e.globe,14991241,0,3.588,0,.09,.083,.09),e.column(9917465,0,3.655,0,.012,.055)}function mp(e){for(let n=0;n<4;n++)e.box(n%2?St:12949871,0,.012+n*.035,.085,1.9-n*.105,.035,.68-n*.09);e.box(wt,0,.15,-.92,1.58,1.08,1.56),e.box(wt,0,.15,-1.09,2.68,.87,.82),e.roof(0,1.04,-1.09,2.82,.34,1),e.place(e.triangle,St,0,1.21,-.885,1.58,.47,1.56),e.at(0,-.89,en,()=>e.roof(0,1.25,0,1.73,.48,1.73,!1)),e.box(wt,0,1.34,-1.26,1.15,.33,1.12),e.roof(0,1.68,-1.26,1.29,.38,1.29),e.column(St,0,2.05,-1.26,.066,.128),e.box(15251291,0,2.147,-1.26,.037,.208,.042),e.box(15251291,0,2.255,-1.26,.143,.04,.04),e.box(3744538,0,.135,-.097,1.5,.49,.1),Nt(e,3,1.51,.14,.01,.616,.13);for(const n of[-.504,0,.504]){for(const t of[-1,1])e.box(7291435,n+t*.068,.15,-.045,.123,.303,.022),e.box(3480594,n+t*.068,.226,-.032,.085,.197,.012),e.column(St,n+t*.194,.145,.072,.023,.333);e.place(e.arch,St,n,.476,.075,.476,.434,.031)}e.box(fn,0,.75,0,1.55,.045,.165),e.box(St,0,.796,0,1.55,.042,.195),e.box(9398605,0,.838,-.088,1.51,.38,.11),e.box(2306360,0,.84,-.025,1.46,.3,.018),Nt(e,3,.553,.843,.007,.35,.05);for(const n of[-1,1])e.at(.537*n,0,0,()=>Nt(e,3,.38,.843,.007,.29,.05)),e.box(wt,n*.309,.843,0,.086,.38,.138),e.column(wt,n*.791,.146,-.084,.089,1.09),e.column(St,n*.791,1.216,-.084,.109,.044),e.place(e.cone,11417636,n*.791,1.381,-.084,.126,.255,.126),e.at(n*.789,-.414,n*en,()=>{e.box(3681829,0,.511,0,.39,.485,.036),Nt(e,2,.391,.51,.011,.544,.06)}),e.box(6637364,n*1.082,.367,-.69,.358,.429,.044),e.at(n*1.082,-.659,0,()=>Nt(e,2,.392,.36,0,.472,.053));e.box(wt,0,1.14,-.038,1.48,.11,.092),e.place(e.triangle,12289863,0,1.197,-.03,1.427,.434,.09),e.place(e.triangle,16043382,0,1.218,.023,1.27,.373,.02);for(let n=-3;n<=3;n++){const t=[4548468,10507312,15189632,Fi,6846303,9917234,6453127][n+3],i=.248-.05*Math.abs(n);e.place(e.globe,t,n*.122,1.221+i*.5,.03,.05,i*.5,.017),e.place(e.globe,9524013,n*.122,1.243+i,.035,.027,.027,.016)}e.box(16768896,0,1.695,-.047,.038,.2,.04),e.box(16768896,0,1.791,-.047,.135,.035,.04),e.at(0,-1.7,Math.PI,()=>{e.box(fn,0,.014,0,1.6,.132,.144),e.box(St,0,.288,0,1.58,.042,.105),e.box(ri,0,.33,.012,1.046,.547,.033),Nt(e,5,1.056,.33,.039,.597,.055),e.box(St,0,.927,.025,1.141,.038,.09);for(const n of[-1,1])e.box(wt,n*.677,.114,.036,.109,.978,.138),e.box(St,n*.677,1.031,.06,.132,.068,.117)})}function bi(e,n,t,i,r){e.box(12224349,0,0,0,n,.086,i),e.box(wt,0,.086,0,n,t-.086,i),e.box(St,0,t-.084,0,n+.05,.074,i+.05),e.roof(0,t,0,n+.135,.33*i,i+.14);for(const a of[0,Math.PI])e.at(0,0,a,()=>{for(let o=0;o<r;o++){const c=n*((o+.5)/r-.5);for(const h of t>.79?[.14,.48]:[.14])e.box(fn,c,h,i/2,.148,.245,.025),e.box(ri,c,h+.026,i/2+.016,.109,.19,.014),e.box(St,c,h+.018,i/2+.02,.016,.202,.022),e.box(St,c,h-.008,i/2+.016,.155,.022,.082)}})}function _p(e){e.at(0,-1.496,0,()=>mp(e));for(const n of[-1,1])e.at(n*2.329,-2.957,0,()=>bi(e,2.4,.887,.922,8)),e.at(n*3.127,-1.067,n*en,()=>bi(e,2.815,.985,.677,10)),e.at(n*2.71,-1.026,-n*en,()=>{Nt(e,8,2.88,0,.111,.504,.108),e.roof(0,.517,.043,2.913,.121,.345)}),e.at(n*1.51,.539,0,()=>{Nt(e,6,2.156,0,-.141,.444,.092),Nt(e,6,2.156,0,.141,.444,.092),e.roof(0,.47,0,2.288,.144,.513)}),e.at(n*3.014,.421,0,()=>{bi(e,.866,.666,.671,3),e.box(fn,0,.045,.372,.617,.39,.073),Nt(e,2,.617,.035,.44,.446,.056)});e.at(0,.535,0,()=>{for(const n of[-1,1])Nt(e,1,.83,0,.162*n,.69,.113),e.place(e.triangle,St,0,.677,.17*n,.918,.242,.133);e.at(0,0,en,()=>e.roof(0,.686,0,.634,.271,1.05,!1));for(const n of[-1,1])e.box(wt,.364*n,0,0,.122,.68,.38),e.box(St,.364*n,.19,0,.169,.045,.47)}),e.at(2.094,-1.013,0,()=>hp(e))}const gp=2*Math.PI,Bi=[4286796,7901239,4294491,11123766,3365938,8627774,11648079,4290899];function Zn(e,n,t,i,r=2.42*i){const a=Bi[Math.floor(e.random()*Bi.length)];e.shade.push([n,t,i*1.55]),e.place(e.trunk,6108700,n,r*.29,t,.108*i,r*.58,.108*i),e.place(e.leaves,a,n,r-i*.71,t,i*.787,i*.881,i*.815,1);for(let o=0;o<5;o++){const c=gp*o/5+.58*e.random(),h=i*(.44+.26*e.random());e.place(e.leaves,a,n+i*.48*Math.cos(c),r-(.724+.649*e.random())*i,t+i*.48*Math.sin(c),h,h*.99,h,c)}}function vp(e,n,t,i){e.shade.push([n,t,.28]),e.place(e.trunk,7820086,n,i/2,t,.033,i,.033),e.place(e.leaves,5721632,n,i-.032,t,.065,.107,.065);for(let r=0;r<17;r++){const a=(.25+.102*e.random())*Math.sqrt(i),o=r*2.4;r<10?e.place(e.frond,2642976,n,i,t,a,1.29*a,a,o):e.place(e.frond,6783780,n,i+.021,t,a,a*.64,a*.766,o)}}function Sp(e,n,t){e.shade.push([n,t,.54]),e.column(11632721,n,0,t,.362,.056),e.column(16768938,n,.05,t,.349,.054),e.column(3968918,n,.105,t,.306,.012),e.column(14590821,n,.111,t,.066,.147),e.column(16768938,n,.254,t,.151,.032),e.column(5753286,n,.286,t,.128,.012),e.place(e.globe,13954790,n,.325,t,.038,.088,.038)}function xp(e,n,t){e.place(e.trunk,2761757,n,.137,t,.016,.263,.016),e.box(4338978,n,.258,t,.064,.021,.064),e.place(e.globe,16775651,n,.3,t,.033,.044,.033)}function Ep(e){for(const n of[-1,1]){Sp(e,n*2.86,2.43);for(const[t,i,r]of[[.98,-.96,1.06],[.98,-.06,.847],[.63,4.051,.74],[1.48,3.469,.89],[1.485,1.459,1.05]])vp(e,t*n,i,r);for(const[t,i,r]of[[2.44,1.36,.3],[3.24,1.49,.383],[1.986,1.29,.19],[2.48,3.724,.312],[2.056,3.996,.223],[2.194,3.349,.164],[3.268,3.203,.236],[3.26,3.926,.256],[1.183,4.085,.167],[1.43,-1.848,.197],[1.471,-.235,.214],[.61,-.934,.132]])Zn(e,t*n,i,r,1.99*r+e.random()*.28);for(let t=0;t<17;t++){const i=-3.95+t*.484;if(!(Math.abs(i-.86)<.2||Math.abs(i-2.42)<.24))if(t%4===2){const r=.928+.409*e.random();e.place(e.leaves,2641191,4.029*n,.557*r,i,.137,.443*r,.166),e.shade.push([4.029*n,i,.263])}else{const r=.184+.111*e.random();Zn(e,n*(3.859+.082*e.random()),i+.129*e.random(),r,r*(2+1.41*e.random()))}}for(let t=0;t<8;t++)Zn(e,n*(.246+.464*t),-3.924+.19*e.random(),.179+e.random()*.138,.476+e.random()*.61);for(const[t,i]of[[.37,1.028],[1.907,2.158],[1.913,2.734],[.379,3.965],[.452,-.021]])xp(e,t*n,i);for(const[t,i]of[[2.361,1.796],[2.422,3.177],[1.16,3.815],[1.682,-.107]])e.at(t*n,i,0,()=>{e.box(10897950,0,.061,0,.242,.029,.091),e.box(7681816,0,.08,.034,.242,.071,.017);for(const r of[-1,1])e.box(5912099,r*.084,0,0,.032,.07,.096)});for(const[t,i]of[[2.54,1.079],[2.82,3.674],[1.236,1.165],[.923,-.15],[2.15,-.338]]){e.shade.push([t*n,i,.32]);for(let r=0;r<7;r++){const a=.085+.05*e.random();e.place(e.leaves,Bi[r],(t-.326+.102*r)*n,.113,i+.067*e.random(),a,.7*a,a)}}}for(const[n,t,i]of[[-2.145,-1.902,.305],[-1.743,-1.26,.229],[-2.156,-.56,.276],[-1.92,-1.58,.32]])Zn(e,n,t,i)}function Mp(){const e=new pp;return _p(e),Ep(e),e.finish()}const Dn=new ye;function It(e,n,t,i,r,a){const o=2*Math.PI*r/4,c=Math.max(a-2*r,0),h=Math.PI/4;Dn.copy(n),Dn[i]=0,Dn.normalize();const p=.5*o/(o+c),A=1-Dn.angleTo(e)/h;return Math.sign(Dn[t])===1?A*p:c/(o+c)+p+p*(1-A)}class di extends tn{constructor(n=1,t=1,i=1,r=2,a=.1){const o=r*2+1;if(a=Math.min(n/2,t/2,i/2,a),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:r,radius:a},o===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const h=new ye,p=new ye,A=new ye(n,t,i).divideScalar(2).subScalar(a),g=this.attributes.position.array,x=this.attributes.normal.array,m=this.attributes.uv.array,M=g.length/6,b=new ye,f=.5/o;for(let l=0,S=0;l<g.length;l+=3,S+=2)switch(h.fromArray(g,l),p.copy(h),p.x-=Math.sign(p.x)*f,p.y-=Math.sign(p.y)*f,p.z-=Math.sign(p.z)*f,p.normalize(),g[l+0]=A.x*Math.sign(h.x)+p.x*a,g[l+1]=A.y*Math.sign(h.y)+p.y*a,g[l+2]=A.z*Math.sign(h.z)+p.z*a,x[l+0]=p.x,x[l+1]=p.y,x[l+2]=p.z,Math.floor(l/M)){case 0:b.set(1,0,0),m[S+0]=It(b,p,"z","y",a,i),m[S+1]=1-It(b,p,"y","z",a,t);break;case 1:b.set(-1,0,0),m[S+0]=1-It(b,p,"z","y",a,i),m[S+1]=1-It(b,p,"y","z",a,t);break;case 2:b.set(0,1,0),m[S+0]=1-It(b,p,"x","z",a,n),m[S+1]=It(b,p,"z","x",a,i);break;case 3:b.set(0,-1,0),m[S+0]=1-It(b,p,"x","z",a,n),m[S+1]=1-It(b,p,"z","x",a,i);break;case 4:b.set(0,0,1),m[S+0]=1-It(b,p,"x","y",a,n),m[S+1]=1-It(b,p,"y","x",a,t);break;case 5:b.set(0,0,-1),m[S+0]=It(b,p,"x","y",a,n),m[S+1]=1-It(b,p,"y","x",a,t);break}}static fromJSON(n){return new di(n.width,n.height,n.depth,n.segments,n.radius)}}function xr(e,n,t,i,r){e.save(),e.translate(-i/2,t),e.scale(i/24,i/24),e.strokeStyle=r,e.lineCap=e.lineJoin="round";for(const a of Do[n])e.lineWidth=a.strokeWidth,"d"in a?e.stroke(new Path2D(a.d)):(e.beginPath(),e.arc(a.cx,a.cy,a.r,0,2*Math.PI),e.stroke());e.restore()}function $n(e,n,t,i,r,a=700){e.font=a+" "+i+"px Arial, sans-serif",e.fillText(n,0,t,r)}function Tp(e,n,t){const i=un(n.id),r=n.id%10===0,a=n.kind==="landmark",o=i.width*200,c=t&&n.share>=.026?"#ffffff":"#26251f";e.save(),e.translate(i.x*200,i.z*200),e.rotate(i.angle),e.fillStyle=t?br(n.share):"#fff7e6",e.fillRect(-o/2,-150,o,300),a&&!t&&(e.fillStyle=n.color,e.fillRect(-100,-150,200,58),e.fillStyle="#413530",e.fillRect(-100,-94,200,3)),e.strokeStyle="#4f4437",e.lineWidth=4,e.strokeRect(-o/2,-150,o,300),e.fillStyle=c;const h=n.name.toUpperCase();if(n.id===0&&!t)return e.fillStyle="#a01824",$n(e,"START",-14,72,242,900),xr(e,"arrow-left-02",-48,208,"#a01824"),e.restore();r?(e.rotate(-Math.PI/4),(n.id===20||n.id===30)&&e.rotate(Math.PI)):n.id>20&&n.id<30&&(e.rotate(Math.PI),e.translate(0,a&&!t?-55:0));const p=t?60:r?123:a?0:95,A=n.id>20&&n.id<30;if(A&&!a&&e.translate(0,-20),p&&xr(e,n.icon,t?-103:r?-105:-118,p,t?c:n.color),r&&!t)$n(e,h,72,38,216,800);else{const g=h.split(" "),x=t?6:a?-9:n.price?23:53;g.forEach((m,M)=>$n(e,m,x+12+(M-(g.length-1)/2)*34,33,o-16)),(t||n.price)&&$n(e,t?Lo(n.share):"$"+n.price,A?87:112,t?42:33,o-16)}e.restore()}function Er(e,n){const t=document.createElement("canvas");t.width=t.height=n?1536:2400;const i=t.getContext("2d");i.scale(t.width/2400,t.height/2400),i.translate(1200,1200),i.textAlign="center",i.fillStyle="#654827",i.fillRect(-1200,-1200,2400,2400),i.strokeStyle="#e9bf70",i.lineWidth=5,i.strokeRect(-887,-887,1774,1774);const r=new Wi(t);r.colorSpace=Hn,r.anisotropy=8;function a(o){for(const c of o)Tp(i,c,n);r.needsUpdate=!0}return a(e),{texture:r,paint:a}}function Ap(){const e=new Gn;for(const[n,t,i,r]of[[12.16,.32,-.202,7345953],[12.17,.035,-.145,12687195],[12.14,.084,-.045,6106400]]){const a=new st(new di(n,t,n,3,.065),new nn({color:r,roughness:.52}));a.position.y=i,e.add(a)}return e.add(oi(12.12,.76,-.38,.32,.29,.45)),e.add(oi(12.1,.16,-.37,.04,.05,.45)),e}function oi(e,n,t,i,r,a){const o=document.createElement("canvas");o.width=o.height=512;const c=o.getContext("2d"),h=e+n*5,p=512*e/h;c.translate(-256,256),c.shadowOffsetX=512,c.shadowBlur=512*n/h,c.shadowColor=c.fillStyle="#332114",c.fillRect(-p/2,-p/2,p,p);const A=new Wi(o);A.colorSpace=Hn;const g=new st(new gn(h,h),new to({map:A,transparent:!0,opacity:a,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.position.set(i,t,r),g}function Rp(e){const n=[[0,0],[.26,0],[.3,.04],[.3,.09],[.25,.14],[.22,.16],[.13,.36],[.12,.46],[.16,.48],[.16,.52],[.1,.55],[0,.55]].map(([o,c])=>new xt(o,c)),t=new nn({color:e,roughness:.2,metalness:.16}),i=new st(new Js(n,32),t),r=new st(new yi(.205,24,20),t);r.position.y=.7;const a=new st(new el(.275,.021,8,32),new nn({color:16763492,metalness:.25}));return a.rotation.x=Math.PI/2,a.position.y=.119,i.castShadow=r.castShadow=!0,i.add(r,a),i}function bp(e){return e.map((n,t)=>{const{x:i,z:r}=un(n),a=n===0?e.length:e.filter(f=>f===n).length;if(a===1){const f=n===0?.37:0;return{id:n,x:i+f,z:r+f,scale:1}}const o=n===0?t:e.slice(0,t).filter(f=>f===n).length,c=n%10===0,h=c&&(a===3||a>4)?3:2,p=Math.ceil(a/h),A=Math.floor(o/h),g=Math.min(h,a-A*h),x=c&&h===2,m=(o%h-(g-1)/2)*(x?.64:.48),M=(A-(p-1)/2)*(c?.58:.48)+(n===0?p===1?.4:.17:0),b=n%20>=10;return{id:n,x:i+(b?M:m),z:r+(b?m:M),scale:x?.8:.66}})}function wp(e,n,t,i,r,a){const{lerp:o,smoothstep:c}=ft;t.forEach((h,p)=>{const A=e[p],g=n[p],x=p===i&&g.id!==h.id&&r<1;if(A.castShadow=A.children[0].castShadow=!x,A.scale.setScalar(o(g.scale,h.scale,r)),!x){A.position.set(o(g.x,h.x,r),a(h.id)+.028,o(g.z,h.z,r));return}const m=(h.id-g.id+Lt)%Lt,M=m*r,b=Math.floor(M),f=(g.id+b)%Lt,l=(f+1)%Lt,S=b===0?g:un(f),L=b===m-1?h:un(l),E=M-b,P=a(l)>a(f)?c(E,0,.32):c(E,.68,1),s=n.some(k=>{const U=(k.id-g.id+Lt)%Lt;return U>0&&U<m})?.96*c(Math.min(M,m-M),0,.4):0,v=o(a(f),a(l),P)+.028+s+.32*Math.sin(Math.PI*r);A.position.set(o(S.x,L.x,E),v,o(S.z,L.z,E))})}function So(e,n){const t=Math.PI/2,i=[0,0,-t,t,0,Math.PI][n-1],r=[0,t,0,0,-t,0][n-1];e.rotation.set(i,0,r)}function Mr(e,n=!0){const i=new st(new di(.8,.8,.8,4,.105),new nn({color:e?12718629:16775921,roughness:.25}));i.castShadow=!0;const r=new tl(.063,18),a=new nn({color:e?16775653:1906454}),o=[[4],[0,8],[2,4,6],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]],c=Math.PI/2,h=[[-c,0],[0,c],[0,0],[0,Math.PI],[0,-c],[c,0]];o.forEach((A,g)=>{const x=new Gn;x.rotation.set(h[g][0],h[g][1],0);for(const m of A){const M=new st(r,a);M.position.set((m%3-1)*.205,(Math.floor(m/3)-1)*.205,.402),x.add(M)}i.add(x)}),So(i,e?4:3);const p=new Gn;return p.add(i),n&&p.add(oi(.78,.25,-.398,.13,.13,.42),oi(.73,.07,-.39,.025,.02,.6)),p.position.y=.035,p.rotation.y=e?-.46:.068,p}function Cp(e){return--e*e*e+1}var Ki=3;(function e(n){n=+n;function t(i){return Math.pow(i,n)}return t.exponent=e,t})(Ki);(function e(n){n=+n;function t(i){return 1-Math.pow(1-i,n)}return t.exponent=e,t})(Ki);(function e(n){n=+n;function t(i){return((i*=2)<=1?Math.pow(i,n):2-Math.pow(2-i,n))/2}return t.exponent=e,t})(Ki);function si(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Zi=1.70158;(function e(n){n=+n;function t(i){return(i=+i)*i*(n*(i-1)+i)}return t.overshoot=e,t})(Zi);(function e(n){n=+n;function t(i){return--i*i*((i+1)*n+i)+1}return t.overshoot=e,t})(Zi);(function e(n){n=+n;function t(i){return((i*=2)<1?i*i*((n+1)*i-n):(i-=2)*i*((n+1)*i+n)+2)/2}return t.overshoot=e,t})(Zi);var bn=2*Math.PI,$i=1,Qi=.3;(function e(n,t){var i=Math.asin(1/(n=Math.max(1,n)))*(t/=bn);function r(a){return n*si(- --a)*Math.sin((i-a)/t)}return r.amplitude=function(a){return e(a,t*bn)},r.period=function(a){return e(n,a)},r})($i,Qi);(function e(n,t){var i=Math.asin(1/(n=Math.max(1,n)))*(t/=bn);function r(a){return 1-n*si(a=+a)*Math.sin((a+i)/t)}return r.amplitude=function(a){return e(a,t*bn)},r.period=function(a){return e(n,a)},r})($i,Qi);(function e(n,t){var i=Math.asin(1/(n=Math.max(1,n)))*(t/=bn);function r(a){return((a=a*2-1)<0?n*si(-a)*Math.sin((i-a)/t):2-n*si(a)*Math.sin((i+a)/t))/2}return r.amplitude=function(a){return e(a,t*bn)},r.period=function(a){return e(n,a)},r})($i,Qi);const Pp=Uo([0,.025],[0,1]),Lp=[[-1,1],[1,1],[1,-1],[-1,-1]],Gi=.05;function Dp(e){const n=new En(new Float32Array(Lt*8*3),3),t=new En(new Float32Array(n.array.length),3),i=new En(new Float32Array(n.array.length),3),r=new En(new Float32Array(Lt*8*2),2),a=[],o=[];for(let S=0;S<Lt;S++){const{x:L,z:E,width:P}=un(S),T=S%20<10,s=(T?P:1.5)/2,v=(T?1.5:P)/2,k=S*8,U=k+4;for(const[I,[V,$]]of Lp.entries()){const D=L+V*(s-Gi),Q=E+$*(v-Gi);n.setXYZ(k+I,D,0,Q),n.setXYZ(U+I,D,0,Q),t.setXYZ(U+I,0,1,0),r.setXY(U+I,(L+V*(s-.021)+6)/12,(6-E-$*(v-.021))/12);const Y=k+I,G=k+(I+1)%4;o.push(Y,G,G+4,Y,G+4,Y+4)}a.push(U,U+1,U+2,U,U+2,U+3)}const c=new _n;c.setAttribute("position",n.setUsage(Ni)),c.setAttribute("normal",t),c.setAttribute("color",i),c.setAttribute("uv",r),c.setIndex([...a,...o]),c.addGroup(0,a.length,0),c.addGroup(a.length,o.length,1);const h=new nn({vertexColors:!0,flatShading:!0,roughness:.86}),p=new st(c,[e,h]);p.visible=!1,p.receiveShadow=!0;const A=new Float32Array(Lt),g=new Float32Array(Lt),x=new Float32Array(Lt);let m=!1;function M(S){for(const{id:L,share:E}of S){g[L]=Pp(E);const P=new et(br(E));for(let T=L*8;T<L*8+4;T++)i.setXYZ(T,P.r*.32,P.g*.32,P.b*.32),i.setXYZ(T+4,P.r,P.g,P.b)}i.needsUpdate=!0}function b(S){A.set(x),m=S,p.visible=!0}function f(S){const L=Cp(S);for(let E=0;E<Lt;E++){x[E]=ft.lerp(A[E],m?g[E]:0,L);for(let P=E*8+4;P<E*8+8;P++)n.setY(P,x[E])}p.visible=m||S<1,n.needsUpdate=!0,c.computeBoundingSphere()}function l(S,L,E,P){let T=0;for(let s=0;s<n.count;s+=8)for(let v=s;v<s+4;v++){const k=n.getX(v)*S+n.getZ(v)*L;T=Math.max(T,g[s/8]*P-k*E)}return T}return{mesh:p,levels:x,setData:M,beginLift:b,lift:f,projectedTop:l}}const qt=-.17,dn=.55;function Up(e,n,t){return n?Math.min(1,e+t/.95):Math.max(0,e-t/.85)}function Ip(e,n,t,i,r,a,o=n){const c=ft.smoothstep(a,.13,.96),h=Math.atan2(Math.sin(r.yaw),Math.cos(r.yaw))*c,p=ft.lerp(65*Math.PI/180,r.elevation,c),A=Math.sin(p),g=Math.cos(p),x=ft.lerp(1,Math.sin(r.elevation),c),m=ft.smoothstep(o/t,.88,1.22),M=(L,E)=>(Math.abs(Math.sin(L))+Math.abs(Math.cos(L)))*ft.lerp(1,E,m),b=r.scale*M(r.yaw,Math.sin(r.elevation)),f=ft.lerp(i.size/12.17,b,c)/M(h,x),l=f*x/A,S=(ft.lerp(i.centerY,r.centerY,c)-t/2)/l;e.left=-o/(2*f),e.right=e.left+n/f,e.top=S+t/(2*l),e.bottom=S-t/(2*l),e.position.set(45*g*Math.sin(h),45*A,45*g*Math.cos(h)),e.lookAt(0,0,0),e.updateProjectionMatrix()}function yp(e,n){n.copy(e),n.position.y=2*qt-e.position.y,n.lookAt(0,2*qt,0),n.top=-e.bottom,n.bottom=-e.top,n.updateProjectionMatrix(),n.updateMatrixWorld()}const wi=6.08,vn=qt+.04,Sn=12,Qn=36,Un=6,Ci=26,xo=24,Hi=.145,Vi=1.9,Eo=Math.ceil(Vi/Hi),Tr=xo+Eo+1,jn=11,Np=`
  attribute vec4 spray;
  attribute vec4 motion;
  varying vec4 detail;
  void main() {
    detail = spray;
    vec4 p = modelViewMatrix * vec4(position, 1.);
    if (motion.w > 0.) {
      // A short shutter streak follows the projected droplet velocity.
      vec2 speed = (mat3(modelViewMatrix) * motion.xyz).xy;
      vec2 axis = normalize(speed + vec2(.0001));
      p.xy += vec2(axis.y, -axis.x) * spray.x * motion.w
            + axis * spray.y * (motion.w + .005 * length(speed));
    }
    gl_Position = projectionMatrix * p;
  }
`,Op=`
  varying vec4 detail;
  float hash(vec2 p) {
    vec3 v = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
    v += dot(v, v.yzx + 33.33);
    return fract((v.x + v.y) * v.z);
  }
  float froth(vec2 p) {
    vec2 cell = floor(p);
    vec2 f = smoothstep(0., 1., fract(p));
    return mix(mix(hash(cell), hash(cell+vec2(1.,0.)),f.x),
               mix(hash(cell+vec2(0.,1.)), hash(cell+1.),f.x), f.y);
  }
  void main() {
    vec2 q = detail.xy;
    float opacity = detail.w;
    vec3 color = vec3(.87,.98,1.);
    if (detail.z < .5) {
      // Translucent blue trough, broken foam, and a fine sunlit lip.
      vec2 uv = q * vec2(24., 6.);
      float n = .65*froth(uv) + .35*froth(uv*3.75);
      float crest = smoothstep(.54,.93,q.y + .4*(n-.5));
      float foam = smoothstep(.37,.79,n + .23*crest);
      color = mix(vec3(.035,.30,.35), color, .77*foam + .23*crest);
      color += .34*smoothstep(.91,.99,q.y);
      color = mix(color,vec3(.022,.15,.22),smoothstep(.95,1.28,q.y));
      opacity *= smoothstep(0.,.3,q.y) * (.18 + .68*foam + .14*crest);
    } else {
      float r = length(q);
      if (detail.z < 1.5) {
        opacity *= 1. - smoothstep(.36,1.,r);
        color += .33*q.y;
      } else if (detail.z < 2.5) {
        // Falling spray sends out short, broken crowns on the surface.
        float ring = abs(r-.76+.043*sin(q.x*8.+q.y*4.));
        opacity *= (1.-smoothstep(.02,.16,ring)) * smoothstep(.1,.79,abs(q.y+.4*q.x));
      } else {
        float glint = 1.-smoothstep(.05,.48,length(q-vec2(-.26,.31)));
        color = mix(vec3(.016,.17,.21),color,glint);
        opacity *= (1.-smoothstep(.62,1.,r))*(.46+.54*glint);
      }
    }
    gl_FragColor = vec4(color,opacity);
    #include <colorspace_fragment>
  }
`;function Fp(e=Math.random()*4294967296){const n=new _n,t=new Float32Array(Tr*((Qn+1)*Un+Ci*4)*jn),i=new nl(t,jn).setUsage(Ni);n.setAttribute("position",new Ti(i,3,0)),n.setAttribute("spray",new Ti(i,4,3)),n.setAttribute("motion",new Ti(i,4,7));const r=new Uint16Array(Tr*(Qn*(Un-1)+Ci)*6),a=new En(r,1).setUsage(Ni);n.setIndex(a);const o=new Kt({vertexShader:Np,fragmentShader:Op,transparent:!0,depthWrite:!1,side:Ot,forceSinglePass:!0}),c=new st(n,o);c.frustumCulled=!1,c.renderOrder=3,c.visible=!1,n.setDrawRange(0,0);let h,p=0,A=0,g=0,x=0,m=0;function M(){return p=Math.imul(p,1664525)+1013904223>>>0,p/4294967296}function b(E,P,T,s){r[g++]=E,r[g++]=P,r[g++]=T,r[g++]=T,r[g++]=P,r[g++]=s}function f(E,P,T,s,v,k,U,I=0,V=0,$=0,D=0){let Q=A++*jn;t[Q++]=m*E+x*(wi+T),t[Q++]=P,t[Q++]=m*(wi+T)-x*E,t[Q++]=s,t[Q++]=v,t[Q++]=k,t[Q++]=U,t[Q++]=m*I+x*$,t[Q++]=V,t[Q++]=m*$-x*I,t[Q]=D}function l(E,P,T){const s=E<0;p=e^Math.imul(E,2654435761),p=Math.imul(p^p>>>16,2246822507);const v=s?(-E-1)%4:Math.floor(M()*4);x=v===1?1:v===3?-1:0,m=v===0?1:v===2?-1:0;const k=s?(Math.floor((-E-1)/4)-2.5)*2+(M()-.5)*.48:(M()-.5)*11,U=s?0:(E+M())*Hi,I=P-U;if(I<0||I>=Vi)return;const V=s?.86+.14*M():.36+.6*M()**1.65,$=s?1.26+.23*M():.25+V*(.44+.53*M()),D=(M()-.5)*(s?.024:.16),Q=s?.34:.32+.37*V,Y=M()*6.28,G=Math.floor(Ci*V);if(I<Q+.16)for(let ee=0;ee<=Qn;ee++){const q=ee/Qn,B=q*2-1,J=(I-(s?0:.08)-B*D)/Q,ge=J<=0||J>=1?0:Math.sin(Math.PI*J**.64),Le=Math.sin(11*B+Y-5*I),W=Math.sin(21*B+2.1*Y+6*I)*Math.cos(7*B+Y),ue=ge*(1-B*B),me=ue*V*((s?.53:.4)+.115*Le+.125*W),Te=vn+me,oe=Math.max(0,Te)*Math.min(.56,1.32*J),we=k+B*$+I*D,tt=Y+q-.15*I,Re=T*Math.min(1,ue*2.8),We=A;if(f(we,vn,.18+.37*ue,tt,0,0,0),f(we,vn+.12*me,.1+.034*Le,tt,.3,0,Re*.58),f(we,vn+.61*me,.042,tt,.58,0,Re*.78),f(we,Te,.023-.55*oe,tt,.88,0,Re),f(we+.025*Le,Te-.26*oe,.012-oe,tt,1,0,Re),f(we+.035*Le,Math.min(Te,.005),.01-1.22*oe,tt,1.3,0,Re*.5),ee)for(let Ne=We;Ne<We+Un-1;Ne++)b(Ne-Un,Ne,Ne-Un+1,Ne+1)}for(let ee=0;ee<G;ee++){const q=M()+M()-1,B=I-(s?.04*M():.09+.17*M())-D*q,J=q*.6+M()-.5,ge=1.3+V*(.68+1.72*M()),Le=M()<.32?-.23-.26*M():.28+1.04*M(),W=.011+.016*M()**2,ue=M();if(B<0)continue;const me=-.065,Te=(ge+Math.sqrt(ge*ge+2*Sn*me))/Sn,oe=.07+Le*Te<0&&Math.abs(k+q*$+J*Te)<wi,we=oe?Te:(ge+Math.sqrt(ge*ge+2*Sn*(me-vn)))/Sn,tt=Math.min(we,B),Re=k+q*$+J*tt,We=.07+Le*tt,Ne=A;if(B<we){const Ue=me+ge*B-.5*Sn*B*B,rt=T*(.55+.43*ue)*Math.min(1,25*B);for(let $e=0;$e<4;$e++)f(Re,Ue,We,($e&1)*2-1,($e>>1)*2-1,1,rt,J,ge-Sn*B,Le,W)}else{const Ue=(B-we)/(oe?.54+.36*ue:.35);if(Ue>=1||!oe&&(We<0||ue<.58))continue;const rt=oe?W*1.9*(1-.33*Ue):.035+.24*Ue,$e=T*(1-Ue)**2*(oe?.88:.56);for(let dt=0;dt<4;dt++){const Qe=(dt&1)*2-1,Rt=(dt>>1)*2-1;f(Re+Qe*rt,oe?.006:vn,We+Rt*rt,Qe,Rt,oe?3:2,$e)}}b(Ne,Ne+1,Ne+2,Ne+3)}}function S(E,P){const T=ft.smoothstep(P,dn,dn+.05);if(A=g=0,P<dn)h=void 0;else{h??(h=E);const s=E-h;if(s<Vi)for(let U=-xo;U<0;U++)l(U,s,T);const v=s-.36,k=Math.floor(v/Hi);for(let U=Math.max(0,k-Eo);U<=k;U++)l(U,v,T)}n.setDrawRange(0,g),c.visible=g>0,g&&(i.clearUpdateRanges(),i.addUpdateRange(0,A*jn),a.clearUpdateRanges(),a.addUpdateRange(0,g),i.needsUpdate=a.needsUpdate=!0)}function L(){n.dispose(),o.dispose()}return{object:c,update:S,dispose:L}}const Bp=`uniform float time;
uniform float surge;
uniform float momentum;
varying vec3 surface;
varying vec2 slope;
varying float rise;
varying float whitewater;

void main() {
  surface = (modelMatrix * vec4(position, 1.)).xyz;
  // Keep the close mesh dense. Stretch the last rings out past the viewport.
  vec2 reach = max(abs(surface.xz) - 9., 0.);
  surface.xz += sign(surface.xz) * reach*reach*reach * 8.;
  vec2 p = surface.xz;
  vec4 phase = vec4(
    dot(p,vec2(1.26,2.75)), dot(p,vec2(-1.68,3.68)),
    dot(p,vec2(3.91,2.22)), dot(p,vec2(1.76,5.47))
  ) - time * vec4(3.24,3.91,4.32,4.67);
  vec4 amplitude = vec4(.016,.011,.009,.006);
  amplitude *= 1. - smoothstep(9.,13.,max(abs(p.x),abs(p.y)));
  vec4 gradient = amplitude * cos(phase);
  slope = vec2(dot(gradient,vec4(1.26,-1.68,3.91,1.76)),
               dot(gradient,vec4(2.75,3.68,2.22,5.47)));
  rise = dot(amplitude,sin(phase));
  surface.y += rise;
  whitewater = 0.;
  if (momentum > 0. && surge > 0. && surge < 2.) {
    // A bank of water rolls inward, drops on the four sides at surge = 1,
    // then sends a much lower ring of broken water back out to the bay.
    vec2 outside = max(abs(p)-6.08,0.);
    float shore = length(outside);
    vec2 outward = sign(p)*outside/max(.001,shore);
    float chop = .60*sin(dot(p,vec2(3.5,2.6))-6.*time)
               + .40*sin(dot(p,vec2(5.1,-6.2))+2.*time);
    float bank = smoothstep(.12,.59,surge)*(1.-smoothstep(.68,1.02,surge));
    float backwash = smoothstep(.94,1.05,surge)*(1.-smoothstep(1.25,1.96,surge));
    // Hold the foam against the rim while spray rises. Local currents
    // break up the return wave as it spreads into deeper water.
    float outwardTravel = max(0.,surge-1.23);
    float center = .48 - .31*smoothstep(.72,1.05,surge)
                 + 3.2*max(0.,1.-surge) + 4.5*outwardTravel;
    float offset = shore - center + (.14+.61*outwardTravel)*chop;
    float ridge = exp(-4.9*offset*offset)*momentum;
    float lift = ridge*(1.35*bank + .17*backwash)*(1.+.22*chop)*smoothstep(0.,.29,shore);
    surface.y += lift;
    slope -= outward*(9.8*offset*lift);
    whitewater = ridge*(bank+.75*backwash)*(1.+.26*chop);
  }
  gl_Position = projectionMatrix * viewMatrix * vec4(surface,1.);
  // A shallow orbit on a tall phone can see the outer sea beyond either
  // clip plane. Keep the skirt in range without moving its screen position.
  gl_Position.z = clamp(gl_Position.z,-.995,.995);
}
`,Gp=`uniform float time;
uniform float progress;
uniform float surge;
uniform vec2 resolution;
uniform vec4 contacts[4];
uniform sampler2D waves;
uniform sampler2D reflection;
uniform sampler2D reflectionDepth;
uniform mat4 mirror;
varying vec3 surface;
varying vec2 slope;
varying float rise;
varying float whitewater;

// Shorter wavelengths travel more slowly. Rotate derivatives back to world space.
vec4 band(vec2 p, vec2 wind, float scale, float speed) {
  mat2 basis = mat2(wind.y,-wind.x,wind.x,wind.y);
  vec2 uv = (p * basis - vec2(0.,time * speed)) * scale;
  vec4 field = texture2D(waves,uv) * 2. - 1.;
  field.xy = basis * field.xy;
  return field;
}

// Follow the reflected ray through the mirrored scene. In orthographic space,
// depth varies linearly along a ray. Predict the hit, then refine once against
// the depth there. Bound misses so disocclusions break up at wave scale.
vec4 reflectedScene(vec3 ray, float scattering) {
  vec3 origin = (mirror * vec4(surface,1.)).xyz;
  vec3 stepUV = (mirror * vec4(ray,0.)).xyz;
  float dt = 1. / max(.002,stepUV.z);
  float distance0 = (texture2D(reflectionDepth,origin.xy).r - origin.z) * dt;
  vec2 first = origin.xy + stepUV.xy * clamp(distance0,0.,1.65);
  float distance1 = (texture2D(reflectionDepth,first).r - origin.z) * dt;
  // A water pixel cannot see a deep surface behind a closer object. When both
  // estimates miss, use a short ray at the surface to avoid isolated fragments.
  float distance = distance1 > 7. ? min(.19,max(distance0,0.)) : distance1;
  vec2 hit = origin.xy + stepUV.xy * clamp(distance,0.,2.5);
  vec2 margin = min(hit,1.-hit);
  float path = distance1 > 7. && distance0 < 7. ? distance0 : distance;
  float visibility = smoothstep(0.,.008,min(margin.x,margin.y));
  // The mirror contains the finished scene, including the distant span and
  // both boats. Match their arrival without fading the board or loose dice.
  if (progress < .87) {
    vec2 source = surface.xz + ray.xz * path;
    if (source.y < -7.25 || (abs(source.x) > 7.6 && abs(source.y) < 3.7))
      visibility *= smoothstep(.66,.87,progress);
  }
  // Close contact stays crisp. Farther away, rippled facets pick up the sky
  // between glimpses of the reflected object.
  visibility *= 1. - smoothstep(.5,1.45,path) * (.1 + .84*scattering);
  return texture2D(reflection,hit) * visibility;
}

vec2 localPoint(vec2 p, vec4 frame) {
  return mat2(frame.z,frame.w,-frame.w,frame.z) * (p-frame.xy);
}

float dieEdge(vec2 p) {
  vec2 q = abs(p) - .295;
  return length(max(q,0.)) - .105;
}

float hullEdge(vec2 p) {
  return length((p - vec2(.04,0.))*vec2(.27,1.)) - .138;
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  vec2 p = surface.xz;
  vec2 edge = abs(p) - 6.08;
  float shore = length(max(edge,0.));
  float front = 1.;
  if (surge < 2.) {
    // Start at the viewport. Switch to distance from the board as the wave
    // closes in so a nearer corner never takes the hit before the other sides.
    vec2 sides = min(uv,1.-uv);
    float depth = min(sides.x,sides.y);
    float wave = texture2D(waves,p*.026 + time*.013).b - .5;
    wave += .30 * (texture2D(waves,p*.124 - time*.037).r - .5);
    front = min(.85*surge-depth,.06*(shore-3.2*(1.-surge)));
    front += .042*wave*smoothstep(0.,.3,surge)*(1.-smoothstep(.68,1.,surge));
    if (front <= 0.) discard;
    // Advect the small ripples with the local direction of the incoming surge.
    float horizontal = smoothstep(-.04,.04,sides.y-sides.x);
    vec2 inward = sign(.5-uv) * vec2(horizontal,1.-horizontal);
    vec3 flow = vec3(inward,0.) * mat3(viewMatrix);
    p += .33 * flow.xz * exp(-19.*front);
  }

  vec4 swell = band(p,vec2(.60,.80),.062,.89);
  vec2 drift = p + .091*swell.xy;
  vec4 chop = band(drift,vec2(-.28,.96),.138,.65);
  vec4 ripples = band(drift + .035*chop.xy,vec2(.80,.60),.32,.40);
  vec4 flecks = band(p,vec2(.28,.96),.59,.26);
  vec2 gradient = slope + .29*swell.xy + .28*chop.xy + .19*ripples.xy + .09*flecks.xy;
  vec3 normal = normalize(vec3(-gradient.x,1.,-gradient.y));
  vec3 eye = vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
  vec3 ray = reflect(-eye,normal);
  float facing = clamp(dot(eye,normal),0.,1.);

  // Sun filtered by marine haze, softer blue sky near the horizon.
  vec3 sun = normalize(vec3(-16.,15.,-17.) - surface);
  float alignment = max(dot(ray,sun),0.);
  float horizon = 1. - max(0.,ray.y);
  vec3 sky = mix(vec3(.12,.34,.65),vec3(1.34,1.49,1.53),horizon*horizon);
  float fresnel = .033 + .68 * pow(1.-facing,2.4);
  float crest = .50*swell.z + .32*chop.z + .18*ripples.z;
  float light = .25 + .58*(1.-uv.y) + .32*crest + .44*gradient.y;
  vec3 water = mix(vec3(.003,.035,.095),vec3(.002,.195,.203),clamp(light,0.,1.));
  water *= 1. - .66*exp(-2.8*shore);
  vec3 color = .89*mix(water,sky,fresnel);
  color += vec3(1.,.92,.73) * (.068*pow(alignment,27.) + .94*pow(alignment,595.));
  // A cool silver lining in the fog catches only the steepest facets.
  vec3 lining = normalize(vec3(5.,10.,-6.) - surface);
  color += vec3(.34,.52,.63) * pow(max(dot(ray,lining),0.),1250.);

  // Broad ripples preserve the reflection's silhouette. Fine ripples scatter
  // the sun into small points rather than tearing distant objects apart.
  float scattering = smoothstep(-.21,.25,.65*chop.z + .60*ripples.z + .16*flecks.z);
  vec4 object = reflectedScene(normalize(mix(reflect(-eye,vec3(0.,1.,0.)),ray,.36)),scattering);
  color = color * (1. - .68*object.a) + object.rgb * (.47 + fresnel*.31);

  float mottling = .34*chop.z + .26*ripples.z + .24*flecks.z + .28*chop.a;
  float lace = 1.-smoothstep(.05,.33,abs(mottling+.22*flecks.z));
  float breaker = smoothstep(-.18,.32,crest+rise*17.);
  float foam = 1. - smoothstep(.01,.06+.24*breaker,shore - mottling*.21);
  foam *= smoothstep(-.23,.26,mottling+.10) * (.41+.59*lace) * (.11+.89*breaker);
  // The chop bunches up against each hull and the rounded faces of the dice.
  float dice = min(dieEdge(localPoint(surface.xz,contacts[0])),dieEdge(localPoint(surface.xz,contacts[1])));
  float hull = min(hullEdge(localPoint(surface.xz,contacts[2])),hullEdge(localPoint(surface.xz,contacts[3])));
  float contact = min(dice,hull);
  float wet = 1.-smoothstep(.0,.17,contact - .14*mottling);
  color *= 1. - .32*wet;
  foam += .68*wet*lace*smoothstep(-.20,.40,crest + mottling);
  float swash = 1. - smoothstep(.002,.035,front + .021*mottling);
  foam += swash * smoothstep(-.26,.20,mottling+.10);
  if (whitewater > 0.) {
    // Broken foam on the falling lip and a ragged, fading return wave.
    float froth = smoothstep(.18,1.,whitewater + .98*mottling + .32*swell.z);
    color = mix(color,vec3(.014,.24,.30),.35*min(1.,whitewater));
    foam += froth*(.48+.50*lace)*smoothstep(0.,.26,whitewater);
  }
  foam += smoothstep(.37,.74,crest) * (.3+.4*lace)*smoothstep(.10,.47,abs(ripples.y));
  if (front < .18) color *= 1. + .3*cos(110.*front)*exp(-30.*front);
  color = mix(color,vec3(.79,.92,.94),clamp(foam,0.,1.));
  gl_FragColor = vec4(color,1.);
  #include <colorspace_fragment>
}
`,yt=256;let Ar;function Hp(){const e=yt-1,n=new Float32Array(yt*yt*4),t=Float32Array.from({length:yt},(o,c)=>Math.sin(c*2*Math.PI/yt));let i=94732;function r(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}for(let o=0;o<52;o++){const c=(r()-.5)*1.94,h=6+20*r(),p=Math.round(h*Math.sin(c)),A=Math.round(h*Math.cos(c)),g=Math.floor(r()*yt),x=p/h,m=A/h,M=12/h;for(let b=0;b<yt;b++){let f=g+A*b;for(let l=0;l<yt;l++,f+=p){const S=4*(b*yt+l),L=t[f+yt/4&e];n[S]+=x*L,n[S+1]+=m*L,n[S+2]+=M*t[f&e]}}}const a=new Uint8Array(n.length);for(let o=0;o<a.length;o++)a[o]=o%4===3?r()*256:ft.clamp(128+8*n[o],0,255);return a}function Vp(e,n,t,i){Ar??(Ar=Hp());const r=new Ur(Ar,yt,yt);r.wrapS=r.wrapT=ki,r.magFilter=Ft,r.minFilter=Qt,r.generateMipmaps=!0,r.needsUpdate=!0;const a=[...t,...i],o={contacts:{value:a.map(()=>new Ct)},waves:{value:r},reflection:{value:e},reflectionDepth:{value:n},time:{value:0},progress:{value:0},surge:{value:0},momentum:{value:0},mirror:{value:new Dt},resolution:{value:new xt}},c=new gn(24,24,128,128).rotateX(-Math.PI/2),h=new Kt({uniforms:o,vertexShader:Bp,fragmentShader:Gp}),p=new st(c,h);p.position.y=qt,p.frustumCulled=!1,p.name="San Francisco Bay";function A(x,m,M,b){p.visible=m>0,o.time.value=x;const f=m-o.progress.value;o.momentum.value=ft.clamp(o.momentum.value+10*f,0,1),o.surge.value=(m-.12)/(dn-.12),o.progress.value=m,o.mirror.value.copy(M),o.resolution.value.copy(b),a.forEach((l,S)=>{const{x:L,z:E}=l.position,P=l.rotation.y,T=Math.max(.001,l.scale.x);o.contacts.value[S].set(l.visible?L:1e3,E,Math.cos(P)/T,Math.sin(P)/T)})}function g(){c.dispose(),h.dispose(),r.dispose()}return{mesh:p,update:A,dispose:g}}function kp(){const e=[],n=[],p=new ye(0,1,0);function A(m,M,b,f,l=f){const S=new ye(...b).sub(new ye(...M)),L=new ye(...M).addScaledVector(S,.5),E=new ye(f,S.length(),l),P=new il().setFromUnitVectors(p,S.normalize());e.push(new Dt().compose(L,P,E)),n.push(m)}function g(m,M,b,f,l,S,L){A(m,[M,b-S/2,f],[M,b+S/2,f],l,L)}for(const m of[-12,0,12]){g(6448740,m,-.075,0,.6,.31,1.24),g(12892579,m,.1,0,.52,.09,1.15),g(9338216,m,.161,0,.37,.044,.99);for(const M of[-1,1]){const b=M*.305;g(14399121,m,.221,b,.28,.085,.28),g(12794913,m,1.38,b,.156,2.55-.23,.13),g(12794913,m,.69,b,.209,.87,.178),g(14899762,m,1.14,b,.177,1.78,.152);for(const f of[-1,1])for(const l of[-1,1])g(12794913,m+f*.081,1.37,b+l*.055,.03,2.26,.025);g(7874078,m,2.55-.015,b,.18,.06,.15),g(14899762,m,2.55+.03,b,.147,.039,.135),g(16767904,m,2.55+.075,b,.036,.052,.035)}for(const M of[.42,.69,1.22,1.59,1.915,2.21,2.468])g(12794913,m,M,0,.146,.066,.61),g(14899762,m,M+.036,0,.157,.015,.59),g(7874078,m,M-.036,0,.149,.015,.6)}g(7874078,0,.79-.07,0,42,.107,.536),g(4670280,0,.79-.002,0,42,.038,.55),g(16045725,0,.79+.019,0,42,.006,.012);for(let m=-90;m<=90;m++)if(g(14803149,m*.22,.79+.019,m%2?.118:-.118,.094,.007,.009),m%7===0||m%13===0){const M=m%7===0?.087:-.17;g(m%3?16446694:8557473,m*.22,.79+.042,M,.11,.045,.052),g(3752523,m*.22,.79+.066,M,.051,.008,.045)}for(const m of[-1,1]){const M=m*.305;for(const f of[.79-.119,.79,.79+.065])g(f===.79?14899762:12794913,0,f,M,42,.026,.044);for(let f=-105;f<105;f++){const l=f*.2;A(14899762,[l,.79-.11,M],[l+.1,.79,M],.016),A(12794913,[l+.1,.79,M],[l+.2,.79-.11,M],.016)}const b=f=>{const l=f/12-Math.floor(f/12);return .79+.17+(2.55-.79-.17)*(2*l-1)**2};for(let f=-70;f<70;f++){const l=f*.3;A(12794913,[l,b(l),M],[l+.3,b(l+.3),M],.041),f%40&&A(12794913,[l,.79,M],[l,b(l),M],.012)}}const x=new Xi(new tn,new Wt,e.length);return e.forEach((m,M)=>{x.setMatrixAt(M,m),x.setColorAt(M,new et(n[M]))}),x.position.set(2.08,qt,-8.93),x.rotation.y=-.16,x.name="Golden Gate Bridge",x}function Rr(e){const n=[],t=[];function i(o,c,h,p,A){const g=new et(o);for(const x of[c,h,A,h,p,A])n.push(...x),t.push(g.r,g.g,g.b)}const r=o=>.14*(1-(o+.11)**2/.54);for(let o=0;o<12;o++){const c=o*.09-.47,h=c+.09,p=r(c),A=r(h);i(11897174,[c,.117,-p],[c,.117,p],[h,.117,A],[h,.117,-A]);for(const g of[-1,1])i(16777204,[c,.12,g*p],[h,.12,g*A],[h,-.094,g*A*.69],[c,-.094,g*p*.69]),i(1584458,[c,.063,g*p*1.02],[h,.063,g*A*1.02],[h,.021,g*A],[c,.021,g*p]),i(16775138,[c,.12,g*p],[c,.122,g*p*.78],[h,.122,g*A*.78],[h,.12,g*A])}i(15656142,[-.47,.12,-.11],[-.47,.12,.11],[-.47,-.07,.075],[-.47,-.07,-.075]),i(4733744,[0,.12,-.009],[0,.12,.009],[0,1.22,.009],[0,1.22,-.009]),i(e,[0,1.22,0],[-.2,1.157,.04],[-.17,1.15,.04],[0,1.14,0]);for(const o of[-1,1]){const c=o<0?1.18:.998,h=(p,A)=>[o*(.024+p*.485*(1-A)),.222+(c-.222)*A+.045*(1-A)*p,(1-A)*(.15*Math.sin(Math.PI*p)+p*.078)];for(let p=0;p<12;p++)for(let A=0;A<8;A++){const g=p/12,x=A/8,m=A===1&&o<0?e:o>0?16775391:16777215;i(m,h(g,x),h(g+1/12,x),h(g+1/12,x+.125),h(g,x+.125))}}const a=new _n;return a.setAttribute("position",new mn(n,3)),a.setAttribute("color",new mn(t,3)),a.computeVertexNormals(),new st(a,new Wt({vertexColors:!0,side:Ot}))}function zp(e){const n=new Gn,t=kp(),i=[Rr(12333087),Rr(2905995)];i[0].position.set(-8.85,qt,-1.55),i[1].position.set(8.95,qt,2.02),i[1].scale.setScalar(.82);const r=[t,...i];n.add(...r);const a=new ye,o=new ze;function c(A){let g=1;for(const x of e)x.visible&&(a.subVectors(A.position,x.position),a.y+=.45,a.applyMatrix3(o),g=Math.min(g,ft.smoothstep(Math.hypot(a.x,a.y),1.04,1.75)));return g}function h(A,g,x){const m=ft.smoothstep(g,.66,.87),M=ft.smoothstep(x.position.z,-14,-1);o.setFromMatrix4(x.matrixWorldInverse);for(const b of r){const f=m*(b===t?M:c(b));b.visible=f>0,b.material.transparent=f<1,b.material.opacity=f}i.forEach((b,f)=>{const l=A*2.35+f*3.8;b.position.y=qt+.019*Math.sin(l)+.01*Math.cos(l*1.51),b.rotation.set(.083*Math.cos(l),f?.98:3.3,.044*Math.sin(l*.74),"YXZ")})}function p(){t.dispose();for(const A of r)A.material.dispose(),A.geometry.dispose()}return{group:n,boats:i,update:h,dispose:p}}function Wp(e,n,t,i){const r=new xt,a=new Bt(1,1,{samples:4,depthTexture:new pn(1,1),colorSpace:Hn}),o=new pn(1,1),c=new Bt(1,1,{depthTexture:o}),h=new zi,p=[new Ir(new ye(0,1,0),-qt)],A=new Dt,g=new Dt().makeScale(.5,.5,.5).setPosition(.5,.5,.5),x=Fp(),m=zp(i),M=Vp(c.texture,o,i,m.boats),b=new no,f=new st(new gn(2,2),new Kt({uniforms:{image:{value:a.texture},depths:{value:a.depthTexture}},vertexShader:`
      varying vec2 pixel;
      void main() {
        pixel = uv;
        gl_Position = vec4(position.xy, 0., 1.);
      }
    `,fragmentShader:`
      varying vec2 pixel;
      uniform sampler2D image;
      uniform sampler2D depths;
      void main() {
        gl_FragDepth = texture2D(depths,pixel).r;
        vec4 color = texture2D(image,pixel);
        gl_FragColor = vec4(color.rgb / max(color.a,.001),color.a);
        #include <colorspace_fragment>
        gl_FragColor.rgb *= color.a;
      }
    `}));f.frustumCulled=!1,f.renderOrder=-10;const l=new io(16773842,2.15);l.position.set(-5,10,6),b.add(f,M.mesh,x.object,l,new ao(16775935,9220808,1.8));function S(){e.getDrawingBufferSize(r),a.setSize(r.x,r.y);const T=Math.min(.65,850/Math.max(r.x,r.y));c.setSize(Math.max(1,Math.round(r.x*T)),Math.max(1,Math.round(r.y*T)))}function L(T){e.setRenderTarget(a),e.render(n,t),yp(t,h),A.copy(g).multiply(h.projectionMatrix).multiply(h.matrixWorldInverse),e.clippingPlanes=p,e.setRenderTarget(c),m.update(T,1,t),n.add(m.group),e.render(n,h),b.add(m.group),e.clippingPlanes=[],e.setRenderTarget(null)}function E(T,s,v){v&&L(T),m.update(T,s,t),M.update(T,s,A,r),x.update(T,s),e.render(b,t)}function P(){a.dispose(),c.dispose(),M.dispose(),x.dispose(),m.dispose(),f.geometry.dispose(),f.material.dispose()}return{resize:S,draw:E,dispose:P}}function Xp(e,n,t){const i=e.getContext("webgl2",{alpha:!0,antialias:!0});if(!i)return null;const r=new ip({canvas:e,context:i,alpha:!0,antialias:!0});r.shadowMap.enabled=!0,r.shadowMap.type=Nn,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;const a=new no,o=new zi(-8,8,6,-6,.1,100),c=new io(16774111,2);c.position.set(-5,10,6),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-9,right:9,bottom:-9,top:9,near:.2,far:30}),c.shadow.mapSize.set(2048,2048),c.shadow.bias=-25e-5,c.shadow.normalBias=.013,c.shadow.radius=2,a.add(new ao(16775406,16772307,1.65),c);const h=new st(new gn(12,12),new nn({map:Er(n.rows,!1).texture,roughness:.85}));h.rotation.x=-Math.PI/2,h.receiveShadow=!0;const p=Er(n.rows,!0),A=new nn({map:p.texture,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),g=Dp(A);g.setData(n.rows);const x=No.map(Rp),m=new st(new tn(1,.02,1),new to({color:16691759,transparent:!0,opacity:.32})),M=new $a(new al(m.geometry),new rl({color:7868442}));m.add(M);const b=Mr(!1),f=Mr(!0);a.add(Ap(),h,g.mesh,Mp(),m,...x,b,f);const l=new ol,S=Wp(r,a,o,[b,f]),L=matchMedia("(prefers-reduced-motion: reduce)");let E=0,P=0,T,s,v=!0,k=!0,U=.42,I=.8,V=1,$=0,D=0,Q=0;const Y=e.parentElement,G={size:1,centerY:0},ee={yaw:U,elevation:I,scale:1,centerY:0};let q=0,B,J=[],ge,Le;const W=ve=>g.levels[ve]*g.mesh.scale.y;function ue(ve){var He;q=0;const De=!(B!=null&&B.draining),je=T==null?0:ft.clamp((ve-T)/1e3,0,.05);T=ve,L.matches||(P+=je);const w=L.matches?Number(De):Up(E,De,je);if(w!==E&&(E<.1&&w>=.1&&w<dn&&t.wave("swell"),E<dn&&w>=dn&&t.wave("impact"),E=w,Y.style.setProperty("--tide",String(E)),v=!0),v){Ip(o,$,D,G,ee,E,Q),g.mesh.scale.y=Math.max(.001,ft.smoothstep(E,.15,.9));const Oe=ft.smoothstep(E,.24,.64);b.scale.setScalar(Oe),f.scale.setScalar(Oe)}const Je=v||Le!==void 0||!!ge;if(v=!1,Le!==void 0){const Oe=ft.clamp((ve-Le)/450,0,1);g.lift(Oe),Oe<1?Te():(Le=void 0,r.shadowMap.needsUpdate=!0)}if((B==null?void 0:B.active)!=null){const Oe=g.mesh.visible?Gi*2:0;m.position.y=W(B.active)+.014,m.scale.set(un(B.active).width-Oe,1,1.5-Oe)}ge!=null&&ge(ve)?Te():(ge=void 0,J.forEach(({id:Oe},ae)=>{x[ae].position.y=W(Oe)+.028})),S.draw(P,E,Je),E===Number(De)&&s!==De&&(s=De,(He=B==null?void 0:B.onTideEnd)==null||He.call(B,De)),!L.matches&&k&&(E>0||De)&&me()}function me(){q||(q=requestAnimationFrame(ue))}function Te(){v=!0,me()}function oe(){var De;const ve=(De=Y.querySelector(".flat-board"))==null?void 0:De.getBoundingClientRect();ve&&(G.size=ve.width,G.centerY=ve.top-e.getBoundingClientRect().top+ve.height/2)}function we(){const ve=Math.sin(U),De=Math.cos(U),je=Math.sin(I),w=Math.cos(I),Je=Math.max(1,Y.clientHeight),He=Q/Je,Oe=(Math.abs(ve)+Math.abs(De))*6.1,ae=g.projectedTop(ve,De,je,w),Ye=Math.max(Oe*je+.44,(Oe+.68)/He),xe=Math.max(0,ae-Ye)/2,Pe=Ye+xe;ee.yaw=U,ee.elevation=I,ee.scale=Je*V/(2*Pe),ee.centerY=Je/2-e.offsetTop+xe*ee.scale;const _=Math.min(Pe*He-1.45,Oe-.75),d=Math.min((Pe-xe-1.97)/je,Oe-2.15);for(const[y,j]of[b,f].entries()){const Z=-_+y*1.06,ie=d-(1-y)*.65;j.position.x=De*Z+ve*ie,j.position.z=-ve*Z+De*ie,j.rotation.y=U+(y?.41:-.24),j.visible=Math.max(Math.abs(j.position.x),Math.abs(j.position.z))>6.8}Te()}function tt(){$=Math.max(1,e.clientWidth),D=Math.max(1,e.clientHeight),Q=Math.max(1,Y.clientWidth),r.setPixelRatio(Math.min(2,window.devicePixelRatio||1,Math.sqrt(2e6/($*D)))),r.setSize($,D,!1),S.resize(),oe(),we()}tt();const Re=new ResizeObserver(tt);Re.observe(e),Re.observe(Y);const We=new IntersectionObserver(([ve])=>{k=ve.isIntersecting,T=void 0,k&&me()});We.observe(e),L.addEventListener("change",me);const Ne=Math.PI/2-.001;function Ue(ve,De){U-=ve,I=ft.clamp(I+De,.45,Ne),we()}function rt(ve){t.play(ve>1?"zoomIn":"zoomOut"),V=ft.clamp(V*ve,.7,2.25),we()}function $e(ve=!1){t.play("reset"),ve||(U=.42),I=ve?Ne:.8,V=1,we()}function dt(ve){const De=ve.dice,je=performance.now(),w=De&&J.length===ve.tokens.length&&!matchMedia("(prefers-reduced-motion: reduce)").matches,Je=J;J=bp(ve.tokens);const He=[b.children[0],f.children[0]],Oe=He.map(Ye=>Ye.quaternion.clone()),ae=He.map((Ye,xe)=>(So(Ye,De?De[xe]:3+xe),Ye.quaternion.clone()));ge=Ye=>{const xe=w?ft.clamp((Ye-je)/520,0,1):1,Pe=Math.min(xe*2.3,1);for(let _=0;_<He.length;_++)He[_].quaternion.copy(Oe[_]).slerp(ae[_],Pe),He[_].rotateX((_?-1:1)*Pe*Math.PI*2),He[_].position.y=.27*Math.sin(Math.PI*Pe);return wp(x,w?Je:J,J,ve.player,ft.smoothstep(xe,.28,1),W),xe===1&&(r.shadowMap.needsUpdate=!0),xe<1},r.shadowMap.needsUpdate=!0}function Qe(ve){(B==null?void 0:B.draining)!==ve.draining&&(s=void 0,T=void 0,oe());const De=B&&B.rows!==ve.rows;if(De&&(p.paint(ve.rows),g.setData(ve.rows),we()),(ve.heat!==((B==null?void 0:B.heat)??!1)||De&&ve.heat)&&(g.beginLift(ve.heat),matchMedia("(prefers-reduced-motion: reduce)").matches?(Le=void 0,g.lift(1),r.shadowMap.needsUpdate=!0):Le=performance.now()),x.forEach((w,Je)=>{w.visible=Je<ve.tokens.length}),(!B||B.dice!==ve.dice||J.length!==ve.tokens.length)&&dt(ve),ve.draining&&!(B!=null&&B.draining)&&E>.12&&t.wave("drain"),B=ve,m.visible=ve.active!==null,ve.active!==null){const{x:w,z:Je,angle:He}=un(ve.active);m.position.set(w,.014,Je),m.rotation.y=-He}Te()}function Rt(ve,De){const je=e.getBoundingClientRect();l.setFromCamera(new xt(2*(ve-je.left)/$-1,1-2*(De-je.top)/D),o);const Je=(g.mesh.visible?l.intersectObject(g.mesh)[0]:void 0)??l.intersectObject(h)[0];return Je?Oo(Je.point.x,Je.point.z):null}function ut(){Re.disconnect(),We.disconnect(),L.removeEventListener("change",me),cancelAnimationFrame(q),Y.style.removeProperty("--tide"),S.dispose();const ve=new Set;a.traverse(De=>{var je;if(De instanceof Xi&&De.dispose(),De instanceof st||De instanceof $a){De.geometry.dispose();for(const w of[De.material].flat())ve.has(w)||(ve.add(w),(je=w.map)==null||je.dispose(),w.dispose())}}),c.shadow.dispose(),r.dispose()}return{turn:Ue,magnify:rt,reset:$e,pick:Rt,update:Qe,dispose:ut}}function Zp(e){const n=sn.useContext(Io),t=sn.useRef(null),i=sn.useRef(null),r=sn.useRef(null);return sn.useEffect(()=>{const a=Xp(t.current,e,n);if(!a){e.onUnavailable();return}return i.current=a,()=>{a.dispose(),i.current=null}},[]),sn.useEffect(()=>{var a;(a=i.current)==null||a.update(e)},[e.heat,e.active,e.rows,e.tokens,e.player,e.dice,e.draining]),At.jsxs(At.Fragment,{children:[At.jsx("canvas",{ref:t,className:"tabletop",tabIndex:0,"aria-label":(e.heat?"Column height shows each square’s share of all simulated rolls. ":"")+"Stanford campus in 3D on San Francisco Bay. Drag or use the arrow keys to rotate. End looks down from above. Home resets the view. Select any square in the landing chart.",onKeyDown:a=>{const o={ArrowLeft:()=>{var c;return(c=i.current)==null?void 0:c.turn(-.15,0)},ArrowRight:()=>{var c;return(c=i.current)==null?void 0:c.turn(.15,0)},ArrowUp:()=>{var c;return(c=i.current)==null?void 0:c.turn(0,.12)},ArrowDown:()=>{var c;return(c=i.current)==null?void 0:c.turn(0,-.12)},"+":()=>{var c;return(c=i.current)==null?void 0:c.magnify(1.15)},"-":()=>{var c;return(c=i.current)==null?void 0:c.magnify(.8695652173913044)},Home:()=>{var c;return(c=i.current)==null?void 0:c.reset()},End:()=>{var c;return(c=i.current)==null?void 0:c.reset(!0)}};o[a.key]&&(a.preventDefault(),o[a.key]())},onPointerDown:a=>{a.currentTarget.setPointerCapture(a.pointerId),r.current={x:a.clientX,y:a.clientY,moved:!1}},onPointerMove:a=>{var p,A;const o=r.current;if(!o){const g=((p=i.current)==null?void 0:p.pick(a.clientX,a.clientY))??null;e.onHover(g),a.currentTarget.style.cursor=g===null?"grab":"pointer";return}const c=a.clientX-o.x,h=a.clientY-o.y;!o.moved&&Math.hypot(c,h)<4||(a.currentTarget.style.cursor="grabbing",e.onHover(null),(A=i.current)==null||A.turn(-c*.007,h*.005),r.current={x:a.clientX,y:a.clientY,moved:!0})},onPointerUp:a=>{var o;if(r.current&&!r.current.moved){const c=(o=i.current)==null?void 0:o.pick(a.clientX,a.clientY);c!=null&&e.onSelect(c)}r.current=null,a.currentTarget.style.cursor="grab"},onPointerCancel:()=>{r.current=null},onPointerLeave:()=>e.onHover(null)}),e.cameraDock&&yo.createPortal(At.jsxs(ap,{className:"camera-tools","aria-label":"Camera controls",children:[At.jsx(Wn,{variant:"ghost",size:"icon-sm","aria-label":"Zoom out",onClick:()=>{var a;return(a=i.current)==null?void 0:a.magnify(1/1.15)},children:At.jsx(Xn,{name:"minus-sign"})}),At.jsx(Wn,{variant:"ghost",size:"icon-sm","aria-label":"Zoom in",onClick:()=>{var a;return(a=i.current)==null?void 0:a.magnify(1.15)},children:At.jsx(Xn,{name:"plus-sign"})}),At.jsx(Wn,{variant:"ghost",size:"icon-sm","aria-label":"View from above",title:"View from above (End)",onClick:()=>{var a;return(a=i.current)==null?void 0:a.reset(!0)},children:At.jsx(Xn,{name:"grid-view"})}),At.jsx(rp,{}),At.jsx(Wn,{variant:"ghost",size:"icon-sm","aria-label":"Reset camera",title:"Reset camera (Home)",onClick:()=>{var a;return(a=i.current)==null?void 0:a.reset()},children:At.jsx(Xn,{name:"reload"})})]}),e.cameraDock)]})}export{Zp as default};
