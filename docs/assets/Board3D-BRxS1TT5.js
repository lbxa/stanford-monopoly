var wo=Object.defineProperty;var Co=(e,n,t)=>n in e?wo(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var ut=(e,n,t)=>Co(e,typeof n!="symbol"?n+"":n,t);import{r as ln,j as Mt,P as Po,t as pn,h as wr,p as Lo,S as Lt,i as Do,l as Uo,a as Io,b as yo,B as Wn,I as Xn,c as No,d as Oo}from"./index-BtErCiSU.js";import{U as zt,c as Fo,N as qt,S as Hn,C as je,R as Bo,e as rt,w as Ke,V as bt,l as fa,M as Dt,F as Go,a as Cr,W as da,b as Gt,d as st,L as Jt,H as Zt,D as Ot,B as Ut,f as Fn,g as ye,p as Ho,h as ua,i as Vo,j as ko,A as Ln,O as zo,k as Wo,m as Xo,n as qo,o as Yo,q as Ko,r as Zo,s as $o,t as Qo,u as jo,v as Jo,x as es,y as ts,z as ns,Z as is,E as as,G as Di,I as zi,J as _i,K as Ft,P as qn,Q as rs,T as cn,X as os,Y as ss,_ as Pr,$ as ls,a0 as Lr,a1 as cs,a2 as Dr,a3 as fs,a4 as ds,a5 as us,a6 as $t,a7 as vt,a8 as gn,a9 as Mn,aa as Je,ab as On,ac as ps,ad as An,ae as yn,af as Rn,ag as hn,ah as en,ai as Bn,aj as Ur,ak as mn,al as _n,am as hs,an as Wi,ao as fn,ap as bn,aq as it,ar as ms,as as gi,at as _s,au as vi,av as tn,aw as gs,ax as Ir,ay as vs,az as En,aA as ze,aB as yr,aC as Nr,aD as Or,aE as Fr,aF as ti,aG as Br,aH as Gr,aI as Ss,aJ as xs,aK as Es,aL as Ms,aM as Ts,aN as As,aO as Rs,aP as bs,aQ as pa,aR as ws,aS as Jn,aT as Cs,aU as ha,aV as ma,aW as _a,aX as Ps,aY as ga,aZ as Ls,a_ as Bt,a$ as Ui,b0 as vn,b1 as Hr,b2 as Vr,b3 as Ii,b4 as kr,b5 as Ds,b6 as Us,b7 as Is,b8 as ys,b9 as zr,ba as Ns,bb as Os,bc as Fs,bd as Si,be as xi,bf as Ei,bg as Mi,bh as va,bi as Sa,bj as xa,bk as Ea,bl as Ma,bm as Ta,bn as Aa,bo as Ra,bp as ba,bq as yi,br as wa,bs as Ca,bt as Pa,bu as La,bv as Da,bw as Ua,bx as Ia,by as ya,bz as Na,bA as Oa,bB as Fa,bC as Ba,bD as Ga,bE as Ha,bF as Va,bG as ka,bH as za,bI as Wa,bJ as Xa,bK as qa,bL as Ni,bM as Ya,bN as Wr,bO as Ka,bP as Xr,bQ as Bs,bR as Gs,bS as Za,bT as Pt,bU as Hs,bV as qr,bW as Yr,bX as Kr,bY as Zr,bZ as $r,b_ as Qr,b$ as jr,c0 as Ti,c1 as Ai,c2 as Jr,c3 as ni,c4 as Gn,c5 as Vs,c6 as ks,c7 as zs,c8 as Ws,c9 as Xs,ca as qs,cb as Ys,cc as Ks,cd as Zs,ce as $s,cf as Xi,cg as $a,ch as Qs,ci as Oi,cj as Yt,ck as Xt,cl as qi,cm as eo,cn as to,co as js,cp as an,cq as Js,cr as el,cs as tl,ct as ii,cu as lt,cv as Fi,cw as nl,cx as Ri,cy as il,cz as no,cA as io,cB as ao,cC as Qa,cD as al,cE as rl,cF as ol}from"./three-core-De5F9IlB.js";var sl=Object.defineProperty,ro=(e,n)=>sl(e,"name",{value:n,configurable:!0}),Yi={Horizontal:"horizontal",Vertical:"vertical"},ja=Yi.Horizontal,ll=Object.values(Yi),cl=ln.forwardRef(ro(function(n,t){const{decorative:i,orientation:r=ja,...a}=n,o=oo(r)?r:ja,s=o===Yi.Vertical?o:void 0,p=i?{role:"none"}:{"aria-orientation":s,role:"separator"};return Mt.jsx(Po.div,{"data-orientation":o,...p,...a,ref:t})},"Separator"));function oo(e){return ll.includes(e)}ro(oo,"isValidOrientation");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function so(){let e=null,n=!1,t=null,i=null;function r(a,o){i=e.requestAnimationFrame(r),t(a,o)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function fl(e){const n=new WeakMap;function t(s,p){const h=s.array,A=s.usage,g=h.byteLength,x=e.createBuffer();e.bindBuffer(p,x),e.bufferData(p,h,A),s.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)s.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:s.version,size:g}}function i(s,p,h){const A=p.array,g=p.updateRanges;if(e.bindBuffer(h,s),g.length===0)e.bufferSubData(h,0,A);else{g.sort((m,E)=>m.start-E.start);let x=0;for(let m=1;m<g.length;m++){const E=g[x],w=g[m];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++x,g[x]=w)}g.length=x+1;for(let m=0,E=g.length;m<E;m++){const w=g[m];e.bufferSubData(h,w.start*A.BYTES_PER_ELEMENT,A,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const p=n.get(s);p&&(e.deleteBuffer(p.buffer),n.delete(s))}function o(s,p){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const A=n.get(s);(!A||A.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const h=n.get(s);if(h===void 0)n.set(s,t(s,p));else if(h.version<s.version){if(h.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,s,p),h.version=s.version}}return{get:r,remove:a,update:o}}var dl=`#ifdef USE_ALPHAHASH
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
}`,Ge={alphahash_fragment:dl,alphahash_pars_fragment:ul,alphamap_fragment:pl,alphamap_pars_fragment:hl,alphatest_fragment:ml,alphatest_pars_fragment:_l,aomap_fragment:gl,aomap_pars_fragment:vl,batching_pars_vertex:Sl,batching_vertex:xl,begin_vertex:El,beginnormal_vertex:Ml,bsdfs:Tl,iridescence_fragment:Al,bumpmap_pars_fragment:Rl,clipping_planes_fragment:bl,clipping_planes_pars_fragment:wl,clipping_planes_pars_vertex:Cl,clipping_planes_vertex:Pl,color_fragment:Ll,color_pars_fragment:Dl,color_pars_vertex:Ul,color_vertex:Il,common:yl,defaultnormal_vertex:Nl,displacementmap_pars_vertex:Ol,displacementmap_vertex:Fl,emissivemap_fragment:Bl,emissivemap_pars_fragment:Gl,colorspace_fragment:Hl,colorspace_pars_fragment:Vl,envmap_fragment:kl,envmap_common_pars_fragment:zl,envmap_pars_fragment:Wl,envmap_pars_vertex:Xl,envmap_physical_pars_fragment:nc,envmap_vertex:ql,fog_vertex:Yl,fog_pars_vertex:Kl,fog_fragment:Zl,fog_pars_fragment:$l,gradientmap_pars_fragment:Ql,lightmap_pars_fragment:jl,lights_lambert_fragment:Jl,lights_lambert_pars_fragment:ec,lights_pars_begin:tc,lights_toon_fragment:ic,lights_toon_pars_fragment:ac,lights_phong_fragment:rc,lights_phong_pars_fragment:oc,lights_physical_fragment:sc,lights_physical_pars_fragment:lc,lights_fragment_begin:cc,lights_fragment_maps:fc,lights_fragment_end:dc,lightprobes_pars_fragment:uc,logdepthbuf_fragment:pc,logdepthbuf_pars_fragment:hc,logdepthbuf_pars_vertex:mc,logdepthbuf_vertex:_c,map_fragment:gc,map_pars_fragment:vc,map_particle_fragment:Sc,map_particle_pars_fragment:xc,metalnessmap_fragment:Ec,metalnessmap_pars_fragment:Mc,morphinstance_vertex:Tc,morphcolor_vertex:Ac,morphnormal_vertex:Rc,morphtarget_pars_vertex:bc,morphtarget_vertex:wc,normal_fragment_begin:Cc,normal_fragment_maps:Pc,normal_pars_fragment:Lc,normal_pars_vertex:Dc,normal_vertex:Uc,normalmap_pars_fragment:Ic,clearcoat_normal_fragment_begin:yc,clearcoat_normal_fragment_maps:Nc,clearcoat_pars_fragment:Oc,iridescence_pars_fragment:Fc,opaque_fragment:Bc,packing:Gc,premultiplied_alpha_fragment:Hc,project_vertex:Vc,dithering_fragment:kc,dithering_pars_fragment:zc,roughnessmap_fragment:Wc,roughnessmap_pars_fragment:Xc,shadowmap_pars_fragment:qc,shadowmap_pars_vertex:Yc,shadowmap_vertex:Kc,shadowmask_pars_fragment:Zc,skinbase_vertex:$c,skinning_pars_vertex:Qc,skinning_vertex:jc,skinnormal_vertex:Jc,specularmap_fragment:ef,specularmap_pars_fragment:tf,tonemapping_fragment:nf,tonemapping_pars_fragment:af,transmission_fragment:rf,transmission_pars_fragment:of,uv_pars_fragment:sf,uv_pars_vertex:lf,uv_vertex:cf,worldpos_vertex:ff,background_vert:df,background_frag:uf,backgroundCube_vert:pf,backgroundCube_frag:hf,cube_vert:mf,cube_frag:_f,depth_vert:gf,depth_frag:vf,distance_vert:Sf,distance_frag:xf,equirect_vert:Ef,equirect_frag:Mf,linedashed_vert:Tf,linedashed_frag:Af,meshbasic_vert:Rf,meshbasic_frag:bf,meshlambert_vert:wf,meshlambert_frag:Cf,meshmatcap_vert:Pf,meshmatcap_frag:Lf,meshnormal_vert:Df,meshnormal_frag:Uf,meshphong_vert:If,meshphong_frag:yf,meshphysical_vert:Nf,meshphysical_frag:Of,meshtoon_vert:Ff,meshtoon_frag:Bf,points_vert:Gf,points_frag:Hf,shadow_vert:Vf,shadow_frag:kf,sprite_vert:zf,sprite_frag:Wf},me={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},kt={basic:{uniforms:Pt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Pt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Pt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Pt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Pt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new je(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Pt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Pt([me.points,me.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Pt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Pt([me.common,me.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Pt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Pt([me.sprite,me.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Pt([me.common,me.displacementmap,{referencePosition:{value:new ye},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Pt([me.lights,me.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};kt.physical={uniforms:Pt([kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Yn={r:0,b:0,g:0},Xf=new Dt,lo=new ze;lo.set(-1,0,0,0,1,0,0,0,1);function qf(e,n,t,i,r,a){const o=new je(0);let s=r===!0?0:1,p,h,A=null,g=0,x=null;function m(S){let L=S.isScene===!0?S.background:null;if(L&&L.isTexture){const T=S.backgroundBlurriness>0;L=n.get(L,T)}return L}function E(S){let L=!1;const T=m(S);T===null?d(o,s):T&&T.isColor&&(d(T,1),L=!0);const P=e.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function w(S,L){const T=m(L);T&&T.isCubeTexture?(h===void 0&&(h=new Je(new Bt(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Ui(kt.backgroundCube.uniforms),vertexShader:kt.backgroundCube.vertexShader,fragmentShader:kt.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,M,l){this.matrixWorld.copyPosition(l.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=T,h.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xf.makeRotationFromEuler(L.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(lo),h.material.toneMapped=st.getTransfer(T.colorSpace)!==it,(A!==T||g!==T.version||x!==e.toneMapping)&&(h.material.needsUpdate=!0,A=T,g=T.version,x=e.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(p===void 0&&(p=new Je(new vn(2,2),new $t({name:"BackgroundMaterial",uniforms:Ui(kt.background.uniforms),vertexShader:kt.background.vertexShader,fragmentShader:kt.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(p)),p.material.uniforms.t2D.value=T,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.toneMapped=st.getTransfer(T.colorSpace)!==it,T.matrixAutoUpdate===!0&&T.updateMatrix(),p.material.uniforms.uvTransform.value.copy(T.matrix),(A!==T||g!==T.version||x!==e.toneMapping)&&(p.material.needsUpdate=!0,A=T,g=T.version,x=e.toneMapping),p.layers.enableAll(),S.unshift(p,p.geometry,p.material,0,0,null))}function d(S,L){S.getRGB(Yn,Hr(e)),t.buffers.color.setClear(Yn.r,Yn.g,Yn.b,L,a)}function c(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,L=1){o.set(S),s=L,d(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(S){s=S,d(o,s)},render:E,addToRenderList:w,dispose:c}}function Yf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=x(null);let a=r,o=!1;function s(y,H,Z,D,$){let Y=!1;const B=g(y,D,Z,H);a!==B&&(a=B,h(a.object)),Y=m(y,D,Z,$),Y&&E(y,D,Z,$),$!==null&&n.update($,e.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,T(y,H,Z,D),$!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get($).buffer))}function p(){return e.createVertexArray()}function h(y){return e.bindVertexArray(y)}function A(y){return e.deleteVertexArray(y)}function g(y,H,Z,D){const $=D.wireframe===!0;let Y=i[H.id];Y===void 0&&(Y={},i[H.id]=Y);const B=y.isInstancedMesh===!0?y.id:0;let te=Y[B];te===void 0&&(te={},Y[B]=te);let X=te[Z.id];X===void 0&&(X={},te[Z.id]=X);let Q=X[$];return Q===void 0&&(Q=x(p()),X[$]=Q),Q}function x(y){const H=[],Z=[],D=[];for(let $=0;$<t;$++)H[$]=0,Z[$]=0,D[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Z,attributeDivisors:D,object:y,attributes:{},index:null}}function m(y,H,Z,D){const $=a.attributes,Y=H.attributes;let B=0;const te=Z.getAttributes();for(const X in te)if(te[X].location>=0){const j=$[X];let ae=Y[X];if(ae===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor)),j===void 0||j.attribute!==ae||ae&&j.data!==ae.data)return!0;B++}return a.attributesNum!==B||a.index!==D}function E(y,H,Z,D){const $={},Y=H.attributes;let B=0;const te=Z.getAttributes();for(const X in te)if(te[X].location>=0){let j=Y[X];j===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(j=y.instanceColor));const ae={};ae.attribute=j,j&&j.data&&(ae.data=j.data),$[X]=ae,B++}a.attributes=$,a.attributesNum=B,a.index=D}function w(){const y=a.newAttributes;for(let H=0,Z=y.length;H<Z;H++)y[H]=0}function d(y){c(y,0)}function c(y,H){const Z=a.newAttributes,D=a.enabledAttributes,$=a.attributeDivisors;Z[y]=1,D[y]===0&&(e.enableVertexAttribArray(y),D[y]=1),$[y]!==H&&(e.vertexAttribDivisor(y,H),$[y]=H)}function S(){const y=a.newAttributes,H=a.enabledAttributes;for(let Z=0,D=H.length;Z<D;Z++)H[Z]!==y[Z]&&(e.disableVertexAttribArray(Z),H[Z]=0)}function L(y,H,Z,D,$,Y,B){B===!0?e.vertexAttribIPointer(y,H,Z,$,Y):e.vertexAttribPointer(y,H,Z,D,$,Y)}function T(y,H,Z,D){w();const $=D.attributes,Y=Z.getAttributes(),B=H.defaultAttributeValues;for(const te in Y){const X=Y[te];if(X.location>=0){let Q=$[te];if(Q===void 0&&(te==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),te==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){const j=Q.normalized,ae=Q.itemSize,Pe=n.get(Q);if(Pe===void 0)continue;const k=Pe.buffer,ce=Pe.type,ge=Pe.bytesPerElement,Ae=ce===e.INT||ce===e.UNSIGNED_INT||Q.gpuType===zr;if(Q.isInterleavedBufferAttribute){const oe=Q.data,Le=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,et=Q.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Me=0;Me<X.locationSize;Me++)c(X.location+Me,oe.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Me=0;Me<X.locationSize;Me++)d(X.location+Me);e.bindBuffer(e.ARRAY_BUFFER,k);for(let Me=0;Me<X.locationSize;Me++)L(X.location+Me,ae/X.locationSize,ce,j,Le*ge,(et+ae/X.locationSize*Me)*ge,Ae)}else{if(Q.isInstancedBufferAttribute){for(let oe=0;oe<X.locationSize;oe++)c(X.location+oe,Q.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let oe=0;oe<X.locationSize;oe++)d(X.location+oe);e.bindBuffer(e.ARRAY_BUFFER,k);for(let oe=0;oe<X.locationSize;oe++)L(X.location+oe,ae/X.locationSize,ce,j,ae*ge,ae/X.locationSize*oe*ge,Ae)}}else if(B!==void 0){const j=B[te];if(j!==void 0)switch(j.length){case 2:e.vertexAttrib2fv(X.location,j);break;case 3:e.vertexAttrib3fv(X.location,j);break;case 4:e.vertexAttrib4fv(X.location,j);break;default:e.vertexAttrib1fv(X.location,j)}}}}S()}function P(){z();for(const y in i){const H=i[y];for(const Z in H){const D=H[Z];for(const $ in D){const Y=D[$];for(const B in Y)A(Y[B].object),delete Y[B];delete D[$]}}delete i[y]}}function M(y){if(i[y.id]===void 0)return;const H=i[y.id];for(const Z in H){const D=H[Z];for(const $ in D){const Y=D[$];for(const B in Y)A(Y[B].object),delete Y[B];delete D[$]}}delete i[y.id]}function l(y){for(const H in i){const Z=i[H];for(const D in Z){const $=Z[D];if($[y.id]===void 0)continue;const Y=$[y.id];for(const B in Y)A(Y[B].object),delete Y[B];delete $[y.id]}}}function v(y){for(const H in i){const Z=i[H],D=y.isInstancedMesh===!0?y.id:0,$=Z[D];if($!==void 0){for(const Y in $){const B=$[Y];for(const te in B)A(B[te].object),delete B[te];delete $[Y]}delete Z[D],Object.keys(Z).length===0&&delete i[H]}}}function z(){U(),o=!0,a!==r&&(a=r,h(a.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:z,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:l,initAttributes:w,enableAttribute:d,disableUnusedAttributes:S}}function Kf(e,n,t){let i;function r(p){i=p}function a(p,h){e.drawArrays(i,p,h),t.update(h,i,1)}function o(p,h,A){A!==0&&(e.drawArraysInstanced(i,p,h,A),t.update(h,i,A))}function s(p,h,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,p,0,h,0,A);let x=0;for(let m=0;m<A;m++)x+=h[m];t.update(x,i,1)}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Zf(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const l=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(l){return!(l!==tn&&i.convert(l)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(l){const v=l===Zt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(l!==zt&&l!==en&&!v&&i.convert(l)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function p(l){if(l==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const A=p(h);A!==h&&(Ke("WebGLRenderer:",h,"not supported, using",A,"instead."),h=A);const g=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),x=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),E=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),L=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=e.getParameter(e.MAX_SAMPLES),M=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:p,textureFormatReadable:o,textureTypeReadable:s,precision:h,logarithmicDepthBuffer:x,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:d,maxAttributes:c,maxVertexUniforms:S,maxVaryings:L,maxFragmentUniforms:T,maxSamples:P,samples:M}}function $f(e){const n=this;let t=null,i=0,r=!1,a=!1;const o=new yr,s=new ze,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const m=g.length!==0||x||i!==0||r;return r=x,i=g.length,m},this.beginShadows=function(){a=!0,A(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,x){t=A(g,x,0)},this.setState=function(g,x,m){const E=g.clippingPlanes,w=g.clipIntersection,d=g.clipShadows,c=e.get(g);if(!r||E===null||E.length===0||a&&!d)a?A(null):h();else{const S=a?0:i,L=S*4;let T=c.clippingState||null;p.value=T,T=A(E,x,L,m);for(let P=0;P!==L;++P)T[P]=t[P];c.clippingState=T,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=S}};function h(){p.value!==t&&(p.value=t,p.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function A(g,x,m,E){const w=g!==null?g.length:0;let d=null;if(w!==0){if(d=p.value,E!==!0||d===null){const c=m+w*4,S=x.matrixWorldInverse;s.getNormalMatrix(S),(d===null||d.length<c)&&(d=new Float32Array(c));for(let L=0,T=m;L!==w;++L,T+=4)o.copy(g[L]).applyMatrix4(S,s),o.normal.toArray(d,T),d[T+3]=o.constant}p.value=d,p.needsUpdate=!0}return n.numPlanes=w,n.numIntersection=0,d}}class Ki extends Gt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new Vr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Bt(5,5,5),a=new $t({name:"CubemapFromEquirect",uniforms:Ui(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ut,blending:An});a.uniforms.tEquirect.value=t;const o=new Je(r,a),s=t.minFilter;return t.minFilter===Jt&&(t.minFilter=Ft),new Ii(1,10,this).update(n,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){const a=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,r);n.setRenderTarget(a)}}const Ja=256,Qf=3,jf=20,co=256,fo=16,Jf=3,ed=new ye,td=new je;class ai{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ii(1,10,null),this._boxMesh=new Je(new Bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,a={}){const{size:o=256,position:s=ed}=a,p=this._renderer;this._setSize(o);const h=this._allocateTarget(),A=this._getSourceTarget(!0);t>0&&(A.texture.mipmapsAutoUpdate=!1);const g=p.autoClear,x=p.autoClearColor,m=p.autoClearDepth,E=p.autoClearStencil,w=n.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,w===null&&(n.background=p.getClearColor(td));const d=new Ii(i,r,A);return d.position.copy(s),d.update(p,n),p.autoClear=g,p.autoClearColor=x,p.autoClearDepth=m,p.autoClearStencil=E,n.background=w,t>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Ja,Vs(n))}_fromTexture(n,t){n.mapping===ni||n.mapping===Gn?this._setSize(n.image.length===0?Ja:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=er(n,!1,!1),i=Math.log2(n)-Qf;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=er(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=n,a.activeMipmapLevel=t;const o=n.width>>t;n.viewport.set(0,0,o,o),a.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===ni||n.mapping===Gn?(this._cubemapMaterial===null&&(this._cubemapMaterial=nr()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tr()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=nd(),this._integrationMaterial=id());const t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/fo);for(let o=0;o<=i;o++){const s=ai.lodToRoughness(o,i);if(o>i-Jf)a.roughness.value=s,this._renderCube(n,o,this._integrationMaterial);else{const p=s>0?Math.log2(t)+.5*Math.log2(6/(co*Math.pow(s,4)))+.5:0;r.roughness.value=s,r.lodBias.value=p,this._renderCube(n,o,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=ad());const i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(n,0,i),r.envMap.value=n.texture,this._renderCube(a,0,i)}}function er(e,n,t){return new Ki(e,{minFilter:Jt,generateMipmaps:n,type:Zt,colorSpace:Jr,depthBuffer:t})}function Vn(e,n,t){return new $t({name:e,uniforms:n,vertexShader:Ge.cube_vert,fragmentShader:t,side:Ut,blending:An,depthTest:!1,depthWrite:!1})}function nd(){return Vn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function tr(){return Vn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nr(){return Vn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rd(e){let n=new WeakMap,t=new WeakMap,i=null;function r(x,m=!1){return x==null?null:m?o(x):a(x)}function a(x){if(x&&x.isTexture){const m=x.mapping;if(m===Ti||m===Ai)if(n.has(x)){const E=n.get(x).texture;return s(E,x.mapping)}else{const E=x.image;if(E&&E.height>0){const w=new Ki(E.height);return w.fromEquirectangularTexture(e,x),n.set(x,w),x.addEventListener("dispose",h),s(w.texture,x.mapping)}else return null}}return x}function o(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const m=x.mapping,E=m===Ti||m===Ai,w=m===ni||m===Gn;if(E||w){let d=t.get(x);const c=d!==void 0?d.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==c)return i===null&&(i=new ai(e)),d=E?i.fromEquirectangular(x,d):i.fromCubemap(x,d),d.texture.pmremVersion=x.pmremVersion,t.set(x,d),d.texture;if(d!==void 0)return d.texture;{const S=x.image;return E&&S&&S.height>0||w&&S&&p(S)?(i===null&&(i=new ai(e)),d=E?i.fromEquirectangular(x):i.fromCubemap(x),d.texture.pmremVersion=x.pmremVersion,t.set(x,d),x.addEventListener("dispose",A),d.texture):null}}}return x}function s(x,m){return m===Ti?x.mapping=ni:m===Ai&&(x.mapping=Gn),x}function p(x){let m=0;const E=6;for(let w=0;w<E;w++)x[w]!==void 0&&m++;return m===E}function h(x){const m=x.target;m.removeEventListener("dispose",h);const E=n.get(m);E!==void 0&&(n.delete(m),E.dispose())}function A(x){const m=x.target;m.removeEventListener("dispose",A);const E=t.get(m);E!==void 0&&(t.delete(m),E.dispose())}function g(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:g}}function od(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&vs("WebGLRenderer: "+i+" extension not supported."),r}}}function sd(e,n,t,i){const r={},a=new WeakMap,o=new FinalizationRegistry(E=>delete r[E]);function s(E){p(E.target)}function p(E){E.index!==null&&n.remove(E.index);for(const d in E.attributes)n.remove(E.attributes[d]);E.removeEventListener("dispose",s),delete r[E.id],o.unregister(E);const w=a.get(E);w&&(n.remove(w),a.delete(E)),i.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function h(E,w){return r[w.id]!==void 0||(w.addEventListener("dispose",s),r[w.id]=new WeakRef(w),o.register(w,w.id,w),t.memory.geometries++),w}function A(E){const w=E.attributes;for(const d in w)n.update(w[d],e.ARRAY_BUFFER)}function g(E){const w=E.index,d=E.attributes.position;let c=0;if(d===void 0)return;const S=w!==null?w.array.length:d.array.length/3-1,L=d.count>=65535?Bs:Gs,T=new L(Math.ceil(S/3)*6,1),P=T.array;if(w!==null){const l=w.array;c=w.version;for(let v=0,z=0;v<S;v+=3){const U=l[v+0],y=l[v+1],H=l[v+2];P[z++]=U,P[z++]=y,P[z++]=y,P[z++]=H,P[z++]=H,P[z++]=U}}else{c=d.version;for(let l=0,v=0;l<S;l+=3){const z=l+0,U=l+1,y=l+2;P[v++]=z,P[v++]=U,P[v++]=U,P[v++]=y,P[v++]=y,P[v++]=z}}T.version=c;const M=a.get(E);M&&n.remove(M),a.set(E,T)}function x(E){const w=a.get(E);if(w){const d=E.index;d!==null&&w.version<d.version&&g(E)}else g(E);return a.get(E)}function m(){for(const E in r){const w=r[E].deref();w!==void 0&&p(w)}}return{get:h,update:A,getWireframeAttribute:x,dispose:m}}function ld(e,n,t){let i;function r(g){i=g}let a,o;function s(g){a=g.type,o=g.bytesPerElement}function p(g,x){e.drawElements(i,x,a,g*o),t.update(x,i,1)}function h(g,x,m){m!==0&&(e.drawElementsInstanced(i,x,a,g*o,m),t.update(x,i,m))}function A(g,x,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,a,g,0,m);let w=0;for(let d=0;d<m;d++)w+=x[d];t.update(w,i,1)}this.setMode=r,this.setIndex=s,this.render=p,this.renderInstances=h,this.renderMultiDraw=A}function cd(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,s){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=s*(a/3);break;case e.LINES:t.lines+=s*(a/2);break;case e.LINE_STRIP:t.lines+=s*(a-1);break;case e.LINE_LOOP:t.lines+=s*a;break;case e.POINTS:t.points+=s*a;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function fd(e,n,t){const i=new WeakMap,r=new bt;function a(o,s,p){const h=o.morphTargetInfluences,A=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,g=A!==void 0?A.length:0;let x=i.get(s);if(x===void 0||x.count!==g){let z=function(){l.dispose(),i.delete(s),s.removeEventListener("dispose",z)};x!==void 0&&x.texture.dispose();const m=s.morphAttributes.position!==void 0,E=s.morphAttributes.normal!==void 0,w=s.morphAttributes.color!==void 0,d=s.morphAttributes.position||[],c=s.morphAttributes.normal||[],S=s.morphAttributes.color||[];let L=0;m===!0&&(L=1),E===!0&&(L=2),w===!0&&(L=3);let T=s.attributes.position.count*L,P=1;T>n.maxTextureSize&&(P=Math.ceil(T/n.maxTextureSize),T=n.maxTextureSize);const M=new Float32Array(T*P*4*g),l=new Wr(M,T,P,g);l.type=en,l.needsUpdate=!0;const v=L*4;for(let U=0;U<g;U++){const y=d[U],H=c[U],Z=S[U],D=T*P*4*U;for(let $=0;$<y.count;$++){const Y=$*v;m===!0&&(r.fromBufferAttribute(y,$),M[D+Y+0]=r.x,M[D+Y+1]=r.y,M[D+Y+2]=r.z,M[D+Y+3]=0),E===!0&&(r.fromBufferAttribute(H,$),M[D+Y+4]=r.x,M[D+Y+5]=r.y,M[D+Y+6]=r.z,M[D+Y+7]=0),w===!0&&(r.fromBufferAttribute(Z,$),M[D+Y+8]=r.x,M[D+Y+9]=r.y,M[D+Y+10]=r.z,M[D+Y+11]=Z.itemSize===4?r.w:1)}}x={count:g,texture:l,size:new vt(T,P)},i.set(s,x),s.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let m=0;for(let w=0;w<h.length;w++)m+=h[w];const E=s.morphTargetsRelative?1:1-m;p.getUniforms().setValue(e,"morphTargetBaseInfluence",E),p.getUniforms().setValue(e,"morphTargetInfluences",h)}p.getUniforms().setValue(e,"morphTargetsTexture",x.texture,t),p.getUniforms().setValue(e,"morphTargetsTextureSize",x.size)}return{update:a}}function dd(e,n,t,i,r){let a=new WeakMap;function o(h){const A=r.render.frame,g=h.geometry,x=n.get(h,g);if(a.get(x)!==A&&(n.update(x),a.set(x,A)),h.isInstancedMesh&&(h.hasEventListener("dispose",p)===!1&&h.addEventListener("dispose",p),a.get(h)!==A&&(t.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,e.ARRAY_BUFFER),a.set(h,A))),h.isSkinnedMesh){const m=h.skeleton;a.get(m)!==A&&(m.update(),a.set(m,A))}return x}function s(){a=new WeakMap}function p(h){const A=h.target;A.removeEventListener("dispose",p),i.releaseStatesOfObject(A),t.remove(A.instanceMatrix),A.instanceColor!==null&&t.remove(A.instanceColor)}return{update:o,dispose:s}}const ud={[jr]:"LINEAR_TONE_MAPPING",[Qr]:"REINHARD_TONE_MAPPING",[$r]:"CINEON_TONE_MAPPING",[Zr]:"ACES_FILMIC_TONE_MAPPING",[Kr]:"AGX_TONE_MAPPING",[Yr]:"NEUTRAL_TONE_MAPPING",[qr]:"CUSTOM_TONE_MAPPING"};function pd(e,n,t,i,r,a){const o=new Gt(n,t,{type:e,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let s=null,p=null,h=null;const A=new gn;A.setAttribute("position",new _n([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new _n([0,2,0,0,2,0],2));const g=new hs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new Je(A,g),m=new Wi(-1,1,1,-1,0,1);let E=null,w=null,d=!1,c,S=null,L=[],T=!1;this.setSize=function(P,M){o.setSize(P,M),s!==null&&s.setSize(P,M),p!==null&&p.setSize(P,M);for(let l=0;l<L.length;l++){const v=L[l];v.setSize&&v.setSize(P,M)}},this.setEffects=function(P){L=P,T=L.length>0&&L[0].isRenderPass===!0;const M=o.width,l=o.height;L.length>0&&s===null&&(s=new Gt(M,l,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),p=new Gt(M,l,{type:Zt,depthBuffer:!1,stencilBuffer:!1}));const v=r===!0&&L.some(z=>z.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&h===null&&(h=new hn(M,l),a===!0&&(h.format=fn,h.type=bn)),o.dispose(),o.depthTexture=v?h:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let z=0;z<L.length;z++){const U=L[z];U.setSize&&U.setSize(M,l),v&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(h)}},this.begin=function(P,M){if(d||P.toneMapping===qt&&L.length===0)return!1;if(S=M,M!==null){const l=M.width,v=M.height;(o.width!==l||o.height!==v)&&this.setSize(l,v)}return T===!1&&P.setRenderTarget(o),c=P.toneMapping,P.toneMapping=qt,!0},this.hasRenderPass=function(){return T},this.end=function(P,M){P.toneMapping=c,d=!0;let l=o,v=s;for(let z=0;z<L.length;z++){const U=L[z];U.enabled!==!1&&(U.render(P,v,l,M),U.needsSwap!==!1&&(l=v,v=v===s?p:s))}if(E!==P.outputColorSpace||w!==P.toneMapping){E=P.outputColorSpace,w=P.toneMapping,g.defines={},st.getTransfer(E)===it&&(g.defines.SRGB_TRANSFER="");const z=ud[w];z&&(g.defines[z]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=l.texture,P.setRenderTarget(S),P.render(x,m),S=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),p!==null&&p.dispose(),A.dispose(),g.dispose()}}const uo=new Ys,po=new hn(1,1),ho=new Ur(1),mo=new Wr,_o=new qs,go=new Vr,ir=[],ar=[],rr=new Float32Array(16),or=new Float32Array(9),sr=new Float32Array(4);function Cn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let a=ir[r];if(a===void 0&&(a=new Float32Array(r),ir[r]=a),n!==0){i.toArray(a,0);for(let o=1,s=0;o!==n;++o)s+=t,e[o].toArray(a,s)}return a}function pt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ht(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function fi(e,n){let t=ar[n];t===void 0&&(t=new Int32Array(n),ar[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function hd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function md(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(pt(t,n))return;e.uniform2fv(this.addr,n),ht(t,n)}}function _d(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(pt(t,n))return;e.uniform3fv(this.addr,n),ht(t,n)}}function gd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(pt(t,n))return;e.uniform4fv(this.addr,n),ht(t,n)}}function vd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(pt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ht(t,n)}else{if(pt(t,i))return;sr.set(i),e.uniformMatrix2fv(this.addr,!1,sr),ht(t,i)}}function Sd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(pt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ht(t,n)}else{if(pt(t,i))return;or.set(i),e.uniformMatrix3fv(this.addr,!1,or),ht(t,i)}}function xd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(pt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ht(t,n)}else{if(pt(t,i))return;rr.set(i),e.uniformMatrix4fv(this.addr,!1,rr),ht(t,i)}}function Ed(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Md(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(pt(t,n))return;e.uniform2iv(this.addr,n),ht(t,n)}}function Td(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(pt(t,n))return;e.uniform3iv(this.addr,n),ht(t,n)}}function Ad(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(pt(t,n))return;e.uniform4iv(this.addr,n),ht(t,n)}}function Rd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function bd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(pt(t,n))return;e.uniform2uiv(this.addr,n),ht(t,n)}}function wd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(pt(t,n))return;e.uniform3uiv(this.addr,n),ht(t,n)}}function Cd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(pt(t,n))return;e.uniform4uiv(this.addr,n),ht(t,n)}}function di(e){return e.version===0&&(e.compareFunction=Dr,e.needsUpdate=!0),e}function Pd(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?a=di(po):a=uo,t.setTexture2D(n||a,r)}function Ld(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||_o,r)}function Dd(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=di(ho):a=go,t.setTextureCube(n||a,r)}function Ud(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||mo,r)}function Id(e){switch(e){case 5126:return hd;case 35664:return md;case 35665:return _d;case 35666:return gd;case 35674:return vd;case 35675:return Sd;case 35676:return xd;case 5124:case 35670:return Ed;case 35667:case 35671:return Md;case 35668:case 35672:return Td;case 35669:case 35673:return Ad;case 5125:return Rd;case 36294:return bd;case 36295:return wd;case 36296:return Cd;case 35678:case 36198:case 36298:case 36306:case 35682:return Pd;case 35679:case 36299:case 36307:return Ld;case 35680:case 36300:case 36308:case 36293:return Dd;case 36289:case 36303:case 36311:case 36292:return Ud}}function yd(e,n){e.uniform1fv(this.addr,n)}function Nd(e,n){const t=Cn(n,this.size,2);e.uniform2fv(this.addr,t)}function Od(e,n){const t=Cn(n,this.size,3);e.uniform3fv(this.addr,t)}function Fd(e,n){const t=Cn(n,this.size,4);e.uniform4fv(this.addr,t)}function Bd(e,n){const t=Cn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Gd(e,n){const t=Cn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Hd(e,n){const t=Cn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Vd(e,n){e.uniform1iv(this.addr,n)}function kd(e,n){e.uniform2iv(this.addr,n)}function zd(e,n){e.uniform3iv(this.addr,n)}function Wd(e,n){e.uniform4iv(this.addr,n)}function Xd(e,n){e.uniform1uiv(this.addr,n)}function qd(e,n){e.uniform2uiv(this.addr,n)}function Yd(e,n){e.uniform3uiv(this.addr,n)}function Kd(e,n){e.uniform4uiv(this.addr,n)}function Zd(e,n,t){const i=this.cache,r=n.length,a=fi(t,r);pt(i,a)||(e.uniform1iv(this.addr,a),ht(i,a));let o;this.type===e.SAMPLER_2D_SHADOW?o=di(po):o=uo;for(let s=0;s!==r;++s)t.setTexture2D(n[s]||o,a[s])}function $d(e,n,t){const i=this.cache,r=n.length,a=fi(t,r);pt(i,a)||(e.uniform1iv(this.addr,a),ht(i,a));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||_o,a[o])}function Qd(e,n,t){const i=this.cache,r=n.length,a=fi(t,r);pt(i,a)||(e.uniform1iv(this.addr,a),ht(i,a));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=di(ho):o=go;for(let s=0;s!==r;++s)t.setTextureCube(n[s]||o,a[s])}function jd(e,n,t){const i=this.cache,r=n.length,a=fi(t,r);pt(i,a)||(e.uniform1iv(this.addr,a),ht(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||mo,a[o])}function Jd(e){switch(e){case 5126:return yd;case 35664:return Nd;case 35665:return Od;case 35666:return Fd;case 35674:return Bd;case 35675:return Gd;case 35676:return Hd;case 5124:case 35670:return Vd;case 35667:case 35671:return kd;case 35668:case 35672:return zd;case 35669:case 35673:return Wd;case 5125:return Xd;case 36294:return qd;case 36295:return Yd;case 36296:return Kd;case 35678:case 36198:case 36298:case 36306:case 35682:return Zd;case 35679:case 36299:case 36307:return $d;case 35680:case 36300:case 36308:case 36293:return Qd;case 36289:case 36303:case 36311:case 36292:return jd}}class eu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Id(t.type)}}class tu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jd(t.type)}}class nu{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const s=r[a];s.setValue(n,t[s.id],i)}}}const bi=/(\w+)(\])?(\[|\.)?/g;function lr(e,n){e.seq.push(n),e.map[n.id]=n}function iu(e,n,t){const i=e.name,r=i.length;for(bi.lastIndex=0;;){const a=bi.exec(i),o=bi.lastIndex;let s=a[1];const p=a[2]==="]",h=a[3];if(p&&(s=s|0),h===void 0||h==="["&&o+2===r){lr(t,h===void 0?new eu(s,e,n):new tu(s,e,n));break}else{let g=t.map[s];g===void 0&&(g=new nu(s),lr(t,g)),t=g}}}class ei{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=n.getActiveUniform(t,o),p=n.getUniformLocation(t,s.name);iu(s,p,this)}const r=[],a=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(n,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,o=t.length;a!==o;++a){const s=t[a],p=i[s.id];p.needsUpdate!==!1&&s.setValue(n,p.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.id in t&&i.push(o)}return i}}function cr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const au=37297;let ru=0;function ou(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let o=r;o<a;o++){const s=o+1;i.push(`${s===n?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}const fr=new ze;function su(e){st._getMatrix(fr,st.workingColorSpace,e);const n=`mat3( ${fr.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(e)){case Xr:return[n,"LinearTransferOETF"];case it:return[n,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function dr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const s=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+ou(e.getShaderSource(n),s)}else return a}function lu(e,n){const t=su(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const cu={[jr]:"Linear",[Qr]:"Reinhard",[$r]:"Cineon",[Zr]:"ACESFilmic",[Kr]:"AgX",[Yr]:"Neutral",[qr]:"Custom"};function fu(e,n){const t=cu[n];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Kn=new ye;function du(){st.getLuminanceCoefficients(Kn);const e=Kn.x.toFixed(4),n=Kn.y.toFixed(4),t=Kn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nn).join(`
`)}function pu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function hu(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(n,r),o=a.name;let s=1;a.type===e.FLOAT_MAT2&&(s=2),a.type===e.FLOAT_MAT3&&(s=3),a.type===e.FLOAT_MAT4&&(s=4),t[o]={type:a.type,location:e.getAttribLocation(n,o),locationSize:s}}return t}function Nn(e){return e!==""}function ur(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function pr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const mu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bi(e){return e.replace(mu,_u)}function _u(e,n){const t=Ge[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Bi(t)}const gu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hr(e){return e.replace(gu,vu)}function vu(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function mr(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const Su={[On]:"SHADOWMAP_TYPE_PCF",[yn]:"SHADOWMAP_TYPE_VSM"};function xu(e){return Su[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Eu={[Gn]:"ENVMAP_MODE_REFRACTION"};function Mu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Eu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Tu={[Xs]:"ENVMAP_BLENDING_MULTIPLY",[Ws]:"ENVMAP_BLENDING_MIX",[zs]:"ENVMAP_BLENDING_ADD"};function Au(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Tu[e.combine]||"ENVMAP_BLENDING_NONE"}function Ru(e,n,t,i){const r=e.getContext(),a=t.defines;let o=t.vertexShader,s=t.fragmentShader;const p=xu(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=Mu(t),g=Au(t),x=uu(t),m=pu(a),E=r.createProgram();let w,d,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Nn).join(`
`),w.length>0&&(w+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Nn).join(`
`),d.length>0&&(d+=`
`)):(w=[mr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nn).join(`
`),d=[mr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+A:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qt?"#define TONE_MAPPING":"",t.toneMapping!==qt?Ge.tonemapping_pars_fragment:"",t.toneMapping!==qt?fu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,lu("linearToOutputTexel",t.outputColorSpace),du(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nn).join(`
`)),o=Bi(o),o=ur(o,t),o=pr(o,t),s=Bi(s),s=ur(s,t),s=pr(s,t),o=hr(o),s=hr(s),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,w=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,d=["#define varying in",t.glslVersion===Za?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Za?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=c+w+o,L=c+d+s,T=cr(r,r.VERTEX_SHADER,S),P=cr(r,r.FRAGMENT_SHADER,L);r.attachShader(E,T),r.attachShader(E,P),t.index0AttributeName!==void 0?r.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(E,0,"position"),r.linkProgram(E);function M(U){if(e.debug.checkShaderErrors){const y=r.getProgramInfoLog(E)||"",H=r.getShaderInfoLog(T)||"",Z=r.getShaderInfoLog(P)||"",D=y.trim(),$=H.trim(),Y=Z.trim();let B=!0,te=!0;if(r.getProgramParameter(E,r.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,E,T,P);else{const X=dr(r,T,"vertex"),Q=dr(r,P,"fragment");rt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(E,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+D+`
`+X+`
`+Q)}else D!==""?Ke("WebGLProgram: Program Info Log:",D):($===""||Y==="")&&(te=!1);te&&(U.diagnostics={runnable:B,programLog:D,vertexShader:{log:$,prefix:w},fragmentShader:{log:Y,prefix:d}})}r.deleteShader(T),r.deleteShader(P),l=new ei(r,E),v=hu(r,E)}let l;this.getUniforms=function(){return l===void 0&&M(this),l};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(E,au)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ru++,this.cacheKey=n,this.usedTimes=1,this.program=E,this.vertexShader=T,this.fragmentShader=P,this}let bu=0;class wu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Cu(n),t.set(n,i)),i}}class Cu{constructor(n){this.id=bu++,this.code=n,this.usedTimes=0}}function Pu(e){return e===Rn||e===yi||e===Ni}function Lu(e,n,t,i,r,a){const o=new Hs,s=new wu,p=new Set,h=[],A=new Map,g=i.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(l){return p.add(l),l===0?"uv":`uv${l}`}function E(l,v,z,U,y,H){const Z=U.fog,D=y.geometry,$=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?U.environment:null,Y=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,B=n.get(l.envMap||$,Y),te=x[l.type];let X=i.precision;l.precision!==null&&(X=i.getMaxPrecision(l.precision),X!==l.precision&&Ke("WebGLProgram.getParameters:",l.precision,"not supported, using",X,"instead."));const Q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=Q!==void 0?Q.length:0;let ae=0;D.morphAttributes.position!==void 0&&(ae=1),D.morphAttributes.normal!==void 0&&(ae=2),D.morphAttributes.color!==void 0&&(ae=3);let Pe,k,ce,ge;if(te){const he=kt[te];Pe=he.vertexShader,k=he.fragmentShader}else{Pe=l.vertexShader,k=l.fragmentShader;const he=s.getVertexShaderStage(l),Ye=s.getFragmentShaderStage(l);s.update(l,he,Ye),ce=he.id,ge=Ye.id}const Ae=e.getRenderTarget(),oe=e.state.buffers.depth.getReversed(),Le=y.isInstancedMesh===!0,et=y.isBatchedMesh===!0,Me=!!l.map,We=!!l.matcap,Ne=!!B,De=Ne&&B.isPMREMTexture===!0,at=!!l.aoMap,Ze=!!l.lightMap,ct=!!l.bumpMap&&l.wireframe===!1,$e=!!l.normalMap,Tt=!!l.displacementMap,ft=!!l.emissiveMap,wt=!!l.metalnessMap,Ct=!!l.roughnessMap,ve=l.anisotropy>0,b=l.clearcoat>0,Qe=l.diffuseRoughness>0,Ue=l.dispersion>0,Fe=l.retroreflectivity>0,ee=l.iridescence>0,He=l.sheen>0,Re=l.transmission>0,we=ve&&!!l.anisotropyMap,_=b&&!!l.clearcoatMap,f=b&&!!l.clearcoatNormalMap,I=b&&!!l.clearcoatRoughnessMap,J=Qe&&!!l.diffuseRoughnessMap,K=ee&&!!l.iridescenceMap,ie=ee&&!!l.iridescenceThicknessMap,se=He&&!!l.sheenColorMap,V=He&&!!l.sheenRoughnessMap,W=!!l.specularMap,fe=!!l.specularColorMap,R=!!l.specularIntensityMap,q=Re&&!!l.transmissionMap,G=Re&&!!l.thicknessMap,de=!!l.gradientMap,re=!!l.alphaMap,le=l.alphaTest>0,be=!!l.alphaHash,Be=!!l.extensions;let ne=qt;l.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ne=e.toneMapping);const Ce=De?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Oe={shaderID:te,shaderType:l.type,shaderName:l.name,vertexShader:Pe,fragmentShader:k,defines:l.defines,customVertexShaderID:ce,customFragmentShaderID:ge,isRawShaderMaterial:l.isRawShaderMaterial===!0,glslVersion:l.glslVersion,precision:X,batching:et,batchingColor:et&&y._colorsTexture!==null,instancing:Le,instancingColor:Le&&y.instanceColor!==null,instancingMorph:Le&&y.morphTexture!==null,outputColorSpace:Ae===null?e.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!l.alphaToCoverage,map:Me,matcap:We,envMap:Ne,envMapMode:Ne&&B.mapping,envMapPMREM:De,envMapMaxLod:De?Ce.length-1:null,envMapSize:De?Ce[0].width:null,aoMap:at,lightMap:Ze,bumpMap:ct,normalMap:$e,displacementMap:Tt,emissiveMap:ft,normalMapObjectSpace:$e&&l.normalMapType===Ls,normalMapTangentSpace:$e&&l.normalMapType===ga,packedNormalMap:$e&&l.normalMapType===ga&&Pu(l.normalMap.format),metalnessMap:wt,roughnessMap:Ct,anisotropy:ve,anisotropyMap:we,clearcoat:b,clearcoatMap:_,clearcoatNormalMap:f,clearcoatRoughnessMap:I,diffuseRoughness:Qe,diffuseRoughnessMap:J,dispersion:Ue,retroreflection:Fe,iridescence:ee,iridescenceMap:K,iridescenceThicknessMap:ie,sheen:He,sheenColorMap:se,sheenRoughnessMap:V,specularMap:W,specularColorMap:fe,specularIntensityMap:R,transmission:Re,transmissionMap:q,thicknessMap:G,gradientMap:de,opaque:l.transparent===!1&&l.blending===Jn&&l.alphaToCoverage===!1,alphaMap:re,alphaTest:le,alphaHash:be,combine:l.combine,mapUv:Me&&m(l.map.channel),aoMapUv:at&&m(l.aoMap.channel),lightMapUv:Ze&&m(l.lightMap.channel),bumpMapUv:ct&&m(l.bumpMap.channel),normalMapUv:$e&&m(l.normalMap.channel),displacementMapUv:Tt&&m(l.displacementMap.channel),emissiveMapUv:ft&&m(l.emissiveMap.channel),metalnessMapUv:wt&&m(l.metalnessMap.channel),roughnessMapUv:Ct&&m(l.roughnessMap.channel),anisotropyMapUv:we&&m(l.anisotropyMap.channel),clearcoatMapUv:_&&m(l.clearcoatMap.channel),clearcoatNormalMapUv:f&&m(l.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&m(l.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&m(l.diffuseRoughnessMap.channel),iridescenceMapUv:K&&m(l.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&m(l.iridescenceThicknessMap.channel),sheenColorMapUv:se&&m(l.sheenColorMap.channel),sheenRoughnessMapUv:V&&m(l.sheenRoughnessMap.channel),specularMapUv:W&&m(l.specularMap.channel),specularColorMapUv:fe&&m(l.specularColorMap.channel),specularIntensityMapUv:R&&m(l.specularIntensityMap.channel),transmissionMapUv:q&&m(l.transmissionMap.channel),thicknessMapUv:G&&m(l.thicknessMap.channel),alphaMapUv:re&&m(l.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&($e||ve),vertexNormals:!!D.attributes.normal,vertexColors:l.vertexColors,vertexAlphas:l.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!D.attributes.uv&&(Me||re),fog:!!Z,useFog:l.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:l.wireframe===!1&&(l.flatShading===!0||D.attributes.normal===void 0&&$e===!1&&(l.isMeshLambertMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isMeshPhysicalMaterial)),sizeAttenuation:l.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:oe,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ae,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:H.filter(he=>he.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:l.dithering,shadowMapEnabled:e.shadowMap.enabled&&z.length>0,shadowMapType:e.shadowMap.type,toneMapping:ne,decodeVideoTexture:Me&&l.map.isVideoTexture===!0&&st.getTransfer(l.map.colorSpace)===it,decodeVideoTextureEmissive:ft&&l.emissiveMap.isVideoTexture===!0&&st.getTransfer(l.emissiveMap.colorSpace)===it,premultipliedAlpha:l.premultipliedAlpha,doubleSided:l.side===Ot,flipSided:l.side===Ut,useDepthPacking:l.depthPacking>=0,depthPacking:l.depthPacking||0,index0AttributeName:l.index0AttributeName,extensionClipCullDistance:Be&&l.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&l.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:l.customProgramCacheKey()};return Oe.vertexUv1s=p.has(1),Oe.vertexUv2s=p.has(2),Oe.vertexUv3s=p.has(3),p.clear(),Oe}function w(l){const v=[];if(l.shaderID?v.push(l.shaderID):(v.push(l.customVertexShaderID),v.push(l.customFragmentShaderID)),l.defines!==void 0)for(const z in l.defines)v.push(z),v.push(l.defines[z]);return l.isRawShaderMaterial===!1&&(d(v,l),c(v,l),v.push(e.outputColorSpace)),v.push(l.customProgramCacheKey),v.join()}function d(l,v){l.push(v.precision),l.push(v.outputColorSpace),l.push(v.envMapMode),l.push(v.envMapPMREM),l.push(v.envMapMaxLod),l.push(v.envMapSize),l.push(v.mapUv),l.push(v.alphaMapUv),l.push(v.lightMapUv),l.push(v.aoMapUv),l.push(v.bumpMapUv),l.push(v.normalMapUv),l.push(v.displacementMapUv),l.push(v.emissiveMapUv),l.push(v.metalnessMapUv),l.push(v.roughnessMapUv),l.push(v.anisotropyMapUv),l.push(v.clearcoatMapUv),l.push(v.clearcoatNormalMapUv),l.push(v.clearcoatRoughnessMapUv),l.push(v.diffuseRoughnessMapUv),l.push(v.iridescenceMapUv),l.push(v.iridescenceThicknessMapUv),l.push(v.sheenColorMapUv),l.push(v.sheenRoughnessMapUv),l.push(v.specularMapUv),l.push(v.specularColorMapUv),l.push(v.specularIntensityMapUv),l.push(v.transmissionMapUv),l.push(v.thicknessMapUv),l.push(v.combine),l.push(v.fogExp2),l.push(v.sizeAttenuation),l.push(v.morphTargetsCount),l.push(v.numSunLights),l.push(v.numDirLights),l.push(v.numPointLights),l.push(v.numSpotLights),l.push(v.numSpotLightMaps),l.push(v.numHemiLights),l.push(v.numRectAreaLights),l.push(v.numSunLightShadows),l.push(v.numDirLightShadows),l.push(v.numPointLightShadows),l.push(v.numSpotLightShadows),l.push(v.numSpotLightShadowsWithMaps),l.push(v.numLightProbes),l.push(v.numLightProbeGrids),l.push(v.shadowMapType),l.push(v.toneMapping),l.push(v.numClippingPlanes),l.push(v.numClipIntersection),l.push(v.depthPacking)}function c(l,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),l.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),l.push(o.mask)}function S(l){const v=x[l.type];let z;if(v){const U=kt[v];z=Ps.clone(U.uniforms)}else z=l.uniforms;return z}function L(l,v){let z=A.get(v);return z!==void 0?++z.usedTimes:(z=new Ru(e,v,l,r),h.push(z),A.set(v,z)),z}function T(l){if(--l.usedTimes===0){const v=h.indexOf(l);h[v]=h[h.length-1],h.pop(),A.delete(l.cacheKey),l.destroy()}}function P(l){s.remove(l)}function M(){s.dispose()}return{getParameters:E,getProgramCacheKey:w,getUniforms:S,acquireProgram:L,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:M}}function Du(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let s=e.get(o);return s===void 0&&(s={},e.set(o,s)),s}function i(o){e.delete(o)}function r(o,s,p){e.get(o)[s]=p}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function Uu(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function _r(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function gr(){const e=[];let n=0;const t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function o(x){let m=0;return x.isInstancedMesh&&(m+=2),x.isSkinnedMesh&&(m+=1),m}function s(x,m,E,w,d,c){let S=e[n];return S===void 0?(S={id:x.id,object:x,geometry:m,material:E,materialVariant:o(x),groupOrder:w,renderOrder:x.renderOrder,z:d,group:c},e[n]=S):(S.id=x.id,S.object=x,S.geometry=m,S.material=E,S.materialVariant=o(x),S.groupOrder=w,S.renderOrder=x.renderOrder,S.z=d,S.group=c),n++,S}function p(x,m,E,w,d,c,S){S.reversedDepth===!0&&(d=-d);const L=s(x,m,E,w,d,c);E.transmission>0?i.push(L):E.transparent===!0?r.push(L):t.push(L)}function h(x,m,E,w,d,c){const S=s(x,m,E,w,d,c);E.transmission>0?i.unshift(S):E.transparent===!0?r.unshift(S):t.unshift(S)}function A(x,m){t.length>1&&t.sort(x||Uu),i.length>1&&i.sort(m||_r),r.length>1&&r.sort(m||_r)}function g(){for(let x=n,m=e.length;x<m;x++){const E=e[x];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:p,unshift:h,finish:g,sort:A}}function Iu(){let e=new WeakMap;function n(i,r){const a=e.get(i);let o;return a===void 0?(o=new gr,e.set(i,[o])):r>=a.length?(o=new gr,a.push(o)):o=a[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function yu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ye,color:new je};break;case"SpotLight":t={position:new ye,direction:new ye,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ye,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ye,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new ye,halfWidth:new ye,halfHeight:new ye};break}return e[n.id]=t,t}}}function Nu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Ou=0;function Fu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Bu(e){const n=new yu,t=Nu(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new ye);const r=new ye,a=new Dt,o=new Dt;function s(h){let A=0,g=0,x=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let m=0,E=0,w=0,d=0,c=0,S=0,L=0,T=0,P=0,M=0,l=0,v=0,z=0,U=0;h.sort(Fu);for(let H=0,Z=h.length;H<Z;H++){const D=h[H],$=D.color,Y=D.intensity,B=D.distance;let te=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Rn?te=D.shadow.map.texture:te=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)A+=$.r*Y,g+=$.g*Y,x+=$.b*Y;else if(D.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(D.sh.coefficients[X],Y);U++}else if(D.isSunLight){const X=n.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Q=D.shadow,j=t.get(D);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[E]=j,i.sunShadowMap[E]=te;const ae=Q.getViewportCount();for(let Pe=0;Pe<ae;Pe++)i.sunShadowMatrix[w+Pe]=Q.getMatrix(Pe),i.sunShadowCascade[w+Pe]=Q._cascadeData[Pe];w+=ae,E++}i.sun[m]=X,m++}else if(D.isDirectionalLight){const X=n.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Q=D.shadow,j=t.get(D);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.directionalShadow[d]=j,i.directionalShadowMap[d]=te,i.directionalShadowMatrix[d]=D.shadow.matrix,P++}i.directional[d]=X,d++}else if(D.isSpotLight){const X=n.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy($).multiplyScalar(Y),X.distance=B,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,i.spot[S]=X;const Q=D.shadow;if(D.map&&(i.spotLightMap[v]=D.map,v++,Q.updateMatrices(D),D.castShadow&&z++),i.spotLightMatrix[S]=Q.matrix,D.castShadow){const j=t.get(D);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.spotShadow[S]=j,i.spotShadowMap[S]=te,l++}S++}else if(D.isRectAreaLight){const X=n.get(D);X.color.copy($).multiplyScalar(Y),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),i.rectArea[L]=X,L++}else if(D.isPointLight){const X=n.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){const Q=D.shadow,j=t.get(D);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,i.pointShadow[c]=j,i.pointShadowMap[c]=te,i.pointShadowMatrix[c]=D.shadow.matrix,M++}i.point[c]=X,c++}else if(D.isHemisphereLight){const X=n.get(D);X.skyColor.copy(D.color).multiplyScalar(Y),X.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[T]=X,T++}}L>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=g,i.ambient[2]=x;const y=i.hash;(y.sunLength!==m||y.directionalLength!==d||y.pointLength!==c||y.spotLength!==S||y.rectAreaLength!==L||y.hemiLength!==T||y.numSunShadows!==E||y.numDirectionalShadows!==P||y.numPointShadows!==M||y.numSpotShadows!==l||y.numSpotMaps!==v||y.numLightProbes!==U)&&(i.sun.length=m,i.directional.length=d,i.spot.length=S,i.rectArea.length=L,i.point.length=c,i.hemi.length=T,i.sunShadow.length=E,i.sunShadowMap.length=E,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=l,i.spotShadowMap.length=l,i.spotLightMatrix.length=l+v-z,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=U,y.sunLength=m,y.directionalLength=d,y.pointLength=c,y.spotLength=S,y.rectAreaLength=L,y.hemiLength=T,y.numSunShadows=E,y.numDirectionalShadows=P,y.numPointShadows=M,y.numSpotShadows=l,y.numSpotMaps=v,y.numLightProbes=U,i.version=Ou++)}function p(h,A){let g=0,x=0,m=0,E=0,w=0,d=0;const c=A.matrixWorldInverse;for(let S=0,L=h.length;S<L;S++){const T=h[S];if(T.isSunLight){const P=i.sun[g];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(c),g++}else if(T.isDirectionalLight){const P=i.directional[x];P.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(c),x++}else if(T.isSpotLight){const P=i.spot[E];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(c),P.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(c),E++}else if(T.isRectAreaLight){const P=i.rectArea[w];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(c),o.identity(),a.copy(T.matrixWorld),a.premultiply(c),o.extractRotation(a),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),w++}else if(T.isPointLight){const P=i.point[m];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(c),m++}else if(T.isHemisphereLight){const P=i.hemi[d];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(c),d++}}}return{setup:s,setupView:p,state:i}}function vr(e){const n=new Bu(e),t=[],i=[],r=[];function a(g){A.camera=g,t.length=0,i.length=0,r.length=0}function o(g){g.isLightProbeGrid?r.push(g):t.push(g)}function s(g){i.push(g)}function p(){n.setup(t),r.sort((g,x)=>g.priority-x.priority||g.id-x.id)}function h(g){n.setupView(t,g)}const A={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:A,setupLights:p,setupLightsView:h,pushLight:o,pushShadow:s}}function Gu(e){let n=new WeakMap;function t(r,a=0){const o=n.get(r);let s;return o===void 0?(s=new vr(e),n.set(r,[s])):a>=o.length?(s=new vr(e),o.push(s)):s=o[a],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const Hu=`void main() {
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
}`,ku=[new ye(1,0,0),new ye(-1,0,0),new ye(0,1,0),new ye(0,-1,0),new ye(0,0,1),new ye(0,0,-1)],zu=[new ye(0,-1,0),new ye(0,-1,0),new ye(0,0,1),new ye(0,0,-1),new ye(0,-1,0),new ye(0,-1,0)],Sr=new Dt,Dn=new ye,wi=new ye;function Wu(e,n,t){let i=new Cr;const r=new vt,a=new vt,o=new bt,s=new ds,p=new us,h={},A=t.maxTextureSize,g={[Fn]:Ut,[Ut]:Fn,[Ot]:Ot},x=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Hu,fragmentShader:Vu}),m=x.clone();m.defines.HORIZONTAL_PASS=1;const E=new gn;E.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Je(E,x),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=On;let c=this.type;this.render=function(M,l,v){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===ps&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=On);const z=e.getRenderTarget(),U=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),H=e.state;H.setBlending(An),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const Z=c!==this.type;Z&&l.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach($=>$.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,$=M.length;D<$;D++){const Y=M[D],B=Y.shadow;if(B===void 0){Ke("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const te=B.getFrameExtents();r.multiply(te),a.copy(B.mapSize),(r.x>A||r.y>A)&&(r.x>A&&(a.x=Math.floor(A/te.x),r.x=a.x*te.x,B.mapSize.x=a.x),r.y>A&&(a.y=Math.floor(A/te.y),r.y=a.y*te.y,B.mapSize.y=a.y));const X=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||Z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===yn){if(Y.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Gt(r.x,r.y,{format:Rn,type:Zt,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new hn(r.x,r.y,en),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=Bn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=cn,B.map.depthTexture.magFilter=cn}else Y.isPointLight?(B.map=new Ki(r.x),B.map.depthTexture=new Ur(r.x,mn)):(B.map=new Gt(r.x,r.y),B.map.depthTexture=new hn(r.x,r.y,mn)),B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=Bn,this.type===On?(B.map.depthTexture.compareFunction=X?Pr:Lr,B.map.depthTexture.minFilter=Ft,B.map.depthTexture.magFilter=Ft):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=cn,B.map.depthTexture.magFilter=cn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Y.isPointLight!==!0&&B.updateMatrices(Y,v);const j=B.camera.layers.mask&4294967294?B.camera.layers:v.layers;for(let ae=0;ae<Q;ae++){const Pe=B.getCamera(ae);if(Y.isPointLight){const k=B.camera,ce=B.matrix,ge=Y.distance||k.far;ge!==k.far&&(k.far=ge,k.updateProjectionMatrix()),Dn.setFromMatrixPosition(Y.matrixWorld),k.position.copy(Dn),wi.copy(k.position),wi.add(ku[ae]),k.up.copy(zu[ae]),k.lookAt(wi),k.updateMatrixWorld(),ce.makeTranslation(-Dn.x,-Dn.y,-Dn.z),Sr.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Sr,k.coordinateSystem,k.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,ae),e.clear();else{ae===0&&(e.setRenderTarget(B.map),e.clear());const k=B.getViewport(ae);o.set(a.x*k.x,a.y*k.y,a.x*k.z,a.y*k.w),H.viewport(o)}i=B.getFrustum(ae),T(l,v,Pe,Y,j,this.type)}B.isPointLightShadow!==!0&&this.type===yn&&S(B,v),B.needsUpdate=!1}c=this.type,d.needsUpdate=!1,e.setRenderTarget(z,U,y)};function S(M,l){const v=n.update(w);x.defines.VSM_SAMPLES!==M.blurSamples&&(x.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,x.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new Gt(r.x,r.y,{format:Rn,type:Zt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),x.uniforms.shadow_pass.value=M.map.depthTexture,x.uniforms.resolution.value.set(M.map.width,M.map.height),x.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(l,null,v,x,w,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(l,null,v,m,w,null)}function L(M,l,v,z){let U=null;const y=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(y!==void 0)U=y;else if(U=v.isPointLight===!0?p:s,e.localClippingEnabled&&l.clipShadows===!0&&Array.isArray(l.clippingPlanes)&&l.clippingPlanes.length!==0||l.displacementMap&&l.displacementScale!==0||l.alphaMap&&l.alphaTest>0||l.map&&l.alphaTest>0||l.alphaToCoverage===!0){const H=U.uuid,Z=l.uuid;let D=h[H];D===void 0&&(D={},h[H]=D);let $=D[Z];$===void 0&&($=U.clone(),D[Z]=$,l.addEventListener("dispose",P)),U=$}if(U.visible=l.visible,U.wireframe=l.wireframe,z===yn?U.side=l.shadowSide!==null?l.shadowSide:l.side:U.side=l.shadowSide!==null?l.shadowSide:g[l.side],U.alphaMap=l.alphaMap,U.alphaTest=l.alphaToCoverage===!0?.5:l.alphaTest,U.map=l.map,U.clipShadows=l.clipShadows,U.clippingPlanes=l.clippingPlanes,U.clipIntersection=l.clipIntersection,U.displacementMap=l.displacementMap,U.displacementScale=l.displacementScale,U.displacementBias=l.displacementBias,U.wireframeLinewidth=l.wireframeLinewidth,U.linewidth=l.linewidth,v.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const H=e.properties.get(U);H.light=v}return U}function T(M,l,v,z,U,y){if(M.visible===!1)return;if(M.layers.test(U)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===yn)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);const D=n.update(M),$=M.material;if(Array.isArray($)){const Y=D.groups;for(let B=0,te=Y.length;B<te;B++){const X=Y[B],Q=$[X.materialIndex];if(Q&&Q.visible){const j=L(M,Q,z,y);M.onBeforeShadow(e,M,l,v,D,j,X),e.renderBufferDirect(v,null,D,j,M,X),M.onAfterShadow(e,M,l,v,D,j,X)}}}else if($.visible){const Y=L(M,$,z,y);M.onBeforeShadow(e,M,l,v,D,Y,null),e.renderBufferDirect(v,null,D,Y,M,null),M.onAfterShadow(e,M,l,v,D,Y,null)}}const Z=M.children;for(let D=0,$=Z.length;D<$;D++)T(Z[D],l,v,z,U,y)}function P(M){M.target.removeEventListener("dispose",P);for(const v in h){const z=h[v],U=M.target.uuid;U in z&&(z[U].dispose(),delete z[U])}}}function Xu(e,n){function t(){let R=!1;const q=new bt;let G=null;const de=new bt(0,0,0,0);return{setMask:function(re){G!==re&&!R&&(e.colorMask(re,re,re,re),G=re)},setLocked:function(re){R=re},setClear:function(re,le,be,Be,ne){ne===!0&&(re*=Be,le*=Be,be*=Be),q.set(re,le,be,Be),de.equals(q)===!1&&(e.clearColor(re,le,be,Be),de.copy(q))},reset:function(){R=!1,G=null,de.set(-1,0,0,0)}}}function i(){let R=!1,q=!1,G=null,de=null,re=null;return{setReversed:function(le){if(q!==le){const be=n.get("EXT_clip_control");le?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),q=le;const Be=re;re=null,this.setClear(Be)}},getReversed:function(){return q},setTest:function(le){le?oe(e.DEPTH_TEST):Le(e.DEPTH_TEST)},setMask:function(le){G!==le&&!R&&(e.depthMask(le),G=le)},setFunc:function(le){if(q&&(le=Ks[le]),de!==le){switch(le){case Rs:e.depthFunc(e.NEVER);break;case As:e.depthFunc(e.ALWAYS);break;case Ts:e.depthFunc(e.LESS);break;case ua:e.depthFunc(e.LEQUAL);break;case Ms:e.depthFunc(e.EQUAL);break;case Es:e.depthFunc(e.GEQUAL);break;case xs:e.depthFunc(e.GREATER);break;case Ss:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}de=le}},setLocked:function(le){R=le},setClear:function(le){re!==le&&(re=le,q&&(le=1-le),e.clearDepth(le))},reset:function(){R=!1,G=null,de=null,re=null,q=!1}}}function r(){let R=!1,q=null,G=null,de=null,re=null,le=null,be=null,Be=null,ne=null;return{setTest:function(Ce){R||(Ce?oe(e.STENCIL_TEST):Le(e.STENCIL_TEST))},setMask:function(Ce){q!==Ce&&!R&&(e.stencilMask(Ce),q=Ce)},setFunc:function(Ce,Oe,he){(G!==Ce||de!==Oe||re!==he)&&(e.stencilFunc(Ce,Oe,he),G=Ce,de=Oe,re=he)},setOp:function(Ce,Oe,he){(le!==Ce||be!==Oe||Be!==he)&&(e.stencilOp(Ce,Oe,he),le=Ce,be=Oe,Be=he)},setLocked:function(Ce){R=Ce},setClear:function(Ce){ne!==Ce&&(e.clearStencil(Ce),ne=Ce)},reset:function(){R=!1,q=null,G=null,de=null,re=null,le=null,be=null,Be=null,ne=null}}}const a=new t,o=new i,s=new r;let p={};const h=new WeakMap;let A={},g={},x={},m=new WeakMap,E=[],w=null,d=!1,c=null,S=null,L=null,T=null,P=null,M=null,l=null,v=new je(0,0,0),z=0,U=!1,y=null,H=null,Z=null,D=null,$=null;const Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,te=0;const X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=te>=1):X.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=te>=2);let Q=null,j={};const ae=e.getParameter(e.SCISSOR_BOX),Pe=e.getParameter(e.VIEWPORT),k=new bt().fromArray(ae),ce=new bt().fromArray(Pe);function ge(R,q,G,de){const re=new Uint8Array(4),le=e.createTexture();e.bindTexture(R,le),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let be=0;be<G;be++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(q,0,e.RGBA,1,1,de,0,e.RGBA,e.UNSIGNED_BYTE,re):e.texImage2D(q+be,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,re);return le}const Ae={};Ae[e.TEXTURE_2D]=ge(e.TEXTURE_2D,e.TEXTURE_2D,1),Ae[e.TEXTURE_CUBE_MAP]=ge(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[e.TEXTURE_2D_ARRAY]=ge(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ae[e.TEXTURE_3D]=ge(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),oe(e.DEPTH_TEST),o.setFunc(ua),ct(!1),$e(pa),oe(e.CULL_FACE),at(An);function oe(R){A[R]!==!0&&(e.enable(R),A[R]=!0)}function Le(R){A[R]!==!1&&(e.disable(R),A[R]=!1)}function et(R,q){return x[R]!==q?(e.bindFramebuffer(R,q),x[R]=q,R===e.DRAW_FRAMEBUFFER&&(x[e.FRAMEBUFFER]=q),R===e.FRAMEBUFFER&&(x[e.DRAW_FRAMEBUFFER]=q),!0):!1}function Me(R,q){let G=E,de=!1;if(R){G=m.get(q),G===void 0&&(G=[],m.set(q,G));const re=R.textures;if(G.length!==re.length||G[0]!==e.COLOR_ATTACHMENT0){for(let le=0,be=re.length;le<be;le++)G[le]=e.COLOR_ATTACHMENT0+le;G.length=re.length,de=!0}}else G[0]!==e.BACK&&(G[0]=e.BACK,de=!0);de&&e.drawBuffers(G)}function We(R){return w!==R?(e.useProgram(R),w=R,!0):!1}const Ne={[Ln]:e.FUNC_ADD,[ko]:e.FUNC_SUBTRACT,[Vo]:e.FUNC_REVERSE_SUBTRACT};Ne[Zs]=e.MIN,Ne[$s]=e.MAX;const De={[is]:e.ZERO,[ns]:e.ONE,[ts]:e.SRC_COLOR,[es]:e.SRC_ALPHA,[Jo]:e.SRC_ALPHA_SATURATE,[jo]:e.DST_COLOR,[Qo]:e.DST_ALPHA,[$o]:e.ONE_MINUS_SRC_COLOR,[Zo]:e.ONE_MINUS_SRC_ALPHA,[Ko]:e.ONE_MINUS_DST_COLOR,[Yo]:e.ONE_MINUS_DST_ALPHA,[qo]:e.CONSTANT_COLOR,[Xo]:e.ONE_MINUS_CONSTANT_COLOR,[Wo]:e.CONSTANT_ALPHA,[zo]:e.ONE_MINUS_CONSTANT_ALPHA};function at(R,q,G,de,re,le,be,Be,ne,Ce){if(R===An){d===!0&&(Le(e.BLEND),d=!1);return}if(d===!1&&(oe(e.BLEND),d=!0),R!==Cs){if(R!==c||Ce!==U){if((S!==Ln||P!==Ln)&&(e.blendEquation(e.FUNC_ADD),S=Ln,P=Ln),Ce)switch(R){case Jn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _a:e.blendFunc(e.ONE,e.ONE);break;case ma:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ha:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:rt("WebGLState: Invalid blending: ",R);break}else switch(R){case Jn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _a:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ma:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ha:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",R);break}L=null,T=null,M=null,l=null,v.set(0,0,0),z=0,c=R,U=Ce}return}re=re||q,le=le||G,be=be||de,(q!==S||re!==P)&&(e.blendEquationSeparate(Ne[q],Ne[re]),S=q,P=re),(G!==L||de!==T||le!==M||be!==l)&&(e.blendFuncSeparate(De[G],De[de],De[le],De[be]),L=G,T=de,M=le,l=be),(Be.equals(v)===!1||ne!==z)&&(e.blendColor(Be.r,Be.g,Be.b,ne),v.copy(Be),z=ne),c=R,U=!1}function Ze(R,q){R.side===Ot?Le(e.CULL_FACE):oe(e.CULL_FACE);let G=R.side===Ut;q&&(G=!G),ct(G),R.blending===Jn&&R.transparent===!1?at(An):at(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),a.setMask(R.colorWrite);const de=R.stencilWrite;s.setTest(de),de&&(s.setMask(R.stencilWriteMask),s.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),s.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ft(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):Le(e.SAMPLE_ALPHA_TO_COVERAGE)}function ct(R){y!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),y=R)}function $e(R){R!==bs?(oe(e.CULL_FACE),R!==H&&(R===pa?e.cullFace(e.BACK):R===ws?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Le(e.CULL_FACE),H=R}function Tt(R){R!==Z&&(B&&e.lineWidth(R),Z=R)}function ft(R,q,G){R?(oe(e.POLYGON_OFFSET_FILL),(D!==q||$!==G)&&(D=q,$=G,o.getReversed()&&(q=-q,G=-G),e.polygonOffset(q,G))):Le(e.POLYGON_OFFSET_FILL)}function wt(R){R?oe(e.SCISSOR_TEST):Le(e.SCISSOR_TEST)}function Ct(R){R===void 0&&(R=e.TEXTURE0+Y-1),Q!==R&&(e.activeTexture(R),Q=R)}function ve(R,q,G){G===void 0&&(Q===null?G=e.TEXTURE0+Y-1:G=Q);let de=j[G];de===void 0&&(de={type:void 0,texture:void 0},j[G]=de),(de.type!==R||de.texture!==q)&&(Q!==G&&(e.activeTexture(G),Q=G),e.bindTexture(R,q||Ae[R]),de.type=R,de.texture=q)}function b(){const R=j[Q];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Qe(){try{e.compressedTexImage2D(...arguments)}catch(R){rt("WebGLState:",R)}}function Ue(){try{e.compressedTexImage3D(...arguments)}catch(R){rt("WebGLState:",R)}}function Fe(){try{e.texSubImage2D(...arguments)}catch(R){rt("WebGLState:",R)}}function ee(){try{e.texSubImage3D(...arguments)}catch(R){rt("WebGLState:",R)}}function He(){try{e.compressedTexSubImage2D(...arguments)}catch(R){rt("WebGLState:",R)}}function Re(){try{e.compressedTexSubImage3D(...arguments)}catch(R){rt("WebGLState:",R)}}function we(){try{e.texStorage2D(...arguments)}catch(R){rt("WebGLState:",R)}}function _(){try{e.texStorage3D(...arguments)}catch(R){rt("WebGLState:",R)}}function f(){try{e.texImage2D(...arguments)}catch(R){rt("WebGLState:",R)}}function I(){try{e.texImage3D(...arguments)}catch(R){rt("WebGLState:",R)}}function J(R){return g[R]!==void 0?g[R]:e.getParameter(R)}function K(R,q){g[R]!==q&&(e.pixelStorei(R,q),g[R]=q)}function ie(R){k.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),k.copy(R))}function se(R){ce.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),ce.copy(R))}function V(R,q){let G=h.get(q);G===void 0&&(G=new WeakMap,h.set(q,G));let de=G.get(R);de===void 0&&(de=e.getUniformBlockIndex(q,R.name),e.uniformBlockBinding(q,de,de),G.set(R,de))}function W(R,q,G){const re=h.get(q).get(R);p[re]!==G&&(e.bindBufferBase(e.UNIFORM_BUFFER,re,G),p[re]=G)}function fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),A={},g={},Q=null,j={},x={},p={},m=new WeakMap,E=[],w=null,d=!1,c=null,S=null,L=null,T=null,P=null,M=null,l=null,v=new je(0,0,0),z=0,U=!1,y=null,H=null,Z=null,D=null,$=null,k.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:oe,disable:Le,bindFramebuffer:et,drawBuffers:Me,useProgram:We,setBlending:at,setMaterial:Ze,setFlipSided:ct,setCullFace:$e,setLineWidth:Tt,setPolygonOffset:ft,setScissorTest:wt,activeTexture:Ct,bindTexture:ve,unbindTexture:b,compressedTexImage2D:Qe,compressedTexImage3D:Ue,texImage2D:f,texImage3D:I,pixelStorei:K,getParameter:J,updateUBOMapping:V,uniformBlockBinding:W,texStorage2D:we,texStorage3D:_,texSubImage2D:Fe,texSubImage3D:ee,compressedTexSubImage2D:He,compressedTexSubImage3D:Re,scissor:ie,viewport:se,reset:fe}}function qu(e,n,t,i,r,a,o){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new vt,A=new WeakMap,g=new Set;let x;const m=new WeakMap,E=new Set,w=new FinalizationRegistry(_=>E.delete(_));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(_,f){return d?new OffscreenCanvas(_,f):ks("canvas")}function S(_,f,I){let J=1;const K=we(_);if((K.width>I||K.height>I)&&(J=I/Math.max(K.width,K.height)),J<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){const ie=Math.floor(J*K.width),se=Math.floor(J*K.height);x===void 0&&(x=c(ie,se));const V=f?c(ie,se):x;return V.width=ie,V.height=se,V.getContext("2d").drawImage(_,0,0,ie,se),Ke("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ie+"x"+se+")."),V}else return"data"in _&&Ke("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),_;return _}function L(_){return _.generateMipmaps}function T(_){e.generateMipmap(_)}function P(_){return _.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?e.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(_,f,I,J,K,ie=!1){if(_!==null){if(e[_]!==void 0)return e[_];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let se;J&&(se=n.get("EXT_texture_norm16"),se||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=f;if(f===e.RED&&(I===e.FLOAT&&(V=e.R32F),I===e.HALF_FLOAT&&(V=e.R16F),I===e.UNSIGNED_BYTE&&(V=e.R8),I===e.UNSIGNED_SHORT&&se&&(V=se.R16_EXT),I===e.SHORT&&se&&(V=se.R16_SNORM_EXT)),f===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(V=e.R8UI),I===e.UNSIGNED_SHORT&&(V=e.R16UI),I===e.UNSIGNED_INT&&(V=e.R32UI),I===e.BYTE&&(V=e.R8I),I===e.SHORT&&(V=e.R16I),I===e.INT&&(V=e.R32I)),f===e.RG&&(I===e.FLOAT&&(V=e.RG32F),I===e.HALF_FLOAT&&(V=e.RG16F),I===e.UNSIGNED_BYTE&&(V=e.RG8),I===e.UNSIGNED_SHORT&&se&&(V=se.RG16_EXT),I===e.SHORT&&se&&(V=se.RG16_SNORM_EXT)),f===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(V=e.RG8UI),I===e.UNSIGNED_SHORT&&(V=e.RG16UI),I===e.UNSIGNED_INT&&(V=e.RG32UI),I===e.BYTE&&(V=e.RG8I),I===e.SHORT&&(V=e.RG16I),I===e.INT&&(V=e.RG32I)),f===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(V=e.RGB8UI),I===e.UNSIGNED_SHORT&&(V=e.RGB16UI),I===e.UNSIGNED_INT&&(V=e.RGB32UI),I===e.BYTE&&(V=e.RGB8I),I===e.SHORT&&(V=e.RGB16I),I===e.INT&&(V=e.RGB32I)),f===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(V=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(V=e.RGBA16UI),I===e.UNSIGNED_INT&&(V=e.RGBA32UI),I===e.BYTE&&(V=e.RGBA8I),I===e.SHORT&&(V=e.RGBA16I),I===e.INT&&(V=e.RGBA32I)),f===e.RGB&&(I===e.UNSIGNED_SHORT&&se&&(V=se.RGB16_EXT),I===e.SHORT&&se&&(V=se.RGB16_SNORM_EXT),I===e.UNSIGNED_INT_5_9_9_9_REV&&(V=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(V=e.R11F_G11F_B10F)),f===e.RGBA){const W=ie?Xr:st.getTransfer(K);I===e.FLOAT&&(V=e.RGBA32F),I===e.HALF_FLOAT&&(V=e.RGBA16F),I===e.UNSIGNED_BYTE&&(V=W===it?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT&&se&&(V=se.RGBA16_EXT),I===e.SHORT&&se&&(V=se.RGBA16_SNORM_EXT),I===e.UNSIGNED_SHORT_4_4_4_4&&(V=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(V=e.RGB5_A1)}return(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)&&n.get("EXT_color_buffer_float"),V}function l(_,f){let I;return _?f===null||f===mn||f===bn?I=e.DEPTH24_STENCIL8:f===en?I=e.DEPTH32F_STENCIL8:f===ti&&(I=e.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):f===null||f===mn||f===bn?I=e.DEPTH_COMPONENT24:f===en?I=e.DEPTH_COMPONENT32F:f===ti&&(I=e.DEPTH_COMPONENT16),I}function v(_,f){return L(_)===!0||_.isFramebufferTexture&&_.minFilter!==cn&&_.minFilter!==Ft?Math.log2(Math.max(f.width,f.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?f.mipmaps.length:1}function z(_){const f=new WeakRef(_);i.get(_).__ref=f,E.add(f),w.register(_,f,f)}function U(_){const f=i.get(_).__ref;f!==void 0&&(E.delete(f),w.unregister(f))}function y(_){Z(_.target)}function H(_){D(_.target)}function Z(_){_.removeEventListener("dispose",y),U(_),Y(_),_.isVideoTexture&&A.delete(_),_.isHTMLTexture&&g.delete(_)}function D(_){_.removeEventListener("dispose",H),U(_),te(_)}function $(){for(const _ of E){const f=_.deref();f!==void 0&&(f.isRenderTarget===!0?D(f):Z(f))}E.clear(),g.clear()}function Y(_){const f=i.get(_);if(f.__webglInit===void 0)return;const I=_.source,J=m.get(I);if(J){const K=J[f.__cacheKey];K.usedTimes--,K.usedTimes===0&&B(_),Object.keys(J).length===0&&m.delete(I)}i.remove(_)}function B(_){const f=i.get(_);e.deleteTexture(f.__webglTexture);const I=_.source,J=m.get(I);delete J[f.__cacheKey],o.memory.textures--}function te(_){const f=i.get(_);f.__depthDisposeCallback&&f.__depthDisposeCallback();const I=_.depthTexture;if(I&&I.renderTarget===_&&Z(I),_.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(f.__webglFramebuffer[K]))for(let ie=0;ie<f.__webglFramebuffer[K].length;ie++)e.deleteFramebuffer(f.__webglFramebuffer[K][ie]);else e.deleteFramebuffer(f.__webglFramebuffer[K]);f.__webglDepthbuffer&&e.deleteRenderbuffer(f.__webglDepthbuffer[K])}else{if(Array.isArray(f.__webglFramebuffer))for(let K=0;K<f.__webglFramebuffer.length;K++)e.deleteFramebuffer(f.__webglFramebuffer[K]);else e.deleteFramebuffer(f.__webglFramebuffer);if(f.__webglDepthbuffer&&e.deleteRenderbuffer(f.__webglDepthbuffer),f.__webglMultisampledFramebuffer&&e.deleteFramebuffer(f.__webglMultisampledFramebuffer),f.__webglColorRenderbuffer)for(let K=0;K<f.__webglColorRenderbuffer.length;K++)f.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(f.__webglColorRenderbuffer[K]);f.__webglDepthRenderbuffer&&e.deleteRenderbuffer(f.__webglDepthRenderbuffer)}const J=_.textures;for(let K=0,ie=J.length;K<ie;K++){const se=i.get(J[K]);se.__webglTexture&&(e.deleteTexture(se.__webglTexture),o.memory.textures--),i.remove(J[K])}i.remove(_)}let X=0;function Q(){X=0}function j(){return X}function ae(_){X=_}function Pe(){const _=X;return _>=r.maxTextures&&Ke("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,_}function k(_){const f=[];return f.push(_.wrapS),f.push(_.wrapT),f.push(_.wrapR||0),f.push(_.magFilter),f.push(_.minFilter),f.push(_.anisotropy),f.push(_.internalFormat),f.push(_.format),f.push(_.type),f.push(_.generateMipmaps),f.push(_.mipmapsAutoUpdate),f.push(_.premultiplyAlpha),f.push(_.flipY),f.push(_.unpackAlignment),f.push(_.colorSpace),f.join()}function ce(_,f){const I=i.get(_);if(_.isVideoTexture&&He(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&I.__version!==_.version){const J=_.image;if(J===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(I,_,f);return}}else _.isExternalTexture&&(I.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+f)}function ge(_,f){const I=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&I.__version!==_.version){Ze(I,_,f);return}else _.isExternalTexture&&(I.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+f)}function Ae(_,f){const I=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&I.__version!==_.version){Ze(I,_,f);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+f)}function oe(_,f){const I=i.get(_);if(_.version>0&&I.__version!==_.version){ct(I,_,f);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+f)}const Le={[zi]:e.REPEAT,[Di]:e.CLAMP_TO_EDGE,[as]:e.MIRRORED_REPEAT},et={[cn]:e.NEAREST,[rs]:e.NEAREST_MIPMAP_NEAREST,[qn]:e.NEAREST_MIPMAP_LINEAR,[Ft]:e.LINEAR,[_i]:e.LINEAR_MIPMAP_NEAREST,[Jt]:e.LINEAR_MIPMAP_LINEAR},Me={[fs]:e.NEVER,[Dr]:e.ALWAYS,[cs]:e.LESS,[Lr]:e.LEQUAL,[ls]:e.EQUAL,[Pr]:e.GEQUAL,[ss]:e.GREATER,[os]:e.NOTEQUAL};function We(_,f){if(f.type===en&&n.has("OES_texture_float_linear")===!1&&(f.magFilter===Ft||f.magFilter===_i||f.magFilter===qn||f.magFilter===Jt||f.minFilter===Ft||f.minFilter===_i||f.minFilter===qn||f.minFilter===Jt)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(_,e.TEXTURE_WRAP_S,Le[f.wrapS]),e.texParameteri(_,e.TEXTURE_WRAP_T,Le[f.wrapT]),(_===e.TEXTURE_3D||_===e.TEXTURE_2D_ARRAY)&&e.texParameteri(_,e.TEXTURE_WRAP_R,Le[f.wrapR]),e.texParameteri(_,e.TEXTURE_MAG_FILTER,et[f.magFilter]),e.texParameteri(_,e.TEXTURE_MIN_FILTER,et[f.minFilter]),f.compareFunction&&(e.texParameteri(_,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(_,e.TEXTURE_COMPARE_FUNC,Me[f.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(f.magFilter===cn||f.minFilter!==qn&&f.minFilter!==Jt||f.type===en&&n.has("OES_texture_float_linear")===!1)return;if(f.anisotropy>1||i.get(f).__currentAnisotropy){const I=n.get("EXT_texture_filter_anisotropic");e.texParameterf(_,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,r.getMaxAnisotropy())),i.get(f).__currentAnisotropy=f.anisotropy}}}function Ne(_,f){let I=!1;_.__webglInit===void 0&&(_.__webglInit=!0,f.addEventListener("dispose",y),z(f));const J=f.source;let K=m.get(J);K===void 0&&(K={},m.set(J,K));const ie=k(f);if(ie!==_.__cacheKey){K[ie]===void 0&&(K[ie]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,I=!0),K[ie].usedTimes++;const se=K[_.__cacheKey];se!==void 0&&(K[_.__cacheKey].usedTimes--,se.usedTimes===0&&B(f)),_.__cacheKey=ie,_.__webglTexture=K[ie].texture}return I}function De(_,f,I){return Math.floor(Math.floor(_/I)/f)}function at(_,f,I,J){const ie=_.updateRanges;if(ie.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,f.width,f.height,I,J,f.data);else{ie.sort((R,q)=>R.start-q.start);let se=0;for(let R=1;R<ie.length;R++){const q=ie[se],G=ie[R],de=q.start+q.count,re=De(G.start,f.width,4),le=De(q.start,f.width,4);G.start<=de+1&&re===le&&De(G.start+G.count-1,f.width,4)===re?q.count=Math.max(q.count,G.start+G.count-q.start):(++se,ie[se]=G)}ie.length=se+1;const V=t.getParameter(e.UNPACK_ROW_LENGTH),W=t.getParameter(e.UNPACK_SKIP_PIXELS),fe=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,f.width);for(let R=0,q=ie.length;R<q;R++){const G=ie[R],de=Math.floor(G.start/4),re=Math.ceil(G.count/4),le=de%f.width,be=Math.floor(de/f.width),Be=re,ne=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,le),t.pixelStorei(e.UNPACK_SKIP_ROWS,be),t.texSubImage2D(e.TEXTURE_2D,0,le,be,Be,ne,I,J,f.data)}_.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,V),t.pixelStorei(e.UNPACK_SKIP_PIXELS,W),t.pixelStorei(e.UNPACK_SKIP_ROWS,fe)}}function Ze(_,f,I){let J=e.TEXTURE_2D;(f.isDataArrayTexture||f.isCompressedArrayTexture)&&(J=e.TEXTURE_2D_ARRAY),f.isData3DTexture&&(J=e.TEXTURE_3D);const K=Ne(_,f),ie=f.source;t.bindTexture(J,_.__webglTexture,e.TEXTURE0+I);const se=i.get(ie);if(ie.version!==se.__version||K===!0){if(t.activeTexture(e.TEXTURE0+I),(typeof ImageBitmap<"u"&&f.image instanceof ImageBitmap)===!1){const ne=st.getPrimaries(st.workingColorSpace),Ce=f.colorSpace===En?null:st.getPrimaries(f.colorSpace),Oe=f.colorSpace===En||ne===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(e.UNPACK_ALIGNMENT,f.unpackAlignment);let W=S(f.image,!1,r.maxTextureSize);W=Re(f,W);const fe=a.convert(f.format,f.colorSpace),R=a.convert(f.type);let q=M(f.internalFormat,fe,R,f.normalized,f.colorSpace,f.isVideoTexture);We(J,f);let G;const de=f.mipmaps,re=f.isVideoTexture!==!0,le=se.__version===void 0||K===!0,be=ie.dataReady,Be=v(f,W);if(f.isDepthTexture)q=l(f.format===fn,f.type),le&&(re?t.texStorage2D(e.TEXTURE_2D,1,q,W.width,W.height):t.texImage2D(e.TEXTURE_2D,0,q,W.width,W.height,0,fe,R,null));else if(f.isDataTexture)if(de.length>0){re&&le&&t.texStorage2D(e.TEXTURE_2D,Be,q,de[0].width,de[0].height);for(let ne=0,Ce=de.length;ne<Ce;ne++)G=de[ne],re?be&&t.texSubImage2D(e.TEXTURE_2D,ne,0,0,G.width,G.height,fe,R,G.data):t.texImage2D(e.TEXTURE_2D,ne,q,G.width,G.height,0,fe,R,G.data);f.generateMipmaps=!1}else re?(le&&t.texStorage2D(e.TEXTURE_2D,Be,q,W.width,W.height),be&&at(f,W,fe,R)):t.texImage2D(e.TEXTURE_2D,0,q,W.width,W.height,0,fe,R,W.data);else if(f.isCompressedTexture)if(f.isCompressedArrayTexture){re&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Be,q,de[0].width,de[0].height,W.depth);for(let ne=0,Ce=de.length;ne<Ce;ne++)if(G=de[ne],f.format!==tn)if(fe!==null)if(re){if(be)if(f.layerUpdates.size>0){const Oe=Ka(G.width,G.height,f.format,f.type);for(const he of f.layerUpdates){const Ye=G.data.subarray(he*Oe/G.data.BYTES_PER_ELEMENT,(he+1)*Oe/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,he,G.width,G.height,1,fe,Ye)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,G.width,G.height,W.depth,fe,G.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ne,q,G.width,G.height,W.depth,0,G.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?be&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,G.width,G.height,W.depth,fe,R,G.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ne,q,G.width,G.height,W.depth,0,fe,R,G.data);f.layerUpdates.size>0&&f.clearLayerUpdates()}else{re&&le&&t.texStorage2D(e.TEXTURE_2D,Be,q,de[0].width,de[0].height);for(let ne=0,Ce=de.length;ne<Ce;ne++)G=de[ne],f.format!==tn?fe!==null?re?be&&t.compressedTexSubImage2D(e.TEXTURE_2D,ne,0,0,G.width,G.height,fe,G.data):t.compressedTexImage2D(e.TEXTURE_2D,ne,q,G.width,G.height,0,G.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?be&&t.texSubImage2D(e.TEXTURE_2D,ne,0,0,G.width,G.height,fe,R,G.data):t.texImage2D(e.TEXTURE_2D,ne,q,G.width,G.height,0,fe,R,G.data)}else if(f.isDataArrayTexture)if(re){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Be,q,W.width,W.height,W.depth),be)if(f.layerUpdates.size>0){const ne=Ka(W.width,W.height,f.format,f.type);for(const Ce of f.layerUpdates){const Oe=W.data.subarray(Ce*ne/W.data.BYTES_PER_ELEMENT,(Ce+1)*ne/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ce,W.width,W.height,1,fe,R,Oe)}f.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,fe,R,W.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,q,W.width,W.height,W.depth,0,fe,R,W.data);else if(f.isData3DTexture)re?(le&&t.texStorage3D(e.TEXTURE_3D,Be,q,W.width,W.height,W.depth),be&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,fe,R,W.data)):t.texImage3D(e.TEXTURE_3D,0,q,W.width,W.height,W.depth,0,fe,R,W.data);else if(f.isFramebufferTexture){if(le)if(re)t.texStorage2D(e.TEXTURE_2D,Be,q,W.width,W.height);else{let ne=W.width,Ce=W.height;for(let Oe=0;Oe<Be;Oe++)t.texImage2D(e.TEXTURE_2D,Oe,q,ne,Ce,0,fe,R,null),ne>>=1,Ce>>=1}}else if(f.isHTMLTexture){if("texElementImage2D"in e){const ne=e.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),W.parentNode!==ne){ne.appendChild(W),g.add(f),ne.onpaint=Ce=>{const Oe=Ce.changedElements;for(const he of g)Oe.includes(he.image)&&(he.needsUpdate=!0)},ne.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,W);else{const Oe=e.RGBA,he=e.RGBA,Ye=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Oe,he,Ye,W)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(de.length>0){if(re&&le){const ne=we(de[0]);t.texStorage2D(e.TEXTURE_2D,Be,q,ne.width,ne.height)}for(let ne=0,Ce=de.length;ne<Ce;ne++)G=de[ne],re?be&&t.texSubImage2D(e.TEXTURE_2D,ne,0,0,fe,R,G):t.texImage2D(e.TEXTURE_2D,ne,q,fe,R,G);f.generateMipmaps=!1}else if(re){if(le){const ne=we(W);t.texStorage2D(e.TEXTURE_2D,Be,q,ne.width,ne.height)}be&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,fe,R,W)}else t.texImage2D(e.TEXTURE_2D,0,q,fe,R,W);L(f)&&f.mipmapsAutoUpdate===!0&&T(J),se.__version=ie.version,f.onUpdate&&f.onUpdate(f)}_.__version=f.version}function ct(_,f,I){if(f.image.length!==6)return;const J=Ne(_,f),K=f.source;t.bindTexture(e.TEXTURE_CUBE_MAP,_.__webglTexture,e.TEXTURE0+I);const ie=i.get(K);if(K.version!==ie.__version||J===!0){t.activeTexture(e.TEXTURE0+I);const se=st.getPrimaries(st.workingColorSpace),V=f.colorSpace===En?null:st.getPrimaries(f.colorSpace),W=f.colorSpace===En||se===V?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,f.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);const fe=f.isCompressedTexture||f.image[0].isCompressedTexture,R=f.image[0]&&f.image[0].isDataTexture,q=[];for(let he=0;he<6;he++)!fe&&!R?q[he]=S(f.image[he],!0,r.maxCubemapSize):q[he]=R?f.image[he].image:f.image[he],q[he]=Re(f,q[he]);const G=q[0],de=a.convert(f.format,f.colorSpace),re=a.convert(f.type);let le=M(f.internalFormat,de,re,f.normalized,f.colorSpace);const be=f.isVideoTexture!==!0,Be=ie.__version===void 0||J===!0,ne=K.dataReady;let Ce=v(f,G);We(e.TEXTURE_CUBE_MAP,f);let Oe;if(f.isDepthTexture){if(le=l(f.format===fn,f.type),Be)if(be)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,le,G.width,G.height);else for(let he=0;he<6;he++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,le,G.width,G.height,0,de,re,null)}else if(fe){be&&Be&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Ce,le,G.width,G.height);for(let he=0;he<6;he++){Oe=q[he].mipmaps;for(let Ye=0;Ye<Oe.length;Ye++){const mt=Oe[Ye];f.format!==tn?de!==null?be?ne&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye,0,0,mt.width,mt.height,de,mt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye,le,mt.width,mt.height,0,mt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye,0,0,mt.width,mt.height,de,re,mt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye,le,mt.width,mt.height,0,de,re,mt.data)}}}else{if(Oe=f.mipmaps,be&&Be){Oe.length>0&&Ce++;const he=we(q[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Ce,le,he.width,he.height)}for(let he=0;he<6;he++)if(R){be?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,q[he].width,q[he].height,de,re,q[he].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,le,q[he].width,q[he].height,0,de,re,q[he].data);for(let Ye=0;Ye<Oe.length;Ye++){const Qt=Oe[Ye].image[he].image;be?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye+1,0,0,Qt.width,Qt.height,de,re,Qt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye+1,le,Qt.width,Qt.height,0,de,re,Qt.data)}}else{be?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,de,re,q[he]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,le,de,re,q[he]);for(let Ye=0;Ye<Oe.length;Ye++){const mt=Oe[Ye];be?ne&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye+1,0,0,de,re,mt.image[he]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye+1,le,de,re,mt.image[he])}}}L(f)&&f.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),ie.__version=K.version,f.onUpdate&&f.onUpdate(f)}_.__version=f.version}function $e(_,f,I,J,K,ie){const se=a.convert(I.format,I.colorSpace),V=a.convert(I.type),W=M(I.internalFormat,se,V,I.normalized,I.colorSpace),fe=i.get(f),R=i.get(I);if(R.__renderTarget=f,!fe.__hasExternalTextures){const q=Math.max(1,f.width>>ie),G=Math.max(1,f.height>>ie);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?t.texImage3D(K,ie,W,q,G,f.depth,0,se,V,null):t.texImage2D(K,ie,W,q,G,0,se,V,null)}t.bindFramebuffer(e.FRAMEBUFFER,_),ee(f)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,J,K,R.__webglTexture,0,Fe(f)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,J,K,R.__webglTexture,ie),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Tt(_,f,I){if(e.bindRenderbuffer(e.RENDERBUFFER,_),f.depthBuffer){const J=f.depthTexture,K=J&&J.isDepthTexture?J.type:null,ie=l(f.stencilBuffer,K),se=f.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ee(f)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Fe(f),ie,f.width,f.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe(f),ie,f.width,f.height):e.renderbufferStorage(e.RENDERBUFFER,ie,f.width,f.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,_)}else{const J=f.textures;for(let K=0;K<J.length;K++){const ie=J[K],se=a.convert(ie.format,ie.colorSpace),V=a.convert(ie.type),W=M(ie.internalFormat,se,V,ie.normalized,ie.colorSpace);ee(f)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Fe(f),W,f.width,f.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe(f),W,f.width,f.height):e.renderbufferStorage(e.RENDERBUFFER,W,f.width,f.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ft(_,f,I){const J=f.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,_),!(f.depthTexture&&f.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const K=i.get(f.depthTexture);K.__renderTarget=f;const ie=J?f.depthTexture.image[0]:f.depthTexture.image;(!K.__webglTexture||ie.width!==f.width||ie.height!==f.height)&&(ie.width=f.width,ie.height=f.height,f.depthTexture.needsUpdate=!0),J?oe(f.depthTexture,0):ce(f.depthTexture,0);const se=K.__webglTexture,V=Fe(f),W=J?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,fe=f.depthTexture.format===fn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(f.depthTexture.format===Bn)ee(f)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,W,se,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,fe,W,se,0);else if(f.depthTexture.format===fn)ee(f)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,W,se,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,fe,W,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(_){const f=i.get(_),I=_.isWebGLCubeRenderTarget===!0;if(f.__boundDepthTexture!==_.depthTexture){const J=_.depthTexture;if(f.__depthDisposeCallback&&f.__depthDisposeCallback(),J){const K=()=>{delete f.__boundDepthTexture,delete f.__depthDisposeCallback,J.removeEventListener("dispose",K)};J.addEventListener("dispose",K),f.__depthDisposeCallback=K}f.__boundDepthTexture=J}if(_.depthTexture&&!f.__autoAllocateDepthBuffer)if(I)for(let J=0;J<6;J++)ft(f.__webglFramebuffer[J],_,J);else _.texture.mipmaps.length>0?ft(f.__webglFramebuffer[0],_,0):ft(f.__webglFramebuffer,_,0);else if(I){f.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer[J]),f.__webglDepthbuffer[J]===void 0)f.__webglDepthbuffer[J]=e.createRenderbuffer(),Tt(f.__webglDepthbuffer[J],_,!1);else{const K=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=f.__webglDepthbuffer[J];e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,ie)}}else if(_.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer),f.__webglDepthbuffer===void 0)f.__webglDepthbuffer=e.createRenderbuffer(),Tt(f.__webglDepthbuffer,_,!1);else{const K=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=f.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,ie)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ct(_,f,I){const J=i.get(_);f!==void 0&&$e(J.__webglFramebuffer,_,_.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&wt(_)}function ve(_){const f=_.texture,I=i.get(_),J=i.get(f);_.addEventListener("dispose",H),z(_);const K=_.textures,ie=_.isWebGLCubeRenderTarget===!0,se=K.length>1;if(se||(J.__webglTexture===void 0&&(J.__webglTexture=e.createTexture()),J.__version=f.version,o.memory.textures++),ie){I.__webglFramebuffer=[];for(let V=0;V<6;V++)if(f.mipmaps.length>0){I.__webglFramebuffer[V]=[];for(let W=0;W<f.mipmaps.length;W++)I.__webglFramebuffer[V][W]=e.createFramebuffer()}else I.__webglFramebuffer[V]=e.createFramebuffer()}else{if(f.mipmaps.length>0){I.__webglFramebuffer=[];for(let V=0;V<f.mipmaps.length;V++)I.__webglFramebuffer[V]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(se)for(let V=0,W=K.length;V<W;V++){const fe=i.get(K[V]);fe.__webglTexture===void 0&&(fe.__webglTexture=e.createTexture(),o.memory.textures++)}if(_.samples>0&&ee(_)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let V=0;V<K.length;V++){const W=K[V];I.__webglColorRenderbuffer[V]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[V]);const fe=a.convert(W.format,W.colorSpace),R=a.convert(W.type),q=M(W.internalFormat,fe,R,W.normalized,W.colorSpace,_.isXRRenderTarget===!0),G=Fe(_);e.renderbufferStorageMultisample(e.RENDERBUFFER,G,q,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+V,e.RENDERBUFFER,I.__webglColorRenderbuffer[V])}e.bindRenderbuffer(e.RENDERBUFFER,null),_.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),Tt(I.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ie){t.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),We(e.TEXTURE_CUBE_MAP,f);for(let V=0;V<6;V++)if(f.mipmaps.length>0)for(let W=0;W<f.mipmaps.length;W++)$e(I.__webglFramebuffer[V][W],_,f,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,W);else $e(I.__webglFramebuffer[V],_,f,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);L(f)?T(e.TEXTURE_CUBE_MAP):f.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,f.mipmaps.length-1),t.unbindTexture()}else if(se){for(let V=0,W=K.length;V<W;V++){const fe=K[V],R=i.get(fe);let q=e.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(q=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(q,R.__webglTexture),We(q,fe),$e(I.__webglFramebuffer,_,fe,e.COLOR_ATTACHMENT0+V,q,0),L(fe)&&T(q)}t.unbindTexture()}else{let V=e.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(V=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(V,J.__webglTexture),We(V,f),f.mipmaps.length>0)for(let W=0;W<f.mipmaps.length;W++)$e(I.__webglFramebuffer[W],_,f,e.COLOR_ATTACHMENT0,V,W);else $e(I.__webglFramebuffer,_,f,e.COLOR_ATTACHMENT0,V,0);L(f)?T(V):f.mipmaps.length>0&&e.texParameteri(V,e.TEXTURE_MAX_LEVEL,f.mipmaps.length-1),t.unbindTexture()}_.depthBuffer&&wt(_)}function b(_){const f=_.textures;for(let I=0,J=f.length;I<J;I++){const K=f[I];if(L(K)&&K.mipmapsAutoUpdate===!0){const ie=P(_),se=i.get(K).__webglTexture;t.bindTexture(ie,se),T(ie),t.unbindTexture()}}}const Qe=[];function Ue(_){if(_.samples>0){if(ee(_)===!1){const f=_.textures,I=_.width,J=_.height;let K=e.COLOR_BUFFER_BIT;const ie=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=i.get(_),V=f.length>1;if(V)for(let fe=0;fe<f.length;fe++)t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let fe=0;fe<f.length;fe++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),V){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);const R=i.get(f[fe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,R,0)}e.blitFramebuffer(0,0,I,J,0,0,I,J,K,e.NEAREST),p===!0&&(Qe.length=0,Qe.push(e.COLOR_ATTACHMENT0+fe),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Qe.push(ie),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),V)for(let fe=0;fe<f.length;fe++){t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);const R=i.get(f[fe]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,R,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&p){const f=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[f])}}}function Fe(_){return Math.min(r.maxSamples,_.samples)}function ee(_){const f=i.get(_);return _.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&f.__useRenderToTexture!==!1}function He(_){const f=o.render.frame;A.get(_)!==f&&(A.set(_,f),_.update())}function Re(_,f){const I=_.colorSpace,J=_.format,K=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||I!==Jr&&I!==En&&(st.getTransfer(I)===it?(J!==tn||K!==zt)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",I)),f}function we(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(h.width=_.naturalWidth||_.width,h.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(h.width=_.displayWidth,h.height=_.displayHeight):(h.width=_.width,h.height=_.height),h}this.allocateTextureUnit=Pe,this.resetTextureUnits=Q,this.getTextureUnits=j,this.setTextureUnits=ae,this.setTexture2D=ce,this.setTexture2DArray=ge,this.setTexture3D=Ae,this.setTextureCube=oe,this.rebindTextures=Ct,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=b,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=ee,this.dispose=$}function Yu(e,n){function t(i,r=En){let a;const o=st.getTransfer(r);if(i===zt)return e.UNSIGNED_BYTE;if(i===Br)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Gr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ds)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Us)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Is)return e.BYTE;if(i===ys)return e.SHORT;if(i===ti)return e.UNSIGNED_SHORT;if(i===zr)return e.INT;if(i===mn)return e.UNSIGNED_INT;if(i===en)return e.FLOAT;if(i===Zt)return e.HALF_FLOAT;if(i===Ns)return e.ALPHA;if(i===Os)return e.RGB;if(i===tn)return e.RGBA;if(i===Bn)return e.DEPTH_COMPONENT;if(i===fn)return e.DEPTH_STENCIL;if(i===Fs)return e.RED;if(i===Fr)return e.RED_INTEGER;if(i===Rn)return e.RG;if(i===Or)return e.RG_INTEGER;if(i===Nr)return e.RGBA_INTEGER;if(i===Si||i===xi||i===Ei||i===Mi)if(o===it)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Si)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xi)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ei)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mi)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Si)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xi)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ei)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mi)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===va||i===Sa||i===xa||i===Ea)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===va)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sa)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xa)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ea)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ma||i===Ta||i===Aa||i===Ra||i===ba||i===yi||i===wa)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ma||i===Ta)return o===it?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Aa)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ra)return a.COMPRESSED_R11_EAC;if(i===ba)return a.COMPRESSED_SIGNED_R11_EAC;if(i===yi)return a.COMPRESSED_RG11_EAC;if(i===wa)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ca||i===Pa||i===La||i===Da||i===Ua||i===Ia||i===ya||i===Na||i===Oa||i===Fa||i===Ba||i===Ga||i===Ha||i===Va)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ca)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pa)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===La)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Da)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ua)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ia)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ya)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Na)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oa)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fa)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ba)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ga)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ha)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Va)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ka||i===za||i===Wa)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===ka)return o===it?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===za)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wa)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xa||i===qa||i===Ni||i===Ya)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===Xa)return a.COMPRESSED_RED_RGTC1_EXT;if(i===qa)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ni)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ya)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Ku=`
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

}`;class $u{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new kr(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new $t({vertexShader:Ku,fragmentShader:Zu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qu extends ms{constructor(n,t){super();const i=this;let r=null,a=1,o=null,s="local-floor",p=1,h=null,A=null,g=null,x=null,m=null,E=null;const w=typeof XRWebGLBinding<"u",d=new $u,c={},S=t.getContextAttributes();let L=null,T=null;const P=[],M=[],l=new vt;let v=null,z=null;const U=new gi;U.viewport=new bt;const y=new gi;y.viewport=new bt;const H=[U,y],Z=new _s;let D=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ce=P[k];return ce===void 0&&(ce=new vi,P[k]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(k){let ce=P[k];return ce===void 0&&(ce=new vi,P[k]=ce),ce.getGripSpace()},this.getHand=function(k){let ce=P[k];return ce===void 0&&(ce=new vi,P[k]=ce),ce.getHandSpace()};function Y(k){const ce=M.indexOf(k.inputSource);if(ce===-1)return;const ge=P[ce];ge!==void 0&&(ge.update(k.inputSource,k.frame,h||o),ge.dispatchEvent({type:k.type,data:k.inputSource}))}function B(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",te);for(let k=0;k<P.length;k++){const ce=M[k];ce!==null&&(M[k]=null,P[k].disconnect(ce))}D=null,$=null,d.reset();for(const k in c)delete c[k];if(n.setRenderTarget(L),m=null,x=null,g=null,r=null,T=null,Pe.stop(),i.isPresenting=!1,n.setPixelRatio(v),n.setSize(l.width,l.height,!1),z!==null){const k=z.camera;k.fov=z.fov,k.zoom=z.zoom,k.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){a=k,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){s=k,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(k){h=k},this.getBaseLayer=function(){return x!==null?x:m},this.getBinding=function(){return g===null&&w&&(g=new XRWebGLBinding(r,t)),g},this.getFrame=function(){return E},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(L=n.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",B),r.addEventListener("inputsourceschange",te),S.xrCompatible!==!0&&await t.makeXRCompatible(),v=n.getPixelRatio(),n.getSize(l),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ae=null,oe=null;S.depth&&(oe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=S.stencil?fn:Bn,Ae=S.stencil?bn:mn);const Le={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:a};g=this.getBinding(),x=g.createProjectionLayer(Le),r.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),T=new Gt(x.textureWidth,x.textureHeight,{format:tn,type:zt,depthTexture:new hn(x.textureWidth,x.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:S.stencil,colorSpace:n.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const ge={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:m}),n.setPixelRatio(1),n.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new Gt(m.framebufferWidth,m.framebufferHeight,{format:tn,type:zt,colorSpace:n.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(p),h=null,o=await r.requestReferenceSpace(s),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function te(k){for(let ce=0;ce<k.removed.length;ce++){const ge=k.removed[ce],Ae=M.indexOf(ge);Ae>=0&&(M[Ae]=null,P[Ae].disconnect(ge))}for(let ce=0;ce<k.added.length;ce++){const ge=k.added[ce];let Ae=M.indexOf(ge);if(Ae===-1){for(let Le=0;Le<P.length;Le++)if(Le>=M.length){M.push(ge),Ae=Le;break}else if(M[Le]===null){M[Le]=ge,Ae=Le;break}if(Ae===-1)break}const oe=P[Ae];oe&&oe.connect(ge)}}function X(k,ce){ce===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ce.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let ce=k.near,ge=k.far;d.texture!==null&&(d.depthNear>0&&(ce=d.depthNear),d.depthFar>0&&(ge=d.depthFar)),Z.near=y.near=U.near=ce,Z.far=y.far=U.far=ge,(D!==Z.near||$!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),D=Z.near,$=Z.far),Z.layers.mask=k.layers.mask|6,U.layers.mask=Z.layers.mask&-5,y.layers.mask=Z.layers.mask&-3;const Ae=k.parent,oe=Z.cameras;X(Z,Ae);for(let Le=0;Le<oe.length;Le++)X(oe[Le],Ae);Z.projectionMatrix.copy(U.projectionMatrix),Z.projectionMatrixInverse.copy(U.projectionMatrixInverse),z===null&&k.isPerspectiveCamera&&(z={camera:k,fov:k.fov,zoom:k.zoom}),Q(k,Z,Ae)};function Q(k,ce,ge){ge===null?k.matrix.copy(ce.matrixWorld):(k.matrix.copy(ge.matrixWorld),k.matrix.invert(),k.matrix.multiply(ce.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ce.projectionMatrix),k.projectionMatrixInverse.copy(ce.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=gs*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(x===null&&m===null))return p},this.setFoveation=function(k){p=k,x!==null&&(x.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(Z)},this.getCameraTexture=function(k){return c[k]};let j=null;function ae(k,ce){if(A=ce.getViewerPose(h||o),E=ce,A!==null){const ge=A.views;m!==null&&(n.setRenderTargetFramebuffer(T,m.framebuffer),n.setRenderTarget(T));let Ae=!1;ge.length!==Z.cameras.length&&(Z.cameras.length=0,Ae=!0);for(let Me=0;Me<ge.length;Me++){const We=ge[Me];let Ne=null;if(m!==null)Ne=m.getViewport(We);else{const at=g.getViewSubImage(x,We);Ne=at.viewport,Me===0&&(n.setRenderTargetTextures(T,at.colorTexture,at.depthStencilTexture),n.setRenderTarget(T))}let De=H[Me];De===void 0&&(De=new gi,De.layers.enable(Me),De.viewport=new bt,H[Me]=De),De.matrix.fromArray(We.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(We.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Me===0&&(Z.matrix.copy(De.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Ae===!0&&Z.cameras.push(De)}const oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){g=i.getBinding();const Me=g.getDepthInformation(ge[0]);Me&&Me.isValid&&Me.texture&&d.init(Me,r.renderState)}if(oe&&oe.includes("camera-access")&&w){n.state.unbindTexture(),g=i.getBinding();for(let Me=0;Me<ge.length;Me++){const We=ge[Me].camera;if(We){let Ne=c[We];Ne||(Ne=new kr,c[We]=Ne);const De=g.getCameraImage(We);Ne.sourceTexture=De}}}}for(let ge=0;ge<P.length;ge++){const Ae=M[ge],oe=P[ge];Ae!==null&&oe!==void 0&&oe.update(Ae,ce,h||o)}j&&j(k,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),E=null}const Pe=new so;Pe.setAnimationLoop(ae),this.setAnimationLoop=function(k){j=k},this.dispose=function(){}}}const ju=new Dt,vo=new ze;vo.set(-1,0,0,0,1,0,0,0,1);function Ju(e,n){function t(d,c){d.matrixAutoUpdate===!0&&d.updateMatrix(),c.value.copy(d.matrix)}function i(d,c){c.color.getRGB(d.fogColor.value,Hr(e)),c.isFog?(d.fogNear.value=c.near,d.fogFar.value=c.far):c.isFogExp2&&(d.fogDensity.value=c.density)}function r(d,c,S,L,T){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?a(d,c):c.isMeshLambertMaterial?(a(d,c),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(a(d,c),g(d,c)):c.isMeshPhongMaterial?(a(d,c),A(d,c),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(a(d,c),x(d,c),c.isMeshPhysicalMaterial&&m(d,c,T)):c.isMeshMatcapMaterial?(a(d,c),E(d,c)):c.isMeshDepthMaterial?a(d,c):c.isMeshDistanceMaterial?(a(d,c),w(d,c)):c.isMeshNormalMaterial?a(d,c):c.isLineBasicMaterial?(o(d,c),c.isLineDashedMaterial&&s(d,c)):c.isPointsMaterial?p(d,c,S,L):c.isSpriteMaterial?h(d,c):c.isShadowMaterial?(d.color.value.copy(c.color),d.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function a(d,c){d.opacity.value=c.opacity,c.color&&d.diffuse.value.copy(c.color),c.emissive&&d.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.bumpMap&&(d.bumpMap.value=c.bumpMap,t(c.bumpMap,d.bumpMapTransform),d.bumpScale.value=c.bumpScale,c.side===Ut&&(d.bumpScale.value*=-1)),c.normalMap&&(d.normalMap.value=c.normalMap,t(c.normalMap,d.normalMapTransform),d.normalScale.value.copy(c.normalScale),c.side===Ut&&d.normalScale.value.negate()),c.displacementMap&&(d.displacementMap.value=c.displacementMap,t(c.displacementMap,d.displacementMapTransform),d.displacementScale.value=c.displacementScale,d.displacementBias.value=c.displacementBias),c.emissiveMap&&(d.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,d.emissiveMapTransform)),c.specularMap&&(d.specularMap.value=c.specularMap,t(c.specularMap,d.specularMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest);const S=n.get(c),L=S.envMap,T=S.envMapRotation;L&&(d.envMap.value=L,d.envMapRotation.value.setFromMatrix4(ju.makeRotationFromEuler(T)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(vo),d.reflectivity.value=c.reflectivity,d.ior.value=c.ior,d.refractionRatio.value=c.refractionRatio),c.lightMap&&(d.lightMap.value=c.lightMap,d.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,d.lightMapTransform)),c.aoMap&&(d.aoMap.value=c.aoMap,d.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,d.aoMapTransform))}function o(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform))}function s(d,c){d.dashSize.value=c.dashSize,d.totalSize.value=c.dashSize+c.gapSize,d.scale.value=c.scale}function p(d,c,S,L){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.size.value=c.size*S,d.scale.value=L*.5,c.map&&(d.map.value=c.map,t(c.map,d.uvTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function h(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.rotation.value=c.rotation,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function A(d,c){d.specular.value.copy(c.specular),d.shininess.value=Math.max(c.shininess,1e-4)}function g(d,c){c.gradientMap&&(d.gradientMap.value=c.gradientMap)}function x(d,c){d.metalness.value=c.metalness,c.metalnessMap&&(d.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,d.metalnessMapTransform)),d.roughness.value=c.roughness,c.roughnessMap&&(d.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,d.roughnessMapTransform)),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)}function m(d,c,S){d.ior.value=c.ior,c.diffuseRoughness>0&&(d.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),c.sheen>0&&(d.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),d.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(d.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,d.sheenColorMapTransform)),c.sheenRoughnessMap&&(d.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,d.sheenRoughnessMapTransform))),c.clearcoat>0&&(d.clearcoat.value=c.clearcoat,d.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(d.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,d.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(d.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Ut&&d.clearcoatNormalScale.value.negate())),c.dispersion>0&&(d.dispersion.value=c.dispersion),c.retroreflectivity>0&&(d.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(d.iridescence.value=c.iridescence,d.iridescenceIOR.value=c.iridescenceIOR,d.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(d.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,d.iridescenceMapTransform)),c.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),c.transmission>0&&(d.transmission.value=c.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),c.transmissionMap&&(d.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,d.transmissionMapTransform)),d.thickness.value=c.thickness,c.thicknessMap&&(d.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=c.attenuationDistance,d.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(d.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(d.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=c.specularIntensity,d.specularColor.value.copy(c.specularColor),c.specularColorMap&&(d.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,d.specularColorMapTransform)),c.specularIntensityMap&&(d.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,d.specularIntensityMapTransform))}function E(d,c){c.matcap&&(d.matcap.value=c.matcap)}function w(d,c){const S=n.get(c).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ep(e,n,t,i){let r={},a={};function o(S,L){const T=L.program;i.uniformBlockBinding(S,T,r[S.id])}function s(S,L){let T=r[S.id];T===void 0&&(E(S),T=p(S),r[S.id]=T,S.addEventListener("dispose",d));const P=L.program;i.updateUBOMapping(S,P);const M=n.render.frame;a[S.id]!==M&&(h(S),a[S.id]=M)}function p(S){const L=e.createBuffer(),T=S.__size,P=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,L),e.bufferData(e.UNIFORM_BUFFER,T,P),e.bindBuffer(e.UNIFORM_BUFFER,null),L}function h(S){const L=r[S.id],T=S.uniforms,P=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,L);for(let M=0,l=T.length;M<l;M++){const v=T[M];if(Array.isArray(v))for(let z=0,U=v.length;z<U;z++)A(v[z],M,z,P);else A(v,M,0,P)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function A(S,L,T,P){if(x(S,L,T,P)===!0){const M=S.__offset,l=S.value;if(Array.isArray(l)){let v=0;for(let z=0;z<l.length;z++){const U=l[z],y=w(U,!0);g(U,S.__data,v),v+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else g(l,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,M,S.__data)}}function g(S,L,T){typeof S=="number"||typeof S=="boolean"?L[T]=S:S.isMatrix3?(L[T]=S.elements[0],L[T+1]=S.elements[1],L[T+2]=S.elements[2],L[T+3]=0,L[T+4]=S.elements[3],L[T+5]=S.elements[4],L[T+6]=S.elements[5],L[T+7]=0,L[T+8]=S.elements[6],L[T+9]=S.elements[7],L[T+10]=S.elements[8],L[T+11]=0):ArrayBuffer.isView(S)?L.set(S.subarray(0,L.length-T),T):S.toArray(L,T)}function x(S,L,T,P){const M=S.value,l=L+"_"+T;if(Array.isArray(M)){P[l]===void 0&&(P[l]=[]);const v=P[l];let z=!1;for(let U=0;U<M.length;U++)m(M[U],v,U)===!0&&(z=!0);return z}return m(M,P,l)}function m(S,L,T){if(L[T]===void 0)return typeof S=="number"||typeof S=="boolean"?L[T]=S:ArrayBuffer.isView(S)?L[T]=S.slice():L[T]=S.clone(),!0;{const P=L[T];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return L[T]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(P.equals(S)===!1)return P.copy(S),!0}}return!1}function E(S){const L=S.uniforms;let T=0;const P=16;for(let l=0,v=L.length;l<v;l++){const z=Array.isArray(L[l])?L[l]:[L[l]];for(let U=0,y=z.length;U<y;U++){const H=z[U],Z=Array.isArray(H.value)?H.value:[H.value],D=Array.isArray(L[l])||Array.isArray(H.value);let $=T;for(let B=0,te=Z.length;B<te;B++){const X=Z[B],Q=w(X,D),j=T%P,ae=j%Q.boundary,Pe=j+ae;T+=ae,Pe!==0&&P-Pe<Q.storage&&(T+=P-Pe),B===0&&($=T),T+=Q.storage}const Y=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Y((T-$)/Float32Array.BYTES_PER_ELEMENT),H.__offset=$}}const M=T%P;return M>0&&(T+=P-M),S.__size=T,S.__cache={},this}function w(S,L){const T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=16,T.storage=48):S.isMatrix4?(T.boundary=16,T.storage=64):S.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",S),L===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function d(S){const L=S.target;L.removeEventListener("dispose",d),e.deleteBuffer(r[L.id]),delete r[L.id],delete a[L.id]}function c(){for(const S in r)e.deleteBuffer(r[S]);r={},a={}}return{bind:o,update:s,dispose:c}}const tp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vt=null;function np(){return Vt===null&&(Vt=new Ir(tp,16,16,Rn,Zt),Vt.name="DFG_LUT",Vt.minFilter=Ft,Vt.magFilter=Ft,Vt.wrapS=Di,Vt.wrapT=Di,Vt.generateMipmaps=!1,Vt.needsUpdate=!0),Vt}class ip{constructor(n={}){const{canvas:t=Fo(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:h=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1,outputBufferType:m=zt}=n;this.isWebGLRenderer=!0;let E;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=i.getContextAttributes().alpha}else E=o;const w=m,d=new Set([Nr,Or,Fr]),c=new Set([zt,mn,ti,bn,Br,Gr]),S=new Uint32Array(4),L=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]};let P=null,M=null;const l=[],v=[];let z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let y=!1,H=null,Z=null,D=null,$=null;this._outputColorSpace=Hn;let Y=0,B=0,te=null,X=-1,Q=null;const j=new bt,ae=new bt;let Pe=null;const k=new je(0);let ce=0,ge=t.width,Ae=t.height,oe=1,Le=null,et=null;const Me=new bt(0,0,ge,Ae),We=new bt(0,0,ge,Ae);let Ne=!1;const De=new Cr,at=new Go;let Ze=!1,ct=!1;const $e=new Dt,Tt=new ye,ft=new bt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function ve(){return te===null?oe:1}let b=i;function Qe(u,C){return t.getContext(u,C)}let Ue,Fe,ee,He,Re,we,_,f,I,J,K,ie,se,V,W,fe,R,q,G,de,re,le,be;try{const u={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:p,preserveDrawingBuffer:h,powerPreference:A,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bo}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",he,!1),b===null){const C="webgl2";if(b=Qe(C,u),b===null)throw Qe(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(u){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),rt("WebGLRenderer: "+u.message),u}function Be(){Ue=new od(b),Ue.init(),re=new Yu(b,Ue),Fe=new Zf(b,Ue,n,re),ee=new Xu(b,Ue),Fe.reversedDepthBuffer&&x&&ee.buffers.depth.setReversed(!0),Z=b.createFramebuffer(),D=b.createFramebuffer(),$=b.createFramebuffer(),He=new cd(b),Re=new Du,we=new qu(b,Ue,ee,Re,Fe,re,He),_=new rd(U),f=new fl(b),le=new Yf(b,f),I=new sd(b,f,He,le),J=new dd(b,I,f,le,He),q=new fd(b,Fe,we),W=new $f(Re),K=new Lu(U,_,Ue,Fe,le,W),ie=new Ju(U,Re),se=new Iu,V=new Gu(Ue),R=new qf(U,_,ee,J,E,p),fe=new Wu(U,J,Fe),be=new ep(b,He,Fe,ee),G=new Kf(b,Ue,He),de=new ld(b,Ue,He),He.programs=K.programs,U.capabilities=Fe,U.extensions=Ue,U.properties=Re,U.renderLists=se,U.shadowMap=fe,U.state=ee,U.info=He}w!==zt&&(z=new pd(w,t.width,t.height,s,r,a));const ne=new Qu(U,b);this.xr=ne,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const u=Ue.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){const u=Ue.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(u){u!==void 0&&(oe=u,this.setSize(ge,Ae,!1))},this.getSize=function(u){return u.set(ge,Ae)},this.setSize=function(u,C,F=!0){if(ne.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=u,Ae=C,t.width=Math.floor(u*oe),t.height=Math.floor(C*oe),F===!0&&(t.style.width=u+"px",t.style.height=C+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,u,C)},this.getDrawingBufferSize=function(u){return u.set(ge*oe,Ae*oe).floor()},this.setDrawingBufferSize=function(u,C,F){ge=u,Ae=C,oe=F,t.width=Math.floor(u*F),t.height=Math.floor(C*F),this.setViewport(0,0,u,C)},this.setEffects=function(u){if(w===zt){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(u){for(let C=0;C<u.length;C++)if(u[C].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(u||[])},this.getCurrentViewport=function(u){return u.copy(j)},this.getViewport=function(u){return u.copy(Me)},this.setViewport=function(u,C,F,N){u.isVector4?Me.set(u.x,u.y,u.z,u.w):Me.set(u,C,F,N),ee.viewport(j.copy(Me).multiplyScalar(ve()).round())},this.getScissor=function(u){return u.copy(We)},this.setScissor=function(u,C,F,N){u.isVector4?We.set(u.x,u.y,u.z,u.w):We.set(u,C,F,N),ee.scissor(ae.copy(We).multiplyScalar(ve()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(u){ee.setScissorTest(Ne=u)},this.setOpaqueSort=function(u){Le=u},this.setTransparentSort=function(u){et=u},this.getClearColor=function(u){return u.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(u=!0,C=!0,F=!0){let N=0;if(u){let O=!1;if(te!==null){const pe=te.texture.format;O=d.has(pe)}if(O){const pe=te.texture.type,Se=c.has(pe),ue=R.getClearColor(),_e=R.getClearAlpha(),Te=ue.r,Ie=ue.g,Ve=ue.b;Se?(S[0]=Te,S[1]=Ie,S[2]=Ve,S[3]=_e,b.clearBufferuiv(b.COLOR,0,S)):(L[0]=Te,L[1]=Ie,L[2]=Ve,L[3]=_e,b.clearBufferiv(b.COLOR,0,L))}else N|=b.COLOR_BUFFER_BIT}C&&(N|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),F&&(N|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&b.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(u){u.setRenderer(this),H=u},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),R.dispose(),se.dispose(),V.dispose(),we.dispose(),Re.dispose(),_.dispose(),J.dispose(),I.dispose(),le.dispose(),be.dispose(),K.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",ea),ne.removeEventListener("sessionend",ta),rn.stop()};function Ce(u){u.preventDefault(),fa("WebGLRenderer: Context Lost."),y=!0}function Oe(){fa("WebGLRenderer: Context Restored."),y=!1;const u=He.autoReset,C=fe.enabled,F=fe.autoUpdate,N=fe.needsUpdate,O=fe.type;Be(),He.autoReset=u,fe.enabled=C,fe.autoUpdate=F,fe.needsUpdate=N,fe.type=O}function he(u){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function Ye(u){const C=u.target;C.removeEventListener("dispose",Ye),mt(C)}function mt(u){Qt(u),Re.remove(u)}function Qt(u){const C=Re.get(u).programs;C!==void 0&&(C.forEach(function(F){K.releaseProgram(F)}),u.isShaderMaterial&&K.releaseShaderCache(u))}this.renderBufferDirect=function(u,C,F,N,O,pe){C===null&&(C=wt);const Se=O.isMesh&&O.matrixWorld.determinantAffine()<0,ue=Ao(u,C,F,N,O);ee.setMaterial(N,Se);let _e=F.index,Te=1;if(N.wireframe===!0){if(_e=I.getWireframeAttribute(F),_e===void 0)return;Te=2}const Ie=F.drawRange,Ve=F.attributes.position;let xe=Ie.start*Te,ke=(Ie.start+Ie.count)*Te;pe!==null&&(xe=Math.max(xe,pe.start*Te),ke=Math.min(ke,(pe.start+pe.count)*Te)),_e!==null?(xe=Math.max(xe,0),ke=Math.min(ke,_e.count)):Ve!=null&&(xe=Math.max(xe,0),ke=Math.min(ke,Ve.count));const dt=ke-xe;if(dt<0||dt===1/0)return;le.setup(O,N,ue,F,_e);let nt,tt=G;if(_e!==null&&(nt=f.get(_e),tt=de,tt.setIndex(nt)),O.isMesh)N.wireframe===!0?(ee.setLineWidth(N.wireframeLinewidth*ve()),tt.setMode(b.LINES)):tt.setMode(b.TRIANGLES);else if(O.isLine){let xt=N.linewidth;xt===void 0&&(xt=1),ee.setLineWidth(xt*ve()),O.isLineSegments?tt.setMode(b.LINES):O.isLineLoop?tt.setMode(b.LINE_LOOP):tt.setMode(b.LINE_STRIP)}else O.isPoints?tt.setMode(b.POINTS):O.isSprite&&tt.setMode(b.TRIANGLES);if(O.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))tt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const xt=O._multiDrawStarts,Ee=O._multiDrawCounts,At=O._multiDrawCount,qe=_e?f.get(_e).bytesPerElement:1,on=Re.get(N).currentProgram.getUniforms();for(let Et=0;Et<At;Et++)on.setValue(b,"_gl_DrawID",Et),tt.render(xt[Et]/qe,Ee[Et])}else if(O.isInstancedMesh)tt.renderInstances(xe,dt,O.count);else if(F.isInstancedBufferGeometry){const xt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Ee=Math.min(F.instanceCount,xt);tt.renderInstances(xe,dt,Ee)}else tt.render(xe,dt)};function Ji(u,C,F,N){H!==null&&u.isNodeMaterial&&H.setObject(N,u),Ze===!0&&W.setState(u,F,!1),u.transparent===!0&&u.side===Ot&&u.forceSinglePass===!1?(u.side=Ut,u.needsUpdate=!0,Pn(u,C,N),u.side=Fn,u.needsUpdate=!0,Pn(u,C,N),u.side=Ot):Pn(u,C,N)}this.compile=function(u,C,F=null){F===null&&(F=u),H!==null&&H.renderStart(u,C,F),M=V.get(F),M.init(C),v.push(M),F.traverseVisible(function(O){O.isLight&&O.layers.test(C.layers)&&(M.pushLight(O),O.castShadow&&M.pushShadow(O))}),u!==F&&u.traverseVisible(function(O){O.isLight&&O.layers.test(C.layers)&&(M.pushLight(O),O.castShadow&&M.pushShadow(O))}),M.setupLights(),H!==null&&H.updateLights(M.state.lightsArray),ct=this.localClippingEnabled,Ze=W.init(this.clippingPlanes,ct),Ze===!0&&W.setGlobalState(this.clippingPlanes,C),H!==null&&fe.render(M.state.shadowsArray,F,C);const N=new Set;return u.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const pe=O.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){const ue=pe[Se];Ji(ue,F,C,O),N.add(ue)}else Ji(pe,F,C,O),N.add(pe)}),M=v.pop(),H!==null&&H.renderEnd(),N},this.compileAsync=function(u,C,F=null){const N=this.compile(u,C,F);return new Promise(O=>{function pe(){if(N.forEach(function(Se){const _e=Re.get(Se).currentProgram;(_e===void 0||_e.isReady())&&N.delete(Se)}),N.size===0){O(u);return}setTimeout(pe,10)}Ue.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let hi=null;function Mo(u){hi&&hi(u)}function ea(){rn.stop()}function ta(){rn.start()}const rn=new so;rn.setAnimationLoop(Mo),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(u){hi=u,ne.setAnimationLoop(u),u===null?rn.stop():rn.start()},ne.addEventListener("sessionstart",ea),ne.addEventListener("sessionend",ta),this.render=function(u,C){if(C!==void 0&&C.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;H!==null&&H.renderStart(u,C);const F=ne.enabled===!0&&ne.isPresenting===!0,N=z!==null&&(te===null||F)&&z.begin(U,te);if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(C),C=ne.getCamera()),u.isScene===!0&&u.onBeforeRender(U,u,C,te),M=V.get(u,v.length),M.init(C),M.state.textureUnits=we.getTextureUnits(),v.push(M),$e.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?at.setFromArrayCamera(C):De.setFromProjectionMatrix($e,da,C.reversedDepth),ct=this.localClippingEnabled,Ze=W.init(this.clippingPlanes,ct),P=se.get(u,l.length),P.init(),l.push(P),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){const Se=U.xr.getDepthSensingMesh();Se!==null&&mi(Se,C,-1/0,U.sortObjects)}mi(u,C,0,U.sortObjects),P.finish(),H!==null&&H.updateLights(M.state.lightsArray),U.sortObjects===!0&&P.sort(Le,et),Ct=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Ct&&R.addToRenderList(P,u),this.info.autoReset===!0&&this.info.reset(),Ze===!0&&W.beginShadows();const O=M.state.shadowsArray;if(fe.render(O,u,C),Ze===!0&&W.endShadows(),(N&&z.hasRenderPass())===!1){const Se=P.opaque,ue=P.transmissive;if(M.setupLights(),C.isArrayCamera){const _e=C.cameras;if(ue.length>0)for(let Te=0,Ie=_e.length;Te<Ie;Te++){const Ve=_e[Te];ia(Se,ue,u,Ve)}Ct&&R.render(u);for(let Te=0,Ie=_e.length;Te<Ie;Te++){const Ve=_e[Te];na(P,u,Ve,Ve.viewport)}}else ue.length>0&&ia(Se,ue,u,C),Ct&&R.render(u),na(P,u,C)}te!==null&&B===0&&(we.updateMultisampleRenderTarget(te),we.updateRenderTargetMipmap(te)),N&&z.end(U),u.isScene===!0&&u.onAfterRender(U,u,C),le.resetDefaultState(),X=-1,Q=null,v.pop(),v.length>0?(M=v[v.length-1],we.setTextureUnits(M.state.textureUnits),Ze===!0&&W.setGlobalState(U.clippingPlanes,M.state.camera)):M=null,l.pop(),l.length>0?P=l[l.length-1]:P=null,H!==null&&H.renderEnd()};function mi(u,C,F,N){if(u.visible===!1)return;if(u.layers.test(C.layers)){if(u.isGroup)F=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(C);else if(u.isLight)M.pushLight(u),u.castShadow&&M.pushShadow(u);else if(u.isSprite){const Se=C.isArrayCamera?at:De;if(!u.frustumCulled||u.intersectsFrustum(Se)){N&&ft.setFromMatrixPosition(u.matrixWorld).applyMatrix4($e);const ue=J.update(u),_e=u.material;_e.visible&&P.push(u,ue,_e,F,ft.z,null,C)}}else if(u.isMesh||u.isLine||u.isPoints){const Se=C.isArrayCamera?at:De;if(!u.frustumCulled||u.intersectsFrustum(Se)){const ue=J.update(u),_e=u.material;if(N&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),ft.copy(u.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),ft.copy(ue.boundingSphere.center)),ft.applyMatrix4(u.matrixWorld).applyMatrix4($e)),Array.isArray(_e)){const Te=ue.groups;for(let Ie=0,Ve=Te.length;Ie<Ve;Ie++){const xe=Te[Ie],ke=_e[xe.materialIndex];ke&&ke.visible&&P.push(u,ue,ke,F,ft.z,xe,C)}}else _e.visible&&P.push(u,ue,_e,F,ft.z,null,C)}}}const pe=u.children;for(let Se=0,ue=pe.length;Se<ue;Se++)mi(pe[Se],C,F,N)}function na(u,C,F,N){const{opaque:O,transmissive:pe,transparent:Se}=u;M.setupLightsView(F),Ze===!0&&W.setGlobalState(U.clippingPlanes,F),N&&ee.viewport(j.copy(N)),O.length>0&&kn(O,C,F),pe.length>0&&kn(pe,C,F),Se.length>0&&kn(Se,C,F),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function ia(u,C,F,N){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[N.id]===void 0){const xe=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[N.id]=new Gt(1,1,{generateMipmaps:!0,type:xe?Zt:zt,minFilter:Jt,samples:Math.max(4,Fe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const pe=M.state.transmissionRenderTarget[N.id],Se=N.viewport||j;pe.setSize(Se.z*U.transmissionResolutionScale,Se.w*U.transmissionResolutionScale);const ue=U.getRenderTarget(),_e=U.getActiveCubeFace(),Te=U.getActiveMipmapLevel();U.setRenderTarget(pe),U.getClearColor(k),ce=U.getClearAlpha(),ce<1&&U.setClearColor(16777215,.5),U.clear(),Ct&&R.render(F);const Ie=U.toneMapping;U.toneMapping=qt;const Ve=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),M.setupLightsView(N),Ze===!0&&W.setGlobalState(U.clippingPlanes,N),kn(u,F,N),we.updateMultisampleRenderTarget(pe),we.updateRenderTargetMipmap(pe),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let ke=0,dt=C.length;ke<dt;ke++){const nt=C[ke],{object:tt,geometry:xt,material:Ee,group:At}=nt;if(Ee.side===Ot&&tt.layers.test(N.layers)){const qe=Ee.side;Ee.side=Ut,Ee.needsUpdate=!0,aa(tt,F,N,xt,Ee,At),Ee.side=qe,Ee.needsUpdate=!0,xe=!0}}xe===!0&&(we.updateMultisampleRenderTarget(pe),we.updateRenderTargetMipmap(pe))}U.setRenderTarget(ue,_e,Te),U.setClearColor(k,ce),Ve!==void 0&&(N.viewport=Ve),U.toneMapping=Ie}function kn(u,C,F){const N=C.isScene===!0?C.overrideMaterial:null;for(let O=0,pe=u.length;O<pe;O++){const Se=u[O],{object:ue,geometry:_e,group:Te}=Se;let Ie=Se.material;Ie.allowOverride===!0&&N!==null&&(Ie=N),ue.layers.test(F.layers)&&aa(ue,C,F,_e,Ie,Te)}}function aa(u,C,F,N,O,pe){H!==null&&O.isNodeMaterial&&H.setObject(u,O),u.onBeforeRender(U,C,F,N,O,pe),u.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),O.onBeforeRender(U,C,F,N,u,pe),O.transparent===!0&&O.side===Ot&&O.forceSinglePass===!1?(O.side=Ut,O.needsUpdate=!0,U.renderBufferDirect(F,C,N,O,u,pe),O.side=Fn,O.needsUpdate=!0,U.renderBufferDirect(F,C,N,O,u,pe),O.side=Ot):U.renderBufferDirect(F,C,N,O,u,pe),u.onAfterRender(U,C,F,N,O,pe)}function ra(u){let C=0;for(const F of u)F.texture!==null&&C++;return C}function Pn(u,C,F){C.isScene!==!0&&(C=wt);const N=Re.get(u),O=M.state.lights,pe=M.state.shadowsArray,Se=O.state.version,ue=K.getParameters(u,O.state,pe,C,F,M.state.lightProbeGridArray),_e=K.getProgramCacheKey(ue);let Te=N.programs;N.environment=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?C.environment:null,N.fog=C.fog;const Ie=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap;N.envMap=_.get(u.envMap||N.environment,Ie),N.envMapRotation=N.environment!==null&&u.envMap===null?C.environmentRotation:u.envMapRotation,Te===void 0&&(u.addEventListener("dispose",Ye),Te=new Map,N.programs=Te,N.programVariants=new Map);let Ve=Te.get(_e);if(Ve!==void 0){if(N.currentProgram===Ve&&N.lightsStateVersion===Se)return sa(u,ue),Ve}else ue.uniforms=K.getUniforms(u),H!==null&&u.isNodeMaterial&&H.build(u,F,ue),u.onBeforeCompile(ue,U),Ve=K.acquireProgram(ue,_e),Te.set(_e,Ve),N.uniforms=ue.uniforms;const xe=N.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(xe.clippingPlanes=W.uniform),sa(u,ue),N.needsLights=bo(u),N.lightsStateVersion=Se,N.needsLights&&(xe.ambientLightColor.value=O.state.ambient,xe.lightProbe.value=O.state.probe,xe.sunLights.value=O.state.sun,xe.sunLightShadows.value=O.state.sunShadow,xe.directionalLights.value=O.state.directional,xe.directionalLightShadows.value=O.state.directionalShadow,xe.spotLights.value=O.state.spot,xe.spotLightShadows.value=O.state.spotShadow,xe.rectAreaLights.value=O.state.rectArea,xe.ltc_1.value=O.state.rectAreaLTC1,xe.ltc_2.value=O.state.rectAreaLTC2,xe.pointLights.value=O.state.point,xe.pointLightShadows.value=O.state.pointShadow,xe.hemisphereLights.value=O.state.hemi,xe.sunShadowMatrix.value=O.state.sunShadowMatrix,xe.sunShadowCascade.value=O.state.sunShadowCascade,xe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,xe.spotLightMatrix.value=O.state.spotLightMatrix,xe.spotLightMap.value=O.state.spotLightMap,xe.pointShadowMatrix.value=O.state.pointShadowMatrix),N.numLightProbeGrids=ra(M.state.lightProbeGridArray),N.currentProgram=Ve,N.uniformsList=null,Ve}function To(u,C,F,N,O){const pe=Re.get(u),Se=pe.currentProgram.id+","+N+","+O;let ue=pe.programVariants.get(Se);return ue===void 0?(ue=Pn(u,C,F),pe.programVariants.set(Se,ue)):(pe.currentProgram=ue,pe.uniformsList=null,pe.outputColorSpace=N,pe.toneMapping=O),ue}function oa(u){if(u.uniformsList===null){const C=u.currentProgram.getUniforms();u.uniformsList=ei.seqWithValue(C.seq,u.uniforms)}return u.uniformsList}function sa(u,C){const F=Re.get(u);F.outputColorSpace=C.outputColorSpace,F.batching=C.batching,F.batchingColor=C.batchingColor,F.instancing=C.instancing,F.instancingColor=C.instancingColor,F.instancingMorph=C.instancingMorph,F.skinning=C.skinning,F.morphTargets=C.morphTargets,F.morphNormals=C.morphNormals,F.morphColors=C.morphColors,F.morphTargetsCount=C.morphTargetsCount,F.numClippingPlanes=C.numClippingPlanes,F.numIntersection=C.numClipIntersection,F.vertexAlphas=C.vertexAlphas,F.vertexTangents=C.vertexTangents,F.toneMapping=C.toneMapping}function Ao(u,C,F,N,O){C.isScene!==!0&&(C=wt),we.resetTextureUnits();const pe=C.fog,Se=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?C.environment:null,ue=te===null?U.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:st.workingColorSpace,_e=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,Te=_.get(N.envMap||Se,_e),Ie=N.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ve=!!F.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),xe=!!F.morphAttributes.position,ke=!!F.morphAttributes.normal,dt=!!F.morphAttributes.color;let nt=qt;N.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(nt=U.toneMapping);const tt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,xt=tt!==void 0?tt.length:0,Ee=Re.get(N),At=M.state.lights;if(Ze===!0&&(ct===!0||u!==Q)){const ot=u===Q&&N.id===X;W.setState(N,u,ot)}let qe=!1,on=!1;N.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==At.state.version||O.isBatchedMesh&&Ee.batching===!1||!O.isBatchedMesh&&Ee.batching===!0||O.isBatchedMesh&&Ee.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Ee.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Ee.instancing===!1||!O.isInstancedMesh&&Ee.instancing===!0||O.isSkinnedMesh&&Ee.skinning===!1||!O.isSkinnedMesh&&Ee.skinning===!0||O.isInstancedMesh&&Ee.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ee.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ee.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ee.instancingMorph===!1&&O.morphTexture!==null||Ee.envMap!==Te||N.fog===!0&&Ee.fog!==pe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==W.numPlanes||Ee.numIntersection!==W.numIntersection)||Ee.vertexAlphas!==Ie||Ee.vertexTangents!==Ve||Ee.morphTargets!==xe||Ee.morphNormals!==ke||Ee.morphColors!==dt||Ee.morphTargetsCount!==xt||Ee.numLightProbeGrids!==ra(M.state.lightProbeGridArray)?qe=!0:(Ee.outputColorSpace!==ue||Ee.toneMapping!==nt)&&(on=!0):(qe=!0,Ee.__version=N.version);let Et=Ee.currentProgram;(qe===!0||on===!0)&&(Et=on===!0?To(N,C,O,ue,nt):Pn(N,C,O),H&&N.isNodeMaterial&&H.onUpdateProgram(N,Et,Ee));let zn=!1,jt=!1,sn=!1;const Xe=Et.getUniforms(),St=Ee.uniforms;if(ee.useProgram(Et.program)&&(zn=!0,jt=!0,sn=!0),N.id!==X&&(X=N.id,jt=!0),zn||Q!==u){ee.buffers.depth.getReversed()&&u.reversedDepth!==!0&&(u._reversedDepth=!0,u.updateProjectionMatrix()),Xe.setValue(b,"projectionMatrix",u.projectionMatrix),Xe.setValue(b,"viewMatrix",u.matrixWorldInverse);const _t=Xe.map.cameraPosition;_t!==void 0&&_t.setValue(b,Tt.setFromMatrixPosition(u.matrixWorld)),Fe.logarithmicDepthBuffer&&Xe.setValue(b,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&Xe.setValue(b,"isOrthographic",u.isOrthographicCamera===!0),Q!==u&&(Q=u,jt=!0,sn=!0)}if(Ee.needsLights&&(At.state.sunShadowMap.length>0&&Xe.setValue(b,"sunShadowMap",At.state.sunShadowMap,we),At.state.directionalShadowMap.length>0&&Xe.setValue(b,"directionalShadowMap",At.state.directionalShadowMap,we),At.state.spotShadowMap.length>0&&Xe.setValue(b,"spotShadowMap",At.state.spotShadowMap,we),At.state.pointShadowMap.length>0&&Xe.setValue(b,"pointShadowMap",At.state.pointShadowMap,we)),O.isSkinnedMesh){Xe.setOptional(b,O,"bindMatrix"),Xe.setOptional(b,O,"bindMatrixInverse");const ot=O.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),Xe.setValue(b,"boneTexture",ot.boneTexture,we))}O.isBatchedMesh&&(Xe.setOptional(b,O,"batchingTexture"),Xe.setValue(b,"batchingTexture",O._matricesTexture,we),Xe.setOptional(b,O,"batchingIdTexture"),Xe.setValue(b,"batchingIdTexture",O._indirectTexture,we),Xe.setOptional(b,O,"batchingColorTexture"),O._colorsTexture!==null&&Xe.setValue(b,"batchingColorTexture",O._colorsTexture,we));const Ht=F.morphAttributes;if((Ht.position!==void 0||Ht.normal!==void 0||Ht.color!==void 0)&&q.update(O,F,Et),(jt||Ee.receiveShadow!==O.receiveShadow)&&(Ee.receiveShadow=O.receiveShadow,Xe.setValue(b,"receiveShadow",O.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&C.environment!==null&&(St.envMapIntensity.value=C.environmentIntensity),St.dfgLUT!==void 0&&(St.dfgLUT.value=np()),jt){if(Xe.setValue(b,"toneMappingExposure",U.toneMappingExposure),Ee.needsLights&&Ro(St,sn),pe&&N.fog===!0&&ie.refreshFogUniforms(St,pe),ie.refreshMaterialUniforms(St,N,oe,Ae,M.state.transmissionRenderTarget[u.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const ot=T;let _t=0;for(const Wt of M.state.lightProbeGridArray)Wt.texture!==null&&(ot.textures[_t]=Wt.texture,ot.min[_t]=Wt.boundingBox.min,ot.max[_t]=Wt.boundingBox.max,ot.resolution[_t]=Wt.resolution,_t++);for(const Wt in ot)ot[Wt].length=_t;St.probesSH.value=ot.textures,St.probesMin.value=ot.min,St.probesMax.value=ot.max,St.probesResolution.value=ot.resolution}ei.upload(b,oa(Ee),St,we)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(ei.upload(b,oa(Ee),St,we),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&Xe.setValue(b,"center",O.center),Xe.setValue(b,"modelViewMatrix",O.modelViewMatrix),Xe.setValue(b,"normalMatrix",O.normalMatrix),Xe.setValue(b,"modelMatrix",O.matrixWorld),N.uniformsGroups!==void 0){const ot=N.uniformsGroups;for(let _t=0,Wt=ot.length;_t<Wt;_t++){const ca=ot[_t];be.update(ca,Et),be.bind(ca,Et)}}return Et}function Ro(u,C){u.ambientLightColor.needsUpdate=C,u.lightProbe.needsUpdate=C,u.sunLights.needsUpdate=C,u.sunLightShadows.needsUpdate=C,u.directionalLights.needsUpdate=C,u.directionalLightShadows.needsUpdate=C,u.pointLights.needsUpdate=C,u.pointLightShadows.needsUpdate=C,u.spotLights.needsUpdate=C,u.spotLightShadows.needsUpdate=C,u.rectAreaLights.needsUpdate=C,u.hemisphereLights.needsUpdate=C}function bo(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(u,C,F){const N=Re.get(u);N.__autoAllocateDepthBuffer=u.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),Re.get(u.texture).__webglTexture=C,Re.get(u.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:F,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(u,C){const F=Re.get(u);F.__webglFramebuffer=C,F.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(u,C=0,F=0){te=u,Y=C,B=F;let N=null,O=!1,pe=!1;if(u){const ue=Re.get(u);if(ue.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(b.FRAMEBUFFER,ue.__webglFramebuffer),j.copy(u.viewport),ae.copy(u.scissor),Pe=u.scissorTest,ee.viewport(j),ee.scissor(ae),ee.setScissorTest(Pe),X=-1;return}else if(ue.__webglFramebuffer===void 0)we.setupRenderTarget(u);else if(ue.__hasExternalTextures)we.rebindTextures(u,Re.get(u.texture).__webglTexture,Re.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){const Ie=u.depthTexture;if(ue.__boundDepthTexture!==Ie){if(Ie!==null&&Re.has(Ie)&&(u.width!==Ie.image.width||u.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(u)}}const _e=u.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(pe=!0);const Te=Re.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(Te[C])?N=Te[C][F]:N=Te[C],O=!0):u.samples>0&&we.useMultisampledRTT(u)===!1?N=Re.get(u).__webglMultisampledFramebuffer:Array.isArray(Te)?N=Te[F]:N=Te,j.copy(u.viewport),ae.copy(u.scissor),Pe=u.scissorTest}else j.copy(Me).multiplyScalar(oe).floor(),ae.copy(We).multiplyScalar(oe).floor(),Pe=Ne;if(F!==0&&(N=Z),ee.bindFramebuffer(b.FRAMEBUFFER,N)&&ee.drawBuffers(u,N),ee.viewport(j),ee.scissor(ae),ee.setScissorTest(Pe),O){const ue=Re.get(u.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+C,ue.__webglTexture,F)}else if(pe){const ue=C;for(let _e=0;_e<u.textures.length;_e++){const Te=Re.get(u.textures[_e]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+_e,Te.__webglTexture,F,ue)}}else if(u!==null&&F!==0){const ue=Re.get(u.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,ue.__webglTexture,F)}X=-1};function la(u){const C=Re.get(u);return(C.__readFormat!==u.format||C.__readType!==u.type)&&(C.__readFormat=u.format,C.__readType=u.type,C.__formatReadable=Fe.textureFormatReadable(u.format),C.__typeReadable=Fe.textureTypeReadable(u.type)),C}this.readRenderTargetPixels=function(u,C,F,N,O,pe,Se,ue=0){if(!(u&&u.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Re.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se],Array.isArray(_e)&&(_e=_e[0])),_e){ee.bindFramebuffer(b.FRAMEBUFFER,_e);try{const Te=u.textures[ue],Ie=Te.format,Ve=Te.type;u.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+ue);const xe=la(Te);if(xe.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=u.width-N&&F>=0&&F<=u.height-O&&b.readPixels(C,F,N,O,re.convert(Ie),re.convert(Ve),pe)}finally{const Te=te!==null?Re.get(te).__webglFramebuffer:null;ee.bindFramebuffer(b.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(u,C,F,N,O,pe,Se,ue=0){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Re.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se],Array.isArray(_e)&&(_e=_e[0])),_e)if(C>=0&&C<=u.width-N&&F>=0&&F<=u.height-O){ee.bindFramebuffer(b.FRAMEBUFFER,_e);const Te=u.textures[ue],Ie=Te.format,Ve=Te.type;u.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+ue);const xe=la(Te);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,ke),b.bufferData(b.PIXEL_PACK_BUFFER,pe.byteLength,b.STREAM_READ),b.readPixels(C,F,N,O,re.convert(Ie),re.convert(Ve),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null);const dt=te!==null?Re.get(te).__webglFramebuffer:null;ee.bindFramebuffer(b.FRAMEBUFFER,dt);const nt=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Ho(b,nt,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,ke),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,pe),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(ke),b.deleteSync(nt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(u,C=null,F=0){const N=Math.pow(2,-F),O=Math.floor(u.image.width*N),pe=Math.floor(u.image.height*N),Se=C!==null?C.x:0,ue=C!==null?C.y:0;we.setTexture2D(u,0),b.copyTexSubImage2D(b.TEXTURE_2D,F,0,0,Se,ue,O,pe),ee.unbindTexture()},this.copyTextureToTexture=function(u,C,F=null,N=null,O=0,pe=0){let Se,ue,_e,Te,Ie,Ve,xe,ke,dt;const nt=u.isCompressedTexture?u.mipmaps[pe]:u.image;if(F!==null)Se=F.max.x-F.min.x,ue=F.max.y-F.min.y,_e=F.isBox3?F.max.z-F.min.z:1,Te=F.min.x,Ie=F.min.y,Ve=F.isBox3?F.min.z:0;else{const Xe=Math.pow(2,-O);Se=Math.floor(nt.width*Xe),ue=Math.floor(nt.height*Xe),u.isDataArrayTexture?_e=nt.depth:u.isData3DTexture?_e=Math.floor(nt.depth*Xe):_e=1,Te=0,Ie=0,Ve=0}N!==null?(xe=N.x,ke=N.y,dt=N.z):(xe=0,ke=0,dt=0);const tt=re.convert(C.format),xt=re.convert(C.type);let Ee;C.isData3DTexture?(we.setTexture3D(C,0),Ee=b.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(we.setTexture2DArray(C,0),Ee=b.TEXTURE_2D_ARRAY):(we.setTexture2D(C,0),Ee=b.TEXTURE_2D),ee.activeTexture(b.TEXTURE0),ee.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,C.flipY),ee.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),ee.pixelStorei(b.UNPACK_ALIGNMENT,C.unpackAlignment);const At=ee.getParameter(b.UNPACK_ROW_LENGTH),qe=ee.getParameter(b.UNPACK_IMAGE_HEIGHT),on=ee.getParameter(b.UNPACK_SKIP_PIXELS),Et=ee.getParameter(b.UNPACK_SKIP_ROWS),zn=ee.getParameter(b.UNPACK_SKIP_IMAGES);ee.pixelStorei(b.UNPACK_ROW_LENGTH,nt.width),ee.pixelStorei(b.UNPACK_IMAGE_HEIGHT,nt.height),ee.pixelStorei(b.UNPACK_SKIP_PIXELS,Te),ee.pixelStorei(b.UNPACK_SKIP_ROWS,Ie),ee.pixelStorei(b.UNPACK_SKIP_IMAGES,Ve);const jt=u.isDataArrayTexture||u.isData3DTexture,sn=C.isDataArrayTexture||C.isData3DTexture;if(u.isDepthTexture){const Xe=Re.get(u),St=Re.get(C),Ht=Re.get(Xe.__renderTarget),ot=Re.get(St.__renderTarget);ee.bindFramebuffer(b.READ_FRAMEBUFFER,Ht.__webglFramebuffer),ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let _t=0;_t<_e;_t++)jt&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Re.get(u).__webglTexture,O,Ve+_t),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Re.get(C).__webglTexture,pe,dt+_t)),b.blitFramebuffer(Te,Ie,Te+Se,Ie+ue,xe,ke,xe+Se,ke+ue,b.DEPTH_BUFFER_BIT,b.NEAREST);ee.bindFramebuffer(b.READ_FRAMEBUFFER,null),ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(O!==0||u.isRenderTargetTexture||Re.has(u)){const Xe=Re.get(u),St=Re.get(C);ee.bindFramebuffer(b.READ_FRAMEBUFFER,D),ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,$);for(let Ht=0;Ht<_e;Ht++)jt?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Xe.__webglTexture,O,Ve+Ht):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Xe.__webglTexture,O),sn?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,St.__webglTexture,pe,dt+Ht):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,St.__webglTexture,pe),O!==0?b.blitFramebuffer(Te,Ie,Te+Se,Ie+ue,xe,ke,xe+Se,ke+ue,b.COLOR_BUFFER_BIT,b.NEAREST):sn?b.copyTexSubImage3D(Ee,pe,xe,ke,dt+Ht,Te,Ie,Se,ue):b.copyTexSubImage2D(Ee,pe,xe,ke,Te,Ie,Se,ue);ee.bindFramebuffer(b.READ_FRAMEBUFFER,null),ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else sn?u.isDataTexture||u.isData3DTexture?b.texSubImage3D(Ee,pe,xe,ke,dt,Se,ue,_e,tt,xt,nt.data):C.isCompressedArrayTexture?b.compressedTexSubImage3D(Ee,pe,xe,ke,dt,Se,ue,_e,tt,nt.data):b.texSubImage3D(Ee,pe,xe,ke,dt,Se,ue,_e,tt,xt,nt):u.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,pe,xe,ke,Se,ue,tt,xt,nt.data):u.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,pe,xe,ke,nt.width,nt.height,tt,nt.data):b.texSubImage2D(b.TEXTURE_2D,pe,xe,ke,Se,ue,tt,xt,nt);ee.pixelStorei(b.UNPACK_ROW_LENGTH,At),ee.pixelStorei(b.UNPACK_IMAGE_HEIGHT,qe),ee.pixelStorei(b.UNPACK_SKIP_PIXELS,on),ee.pixelStorei(b.UNPACK_SKIP_ROWS,Et),ee.pixelStorei(b.UNPACK_SKIP_IMAGES,zn),pe===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&b.generateMipmap(Ee),ee.unbindTexture()},this.initRenderTarget=function(u){Re.get(u).__webglFramebuffer===void 0&&we.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?we.setTextureCube(u,0):u.isData3DTexture?we.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?we.setTexture2DArray(u,0):we.setTexture2D(u,0),ee.unbindTexture()},this.resetState=function(){Y=0,B=0,te=null,ee.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return da}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(n),t.unpackColorSpace=st._getUnpackColorSpace()}}function ap(e){return Mt.jsx("div",{role:"group","data-slot":"button-group",...e})}function rp(){return Mt.jsx(cl,{"data-slot":"button-group-separator",orientation:"vertical",decorative:!0})}const ri=2*Math.PI,Tn=8.76;function ui(e){const n=document.createElement("canvas");n.width=n.height=e;const t=n.getContext("2d"),i=new Xi(n);return i.colorSpace=Hn,i.anisotropy=4,{ctx:t,map:i}}function op(e){const{ctx:n,map:t}=ui(128);n.fillStyle="#c4caae",n.fillRect(0,0,128,128);for(let i=0;i<1260;i++){const r=.98+e()*4.2;n.fillStyle=["#546143a8","#708550aa","#dfe7adb6","#ffffe0cc"][i%4],n.beginPath(),n.ellipse(128*e(),128*e(),r,r*.61,ri*e(),0,ri),n.fill()}return t}function sp(e){const{ctx:n,map:t}=ui(256);n.fillStyle="#dfc9bc",n.fillRect(0,0,256,256);for(let r=0;r<16;r++)for(let a=-(r%2)*16;a<256;a+=32){const o=238+Math.floor(18*e());n.fillStyle=`rgb(${o},${o-2},${o-4})`,n.fillRect(a,16*r,31,15)}const i=n.createLinearGradient(0,0,0,256);return i.addColorStop(0,"#702c134a"),i.addColorStop(.16,"#66331600"),i.addColorStop(.8,"#78421600"),i.addColorStop(1,"#55320f3b"),n.fillStyle=i,n.fillRect(0,0,256,256),t}function xr(e){const{ctx:n,map:t}=ui(256);t.wrapS=t.wrapT=zi;for(let i=0;i<256;i+=16){const r=n.createLinearGradient(i,0,i+16,0);r.addColorStop(0,"#7e281b"),r.addColorStop(.17,"#b4492e"),r.addColorStop(.45,"#f68959"),r.addColorStop(.8,"#da5933"),r.addColorStop(1,"#942f1c");for(let a=0;a<256;a+=32)n.fillStyle=r,n.fillRect(i,a,16,32),n.fillStyle=`rgba(74, 16, 2, ${e()*.32})`,n.fillRect(i,a,16,32),n.fillStyle="#64110099",n.fillRect(i,a+30,16,2)}return t}function lp(e,n){const{ctx:i,map:r}=ui(1024);i.translate(1024/2,1024/2),i.scale(1024/Tn,1024/Tn),i.lineCap="round";function a(p,h,A,g,x){i.fillStyle=x,i.beginPath(),i.ellipse(p,h,A,g,0,0,ri),i.fill()}function o(p,h,A,g,x,m="#e4ceab"){i.strokeStyle=m,i.lineWidth=x,i.beginPath(),i.moveTo(p,h),i.lineTo(A,g),i.stroke()}i.fillStyle="#829948",i.fillRect(-4.38,-4.38,Tn,Tn);for(let p=0;p<2200;p++){const h=.025+.23*n();a(9*n()-4.5,9*n()-4.5,h,h,p%2?"#30391916":"#ecd96a14")}i.fillStyle="#dfc7a3",i.fillRect(-3.45,-3.63,6.9,4.36);for(let p=-20;p<=4;p++)o(-3.45,p*.18,3.45,p*.18,.009,"#76503b42");for(let p=-19;p<=19;p++)o(p*.18,-3.63,p*.18,.73,.009,"#76503b42");o(-4.38,.86,4.38,.86,.31),o(-4.38,-3.89,4.38,-3.89,.16);for(let p=0;p<8;p++){const h=p*.035;o(-3.305,.506,3.305,.506,.337+h,"#401e0c16"),o(1.718,-1.018,2.544,-1.018,1.13+h,"#3e230e1c"),o(-3.17,-2.74,3.17,-2.74,.797+h,"#4729141a");for(const A of[-1,1])o(A*2.903,-2.75,A*2.903,.341,.859+h,"#30170719"),o(A*.656,-1.6,A*.656,-2.77,.378+h,"#391c0f1c")}for(const p of[-1,1]){o(p*3.69,-4.38,p*3.69,4.38,.16),o(p*2.13,0,p*2.13,4.38,.13),o(0,2.42,p*4.38,2.42,.13),o(p*1.4,3,p*3.72,4.38,.13),o(p*3.83,1.1,p*2.7,3.56,.11),o(p*2.1,2.5,p*4.38,3.92,.1);for(const h of[-.96,-.06])a(p*.98,h,.36,.34,"#aa8c64"),a(p*.98,h,.3,.28,"#779145");a(p*2.86,2.43,.55,.55,"#e8d4b5")}o(0,3.35,0,4.38,.8),o(0,3.35,0,4.38,.51,"#756859"),o(0,3.35,0,4.38,.095,"#bfd276");for(const[p,h]of[[.33,"#e3cda5"],[.225,"#f7e1c0"],[.195,"#796c5d"],[.06,"#f4dbb1"],[0,"#99b74d"]])a(0,2.45,1.49+p,1.14+p,h);i.save(),i.clip();for(let p=-7;p<8;p++)o(-2,p*.32+1.27,2,p*.32+3.63,.16,"#476d3026");i.restore(),o(0,.44,0,3.6,.17),o(-1.55,2.45,1.55,2.45,.095),a(0,2.45,.68,.52,"#ecd2a2"),a(0,2.45,.59,.44,"#566426"),a(0,2.45,.54,.4,"#b11e25"),i.fillStyle="#fff1d4",i.font="bold .8px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText("S",0,2.485);for(let p=0;p<120;p++){const h=ri*p/120;a(.56*Math.sin(h),2.45+.42*Math.cos(h),.018,.018,p%2?"#ffdf71":"#fff1d6")}for(const[p,h,A]of e){const g=i.createRadialGradient(p,h,0,p,h,A);g.addColorStop(0,"#18230795"),g.addColorStop(.48,"#23331249"),g.addColorStop(1,"#23331200"),i.fillStyle=g,i.fillRect(p-A,h-A,A*2,A*2)}const s=i.getImageData(0,0,1024,1024);for(let p=0;p<s.data.length;p+=4){const h=32*(n()-.5);s.data[p]+=h,s.data[p+1]+=h,s.data[p+2]+=h}return i.putImageData(s,0,0),r}function cp(){const e=new eo;return e.moveTo(-.5,0),e.lineTo(-.5,.55),e.lineTo(.5,.55),e.lineTo(.5,0),e.absarc(0,0,.416,0,Math.PI,!1),e.closePath(),new to(e,{depth:1,bevelEnabled:!1,curveSegments:6}).translate(0,0,-.5)}function fp(){const e=new eo;return e.moveTo(-.5,0),e.lineTo(0,1),e.lineTo(.5,0),e.closePath(),new to(e,{depth:1,bevelEnabled:!1}).translate(0,0,-.5)}function dp(){const e=new js(1,1),n=e.getAttribute("position");for(let t=0;t<n.count;t++){const i=n.getX(t),r=n.getY(t),a=n.getZ(t),o=1+.181*Math.sin(19*i+23*r+33*a);n.setXYZ(t,i*o,r*o,a*o)}return e.computeVertexNormals(),e}function up(){const e=[],n=[];for(let i=0;i<=9;i++){const r=i/9,a=.14*Math.sin(r*Math.PI),o=1.38*r-1.78*r*r;e.push(-a,o-a*.43,r,0,o,r,a,o-a*.43,r);const s=3*i;i&&n.push(s-3,s,s+1,s+1,s-2,s-3,s-2,s+1,s+2,s+2,s-1,s-2)}const t=new gn;return t.setAttribute("position",new _n(e,3)),t.setIndex(n),t.computeVertexNormals(),t}class pp{constructor(){ut(this,"block",new Bt);ut(this,"ashlar",new Bt);ut(this,"drum",new $a(1,1,1,24));ut(this,"trunk",new $a(.7,1,1,7));ut(this,"cone",new Qs(1,1,12));ut(this,"globe",new Oi(1,12,8));ut(this,"dome",new Oi(1,32,16,0,Math.PI*2,0,Math.PI/2));ut(this,"arch",cp());ut(this,"triangle",fp());ut(this,"leaves",dp());ut(this,"frond",up());ut(this,"shade",[]);ut(this,"batches",new Map);ut(this,"coordinates",new Dt);ut(this,"roofPositions",[]);ut(this,"roofUVs",[]);ut(this,"seed",1891);ut(this,"random",()=>(this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296))}at(n,t,i,r){const a=this.coordinates;this.coordinates=new Dt().makeRotationY(i).setPosition(n,0,t).premultiply(a),r(),this.coordinates=a}place(n,t,i,r,a,o,s,p,h=0){const A=new Dt().makeRotationY(h).scale(new ye(o,s,p));A.setPosition(i,r,a).premultiply(this.coordinates),this.batches.has(n)||this.batches.set(n,[]),this.batches.get(n).push({matrix:A,color:t})}box(n,t,i,r,a,o,s){const p=o>.32&&Math.max(a,s)>.22;this.place(p?this.ashlar:this.block,n,t,i+o/2,r,a,o,s)}column(n,t,i,r,a,o){this.place(this.drum,n,t,i+o/2,r,a,o,a)}roof(n,t,i,r,a,o,s=!0){const p=r/2-(s?Math.min(r,o)*.5:0),h=(c,S)=>new ye(n+c,t,i+S),A=h(-r/2,o/2),g=h(r/2,o/2),x=h(r/2,-o/2),m=h(-r/2,-o/2),E=new ye(n-p,t+a,i),w=new ye(n+p,t+a,i),d=(c,S,L,T)=>{const P=S.clone().sub(c).normalize(),M=L.clone().sub(c).projectOnPlane(P).normalize();for(const l of T?[c,S,L,L,T,c]:[c,S,L]){const v=l.clone().sub(c);this.roofUVs.push(v.dot(P)/.48,v.dot(M)/.46),this.roofPositions.push(...l.clone().applyMatrix4(this.coordinates).toArray())}};d(A,g,w,p?E:void 0),d(x,m,E,p?w:void 0),s&&(d(g,x,w),d(m,A,E)),this.box(7617577,n,t-.029,i,r,.03,o),p&&this.box(14052167,n,t+a-.01,i,2*p+.02,.025,.032)}finish(){const n=new Yt,t=new Xt,i=new Xt({map:sp(this.random)}),r=new Xt({map:op(this.random)}),a=new Xt({side:Ot}),o=xr(this.random);o.repeat.set(5,2);const s=new Xt({map:o});for(const[g,x]of this.batches){let m=t;g===this.frond&&(m=a),g===this.leaves&&(m=r),g===this.dome&&(m=s),(g===this.ashlar||g===this.arch||g===this.triangle)&&(m=i);const E=new qi(g,m,x.length);x.forEach(({matrix:w,color:d},c)=>{E.setMatrixAt(c,w),E.setColorAt(c,new je(d))}),E.castShadow=E.receiveShadow=!0,n.add(E)}const p=new gn;p.setAttribute("position",new _n(this.roofPositions,3)),p.setAttribute("uv",new _n(this.roofUVs,2)),p.computeVertexNormals();const h=new Je(p,new Xt({map:xr(this.random)}));h.castShadow=h.receiveShadow=!0,n.add(h);const A=new Je(new vn(Tn,Tn).rotateX(-Math.PI/2),new Xt({map:lp(this.shade,this.random)}));return A.position.y=.008,A.receiveShadow=!0,n.add(A),n}}const Rt=14859655,gt=16769194,Gi=16772555,dn=10646610,oi=3550249,nn=Math.PI/2;function Nt(e,n,t,i,r,a,o){const s=t/n,p=a-.55*s;for(let h=0;h<n;h++){const A=(h+.5)*s-t/2;e.place(e.arch,Rt,A,i+p,r,s,s,o),e.box(gt,A,i+a-.028,r,s,.032,o+.02)}for(let h=0;h<=n;h++){const A=h*s-t/2;e.box(Rt,A,i,r,s*.16,p,o);for(const g of[i,i+p-.034])e.box(gt,A,g,r,s*.23,.035,o+.018)}}function hp(e){e.box(dn,0,0,0,1.16,.07,1.16),e.box(Rt,0,.07,0,1.04,.09,1.04),e.box(14135167,0,.15,0,.77,2.5,.77);for(let t=0;t<4;t++)e.at(0,0,t*nn,()=>{e.box(16770747,0,.15,.39,.35,2.08,.055),e.box(Rt,0,.15,.42,.297,.26,.053),e.box(oi,0,.15,.449,.149,.21,.027),e.box(gt,0,.409,.417,.321,.035,.073);for(const i of[-1,1])e.box(16045743,.244*i,.15,.39,.097,2.48,.072),e.box(16770747,.337*i,.15,.386,.06,2.34,.047),e.box(dn,.182*i,.16,.409,.012,1.98,.021),e.box(oi,.055*i,2.28,.39,.045,.107,.01);e.box(Rt,0,2.45,.39,.352,.2,.056),e.box(Gi,0,2.425,.39,.362,.036,.064),e.box(dn,.34,2.56,.34,.145,.18,.145),e.box(16770747,.34,2.64,.34,.14,.14,.14),e.place(e.cone,Rt,.34,2.872,.34,.095,.19,.095),Nt(e,1,.37,2.66,.323,.428,.105)});e.box(16770747,0,2.622,0,.84,.048,.84),e.column(4206631,0,2.67,0,.26,.4),e.column(Gi,0,3.07,0,.397,.06),e.column(11159853,0,3.12,0,.364,.055),e.place(e.dome,16758190,0,3.165,0,.358,.298,.358),e.column(16769204,0,3.443,0,.103,.035),e.column(6636594,0,3.474,0,.068,.119);for(let t=0;t<8;t++)e.column(16770747,.07*Math.cos(t*nn/2),3.478,.07*Math.sin(t*nn/2),.013,.115);e.place(e.globe,14991241,0,3.588,0,.09,.083,.09),e.column(9917465,0,3.655,0,.012,.055)}function mp(e){for(let n=0;n<4;n++)e.box(n%2?gt:12949871,0,.012+n*.035,.085,1.9-n*.105,.035,.68-n*.09);e.box(Rt,0,.15,-.92,1.58,1.08,1.56),e.box(Rt,0,.15,-1.09,2.68,.87,.82),e.roof(0,1.04,-1.09,2.82,.34,1),e.place(e.triangle,gt,0,1.21,-.885,1.58,.47,1.56),e.at(0,-.89,nn,()=>e.roof(0,1.25,0,1.73,.48,1.73,!1)),e.box(Rt,0,1.34,-1.26,1.15,.33,1.12),e.roof(0,1.68,-1.26,1.29,.38,1.29),e.column(gt,0,2.05,-1.26,.066,.128),e.box(15251291,0,2.147,-1.26,.037,.208,.042),e.box(15251291,0,2.255,-1.26,.143,.04,.04),e.box(3744538,0,.135,-.097,1.5,.49,.1),Nt(e,3,1.51,.14,.01,.616,.13);for(const n of[-.504,0,.504]){for(const t of[-1,1])e.box(7291435,n+t*.068,.15,-.045,.123,.303,.022),e.box(3480594,n+t*.068,.226,-.032,.085,.197,.012),e.column(gt,n+t*.194,.145,.072,.023,.333);e.place(e.arch,gt,n,.476,.075,.476,.434,.031)}e.box(dn,0,.75,0,1.55,.045,.165),e.box(gt,0,.796,0,1.55,.042,.195),e.box(9398605,0,.838,-.088,1.51,.38,.11),e.box(2306360,0,.84,-.025,1.46,.3,.018),Nt(e,3,.553,.843,.007,.35,.05);for(const n of[-1,1])e.at(.537*n,0,0,()=>Nt(e,3,.38,.843,.007,.29,.05)),e.box(Rt,n*.309,.843,0,.086,.38,.138),e.column(Rt,n*.791,.146,-.084,.089,1.09),e.column(gt,n*.791,1.216,-.084,.109,.044),e.place(e.cone,11417636,n*.791,1.381,-.084,.126,.255,.126),e.at(n*.789,-.414,n*nn,()=>{e.box(3681829,0,.511,0,.39,.485,.036),Nt(e,2,.391,.51,.011,.544,.06)}),e.box(6637364,n*1.082,.367,-.69,.358,.429,.044),e.at(n*1.082,-.659,0,()=>Nt(e,2,.392,.36,0,.472,.053));e.box(Rt,0,1.14,-.038,1.48,.11,.092),e.place(e.triangle,12289863,0,1.197,-.03,1.427,.434,.09),e.place(e.triangle,16043382,0,1.218,.023,1.27,.373,.02);for(let n=-3;n<=3;n++){const t=[4548468,10507312,15189632,Gi,6846303,9917234,6453127][n+3],i=.248-.05*Math.abs(n);e.place(e.globe,t,n*.122,1.221+i*.5,.03,.05,i*.5,.017),e.place(e.globe,9524013,n*.122,1.243+i,.035,.027,.027,.016)}e.box(16768896,0,1.695,-.047,.038,.2,.04),e.box(16768896,0,1.791,-.047,.135,.035,.04),e.at(0,-1.7,Math.PI,()=>{e.box(dn,0,.014,0,1.6,.132,.144),e.box(gt,0,.288,0,1.58,.042,.105),e.box(oi,0,.33,.012,1.046,.547,.033),Nt(e,5,1.056,.33,.039,.597,.055),e.box(gt,0,.927,.025,1.141,.038,.09);for(const n of[-1,1])e.box(Rt,n*.677,.114,.036,.109,.978,.138),e.box(gt,n*.677,1.031,.06,.132,.068,.117)})}function Ci(e,n,t,i,r){e.box(12224349,0,0,0,n,.086,i),e.box(Rt,0,.086,0,n,t-.086,i),e.box(gt,0,t-.084,0,n+.05,.074,i+.05),e.roof(0,t,0,n+.135,.33*i,i+.14);for(const a of[0,Math.PI])e.at(0,0,a,()=>{for(let o=0;o<r;o++){const s=n*((o+.5)/r-.5);for(const p of t>.79?[.14,.48]:[.14])e.box(dn,s,p,i/2,.148,.245,.025),e.box(oi,s,p+.026,i/2+.016,.109,.19,.014),e.box(gt,s,p+.018,i/2+.02,.016,.202,.022),e.box(gt,s,p-.008,i/2+.016,.155,.022,.082)}})}function _p(e){e.at(0,-1.496,0,()=>mp(e));for(const n of[-1,1])e.at(n*2.329,-2.957,0,()=>Ci(e,2.4,.887,.922,8)),e.at(n*3.127,-1.067,n*nn,()=>Ci(e,2.815,.985,.677,10)),e.at(n*2.71,-1.026,-n*nn,()=>{Nt(e,8,2.88,0,.111,.504,.108),e.roof(0,.517,.043,2.913,.121,.345)}),e.at(n*1.51,.539,0,()=>{Nt(e,6,2.156,0,-.141,.444,.092),Nt(e,6,2.156,0,.141,.444,.092),e.roof(0,.47,0,2.288,.144,.513)}),e.at(n*3.014,.421,0,()=>{Ci(e,.866,.666,.671,3),e.box(dn,0,.045,.372,.617,.39,.073),Nt(e,2,.617,.035,.44,.446,.056)});e.at(0,.535,0,()=>{for(const n of[-1,1])Nt(e,1,.83,0,.162*n,.69,.113),e.place(e.triangle,gt,0,.677,.17*n,.918,.242,.133);e.at(0,0,nn,()=>e.roof(0,.686,0,.634,.271,1.05,!1));for(const n of[-1,1])e.box(Rt,.364*n,0,0,.122,.68,.38),e.box(gt,.364*n,.19,0,.169,.045,.47)}),e.at(2.094,-1.013,0,()=>hp(e))}const gp=2*Math.PI,Hi=[4286796,7901239,4294491,11123766,3365938,8627774,11648079,4290899];function Zn(e,n,t,i,r=2.42*i){const a=Hi[Math.floor(e.random()*Hi.length)];e.shade.push([n,t,i*1.55]),e.place(e.trunk,6108700,n,r*.29,t,.108*i,r*.58,.108*i),e.place(e.leaves,a,n,r-i*.71,t,i*.787,i*.881,i*.815,1);for(let o=0;o<5;o++){const s=gp*o/5+.58*e.random(),p=i*(.44+.26*e.random());e.place(e.leaves,a,n+i*.48*Math.cos(s),r-(.724+.649*e.random())*i,t+i*.48*Math.sin(s),p,p*.99,p,s)}}function vp(e,n,t,i){e.shade.push([n,t,.28]),e.place(e.trunk,7820086,n,i/2,t,.033,i,.033),e.place(e.leaves,5721632,n,i-.032,t,.065,.107,.065);for(let r=0;r<17;r++){const a=(.25+.102*e.random())*Math.sqrt(i),o=r*2.4;r<10?e.place(e.frond,2642976,n,i,t,a,1.29*a,a,o):e.place(e.frond,6783780,n,i+.021,t,a,a*.64,a*.766,o)}}function Sp(e,n,t){e.shade.push([n,t,.54]),e.column(11632721,n,0,t,.362,.056),e.column(16768938,n,.05,t,.349,.054),e.column(3968918,n,.105,t,.306,.012),e.column(14590821,n,.111,t,.066,.147),e.column(16768938,n,.254,t,.151,.032),e.column(5753286,n,.286,t,.128,.012),e.place(e.globe,13954790,n,.325,t,.038,.088,.038)}function xp(e,n,t){e.place(e.trunk,2761757,n,.137,t,.016,.263,.016),e.box(4338978,n,.258,t,.064,.021,.064),e.place(e.globe,16775651,n,.3,t,.033,.044,.033)}function Ep(e){for(const n of[-1,1]){Sp(e,n*2.86,2.43);for(const[t,i,r]of[[.98,-.96,1.06],[.98,-.06,.847],[.63,4.051,.74],[1.48,3.469,.89],[1.485,1.459,1.05]])vp(e,t*n,i,r);for(const[t,i,r]of[[2.44,1.36,.3],[3.24,1.49,.383],[1.986,1.29,.19],[2.48,3.724,.312],[2.056,3.996,.223],[2.194,3.349,.164],[3.268,3.203,.236],[3.26,3.926,.256],[1.183,4.085,.167],[1.43,-1.848,.197],[1.471,-.235,.214],[.61,-.934,.132]])Zn(e,t*n,i,r,1.99*r+e.random()*.28);for(let t=0;t<17;t++){const i=-3.95+t*.484;if(!(Math.abs(i-.86)<.2||Math.abs(i-2.42)<.24))if(t%4===2){const r=.928+.409*e.random();e.place(e.leaves,2641191,4.029*n,.557*r,i,.137,.443*r,.166),e.shade.push([4.029*n,i,.263])}else{const r=.184+.111*e.random();Zn(e,n*(3.859+.082*e.random()),i+.129*e.random(),r,r*(2+1.41*e.random()))}}for(let t=0;t<8;t++)Zn(e,n*(.246+.464*t),-3.924+.19*e.random(),.179+e.random()*.138,.476+e.random()*.61);for(const[t,i]of[[.37,1.028],[1.907,2.158],[1.913,2.734],[.379,3.965],[.452,-.021]])xp(e,t*n,i);for(const[t,i]of[[2.361,1.796],[2.422,3.177],[1.16,3.815],[1.682,-.107]])e.at(t*n,i,0,()=>{e.box(10897950,0,.061,0,.242,.029,.091),e.box(7681816,0,.08,.034,.242,.071,.017);for(const r of[-1,1])e.box(5912099,r*.084,0,0,.032,.07,.096)});for(const[t,i]of[[2.54,1.079],[2.82,3.674],[1.236,1.165],[.923,-.15],[2.15,-.338]]){e.shade.push([t*n,i,.32]);for(let r=0;r<7;r++){const a=.085+.05*e.random();e.place(e.leaves,Hi[r],(t-.326+.102*r)*n,.113,i+.067*e.random(),a,.7*a,a)}}}for(const[n,t,i]of[[-2.145,-1.902,.305],[-1.743,-1.26,.229],[-2.156,-.56,.276],[-1.92,-1.58,.32]])Zn(e,n,t,i)}function Mp(){const e=new pp;return _p(e),Ep(e),e.finish()}const Un=new ye;function It(e,n,t,i,r,a){const o=2*Math.PI*r/4,s=Math.max(a-2*r,0),p=Math.PI/4;Un.copy(n),Un[i]=0,Un.normalize();const h=.5*o/(o+s),A=1-Un.angleTo(e)/p;return Math.sign(Un[t])===1?A*h:s/(o+s)+h+h*(1-A)}class pi extends Bt{constructor(n=1,t=1,i=1,r=2,a=.1){const o=r*2+1;if(a=Math.min(n/2,t/2,i/2,a),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:r,radius:a},o===1)return;const s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;const p=new ye,h=new ye,A=new ye(n,t,i).divideScalar(2).subScalar(a),g=this.attributes.position.array,x=this.attributes.normal.array,m=this.attributes.uv.array,E=g.length/6,w=new ye,d=.5/o;for(let c=0,S=0;c<g.length;c+=3,S+=2)switch(p.fromArray(g,c),h.copy(p),h.x-=Math.sign(h.x)*d,h.y-=Math.sign(h.y)*d,h.z-=Math.sign(h.z)*d,h.normalize(),g[c+0]=A.x*Math.sign(p.x)+h.x*a,g[c+1]=A.y*Math.sign(p.y)+h.y*a,g[c+2]=A.z*Math.sign(p.z)+h.z*a,x[c+0]=h.x,x[c+1]=h.y,x[c+2]=h.z,Math.floor(c/E)){case 0:w.set(1,0,0),m[S+0]=It(w,h,"z","y",a,i),m[S+1]=1-It(w,h,"y","z",a,t);break;case 1:w.set(-1,0,0),m[S+0]=1-It(w,h,"z","y",a,i),m[S+1]=1-It(w,h,"y","z",a,t);break;case 2:w.set(0,1,0),m[S+0]=1-It(w,h,"x","z",a,n),m[S+1]=It(w,h,"z","x",a,i);break;case 3:w.set(0,-1,0),m[S+0]=1-It(w,h,"x","z",a,n),m[S+1]=1-It(w,h,"z","x",a,i);break;case 4:w.set(0,0,1),m[S+0]=1-It(w,h,"x","y",a,n),m[S+1]=1-It(w,h,"y","x",a,t);break;case 5:w.set(0,0,-1),m[S+0]=It(w,h,"x","y",a,n),m[S+1]=1-It(w,h,"y","x",a,t);break}}static fromJSON(n){return new pi(n.width,n.height,n.depth,n.segments,n.radius)}}function Er(e,n,t,i,r){e.save(),e.translate(-i/2,t),e.scale(i/24,i/24),e.strokeStyle=r,e.lineCap=e.lineJoin="round";for(const a of Do[n])e.lineWidth=a.strokeWidth,"d"in a?e.stroke(new Path2D(a.d)):(e.beginPath(),e.arc(a.cx,a.cy,a.r,0,2*Math.PI),e.stroke());e.restore()}function $n(e,n,t,i,r,a=700){e.font=a+" "+i+"px Arial, sans-serif",e.fillText(n,0,t,r)}function Tp(e,n,t){const i=pn(n.id),r=n.id%10===0,a=n.kind==="landmark",o=i.width*200,s=t&&n.share>=.026?"#ffffff":"#26251f";e.save(),e.translate(i.x*200,i.z*200),e.rotate(i.angle),e.fillStyle=t?wr(n.share):"#fff7e6",e.fillRect(-o/2,-150,o,300),a&&!t&&(e.fillStyle=n.color,e.fillRect(-100,-150,200,58),e.fillStyle="#413530",e.fillRect(-100,-94,200,3)),e.strokeStyle="#4f4437",e.lineWidth=4,e.strokeRect(-o/2,-150,o,300),e.fillStyle=s;const p=n.name.toUpperCase();if(n.id===0&&!t)return e.fillStyle="#a01824",$n(e,"START",-14,72,242,900),Er(e,"arrow-left-02",-48,208,"#a01824"),e.restore();r?(e.rotate(-Math.PI/4),(n.id===20||n.id===30)&&e.rotate(Math.PI)):n.id>20&&n.id<30&&(e.rotate(Math.PI),e.translate(0,a&&!t?-55:0));const h=t?60:r?123:a?0:95,A=n.id>20&&n.id<30;if(A&&!a&&e.translate(0,-20),h&&Er(e,n.icon,t?-103:r?-105:-118,h,t?s:n.color),r&&!t)$n(e,p,72,38,216,800);else{const g=p.split(" "),x=t?6:a?-9:n.price?23:53;g.forEach((m,E)=>$n(e,m,x+12+(E-(g.length-1)/2)*34,33,o-16)),(t||n.price)&&$n(e,t?Lo(n.share):"$"+n.price,A?87:112,t?42:33,o-16)}e.restore()}function Mr(e,n){const t=document.createElement("canvas");t.width=t.height=n?1536:2400;const i=t.getContext("2d");i.scale(t.width/2400,t.height/2400),i.translate(1200,1200),i.textAlign="center",i.fillStyle="#654827",i.fillRect(-1200,-1200,2400,2400),i.strokeStyle="#e9bf70",i.lineWidth=5,i.strokeRect(-887,-887,1774,1774);const r=new Xi(t);r.colorSpace=Hn,r.anisotropy=8;function a(o){for(const s of o)Tp(i,s,n);r.needsUpdate=!0}return a(e),{texture:r,paint:a}}function Ap(){const e=new Yt;for(const[n,t,i,r]of[[12.16,.32,-.202,7345953],[12.17,.035,-.145,12687195],[12.14,.084,-.045,6106400]]){const a=new Je(new pi(n,t,n,3,.065),new an({color:r,roughness:.52}));a.position.y=i,e.add(a)}return e.add(si(12.12,.76,-.38,.32,.29,.45)),e.add(si(12.1,.16,-.37,.04,.05,.45)),e}function si(e,n,t,i,r,a){const o=document.createElement("canvas");o.width=o.height=512;const s=o.getContext("2d"),p=e+n*5,h=512*e/p;s.translate(-256,256),s.shadowOffsetX=512,s.shadowBlur=512*n/p,s.shadowColor=s.fillStyle="#332114",s.fillRect(-h/2,-h/2,h,h);const A=new Xi(o);A.colorSpace=Hn;const g=new Je(new vn(p,p),new ii({map:A,transparent:!0,opacity:a,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.position.set(i,t,r),g}function Rp(e){const n=[[0,0],[.26,0],[.3,.04],[.3,.09],[.25,.14],[.22,.16],[.13,.36],[.12,.46],[.16,.48],[.16,.52],[.1,.55],[0,.55]].map(([o,s])=>new vt(o,s)),t=new an({color:e,roughness:.2,metalness:.16}),i=new Je(new Js(n,32),t),r=new Je(new Oi(.205,24,20),t);r.position.y=.7;const a=new Je(new el(.275,.021,8,32),new an({color:16763492,metalness:.25}));return a.rotation.x=Math.PI/2,a.position.y=.119,i.castShadow=r.castShadow=!0,i.add(r,a),i}function bp(e){return e.map((n,t)=>{const{x:i,z:r}=pn(n),a=n===0?e.length:e.filter(d=>d===n).length;if(a===1){const d=n===0?.37:0;return{id:n,x:i+d,z:r+d,scale:1}}const o=n===0?t:e.slice(0,t).filter(d=>d===n).length,s=n%10===0,p=s&&(a===3||a>4)?3:2,h=Math.ceil(a/p),A=Math.floor(o/p),g=Math.min(p,a-A*p),x=s&&p===2,m=(o%p-(g-1)/2)*(x?.64:.48),E=(A-(h-1)/2)*(s?.58:.48)+(n===0?h===1?.4:.17:0),w=n%20>=10;return{id:n,x:i+(w?E:m),z:r+(w?m:E),scale:x?.8:.66}})}function wp(e,n,t,i,r,a){const{lerp:o,smoothstep:s}=lt;t.forEach((p,h)=>{const A=e[h],g=n[h],x=h===i&&g.id!==p.id&&r<1;if(A.castShadow=A.children[0].castShadow=!x,A.scale.setScalar(o(g.scale,p.scale,r)),!x){A.position.set(o(g.x,p.x,r),a(p.id)+.028,o(g.z,p.z,r));return}const m=(p.id-g.id+Lt)%Lt,E=m*r,w=Math.floor(E),d=(g.id+w)%Lt,c=(d+1)%Lt,S=w===0?g:pn(d),L=w===m-1?p:pn(c),T=E-w,P=a(c)>a(d)?s(T,0,.32):s(T,.68,1),l=n.some(z=>{const U=(z.id-g.id+Lt)%Lt;return U>0&&U<m})?.96*s(Math.min(E,m-E),0,.4):0,v=o(a(d),a(c),P)+.028+l+.32*Math.sin(Math.PI*r);A.position.set(o(S.x,L.x,T),v,o(S.z,L.z,T))})}function So(e,n){const t=Math.PI/2,i=[0,0,-t,t,0,Math.PI][n-1],r=[0,t,0,0,-t,0][n-1];e.rotation.set(i,0,r)}function Tr(e,n=!0){const i=new Je(new pi(.8,.8,.8,4,.105),new an({color:e?12718629:16775921,roughness:.25}));i.castShadow=!0;const r=new tl(.063,18),a=new an({color:e?16775653:1906454}),o=[[4],[0,8],[2,4,6],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]],s=Math.PI/2,p=[[-s,0],[0,s],[0,0],[0,Math.PI],[0,-s],[s,0]];o.forEach((A,g)=>{const x=new Yt;x.rotation.set(p[g][0],p[g][1],0);for(const m of A){const E=new Je(r,a);E.position.set((m%3-1)*.205,(Math.floor(m/3)-1)*.205,.402),x.add(E)}i.add(x)}),So(i,e?4:3);const h=new Yt;return h.add(i),n&&h.add(si(.78,.25,-.398,.13,.13,.42),si(.73,.07,-.39,.025,.02,.6)),h.position.y=.035,h.rotation.y=e?-.46:.068,h}function Cp(e){return--e*e*e+1}var Zi=3;(function e(n){n=+n;function t(i){return Math.pow(i,n)}return t.exponent=e,t})(Zi);(function e(n){n=+n;function t(i){return 1-Math.pow(1-i,n)}return t.exponent=e,t})(Zi);(function e(n){n=+n;function t(i){return((i*=2)<=1?Math.pow(i,n):2-Math.pow(2-i,n))/2}return t.exponent=e,t})(Zi);function li(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var $i=1.70158;(function e(n){n=+n;function t(i){return(i=+i)*i*(n*(i-1)+i)}return t.overshoot=e,t})($i);(function e(n){n=+n;function t(i){return--i*i*((i+1)*n+i)+1}return t.overshoot=e,t})($i);(function e(n){n=+n;function t(i){return((i*=2)<1?i*i*((n+1)*i-n):(i-=2)*i*((n+1)*i+n)+2)/2}return t.overshoot=e,t})($i);var wn=2*Math.PI,Qi=1,ji=.3;(function e(n,t){var i=Math.asin(1/(n=Math.max(1,n)))*(t/=wn);function r(a){return n*li(- --a)*Math.sin((i-a)/t)}return r.amplitude=function(a){return e(a,t*wn)},r.period=function(a){return e(n,a)},r})(Qi,ji);(function e(n,t){var i=Math.asin(1/(n=Math.max(1,n)))*(t/=wn);function r(a){return 1-n*li(a=+a)*Math.sin((a+i)/t)}return r.amplitude=function(a){return e(a,t*wn)},r.period=function(a){return e(n,a)},r})(Qi,ji);(function e(n,t){var i=Math.asin(1/(n=Math.max(1,n)))*(t/=wn);function r(a){return((a=a*2-1)<0?n*li(-a)*Math.sin((i-a)/t):2-n*li(a)*Math.sin((i+a)/t))/2}return r.amplitude=function(a){return e(a,t*wn)},r.period=function(a){return e(n,a)},r})(Qi,ji);const Pp=Uo([0,.025],[0,1]),Lp=[[-1,1],[1,1],[1,-1],[-1,-1]],ci=.05;function Dp(){const e=new Yt,n=new Yt,t=new Yt,i=new ii({color:2630690}),r=new ii({color:16776693});for(const[o,s,p]of[[i,.1,.018],[r,.052,.044]])for(const h of[-1,1]){const A=new Je(new Bt(1.05,.025,s),o);A.position.set(0,p,h*.475);const g=new Je(new Bt(s,.025,1.05),o);g.position.set(h*.475,p,0),n.add(A,g)}for(const o of[-1,1])for(const s of[-1,1]){const p=new Je(new Bt(.075,1,.075),i);p.position.set(o*.5,0,s*.5);const h=new Je(new Bt(.048,1,.048),r);h.position.set(o*.523,0,s*.523),t.add(p,h)}e.add(n,t);function a(o,s,p){n.position.y=p,n.scale.set(o,1,s),t.visible=p>.01,t.position.y=p/2,t.scale.set(o,p,s)}return{mesh:e,fit:a}}function Up(e){const n=new Mn(new Float32Array(Lt*8*3),3),t=new Mn(new Float32Array(n.array.length),3),i=new Mn(new Float32Array(n.array.length),3),r=new Mn(new Float32Array(Lt*8*2),2),a=[],o=[];for(let S=0;S<Lt;S++){const{x:L,z:T,width:P}=pn(S),M=S%20<10,l=(M?P:1.5)/2,v=(M?1.5:P)/2,z=S*8,U=z+4;for(const[y,[H,Z]]of Lp.entries()){const D=L+H*(l-ci),$=T+Z*(v-ci);n.setXYZ(z+y,D,0,$),n.setXYZ(U+y,D,0,$),t.setXYZ(U+y,0,1,0),r.setXY(U+y,(L+H*(l-.021)+6)/12,(6-T-Z*(v-.021))/12);const Y=z+y,B=z+(y+1)%4;o.push(Y,B,B+4,Y,B+4,Y+4)}a.push(U,U+1,U+2,U,U+2,U+3)}const s=new gn;s.setAttribute("position",n.setUsage(Fi)),s.setAttribute("normal",t),s.setAttribute("color",i),s.setAttribute("uv",r),s.setIndex([...a,...o]),s.addGroup(0,a.length,0),s.addGroup(a.length,o.length,1);const p=new an({vertexColors:!0,flatShading:!0,roughness:.86}),h=new Je(s,[e,p]);h.visible=!1,h.receiveShadow=!0;const A=new Float32Array(Lt),g=new Float32Array(Lt),x=new Float32Array(Lt);let m=!1;function E(S){for(const{id:L,share:T}of S){g[L]=Pp(T);const P=new je(wr(T));for(let M=L*8;M<L*8+4;M++)i.setXYZ(M,P.r*.32,P.g*.32,P.b*.32),i.setXYZ(M+4,P.r,P.g,P.b)}i.needsUpdate=!0}function w(S){A.set(x),m=S,h.visible=!0}function d(S){const L=Cp(S);for(let T=0;T<Lt;T++){x[T]=lt.lerp(A[T],m?g[T]:0,L);for(let P=T*8+4;P<T*8+8;P++)n.setY(P,x[T])}h.visible=m||S<1,n.needsUpdate=!0,s.computeBoundingSphere()}function c(S,L,T,P){let M=0;for(let l=0;l<n.count;l+=8)for(let v=l;v<l+4;v++){const z=n.getX(v)*S+n.getZ(v)*L;M=Math.max(M,g[l/8]*P-z*T)}return M}return{mesh:h,levels:x,setData:E,beginLift:w,lift:d,projectedTop:c}}const Kt=-.17,un=.55;function Ip(e,n,t){return n?Math.min(1,e+t/.95):Math.max(0,e-t/.85)}function yp(e,n,t,i,r,a,o=n){const s=lt.smoothstep(a,.13,.96),p=Math.atan2(Math.sin(r.yaw),Math.cos(r.yaw))*s,h=lt.lerp(65*Math.PI/180,r.elevation,s),A=Math.sin(h),g=Math.cos(h),x=lt.lerp(1,Math.sin(r.elevation),s),m=lt.smoothstep(o/t,.88,1.22),E=(L,T)=>(Math.abs(Math.sin(L))+Math.abs(Math.cos(L)))*lt.lerp(1,T,m),w=r.scale*E(r.yaw,Math.sin(r.elevation)),d=lt.lerp(i.size/12.17,w,s)/E(p,x),c=d*x/A,S=(lt.lerp(i.centerY,r.centerY,s)-t/2)/c;e.left=-o/(2*d),e.right=e.left+n/d,e.top=S+t/(2*c),e.bottom=S-t/(2*c),e.position.set(45*g*Math.sin(p),45*A,45*g*Math.cos(p)),e.lookAt(0,0,0),e.updateProjectionMatrix()}function Np(e,n){n.copy(e),n.position.y=2*Kt-e.position.y,n.lookAt(0,2*Kt,0),n.top=-e.bottom,n.bottom=-e.top,n.updateProjectionMatrix(),n.updateMatrixWorld()}const Pi=6.08,Sn=Kt+.04,xn=12,Qn=36,In=6,Li=26,xo=24,Vi=.145,ki=1.9,Eo=Math.ceil(ki/Vi),Ar=xo+Eo+1,jn=11,Op=`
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
`,Fp=`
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
`;function Bp(e=Math.random()*4294967296){const n=new gn,t=new Float32Array(Ar*((Qn+1)*In+Li*4)*jn),i=new nl(t,jn).setUsage(Fi);n.setAttribute("position",new Ri(i,3,0)),n.setAttribute("spray",new Ri(i,4,3)),n.setAttribute("motion",new Ri(i,4,7));const r=new Uint16Array(Ar*(Qn*(In-1)+Li)*6),a=new Mn(r,1).setUsage(Fi);n.setIndex(a);const o=new $t({vertexShader:Op,fragmentShader:Fp,transparent:!0,depthWrite:!1,side:Ot,forceSinglePass:!0}),s=new Je(n,o);s.frustumCulled=!1,s.renderOrder=3,s.visible=!1,n.setDrawRange(0,0);let p,h=0,A=0,g=0,x=0,m=0;function E(){return h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296}function w(T,P,M,l){r[g++]=T,r[g++]=P,r[g++]=M,r[g++]=M,r[g++]=P,r[g++]=l}function d(T,P,M,l,v,z,U,y=0,H=0,Z=0,D=0){let $=A++*jn;t[$++]=m*T+x*(Pi+M),t[$++]=P,t[$++]=m*(Pi+M)-x*T,t[$++]=l,t[$++]=v,t[$++]=z,t[$++]=U,t[$++]=m*y+x*Z,t[$++]=H,t[$++]=m*Z-x*y,t[$]=D}function c(T,P,M){const l=T<0;h=e^Math.imul(T,2654435761),h=Math.imul(h^h>>>16,2246822507);const v=l?(-T-1)%4:Math.floor(E()*4);x=v===1?1:v===3?-1:0,m=v===0?1:v===2?-1:0;const z=l?(Math.floor((-T-1)/4)-2.5)*2+(E()-.5)*.48:(E()-.5)*11,U=l?0:(T+E())*Vi,y=P-U;if(y<0||y>=ki)return;const H=l?.86+.14*E():.36+.6*E()**1.65,Z=l?1.26+.23*E():.25+H*(.44+.53*E()),D=(E()-.5)*(l?.024:.16),$=l?.34:.32+.37*H,Y=E()*6.28,B=Math.floor(Li*H);if(y<$+.16)for(let te=0;te<=Qn;te++){const X=te/Qn,Q=X*2-1,j=(y-(l?0:.08)-Q*D)/$,ae=j<=0||j>=1?0:Math.sin(Math.PI*j**.64),Pe=Math.sin(11*Q+Y-5*y),k=Math.sin(21*Q+2.1*Y+6*y)*Math.cos(7*Q+Y),ce=ae*(1-Q*Q),ge=ce*H*((l?.53:.4)+.115*Pe+.125*k),Ae=Sn+ge,oe=Math.max(0,Ae)*Math.min(.56,1.32*j),Le=z+Q*Z+y*D,et=Y+X-.15*y,Me=M*Math.min(1,ce*2.8),We=A;if(d(Le,Sn,.18+.37*ce,et,0,0,0),d(Le,Sn+.12*ge,.1+.034*Pe,et,.3,0,Me*.58),d(Le,Sn+.61*ge,.042,et,.58,0,Me*.78),d(Le,Ae,.023-.55*oe,et,.88,0,Me),d(Le+.025*Pe,Ae-.26*oe,.012-oe,et,1,0,Me),d(Le+.035*Pe,Math.min(Ae,.005),.01-1.22*oe,et,1.3,0,Me*.5),te)for(let Ne=We;Ne<We+In-1;Ne++)w(Ne-In,Ne,Ne-In+1,Ne+1)}for(let te=0;te<B;te++){const X=E()+E()-1,Q=y-(l?.04*E():.09+.17*E())-D*X,j=X*.6+E()-.5,ae=1.3+H*(.68+1.72*E()),Pe=E()<.32?-.23-.26*E():.28+1.04*E(),k=.011+.016*E()**2,ce=E();if(Q<0)continue;const ge=-.065,Ae=(ae+Math.sqrt(ae*ae+2*xn*ge))/xn,oe=.07+Pe*Ae<0&&Math.abs(z+X*Z+j*Ae)<Pi,Le=oe?Ae:(ae+Math.sqrt(ae*ae+2*xn*(ge-Sn)))/xn,et=Math.min(Le,Q),Me=z+X*Z+j*et,We=.07+Pe*et,Ne=A;if(Q<Le){const De=ge+ae*Q-.5*xn*Q*Q,at=M*(.55+.43*ce)*Math.min(1,25*Q);for(let Ze=0;Ze<4;Ze++)d(Me,De,We,(Ze&1)*2-1,(Ze>>1)*2-1,1,at,j,ae-xn*Q,Pe,k)}else{const De=(Q-Le)/(oe?.54+.36*ce:.35);if(De>=1||!oe&&(We<0||ce<.58))continue;const at=oe?k*1.9*(1-.33*De):.035+.24*De,Ze=M*(1-De)**2*(oe?.88:.56);for(let ct=0;ct<4;ct++){const $e=(ct&1)*2-1,Tt=(ct>>1)*2-1;d(Me+$e*at,oe?.006:Sn,We+Tt*at,$e,Tt,oe?3:2,Ze)}}w(Ne,Ne+1,Ne+2,Ne+3)}}function S(T,P){const M=lt.smoothstep(P,un,un+.05);if(A=g=0,P<un)p=void 0;else{p??(p=T);const l=T-p;if(l<ki)for(let U=-xo;U<0;U++)c(U,l,M);const v=l-.36,z=Math.floor(v/Vi);for(let U=Math.max(0,z-Eo);U<=z;U++)c(U,v,M)}n.setDrawRange(0,g),s.visible=g>0,g&&(i.clearUpdateRanges(),i.addUpdateRange(0,A*jn),a.clearUpdateRanges(),a.addUpdateRange(0,g),i.needsUpdate=a.needsUpdate=!0)}function L(){n.dispose(),o.dispose()}return{object:s,update:S,dispose:L}}const Gp=`uniform float time;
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
`,Hp=`uniform float time;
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
`,yt=256;let Rr;function Vp(){const e=yt-1,n=new Float32Array(yt*yt*4),t=Float32Array.from({length:yt},(o,s)=>Math.sin(s*2*Math.PI/yt));let i=94732;function r(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}for(let o=0;o<52;o++){const s=(r()-.5)*1.94,p=6+20*r(),h=Math.round(p*Math.sin(s)),A=Math.round(p*Math.cos(s)),g=Math.floor(r()*yt),x=h/p,m=A/p,E=12/p;for(let w=0;w<yt;w++){let d=g+A*w;for(let c=0;c<yt;c++,d+=h){const S=4*(w*yt+c),L=t[d+yt/4&e];n[S]+=x*L,n[S+1]+=m*L,n[S+2]+=E*t[d&e]}}}const a=new Uint8Array(n.length);for(let o=0;o<a.length;o++)a[o]=o%4===3?r()*256:lt.clamp(128+8*n[o],0,255);return a}function kp(e,n,t,i){Rr??(Rr=Vp());const r=new Ir(Rr,yt,yt);r.wrapS=r.wrapT=zi,r.magFilter=Ft,r.minFilter=Jt,r.generateMipmaps=!0,r.needsUpdate=!0;const a=[...t,...i],o={contacts:{value:a.map(()=>new bt)},waves:{value:r},reflection:{value:e},reflectionDepth:{value:n},time:{value:0},progress:{value:0},surge:{value:0},momentum:{value:0},mirror:{value:new Dt},resolution:{value:new vt}},s=new vn(24,24,128,128).rotateX(-Math.PI/2),p=new $t({uniforms:o,vertexShader:Gp,fragmentShader:Hp}),h=new Je(s,p);h.position.y=Kt,h.frustumCulled=!1,h.name="San Francisco Bay";function A(x,m,E,w){h.visible=m>0,o.time.value=x;const d=m-o.progress.value;o.momentum.value=lt.clamp(o.momentum.value+10*d,0,1),o.surge.value=(m-.12)/(un-.12),o.progress.value=m,o.mirror.value.copy(E),o.resolution.value.copy(w),a.forEach((c,S)=>{const{x:L,z:T}=c.position,P=c.rotation.y,M=Math.max(.001,c.scale.x);o.contacts.value[S].set(c.visible?L:1e3,T,Math.cos(P)/M,Math.sin(P)/M)})}function g(){s.dispose(),p.dispose(),r.dispose()}return{mesh:h,update:A,dispose:g}}function zp(){const e=[],n=[],h=new ye(0,1,0);function A(m,E,w,d,c=d){const S=new ye(...w).sub(new ye(...E)),L=new ye(...E).addScaledVector(S,.5),T=new ye(d,S.length(),c),P=new il().setFromUnitVectors(h,S.normalize());e.push(new Dt().compose(L,P,T)),n.push(m)}function g(m,E,w,d,c,S,L){A(m,[E,w-S/2,d],[E,w+S/2,d],c,L)}for(const m of[-12,0,12]){g(6448740,m,-.075,0,.6,.31,1.24),g(12892579,m,.1,0,.52,.09,1.15),g(9338216,m,.161,0,.37,.044,.99);for(const E of[-1,1]){const w=E*.305;g(14399121,m,.221,w,.28,.085,.28),g(12794913,m,1.38,w,.156,2.55-.23,.13),g(12794913,m,.69,w,.209,.87,.178),g(14899762,m,1.14,w,.177,1.78,.152);for(const d of[-1,1])for(const c of[-1,1])g(12794913,m+d*.081,1.37,w+c*.055,.03,2.26,.025);g(7874078,m,2.55-.015,w,.18,.06,.15),g(14899762,m,2.55+.03,w,.147,.039,.135),g(16767904,m,2.55+.075,w,.036,.052,.035)}for(const E of[.42,.69,1.22,1.59,1.915,2.21,2.468])g(12794913,m,E,0,.146,.066,.61),g(14899762,m,E+.036,0,.157,.015,.59),g(7874078,m,E-.036,0,.149,.015,.6)}g(7874078,0,.79-.07,0,42,.107,.536),g(4670280,0,.79-.002,0,42,.038,.55),g(16045725,0,.79+.019,0,42,.006,.012);for(let m=-90;m<=90;m++)if(g(14803149,m*.22,.79+.019,m%2?.118:-.118,.094,.007,.009),m%7===0||m%13===0){const E=m%7===0?.087:-.17;g(m%3?16446694:8557473,m*.22,.79+.042,E,.11,.045,.052),g(3752523,m*.22,.79+.066,E,.051,.008,.045)}for(const m of[-1,1]){const E=m*.305;for(const d of[.79-.119,.79,.79+.065])g(d===.79?14899762:12794913,0,d,E,42,.026,.044);for(let d=-105;d<105;d++){const c=d*.2;A(14899762,[c,.79-.11,E],[c+.1,.79,E],.016),A(12794913,[c+.1,.79,E],[c+.2,.79-.11,E],.016)}const w=d=>{const c=d/12-Math.floor(d/12);return .79+.17+(2.55-.79-.17)*(2*c-1)**2};for(let d=-70;d<70;d++){const c=d*.3;A(12794913,[c,w(c),E],[c+.3,w(c+.3),E],.041),d%40&&A(12794913,[c,.79,E],[c,w(c),E],.012)}}const x=new qi(new Bt,new Xt,e.length);return e.forEach((m,E)=>{x.setMatrixAt(E,m),x.setColorAt(E,new je(n[E]))}),x.position.set(2.08,Kt,-8.93),x.rotation.y=-.16,x.name="Golden Gate Bridge",x}function br(e){const n=[],t=[];function i(o,s,p,h,A){const g=new je(o);for(const x of[s,p,A,p,h,A])n.push(...x),t.push(g.r,g.g,g.b)}const r=o=>.14*(1-(o+.11)**2/.54);for(let o=0;o<12;o++){const s=o*.09-.47,p=s+.09,h=r(s),A=r(p);i(11897174,[s,.117,-h],[s,.117,h],[p,.117,A],[p,.117,-A]);for(const g of[-1,1])i(16777204,[s,.12,g*h],[p,.12,g*A],[p,-.094,g*A*.69],[s,-.094,g*h*.69]),i(1584458,[s,.063,g*h*1.02],[p,.063,g*A*1.02],[p,.021,g*A],[s,.021,g*h]),i(16775138,[s,.12,g*h],[s,.122,g*h*.78],[p,.122,g*A*.78],[p,.12,g*A])}i(15656142,[-.47,.12,-.11],[-.47,.12,.11],[-.47,-.07,.075],[-.47,-.07,-.075]),i(4733744,[0,.12,-.009],[0,.12,.009],[0,1.22,.009],[0,1.22,-.009]),i(e,[0,1.22,0],[-.2,1.157,.04],[-.17,1.15,.04],[0,1.14,0]);for(const o of[-1,1]){const s=o<0?1.18:.998,p=(h,A)=>[o*(.024+h*.485*(1-A)),.222+(s-.222)*A+.045*(1-A)*h,(1-A)*(.15*Math.sin(Math.PI*h)+h*.078)];for(let h=0;h<12;h++)for(let A=0;A<8;A++){const g=h/12,x=A/8,m=A===1&&o<0?e:o>0?16775391:16777215;i(m,p(g,x),p(g+1/12,x),p(g+1/12,x+.125),p(g,x+.125))}}const a=new gn;return a.setAttribute("position",new _n(n,3)),a.setAttribute("color",new _n(t,3)),a.computeVertexNormals(),new Je(a,new Xt({vertexColors:!0,side:Ot}))}function Wp(e){const n=new Yt,t=zp(),i=[br(12333087),br(2905995)];i[0].position.set(-8.85,Kt,-1.55),i[1].position.set(8.95,Kt,2.02),i[1].scale.setScalar(.82);const r=[t,...i];n.add(...r);const a=new ye,o=new ze;function s(A){let g=1;for(const x of e)x.visible&&(a.subVectors(A.position,x.position),a.y+=.45,a.applyMatrix3(o),g=Math.min(g,lt.smoothstep(Math.hypot(a.x,a.y),1.04,1.75)));return g}function p(A,g,x){const m=lt.smoothstep(g,.66,.87),E=lt.smoothstep(x.position.z,-14,-1);o.setFromMatrix4(x.matrixWorldInverse);for(const w of r){const d=m*(w===t?E:s(w));w.visible=d>0,w.material.transparent=d<1,w.material.opacity=d}i.forEach((w,d)=>{const c=A*2.35+d*3.8;w.position.y=Kt+.019*Math.sin(c)+.01*Math.cos(c*1.51),w.rotation.set(.083*Math.cos(c),d?.98:3.3,.044*Math.sin(c*.74),"YXZ")})}function h(){t.dispose();for(const A of r)A.material.dispose(),A.geometry.dispose()}return{group:n,boats:i,update:p,dispose:h}}function Xp(e,n,t,i){const r=new vt,a=new Gt(1,1,{samples:4,depthTexture:new hn(1,1),colorSpace:Hn}),o=new hn(1,1),s=new Gt(1,1,{depthTexture:o}),p=new Wi,h=[new yr(new ye(0,1,0),-Kt)],A=new Dt,g=new Dt().makeScale(.5,.5,.5).setPosition(.5,.5,.5),x=Bp(),m=Wp(i),E=kp(s.texture,o,i,m.boats),w=new no,d=new Je(new vn(2,2),new $t({uniforms:{image:{value:a.texture},depths:{value:a.depthTexture}},vertexShader:`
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
    `}));d.frustumCulled=!1,d.renderOrder=-10;const c=new io(16773842,2.15);c.position.set(-5,10,6),w.add(d,E.mesh,x.object,c,new ao(16775935,9220808,1.8));function S(){e.getDrawingBufferSize(r),a.setSize(r.x,r.y);const M=Math.min(.65,850/Math.max(r.x,r.y));s.setSize(Math.max(1,Math.round(r.x*M)),Math.max(1,Math.round(r.y*M)))}function L(M){e.setRenderTarget(a),e.render(n,t),Np(t,p),A.copy(g).multiply(p.projectionMatrix).multiply(p.matrixWorldInverse),e.clippingPlanes=h,e.setRenderTarget(s),m.update(M,1,t),n.add(m.group),e.render(n,p),w.add(m.group),e.clippingPlanes=[],e.setRenderTarget(null)}function T(M,l,v){v&&L(M),m.update(M,l,t),E.update(M,l,A,r),x.update(M,l),e.render(w,t)}function P(){a.dispose(),s.dispose(),E.dispose(),x.dispose(),m.dispose(),d.geometry.dispose(),d.material.dispose()}return{resize:S,draw:T,dispose:P}}function qp(e,n,t){const i=e.getContext("webgl2",{alpha:!0,antialias:!0});if(!i)return null;const r=new ip({canvas:e,context:i,alpha:!0,antialias:!0});r.shadowMap.enabled=!0,r.shadowMap.type=On,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;const a=new no,o=new Wi(-8,8,6,-6,.1,100),s=new io(16774111,2);s.position.set(-5,10,6),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-9,right:9,bottom:-9,top:9,near:.2,far:30}),s.shadow.mapSize.set(2048,2048),s.shadow.bias=-25e-5,s.shadow.normalBias=.013,s.shadow.radius=2,a.add(new ao(16775406,16772307,1.65),s);const p=new Je(new vn(12,12),new an({map:Mr(n.rows,!1).texture,roughness:.85}));p.rotation.x=-Math.PI/2,p.receiveShadow=!0;const h=Mr(n.rows,!0),A=new an({map:h.texture,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),g=Up(A);g.setData(n.rows);const x=No.map(Rp),m=new Yt,E=new Je(new Bt(1,.02,1),new ii({color:16691759,transparent:!0,opacity:.32})),w=new Qa(new al(E.geometry),new rl({color:7868442}));E.add(w),E.position.y=.014;const d=Dp();m.add(E,d.mesh);const c=Tr(!1),S=Tr(!0);a.add(Ap(),p,g.mesh,Mp(),m,...x,c,S);const L=new ol,T=Xp(r,a,o,[c,S]),P=matchMedia("(prefers-reduced-motion: reduce)");let M=0,l=0,v,z,U=!0,y=!0,H=.42,Z=.8,D=1,$=0,Y=0,B=0;const te=e.parentElement,X={size:1,centerY:0},Q={yaw:H,elevation:Z,scale:1,centerY:0};let j=0,ae,Pe=[],k,ce;const ge=ve=>g.levels[ve]*g.mesh.scale.y;function Ae(ve){var ee;j=0;const b=!(ae!=null&&ae.draining),Qe=v==null?0:lt.clamp((ve-v)/1e3,0,.05);v=ve,P.matches||(l+=Qe);const Ue=P.matches?Number(b):Ip(M,b,Qe);if(Ue!==M&&(M<.1&&Ue>=.1&&Ue<un&&t.wave("swell"),M<un&&Ue>=un&&t.wave("impact"),M=Ue,te.style.setProperty("--tide",String(M)),U=!0),U){yp(o,$,Y,X,Q,M,B),g.mesh.scale.y=Math.max(.001,lt.smoothstep(M,.15,.9));const He=lt.smoothstep(M,.24,.64);c.scale.setScalar(He),S.scale.setScalar(He)}const Fe=U||ce!==void 0||!!k;if(U=!1,ce!==void 0){const He=lt.clamp((ve-ce)/450,0,1);g.lift(He),He<1?Le():(ce=void 0,r.shadowMap.needsUpdate=!0)}if((ae==null?void 0:ae.active)!=null){const{width:He}=pn(ae.active);E.visible=!g.mesh.visible,d.mesh.visible=g.mesh.visible,E.scale.set(He,1,1.5),d.fit(He-2*ci,1.5-2*ci,ge(ae.active))}k!=null&&k(ve)?Le():(k=void 0,Pe.forEach(({id:He},Re)=>{x[Re].position.y=ge(He)+.028})),T.draw(l,M,Fe),M===Number(b)&&z!==b&&(z=b,(ee=ae==null?void 0:ae.onTideEnd)==null||ee.call(ae,b)),!P.matches&&y&&(M>0||b)&&oe()}function oe(){j||(j=requestAnimationFrame(Ae))}function Le(){U=!0,oe()}function et(){var b;const ve=(b=te.querySelector(".flat-board"))==null?void 0:b.getBoundingClientRect();ve&&(X.size=ve.width,X.centerY=ve.top-e.getBoundingClientRect().top+ve.height/2)}function Me(){const ve=Math.sin(H),b=Math.cos(H),Qe=Math.sin(Z),Ue=Math.cos(Z),Fe=Math.max(1,te.clientHeight),ee=B/Fe,He=(Math.abs(ve)+Math.abs(b))*6.1,Re=g.projectedTop(ve,b,Qe,Ue),we=Math.max(He*Qe+.44,(He+.68)/ee),_=Math.max(0,Re-we)/2,f=we+_;Q.yaw=H,Q.elevation=Z,Q.scale=Fe*D/(2*f),Q.centerY=Fe/2-e.offsetTop+_*Q.scale;const I=Math.min(f*ee-1.45,He-.75),J=Math.min((f-_-1.97)/Qe,He-2.15);for(const[K,ie]of[c,S].entries()){const se=-I+K*1.06,V=J-(1-K)*.65;ie.position.x=b*se+ve*V,ie.position.z=-ve*se+b*V,ie.rotation.y=H+(K?.41:-.24),ie.visible=Math.max(Math.abs(ie.position.x),Math.abs(ie.position.z))>6.8}Le()}function We(){$=Math.max(1,e.clientWidth),Y=Math.max(1,e.clientHeight),B=Math.max(1,te.clientWidth),r.setPixelRatio(Math.min(2,window.devicePixelRatio||1,Math.sqrt(2e6/($*Y)))),r.setSize($,Y,!1),T.resize(),et(),Me()}We();const Ne=new ResizeObserver(We);Ne.observe(e),Ne.observe(te);const De=new IntersectionObserver(([ve])=>{y=ve.isIntersecting,v=void 0,y&&oe()});De.observe(e),P.addEventListener("change",oe);const at=Math.PI/2-.001;function Ze(ve,b){H-=ve,Z=lt.clamp(Z+b,.45,at),Me()}function ct(ve){t.play(ve>1?"zoomIn":"zoomOut"),D=lt.clamp(D*ve,.7,2.25),Me()}function $e(ve=!1){t.play("reset"),ve||(H=.42),Z=ve?at:.8,D=1,Me()}function Tt(ve){const b=ve.dice,Qe=performance.now(),Ue=b&&Pe.length===ve.tokens.length&&!matchMedia("(prefers-reduced-motion: reduce)").matches,Fe=Pe;Pe=bp(ve.tokens);const ee=[c.children[0],S.children[0]],He=ee.map(we=>we.quaternion.clone()),Re=ee.map((we,_)=>(So(we,b?b[_]:3+_),we.quaternion.clone()));k=we=>{const _=Ue?lt.clamp((we-Qe)/520,0,1):1,f=Math.min(_*2.3,1);for(let I=0;I<ee.length;I++)ee[I].quaternion.copy(He[I]).slerp(Re[I],f),ee[I].rotateX((I?-1:1)*f*Math.PI*2),ee[I].position.y=.27*Math.sin(Math.PI*f);return wp(x,Ue?Fe:Pe,Pe,ve.player,lt.smoothstep(_,.28,1),ge),_===1&&(r.shadowMap.needsUpdate=!0),_<1},r.shadowMap.needsUpdate=!0}function ft(ve){(ae==null?void 0:ae.draining)!==ve.draining&&(z=void 0,v=void 0,et());const b=ae&&ae.rows!==ve.rows;if(b&&(h.paint(ve.rows),g.setData(ve.rows),Me()),(ve.heat!==((ae==null?void 0:ae.heat)??!1)||b&&ve.heat)&&(g.beginLift(ve.heat),matchMedia("(prefers-reduced-motion: reduce)").matches?(ce=void 0,g.lift(1),r.shadowMap.needsUpdate=!0):ce=performance.now()),x.forEach((Ue,Fe)=>{Ue.visible=Fe<ve.tokens.length}),(!ae||ae.dice!==ve.dice||Pe.length!==ve.tokens.length)&&Tt(ve),ve.draining&&!(ae!=null&&ae.draining)&&M>.12&&t.wave("drain"),ae=ve,m.visible=ve.active!==null,ve.active!==null){const{x:Ue,z:Fe,angle:ee}=pn(ve.active);m.position.set(Ue,0,Fe),m.rotation.y=-ee}Le()}function wt(ve,b){const Qe=e.getBoundingClientRect();L.setFromCamera(new vt(2*(ve-Qe.left)/$-1,1-2*(b-Qe.top)/Y),o);const Fe=(g.mesh.visible?L.intersectObject(g.mesh)[0]:void 0)??L.intersectObject(p)[0];return Fe?Oo(Fe.point.x,Fe.point.z):null}function Ct(){Ne.disconnect(),De.disconnect(),P.removeEventListener("change",oe),cancelAnimationFrame(j),te.style.removeProperty("--tide"),T.dispose();const ve=new Set;a.traverse(b=>{var Qe;if(b instanceof qi&&b.dispose(),b instanceof Je||b instanceof Qa){b.geometry.dispose();for(const Ue of[b.material].flat())ve.has(Ue)||(ve.add(Ue),(Qe=Ue.map)==null||Qe.dispose(),Ue.dispose())}}),s.shadow.dispose(),r.dispose()}return{turn:Ze,magnify:ct,reset:$e,pick:wt,update:ft,dispose:Ct}}function $p(e){const n=ln.useContext(Io),t=ln.useRef(null),i=ln.useRef(null),r=ln.useRef(null);return ln.useEffect(()=>{const a=qp(t.current,e,n);if(!a){e.onUnavailable();return}return i.current=a,()=>{a.dispose(),i.current=null}},[]),ln.useEffect(()=>{var a;(a=i.current)==null||a.update(e)},[e.heat,e.active,e.rows,e.tokens,e.player,e.dice,e.draining]),Mt.jsxs(Mt.Fragment,{children:[Mt.jsx("canvas",{ref:t,className:"tabletop",tabIndex:0,"aria-label":(e.heat?"Column height shows each square’s share of all simulated rolls. ":"")+"Stanford campus in 3D on San Francisco Bay. Drag or use the arrow keys to rotate. End looks down from above. Home resets the view. Select any square in the landing chart.",onKeyDown:a=>{const o={ArrowLeft:()=>{var s;return(s=i.current)==null?void 0:s.turn(-.15,0)},ArrowRight:()=>{var s;return(s=i.current)==null?void 0:s.turn(.15,0)},ArrowUp:()=>{var s;return(s=i.current)==null?void 0:s.turn(0,.12)},ArrowDown:()=>{var s;return(s=i.current)==null?void 0:s.turn(0,-.12)},"+":()=>{var s;return(s=i.current)==null?void 0:s.magnify(1.15)},"-":()=>{var s;return(s=i.current)==null?void 0:s.magnify(.8695652173913044)},Home:()=>{var s;return(s=i.current)==null?void 0:s.reset()},End:()=>{var s;return(s=i.current)==null?void 0:s.reset(!0)}};o[a.key]&&(a.preventDefault(),o[a.key]())},onPointerDown:a=>{a.currentTarget.setPointerCapture(a.pointerId),r.current={x:a.clientX,y:a.clientY,moved:!1}},onPointerMove:a=>{var h,A;const o=r.current;if(!o){const g=((h=i.current)==null?void 0:h.pick(a.clientX,a.clientY))??null;e.onHover(g),a.currentTarget.style.cursor=g===null?"grab":"pointer";return}const s=a.clientX-o.x,p=a.clientY-o.y;!o.moved&&Math.hypot(s,p)<4||(a.currentTarget.style.cursor="grabbing",e.onHover(null),(A=i.current)==null||A.turn(-s*.007,p*.005),r.current={x:a.clientX,y:a.clientY,moved:!0})},onPointerUp:a=>{var o;if(r.current&&!r.current.moved){const s=(o=i.current)==null?void 0:o.pick(a.clientX,a.clientY);s!=null&&e.onSelect(s)}r.current=null,a.currentTarget.style.cursor="grab"},onPointerCancel:()=>{r.current=null},onPointerLeave:()=>e.onHover(null)}),e.cameraDock&&yo.createPortal(Mt.jsxs(ap,{className:"camera-tools","aria-label":"Camera controls",children:[Mt.jsx(Wn,{variant:"ghost",size:"icon-sm","aria-label":"Zoom out",onClick:()=>{var a;return(a=i.current)==null?void 0:a.magnify(1/1.15)},children:Mt.jsx(Xn,{name:"minus-sign"})}),Mt.jsx(Wn,{variant:"ghost",size:"icon-sm","aria-label":"Zoom in",onClick:()=>{var a;return(a=i.current)==null?void 0:a.magnify(1.15)},children:Mt.jsx(Xn,{name:"plus-sign"})}),Mt.jsx(Wn,{variant:"ghost",size:"icon-sm","aria-label":"View from above",title:"View from above (End)",onClick:()=>{var a;return(a=i.current)==null?void 0:a.reset(!0)},children:Mt.jsx(Xn,{name:"grid-view"})}),Mt.jsx(rp,{}),Mt.jsx(Wn,{variant:"ghost",size:"icon-sm","aria-label":"Reset camera",title:"Reset camera (Home)",onClick:()=>{var a;return(a=i.current)==null?void 0:a.reset()},children:Mt.jsx(Xn,{name:"reload"})})]}),e.cameraDock)]})}export{$p as default};
