import{$ as e,$t as t,A as n,An as r,B as i,Bn as a,C as o,D as s,Dn as c,E as l,En as u,F as d,Fn as f,G as p,Gn as m,Hn as h,I as g,In as _,J as v,K as y,Ln as b,M as x,Mn as S,N as C,Nn as w,O as T,On as E,P as D,Pn as O,Q as k,Qt as A,R as j,Rn as M,S as ee,Sn as te,T as N,Tn as P,U as F,Un as I,V as L,Vn as ne,W as R,Wn as z,X as re,Xt as ie,Y as B,Yt as V,Z as H,Zt as ae,_ as U,_n as oe,a as W,at as se,b as ce,bn as le,c as ue,cn as de,ct as fe,d as G,dt as pe,en as me,et as he,f as ge,fn as _e,ft as ve,g as ye,gn as be,h as xe,hn as Se,i as Ce,it as we,j as Te,jn as Ee,k as De,kn as K,l as Oe,ln as ke,lt as Ae,m as je,mn as Me,mt as Ne,nt as q,o as Pe,on as Fe,ot as Ie,pn as Le,q as J,r as Re,rt as Y,sn as X,st as ze,tn as Be,tt as Ve,u as He,un as Ue,ut as We,v as Ge,vn as Ke,vt as qe,w as Je,wn as Ye,x as Xe,y as Ze,yn as Qe,yt as $e,z as et,zn as tt}from"./detailData-D__qLKCC.js";import{a as nt,c as rt,i as it,o as at,r as ot,s as st,t as ct}from"./index-Cfyh6YMa.js";import{r as lt,t as ut}from"./district-6YnlwkAk.js";function dt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ft(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Q={common:{diffuse:{value:new ye(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new E(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ye(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new ye(0xffffff)},opacity:{value:1},center:{value:new E(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},pt={basic:{uniforms:h([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:h([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:h([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:h([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:h([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new ye(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:h([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:h([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:h([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:h([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:h([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:h([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:h([Q.common,Q.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:h([Q.lights,Q.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};pt.physical={uniforms:h([pt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new E(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new E},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new E},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var mt={r:0,b:0,g:0},ht=new re,gt=new B;gt.set(-1,0,0,0,1,0,0,0,1);function _t(e,t,n,r,i,o){let s=new ye(0),c=i===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),r=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?n.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,o),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=m(n);i&&i.isCubeTexture?(u===void 0&&(u=new H(new He(1,1,1),new ke({name:`BackgroundCubeMaterial`,uniforms:O(pt.backgroundCube.uniforms),vertexShader:pt.backgroundCube.vertexShader,fragmentShader:pt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ht.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(gt),u.material.toneMapped=U.getTransfer(i.colorSpace)!==X,(d!==i||f!==i.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(l===void 0&&(l=new H(new pe(2,2),new ke({name:`BackgroundMaterial`,uniforms:O(pt.background.uniforms),vertexShader:pt.background.vertexShader,fragmentShader:pt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=U.getTransfer(i.colorSpace)!==X,i.matrixAutoUpdate===!0&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,r){t.getRGB(mt,a(e)),n.buffers.color.setClear(mt.r,mt.g,mt.b,r,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function vt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function yt(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function bt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function xt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new We,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var St=class extends S{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ce(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new He(5,5,5),i=new ke({name:`CubemapFromEquirect`,uniforms:O(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=R),new Ge(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ct=256,wt=3,Tt=20,Et=256,Dt=16,Ot=3,kt=new K,At=new ye,jt=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ge(1,10,null),this._boxMesh=new H(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=kt}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(At));let h=new Ge(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ct,M(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ct:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Mt(e,!1,!1),n=Math.log2(e)-wt;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mt(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rt()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lt()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Pt(),this._integrationMaterial=Ft());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Dt);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ot)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Et*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=It());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Mt(e,t,n){return new St(e,{minFilter:p,generateMipmaps:t,type:et,colorSpace:J,depthBuffer:n})}function Nt(e,t,n){return new ke({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Pt(){return Nt(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Et}u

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
	`)}function Ft(){return Nt(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dt}},`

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
	`)}function It(){return Nt(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tt}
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
	`)}function Lt(){return Nt(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Rt(){return Nt(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zt(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new St(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new jt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new jt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Bt(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&m(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Vt(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ke:oe)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ht(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ut(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:b(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Wt(e,t,n){let i=new WeakMap,a=new r;function s(r,s,c){let l=r.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=i.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=s.morphAttributes.position!==void 0,n=s.morphAttributes.normal!==void 0,r=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),r===!0&&(p=3);let m=s.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new o(g,m,h,d);_.type=C,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let i=c[t],o=l[t],s=u[t],d=m*h*4*t;for(let t=0;t<i.count;t++){let c=t*v;e===!0&&(a.fromBufferAttribute(i,t),g[d+c+0]=a.x,g[d+c+1]=a.y,g[d+c+2]=a.z,g[d+c+3]=0),n===!0&&(a.fromBufferAttribute(o,t),g[d+c+4]=a.x,g[d+c+5]=a.y,g[d+c+6]=a.z,g[d+c+7]=0),r===!0&&(a.fromBufferAttribute(s,t),g[d+c+8]=a.x,g[d+c+9]=a.y,g[d+c+10]=a.z,g[d+c+11]=s.itemSize===4?a.w:1)}}f={count:d,texture:_,size:new E(m,h)},i.set(s,f);function y(){_.dispose(),i.delete(s),s.removeEventListener(`dispose`,y)}s.addEventListener(`dispose`,y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,r.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=s.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}return{update:s}}function Gt(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Kt={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function qt(e,t,n,r,i,a){let o=new S(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,u=null,d=null,f=new ge;f.setAttribute(`position`,new x([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new x([0,2,0,0,2,0],2));let p=new ae({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new H(f,p),h=new fe(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,C=[],w=!1;this.setSize=function(e,t){o.setSize(e,t),c!==null&&c.setSize(e,t),u!==null&&u.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){C=e,w=C.length>0&&C[0].isRenderPass===!0;let t=o.width,n=o.height;C.length>0&&c===null&&(c=new S(t,n,{type:et,depthBuffer:!1,stencilBuffer:!1}),u=new S(t,n,{type:et,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&C.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&d===null&&(d=new s(t,n),a===!0&&(d.format=l,d.type=te)),o.dispose(),o.depthTexture=r?d:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<C.length;e++){let i=C[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(d)}},this.begin=function(e,t){if(v||e.toneMapping===0&&C.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e,t){e.toneMapping=y,v=!0;let n=o,r=c;for(let i=0;i<C.length;i++){let a=C[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===c?u:c))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},U.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=Kt[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(m,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),f.dispose(),p.dispose()}}var Jt=new Me,Yt=new s(1,1),Xt=new Ze(1),Zt=new o,Qt=new ee,$t=new ce,en=[],tn=[],nn=new Float32Array(16),rn=new Float32Array(9),an=new Float32Array(4);function on(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=en[i];if(a===void 0&&(a=new Float32Array(i),en[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function sn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function cn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ln(e,t){let n=tn[t];n===void 0&&(n=new Int32Array(t),tn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function un(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function dn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2fv(this.addr,t),cn(n,t)}}function fn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sn(n,t))return;e.uniform3fv(this.addr,t),cn(n,t)}}function pn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4fv(this.addr,t),cn(n,t)}}function mn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cn(n,t)}else{if(sn(n,r))return;an.set(r),e.uniformMatrix2fv(this.addr,!1,an),cn(n,r)}}function hn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cn(n,t)}else{if(sn(n,r))return;rn.set(r),e.uniformMatrix3fv(this.addr,!1,rn),cn(n,r)}}function gn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cn(n,t)}else{if(sn(n,r))return;nn.set(r),e.uniformMatrix4fv(this.addr,!1,nn),cn(n,r)}}function _n(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function vn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2iv(this.addr,t),cn(n,t)}}function yn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3iv(this.addr,t),cn(n,t)}}function bn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4iv(this.addr,t),cn(n,t)}}function xn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Sn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2uiv(this.addr,t),cn(n,t)}}function Cn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3uiv(this.addr,t),cn(n,t)}}function wn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4uiv(this.addr,t),cn(n,t)}}function Tn(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function En(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Tn(Yt):Jt,n.setTexture2D(t||a,i)}function Dn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Qt,i)}function On(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Tn(Xt):$t,n.setTextureCube(t||a,i)}function kn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Zt,i)}function An(e){switch(e){case 5126:return un;case 35664:return dn;case 35665:return fn;case 35666:return pn;case 35674:return mn;case 35675:return hn;case 35676:return gn;case 5124:case 35670:return _n;case 35667:case 35671:return vn;case 35668:case 35672:return yn;case 35669:case 35673:return bn;case 5125:return xn;case 36294:return Sn;case 36295:return Cn;case 36296:return wn;case 35678:case 36198:case 36298:case 36306:case 35682:return En;case 35679:case 36299:case 36307:return Dn;case 35680:case 36300:case 36308:case 36293:return On;case 36289:case 36303:case 36311:case 36292:return kn}}function jn(e,t){e.uniform1fv(this.addr,t)}function Mn(e,t){let n=on(t,this.size,2);e.uniform2fv(this.addr,n)}function Nn(e,t){let n=on(t,this.size,3);e.uniform3fv(this.addr,n)}function Pn(e,t){let n=on(t,this.size,4);e.uniform4fv(this.addr,n)}function Fn(e,t){let n=on(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function In(e,t){let n=on(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ln(e,t){let n=on(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Rn(e,t){e.uniform1iv(this.addr,t)}function zn(e,t){e.uniform2iv(this.addr,t)}function Bn(e,t){e.uniform3iv(this.addr,t)}function Vn(e,t){e.uniform4iv(this.addr,t)}function Hn(e,t){e.uniform1uiv(this.addr,t)}function Un(e,t){e.uniform2uiv(this.addr,t)}function Wn(e,t){e.uniform3uiv(this.addr,t)}function Gn(e,t){e.uniform4uiv(this.addr,t)}function Kn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Tn(Yt):Jt;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function qn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Qt,a[e])}function Jn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Tn(Xt):$t;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Yn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Zt,a[e])}function Xn(e){switch(e){case 5126:return jn;case 35664:return Mn;case 35665:return Nn;case 35666:return Pn;case 35674:return Fn;case 35675:return In;case 35676:return Ln;case 5124:case 35670:return Rn;case 35667:case 35671:return zn;case 35668:case 35672:return Bn;case 35669:case 35673:return Vn;case 5125:return Hn;case 36294:return Un;case 36295:return Wn;case 36296:return Gn;case 35678:case 36198:case 36298:case 36306:case 35682:return Kn;case 35679:case 36299:case 36307:return qn;case 35680:case 36300:case 36308:case 36293:return Jn;case 36289:case 36303:case 36311:case 36292:return Yn}}var Zn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=An(t.type)}},Qn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xn(t.type)}},$n=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},er=/(\w+)(\])?(\[|\.)?/g;function tr(e,t){e.seq.push(t),e.map[t.id]=t}function nr(e,t,n){let r=e.name,i=r.length;for(er.lastIndex=0;;){let a=er.exec(r),o=er.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){tr(n,l===void 0?new Zn(s,e,t):new Qn(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new $n(s),tr(n,e)),n=e}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);nr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ir(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ar=37297,or=0;function sr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var cr=new B;function lr(e){U._getMatrix(cr,U.workingColorSpace,e);let t=`mat3( ${cr.elements.map(e=>e.toFixed(4))} )`;switch(U.getTransfer(e)){case v:return[t,`LinearTransferOETF`];case X:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ur(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+sr(e.getShaderSource(t),r)}return i}function dr(e,t){let n=lr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var fr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function pr(e,t){let n=fr[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var mr=new K;function hr(){return U.getLuminanceCoefficients(mr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mr.x.toFixed(4)}, ${mr.y.toFixed(4)}, ${mr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function gr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yr).join(`
`)}function _r(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function vr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function yr(e){return e!==``}function br(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sr=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cr(e){return e.replace(Sr,wr)}function wr(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Cr(n)}var Tr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Er(e){return e.replace(Tr,Dr)}function Dr(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Or(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var kr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ar(e){return kr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var jr={302:`ENVMAP_MODE_REFRACTION`};function Mr(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:jr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Nr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Pr(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Nr[e.combine]||`ENVMAP_BLENDING_NONE`}function Fr(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ar(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Mr(n),d=Pr(n),f=gr(n),p=_r(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yr).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yr).join(`
`),g.length>0&&(g+=`
`)):(h=[Or(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yr).join(`
`),g=[Or(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:pr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,dr(`linearToOutputTexel`,n.outputColorSpace),hr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yr).join(`
`)),o=Cr(o),o=br(o,n),o=xr(o,n),s=Cr(s),s=br(s,n),s=xr(s,n),o=Er(o),s=Er(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,x=ir(i,i.VERTEX_SHADER,v),S=ir(i,i.FRAGMENT_SHADER,y);i.attachShader(m,x),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,S);else{let e=ur(i,x,`vertex`),n=ur(i,S,`fragment`);b(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(x),i.deleteShader(S),w=new rr(i,m),T=vr(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,ar)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=or++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var Ir=0,Lr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rr(e),t.set(e,n)),n}},Rr=class{constructor(e){this.id=Ir++,this.code=e,this.usedTimes=0}};function zr(e){return e===1030||e===37490||e===36285}function Br(e,t,n,r,i,a){let o=new F,s=new Lr,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=pt[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,N=!!i.matcap,P=!!b,F=P&&b.isPMREMTexture===!0,I=!!i.aoMap,L=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,R=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,B=!!i.metalnessMap,V=!!i.roughnessMap,H=i.anisotropy>0,ae=i.clearcoat>0,oe=i.diffuseRoughness>0,W=i.dispersion>0,se=i.retroreflectivity>0,ce=i.iridescence>0,le=i.sheen>0,ue=i.transmission>0,de=H&&!!i.anisotropyMap,fe=ae&&!!i.clearcoatMap,G=ae&&!!i.clearcoatNormalMap,pe=ae&&!!i.clearcoatRoughnessMap,me=oe&&!!i.diffuseRoughnessMap,he=ce&&!!i.iridescenceMap,ge=ce&&!!i.iridescenceThicknessMap,_e=le&&!!i.sheenColorMap,ve=le&&!!i.sheenRoughnessMap,ye=!!i.specularMap,be=!!i.specularColorMap,xe=!!i.specularIntensityMap,Se=ue&&!!i.transmissionMap,Ce=ue&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,De=!!i.alphaHash,K=!!i.extensions,Oe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Oe=e.toneMapping);let ke=F?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ae={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:U.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:N,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:F,envMapMaxLod:F?ke.length-1:null,envMapSize:F?ke[0].width:null,aoMap:I,lightMap:L,bumpMap:ne,normalMap:R,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:R&&i.normalMapType===1,normalMapTangentSpace:R&&i.normalMapType===0,packedNormalMap:R&&i.normalMapType===0&&zr(i.normalMap.format),metalnessMap:B,roughnessMap:V,anisotropy:H,anisotropyMap:de,clearcoat:ae,clearcoatMap:fe,clearcoatNormalMap:G,clearcoatRoughnessMap:pe,diffuseRoughness:oe,diffuseRoughnessMap:me,dispersion:W,retroreflection:se,iridescence:ce,iridescenceMap:he,iridescenceThicknessMap:ge,sheen:le,sheenColorMap:_e,sheenRoughnessMap:ve,specularMap:ye,specularColorMap:be,specularIntensityMap:xe,transmission:ue,transmissionMap:Se,thicknessMap:Ce,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:De,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:I&&p(i.aoMap.channel),lightMapUv:L&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:R&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:B&&p(i.metalnessMap.channel),roughnessMapUv:V&&p(i.roughnessMap.channel),anisotropyMapUv:de&&p(i.anisotropyMap.channel),clearcoatMapUv:fe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:G&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:he&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ve&&p(i.sheenRoughnessMap.channel),specularMapUv:ye&&p(i.specularMap.channel),specularColorMapUv:be&&p(i.specularColorMap.channel),specularIntensityMapUv:xe&&p(i.specularIntensityMap.channel),transmissionMapUv:Se&&p(i.transmissionMap.channel),thicknessMapUv:Ce&&p(i.thicknessMap.channel),alphaMapUv:Te&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(R||H),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Te),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&R===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&U.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&U.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:K&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(K&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=pt[t];n=Qe.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Fr(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Vr(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Hr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ur(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Wr(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Hr),r.length>1&&r.sort(t||Ur),i.length>1&&i.sort(t||Ur)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Gr(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Wr,e.set(t,[i])):n>=r.length?(i=new Wr,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Kr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new ye};break;case`SpotLight`:n={position:new K,direction:new K,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new ye,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new ye,groundColor:new ye};break;case`RectAreaLight`:n={color:new ye,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function qr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new E};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new E,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Jr=0;function Yr(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Xr(e){let t=new Kr,n=qr(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new re,o=new re;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Yr);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Jr++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Zr(e){let t=new Xr(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Qr(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Zr(e),t.set(n,[a])):r>=i.length?(a=new Zr(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var $r=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ei=`uniform sampler2D shadow_pass;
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
}`,ti=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],ni=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],ri=new re,ii=new K,ai=new K;function oi(t,n,i){let a=new d,o=new E,c=new E,l=new r,u=new e,f=new he,p={},m=i.maxTextureSize,h={0:1,1:0,2:2},g=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new E},radius:{value:4}},vertexShader:$r,fragmentShader:ei}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let v=new ge;v.setAttribute(`position`,new G(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new H(v,g),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(e,n,r){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||e.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let i=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=x!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let i=0,u=e.length;i<u;i++){let u=e[i],d=u.shadow;if(d===void 0){z(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;o.copy(d.mapSize);let h=d.getFrameExtents();o.multiply(h),c.copy(d.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(c.x=Math.floor(m/h.x),o.x=c.x*h.x,d.mapSize.x=c.x),o.y>m&&(c.y=Math.floor(m/h.y),o.y=c.y*h.y,d.mapSize.y=c.y));let g=t.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new S(o.x,o.y,{format:V,type:et,minFilter:R,magFilter:R,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new s(o.x,o.y,C),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=N,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=we,d.map.depthTexture.magFilter=we}else u.isPointLight?(d.map=new St(o.x),d.map.depthTexture=new Ze(o.x,Ye)):(d.map=new S(o.x,o.y),d.map.depthTexture=new s(o.x,o.y,Ye)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=N,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=R,d.map.depthTexture.magFilter=R):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=we,d.map.depthTexture.magFilter=we);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==o.x||d.map.height!==o.y)&&d.map.setSize(o.x,o.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,r);let v=d.camera.layers.mask&0xfffffffe?d.camera.layers:r.layers;for(let e=0;e<_;e++){let i=d.getCamera(e);if(u.isPointLight){let t=d.camera,n=d.matrix,r=u.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),ii.setFromMatrixPosition(u.matrixWorld),t.position.copy(ii),ai.copy(t.position),ai.add(ti[e]),t.up.copy(ni[e]),t.lookAt(ai),t.updateMatrixWorld(),n.makeTranslation(-ii.x,-ii.y,-ii.z),ri.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ri,t.coordinateSystem,t.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)t.setRenderTarget(d.map,e),t.clear();else{e===0&&(t.setRenderTarget(d.map),t.clear());let n=d.getViewport(e);l.set(c.x*n.x,c.y*n.y,c.x*n.z,c.y*n.w),f.viewport(l)}a=d.getFrustum(e),D(n,r,i,u,v,this.type)}d.isPointLightShadow!==!0&&this.type===3&&w(d,r),d.needsUpdate=!1}x=this.type,b.needsUpdate=!1,t.setRenderTarget(i,u,d)};function w(e,r){let i=n.update(y);g.defines.VSM_SAMPLES!==e.blurSamples&&(g.defines.VSM_SAMPLES=e.blurSamples,_.defines.VSM_SAMPLES=e.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),e.mapPass===null?e.mapPass=new S(o.x,o.y,{format:V,type:et}):(e.mapPass.width!==e.map.width||e.mapPass.height!==e.map.height)&&e.mapPass.setSize(e.map.width,e.map.height),g.uniforms.shadow_pass.value=e.map.depthTexture,g.uniforms.resolution.value.set(e.map.width,e.map.height),g.uniforms.radius.value=e.radius,t.setRenderTarget(e.mapPass),t.clear(),t.renderBufferDirect(r,null,i,g,y,null),_.uniforms.shadow_pass.value=e.mapPass.texture,_.uniforms.resolution.value.set(e.map.width,e.map.height),_.uniforms.radius.value=e.radius,t.setRenderTarget(e.map),t.clear(),t.renderBufferDirect(r,null,i,_,y,null)}function T(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?f:u,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=p[e];r===void 0&&(r={},p[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,O)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?h[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function D(e,r,i,o,s,c){if(e.visible===!1)return;if(e.layers.test(s)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&c===3)&&(!e.frustumCulled||e.intersectsFrustum(a))){e.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,e.matrixWorld);let a=n.update(e),s=e.material;if(Array.isArray(s)){let n=a.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=s[u.materialIndex];if(d&&d.visible){let n=T(e,d,o,c);e.onBeforeShadow(t,e,r,i,a,n,u),t.renderBufferDirect(i,null,a,n,e,u),e.onAfterShadow(t,e,r,i,a,n,u)}}}else if(s.visible){let n=T(e,s,o,c);e.onBeforeShadow(t,e,r,i,a,n,null),t.renderBufferDirect(i,null,a,n,e,null),e.onAfterShadow(t,e,r,i,a,n,null)}}let l=e.children;for(let e=0,t=l.length;e<t;e++)D(l[e],r,i,o,s,c)}function O(e){e.target.removeEventListener(`dispose`,O);for(let t in p){let n=p[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function si(e,t){function n(){let t=!1,n=new r,i=null,a=new r(0,0,0,0);return{setMask:function(n){i!==n&&!t&&(e.colorMask(n,n,n,n),i=n)},setLocked:function(e){t=e},setClear:function(t,r,i,o,s){s===!0&&(t*=o,r*=o,i*=o),n.set(t,r,i,o),a.equals(n)===!1&&(e.clearColor(t,r,i,o),a.copy(n))},reset:function(){t=!1,i=null,a.set(-1,0,0,0)}}}function i(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?V(e.DEPTH_TEST):H(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Be[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function a(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?V(e.STENCIL_TEST):H(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let o=new n,s=new i,c=new a,l={},u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,x=null,S=null,C=null,w=null,T=null,E=new ye(0,0,0),D=0,O=!1,k=null,A=null,j=null,M=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},ne=e.getParameter(e.SCISSOR_BOX),R=e.getParameter(e.VIEWPORT),z=new r().fromArray(ne),re=new r().fromArray(R);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),c.setClear(0),V(e.DEPTH_TEST),s.setFunc(3),ue(!1),de(1),V(e.CULL_FACE),ce(0);function V(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function H(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function ae(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function U(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function oe(t){return g!==t&&(e.useProgram(t),g=t,!0)}let W={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};W[103]=e.MIN,W[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)_===!0&&(H(e.BLEND),_=!1);else if(_===!1&&(V(e.BLEND),_=!0),t!==5){if(t!==v||u!==O){if((y!==100||C!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,C=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:b(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:b(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:b(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:b(`WebGLState: Invalid blending: `,t)}x=null,S=null,w=null,T=null,E.set(0,0,0),D=0,v=t,O=u}}else a||=n,o||=r,s||=i,(n!==y||a!==C)&&(e.blendEquationSeparate(W[n],W[a]),y=n,C=a),(r!==x||i!==S||o!==w||s!==T)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),x=r,S=i,w=o,T=s),(c.equals(E)===!1||l!==D)&&(e.blendColor(c.r,c.g,c.b,l),E.copy(c),D=l),v=t,O=!1}function le(t,n){t.side===2?H(e.CULL_FACE):V(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ue(r),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),s.setFunc(t.depthFunc),s.setTest(t.depthTest),s.setMask(t.depthWrite),o.setMask(t.colorWrite);let i=t.stencilWrite;c.setTest(i),i&&(c.setMask(t.stencilWriteMask),c.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),c.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),G(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?V(e.SAMPLE_ALPHA_TO_COVERAGE):H(e.SAMPLE_ALPHA_TO_COVERAGE)}function ue(t){k!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),k=t)}function de(t){t===0?H(e.CULL_FACE):(V(e.CULL_FACE),t!==A&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),A=t}function fe(t){t!==j&&(N&&e.lineWidth(t),j=t)}function G(t,n,r){t?(V(e.POLYGON_OFFSET_FILL),(M!==n||ee!==r)&&(M=n,ee=r,s.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):H(e.POLYGON_OFFSET_FILL)}function pe(t){t?V(e.SCISSOR_TEST):H(e.SCISSOR_TEST)}function me(t){t===void 0&&(t=e.TEXTURE0+te-1),I!==t&&(e.activeTexture(t),I=t)}function he(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+te-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)}function ge(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function _e(){try{e.compressedTexImage2D(...arguments)}catch(e){b(`WebGLState:`,e)}}function ve(){try{e.compressedTexImage3D(...arguments)}catch(e){b(`WebGLState:`,e)}}function be(){try{e.texSubImage2D(...arguments)}catch(e){b(`WebGLState:`,e)}}function xe(){try{e.texSubImage3D(...arguments)}catch(e){b(`WebGLState:`,e)}}function Se(){try{e.compressedTexSubImage2D(...arguments)}catch(e){b(`WebGLState:`,e)}}function Ce(){try{e.compressedTexSubImage3D(...arguments)}catch(e){b(`WebGLState:`,e)}}function we(){try{e.texStorage2D(...arguments)}catch(e){b(`WebGLState:`,e)}}function Te(){try{e.texStorage3D(...arguments)}catch(e){b(`WebGLState:`,e)}}function Ee(){try{e.texImage2D(...arguments)}catch(e){b(`WebGLState:`,e)}}function De(){try{e.texImage3D(...arguments)}catch(e){b(`WebGLState:`,e)}}function K(t){return f[t]===void 0?e.getParameter(t):f[t]}function Oe(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function ke(t){z.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),z.copy(t))}function Ae(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))}function je(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Me(t,n,r){let i=u.get(n).get(t);l[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),l[i]=r)}function Ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},I=null,L={},p={},l={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,x=null,S=null,C=null,w=null,T=null,E=new ye(0,0,0),D=0,O=!1,k=null,A=null,j=null,M=null,ee=null,z.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),c.reset()}return{buffers:{color:o,depth:s,stencil:c},enable:V,disable:H,bindFramebuffer:ae,drawBuffers:U,useProgram:oe,setBlending:ce,setMaterial:le,setFlipSided:ue,setCullFace:de,setLineWidth:fe,setPolygonOffset:G,setScissorTest:pe,activeTexture:me,bindTexture:he,unbindTexture:ge,compressedTexImage2D:_e,compressedTexImage3D:ve,texImage2D:Ee,texImage3D:De,pixelStorei:Oe,getParameter:K,updateUBOMapping:je,uniformBlockBinding:Me,texStorage2D:we,texStorage3D:Te,texSubImage2D:be,texSubImage3D:xe,compressedTexSubImage2D:Se,compressedTexSubImage3D:Ce,scissor:ke,viewport:Ae,reset:Ne}}function ci(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new E,d=new WeakMap,f=new Set,m,h=new WeakMap,g=new Set,x=new FinalizationRegistry(e=>g.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):_(`canvas`)}function w(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=C(n,a));let o=t?C(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function D(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?v:U.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),x.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),x.unregister(t))}function te(e){P(e.target)}function N(e){F(e.target)}function P(e){e.removeEventListener(`dispose`,te),ee(e),I(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function F(e){e.removeEventListener(`dispose`,N),ee(e),ne(e)}function I(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&L(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}function L(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],o.memory.textures--}function ne(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&P(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let re=0;function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function B(t,i){let a=r.get(t);if(t.isVideoTexture&&be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function V(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let H={[me]:e.REPEAT,[xe]:e.CLAMP_TO_EDGE,[Y]:e.MIRRORED_REPEAT},ae={[we]:e.NEAREST,[Ie]:e.NEAREST_MIPMAP_NEAREST,[se]:e.NEAREST_MIPMAP_LINEAR,[R]:e.LINEAR,[y]:e.LINEAR_MIPMAP_NEAREST,[p]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function W(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,H[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,H[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,H[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),M(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let s=ie(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&L(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let u=ce(t,o),d=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let p=r.get(d);if(d.version!==p.__version||u===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=U.getPrimaries(U.workingColorSpace),r=o.colorSpace===``?null:U.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=w(o.image,!1,i.maxTextureSize);t=Se(o,t);let r=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=k(o.internalFormat,r,m,o.normalized,o.colorSpace,o.isVideoTexture);W(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=p.__version===void 0||u===!0,b=d.dataReady,x=j(o,t);if(o.isDepthTexture)h=A(o.format===l,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height),b&&ue(o,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,_[0].width,_[0].height,t.depth);for(let i=0,a=_.length;i<a;i++)if(g=_[i],o.format!==1023){if(r!==null){if(v){if(b){if(o.layerUpdates.size>0){let t=tt(g.width,g.height,o.format,o.type);for(let a of o.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],o.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,t.width,t.height,t.depth),b){if(o.layerUpdates.size>0){let i=tt(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,m,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,m,t.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,h,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,m,t.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<x;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Ce(_[0]);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,g):n.texImage2D(e.TEXTURE_2D,t,h,r,m,g);o.generateMipmaps=!1}else if(v){if(y){let r=Ce(t);n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,m,t);T(o)&&o.mipmapsAutoUpdate===!0&&D(c),p.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),u=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=U.getPrimaries(U.workingColorSpace),r=o.colorSpace===``?null:U.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=w(o.image[e],!0,i.maxCubemapSize):h[e]=m?o.image[e].image:o.image[e],h[e]=Se(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=k(o.internalFormat,_,v,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,x=d.__version===void 0||c===!0,S=u.dataReady,C=j(o,g);W(e.TEXTURE_CUBE_MAP,o);let E;if(o.isDepthTexture){if(y=A(o.format===l,o.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,g.width,g.height);for(let t=0;t<6;t++){E=h[t].mipmaps;for(let r=0;r<E.length;r++){let i=E[r];o.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(E=o.mipmaps,b&&x){E.length>0&&C++;let t=Ce(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<E.length;r++){let i=E[r].image[t].image;b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<E.length;r++){let i=E[r];b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}T(o)&&o.mipmapsAutoUpdate===!0&&D(e.TEXTURE_CUBE_MAP),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function G(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=k(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=k(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?V(i.depthTexture,0):B(i.depthTexture,0);let u=c.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(U.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):b(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=re;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),re+=1,e},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(e){re=e},this.setTexture2D=B,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=V,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&G(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,N),M(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),W(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)G(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else G(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?D(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),W(c,a),G(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),T(a)&&D(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),W(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)G(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else G(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?D(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=G,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?F(t):P(t))}g.clear(),f.clear()}}function li(e,t){function n(n,r=``){let i,a=U.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ui=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,di=`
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

}`,fi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Te(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ke({vertexShader:ui,fragmentShader:di,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pi=class extends n{constructor(e,t){super();let n=this,i=null,a=1,o=null,c=`local-floor`,u=1,d=null,f=null,p=null,m=null,h=null,g=null,_=typeof XRWebGLBinding<`u`,v=new fi,y={},b=t.getContextAttributes(),x=null,C=null,T=[],D=[],O=new E,k=null,A=null,j=new Ae;j.viewport=new r;let M=new Ae;M.viewport=new r;let ee=[j,M],P=new ue,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=T[e];return t===void 0&&(t=new w,T[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=T[e];return t===void 0&&(t=new w,T[e]=t),t.getGripSpace()},this.getHand=function(e){let t=T[e];return t===void 0&&(t=new w,T[e]=t),t.getHandSpace()};function L(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=T[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){i.removeEventListener(`select`,L),i.removeEventListener(`selectstart`,L),i.removeEventListener(`selectend`,L),i.removeEventListener(`squeeze`,L),i.removeEventListener(`squeezestart`,L),i.removeEventListener(`squeezeend`,L),i.removeEventListener(`end`,ne),i.removeEventListener(`inputsourceschange`,R);for(let e=0;e<T.length;e++){let t=D[e];t!==null&&(D[e]=null,T[e].disconnect(t))}F=null,I=null,v.reset();for(let e in y)delete y[e];if(e.setRenderTarget(x),h=null,m=null,p=null,i=null,C=null,H.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(i,t)),p},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(r){if(i=r,i!==null){if(x=e.getRenderTarget(),i.addEventListener(`select`,L),i.addEventListener(`selectstart`,L),i.addEventListener(`selectend`,L),i.addEventListener(`squeeze`,L),i.addEventListener(`squeezestart`,L),i.addEventListener(`squeezeend`,L),i.addEventListener(`end`,ne),i.addEventListener(`inputsourceschange`,R),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,r=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?l:N,r=b.stencil?te:Ye);let c={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:a};p=this.getBinding(),m=p.createProjectionLayer(c),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),C=new S(m.textureWidth,m.textureHeight,{format:qe,type:le,depthTexture:new s(m.textureWidth,m.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),C=new S(h.framebufferWidth,h.framebufferHeight,{format:qe,type:le,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(u),d=null,o=await i.requestReferenceSpace(c),H.setContext(i),H.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function R(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,T[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<T.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=T[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let r=e.parent,a=P.cameras;re(P,r);for(let e=0;e<a.length;e++)re(a[e],r);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,P,r)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ne*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(m!==null||h!==null)return u},this.setFoveation=function(e){u=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(P)},this.getCameraTexture=function(e){return y[e]};let B=null;function V(t,a){if(f=a.getViewerPose(d||o),g=a,f!==null){let t=f.views;h!==null&&(e.setRenderTargetFramebuffer(C,h.framebuffer),e.setRenderTarget(C));let a=!1;t.length!==P.cameras.length&&(P.cameras.length=0,a=!0);for(let n=0;n<t.length;n++){let i=t[n],o=null;if(h!==null)o=h.getViewport(i);else{let t=p.getViewSubImage(m,i);o=t.viewport,n===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let s=ee[n];s===void 0&&(s=new Ae,s.layers.enable(n),s.viewport=new r,ee[n]=s),s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(i.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(o.x,o.y,o.width,o.height),n===0&&(P.matrix.copy(s.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),a===!0&&P.cameras.push(s)}let o=i.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&_){p=n.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,i.renderState)}if(o&&o.includes(`camera-access`)&&_){e.state.unbindTexture(),p=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new Te,y[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<T.length;e++){let t=D[e],n=T[e];t!==null&&n!==void 0&&n.update(t,a,d||o)}B&&B(t,a),a.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:a}),g=null}let H=new dt;H.setAnimationLoop(V),this.setAnimationLoop=function(e){B=e},this.dispose=function(){}}},mi=new re,hi=new B;hi.set(-1,0,0,0,1,0,0,0,1);function gi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,a(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?o(e,t):t.isMeshLambertMaterial?(o(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(o(e,t),f(e,t)):t.isMeshPhongMaterial?(o(e,t),d(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(o(e,t),p(e,t),t.isMeshPhysicalMaterial&&m(e,t,i)):t.isMeshMatcapMaterial?(o(e,t),h(e,t)):t.isMeshDepthMaterial?o(e,t):t.isMeshDistanceMaterial?(o(e,t),g(e,t)):t.isMeshNormalMaterial?o(e,t):t.isLineBasicMaterial?(s(e,t),t.isLineDashedMaterial&&c(e,t)):t.isPointsMaterial?l(e,t,n,r):t.isSpriteMaterial?u(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function o(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(mi.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(hi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function s(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function c(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function l(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function d(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function f(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function p(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function m(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function h(e,t){t.matcap&&(e.matcap.value=t.matcap)}function g(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function _i(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var vi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function bi(){return yi===null&&(yi=new Je(vi,16,16,V,et),yi.name=`DFG_LUT`,yi.minFilter=R,yi.magFilter=R,yi.wrapS=xe,yi.wrapT=xe,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var xi=class{constructor(e={}){let{canvas:n=f(),context:i=null,depth:a=!0,stencil:o=!1,alpha:s=!1,antialias:l=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:h=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:y=!1,outputBufferType:x=le}=e;this.isWebGLRenderer=!0;let C;if(i!==null){if(typeof WebGLRenderingContext<`u`&&i instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);C=i.getContextAttributes().alpha}else C=s;let w=x,T=new Set([$e,ie,t]),E=new Set([le,Ye,c,te,P,u]),D=new Uint32Array(4),O=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[]},A=null,j=null,M=[],ee=[],N=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,L=!1,R=null,B=null,V=null,H=null;this._outputColorSpace=Fe;let ae=0,oe=0,W=null,se=-1,ce=null,ue=new r,de=new r,fe=null,G=new ye(0),pe=0,me=n.width,he=n.height,ge=1,_e=null,ve=null,be=new r(0,0,me,he),xe=new r(0,0,me,he),Se=!1,Ce=new d,we=new g,Te=!1,De=!1,Oe=new re,ke=new K,Ae=new r,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return W===null?ge:1}let q=i;function Pe(e,t){return n.getContext(e,t)}let Ie,Le,J,Re,Y,X,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Xe,Ze,Qe,tt,nt,rt,it;try{let e={alpha:!0,depth:a,stencil:o,antialias:l,premultipliedAlpha:m,preserveDrawingBuffer:h,powerPreference:_,failIfMajorPerformanceCaveat:v};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r187`),n.addEventListener(`webglcontextlost`,st,!1),n.addEventListener(`webglcontextrestored`,ct,!1),n.addEventListener(`webglcontextcreationerror`,lt,!1),q===null){let t=`webgl2`;if(q=Pe(t,e),q===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw n.removeEventListener(`webglcontextlost`,st,!1),n.removeEventListener(`webglcontextrestored`,ct,!1),n.removeEventListener(`webglcontextcreationerror`,lt,!1),b(`WebGLRenderer: `+e.message),e}function at(){Ie=new Bt(q),Ie.init(),nt=new li(q,Ie),Le=new bt(q,Ie,e,nt),J=new si(q,Ie),Le.reversedDepthBuffer&&y&&J.buffers.depth.setReversed(!0),B=q.createFramebuffer(),V=q.createFramebuffer(),H=q.createFramebuffer(),Re=new Ut(q),Y=new Vr,X=new ci(q,Ie,J,Y,Le,nt,Re),ze=new zt(F),Be=new ft(q),rt=new vt(q,Be),Ve=new Vt(q,Be,Re,rt),He=new Gt(q,Ve,Be,rt,Re),Ze=new Wt(q,Le,X),qe=new xt(Y),Ue=new Br(F,ze,Ie,Le,rt,qe),We=new gi(F,Y),Ge=new Gr,Ke=new Qr(Ie),Xe=new _t(F,ze,J,He,C,m),Je=new oi(F,He,Le),it=new _i(q,Re,Le,J),Qe=new yt(q,Ie,Re),tt=new Ht(q,Ie,Re),Re.programs=Ue.programs,F.capabilities=Le,F.extensions=Ie,F.properties=Y,F.renderLists=Ge,F.shadowMap=Je,F.state=J,F.info=Re}w!==1009&&(N=new qt(w,n.width,n.height,l,a,o));let ot=new pi(F,q);this.xr=ot,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,t,r=!0){ot.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=t,n.width=Math.floor(e*ge),n.height=Math.floor(t*ge),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,t,r){me=e,he=t,ge=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(w===1009)b(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),J.viewport(ue.copy(be).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),J.scissor(de.copy(xe).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){J.setScissorTest(Se=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(W!==null){let t=W.texture.format;e=T.has(t)}if(e){let e=W.texture.type,t=E.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(D[0]=i,D[1]=a,D[2]=o,D[3]=r,q.clearBufferuiv(q.COLOR,0,D)):(O[0]=i,O[1]=a,O[2]=o,O[3]=r,q.clearBufferiv(q.COLOR,0,O))}else r|=q.COLOR_BUFFER_BIT}t&&(r|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&q.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,st,!1),n.removeEventListener(`webglcontextrestored`,ct,!1),n.removeEventListener(`webglcontextcreationerror`,lt,!1),Xe.dispose(),Ge.dispose(),Ke.dispose(),X.dispose(),Y.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),rt.dispose(),it.dispose(),Ue.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,gt),ot.removeEventListener(`sessionend`,St),Ct.stop()};function st(e){e.preventDefault(),ne(`WebGLRenderer: Context Lost.`),L=!0}function ct(){ne(`WebGLRenderer: Context Restored.`),L=!1;let e=Re.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;at(),Re.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function lt(e){b(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),Z(t)}function Z(e){Q(e),Y.remove(e)}function Q(e){let t=Y.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Pt(e,t,n,r,i);J.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Be.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(J.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(q.LINES)):g.setMode(q.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),J.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(q.LINES):i.isLineLoop?g.setMode(q.LINE_LOOP):g.setMode(q.LINE_STRIP)}else i.isPoints?g.setMode(q.POINTS):i.isSprite&&g.setMode(q.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=Y.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(q,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),Te===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,At(e,t,r),e.side=0,e.needsUpdate=!0,At(e,t,r),e.side=2):At(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),j=Ke.get(n),j.init(t),ee.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),R!==null&&R.updateLights(j.state.lightsArray),De=this.localClippingEnabled,Te=qe.init(this.clippingPlanes,De),Te===!0&&qe.setGlobalState(this.clippingPlanes,t),R!==null&&Je.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),j=ee.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Y.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){Ct.stop()}function St(){Ct.start()}let Ct=new dt;Ct.setAnimationLoop(ht),typeof self<`u`&&Ct.setContext(self),this.setAnimationLoop=function(e){mt=e,ot.setAnimationLoop(e),e===null?Ct.stop():Ct.start()},ot.addEventListener(`sessionstart`,gt),ot.addEventListener(`sessionend`,St),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){b(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(L===!0)return;R!==null&&R.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=N!==null&&(W===null||n)&&N.begin(F,W);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,W),j=Ke.get(e,ee.length),j.init(t),j.state.textureUnits=X.getTextureUnits(),ee.push(j),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(Oe,Ee,t.reversedDepth),De=this.localClippingEnabled,Te=qe.init(this.clippingPlanes,De),A=Ge.get(e,M.length),A.init(),M.push(A),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,F.sortObjects)}wt(e,t,0,F.sortObjects),A.finish(),R!==null&&R.updateLights(j.state.lightsArray),F.sortObjects===!0&&A.sort(_e,ve),Me=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Me&&Xe.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&qe.beginShadows();let i=j.state.shadowsArray;if(Je.render(i,e,t),Te===!0&&qe.endShadows(),(r&&N.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Et(n,r,e,i[t]);Me&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(A,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),Me&&Xe.render(e),Tt(A,e,t)}W!==null&&oe===0&&(X.updateMultisampleRenderTarget(W),X.updateRenderTargetMipmap(W)),r&&N.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),rt.resetDefaultState(),se=-1,ce=null,ee.pop(),ee.length>0?(j=ee[ee.length-1],X.setTextureUnits(j.state.textureUnits),Te===!0&&qe.setGlobalState(F.clippingPlanes,j.state.camera)):j=null,M.pop(),A=M.length>0?M[M.length-1]:null,R!==null&&R.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=He.update(e),a=e.material;a.visible&&A.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&A.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Te===!0&&qe.setGlobalState(F.clippingPlanes,n),r&&J.viewport(ue.copy(r)),i.length>0&&Dt(i,t,n),a.length>0&&Dt(a,t,n),o.length>0&&Dt(o,t,n),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new S(1,1,{generateMipmaps:!0,type:e?et:le,minFilter:p,samples:Math.max(4,Le.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:U.workingColorSpace})}let i=j.state.transmissionRenderTarget[r.id],a=r.viewport||ue;i.setSize(a.z*F.transmissionResolutionScale,a.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),l=F.getActiveMipmapLevel();F.setRenderTarget(i),F.getClearColor(G),pe=F.getClearAlpha(),pe<1&&F.setClearColor(0xffffff,.5),F.clear(),Me&&Xe.render(n);let u=F.toneMapping;F.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Te===!0&&qe.setGlobalState(F.clippingPlanes,r),Dt(e,n,r),X.updateMultisampleRenderTarget(i),X.updateRenderTargetMipmap(i),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ot(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(X.updateMultisampleRenderTarget(i),X.updateRenderTargetMipmap(i))}F.setRenderTarget(s,c,l),F.setClearColor(G,pe),d!==void 0&&(r.viewport=d),F.toneMapping=u}function Dt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ot(o,t,n,s,l,c)}}function Ot(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function kt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function At(e,t,n){t.isScene!==!0&&(t=je);let r=Y.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=Ue.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,F),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),Nt(e,s),r.needsLights=It(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=kt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function jt(e,t,n,r,i){let a=Y.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=At(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=rr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=Y.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Pt(e,t,n,r,i){t.isScene!==!0&&(t=je),X.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=W===null?F.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:U.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Y.get(r),y=j.state.lights;if(Te===!0&&(De===!0||e!==ce)){let t=e===ce&&r.id===se;qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===kt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?jt(r,t,i,s,h):At(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(J.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==se&&(se=r.id,w=!0),C||ce!==e){J.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(q,`projectionMatrix`,e.projectionMatrix),E.setValue(q,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(q,ke.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(q,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(q,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(q,`sunShadowMap`,y.state.sunShadowMap,X),y.state.directionalShadowMap.length>0&&E.setValue(q,`directionalShadowMap`,y.state.directionalShadowMap,X),y.state.spotShadowMap.length>0&&E.setValue(q,`spotShadowMap`,y.state.spotShadowMap,X),y.state.pointShadowMap.length>0&&E.setValue(q,`pointShadowMap`,y.state.pointShadowMap,X)),i.isSkinnedMesh){E.setOptional(q,i,`bindMatrix`),E.setOptional(q,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(q,`boneTexture`,e.boneTexture,X))}i.isBatchedMesh&&(E.setOptional(q,i,`batchingTexture`),E.setValue(q,`batchingTexture`,i._matricesTexture,X),E.setOptional(q,i,`batchingIdTexture`),E.setValue(q,`batchingIdTexture`,i._indirectTexture,X),E.setOptional(q,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(q,`batchingColorTexture`,i._colorsTexture,X));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&Ze.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(q,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=bi()),w){if(E.setValue(q,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&Ft(D,T),a&&r.fog===!0&&We.refreshFogUniforms(D,a),We.refreshMaterialUniforms(D,r,ge,he,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=k,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}rr.upload(q,Mt(v),D,X)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(rr.upload(q,Mt(v),D,X),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(q,`center`,i.center),E.setValue(q,`modelViewMatrix`,i.modelViewMatrix),E.setValue(q,`normalMatrix`,i.normalMatrix),E.setValue(q,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,S),it.bind(n,S)}}return S}function Ft(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function It(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(e,t,n){let r=Y.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Y.get(e.texture).__webglTexture=t,Y.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Y.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){W=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=Y.get(e);if(o.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(q.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,J.viewport(ue),J.scissor(de),J.setScissorTest(fe),se=-1;return}if(o.__webglFramebuffer===void 0)X.setupRenderTarget(e);else if(o.__hasExternalTextures)X.rebindTextures(e,Y.get(e.texture).__webglTexture,Y.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Y.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);X.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Y.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&X.useMultisampledRTT(e)===!1?Y.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(ge).floor(),de.copy(xe).multiplyScalar(ge).floor(),fe=Se;if(n!==0&&(r=B),J.bindFramebuffer(q.FRAMEBUFFER,r)&&J.drawBuffers(e,r),J.viewport(ue),J.scissor(de),J.setScissorTest(fe),i){let r=Y.get(e.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Y.get(e.textures[t]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Y.get(e.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,t.__webglTexture,n)}se=-1};function Lt(e){let t=Y.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){b(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Y.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){J.bindFramebuffer(q.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+s);let u=Lt(o);if(u.__formatReadable===!1){b(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){b(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&q.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=W===null?null:Y.get(W).__webglFramebuffer;J.bindFramebuffer(q.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Y.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){J.bindFramebuffer(q.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+s);let d=Lt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,f),q.bufferData(q.PIXEL_PACK_BUFFER,a.byteLength,q.STREAM_READ),q.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let p=W===null?null:Y.get(W).__webglFramebuffer;J.bindFramebuffer(q.FRAMEBUFFER,p);let m=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await I(q,m,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,f),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,a),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(f),q.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;X.setTexture2D(e,0),q.copyTexSubImage2D(q.TEXTURE_2D,n,0,0,o,s,i,a),J.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(X.setTexture3D(t,0),v=q.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(X.setTexture2DArray(t,0),v=q.TEXTURE_2D_ARRAY):(X.setTexture2D(t,0),v=q.TEXTURE_2D),J.activeTexture(q.TEXTURE0),J.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,t.flipY),J.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),J.pixelStorei(q.UNPACK_ALIGNMENT,t.unpackAlignment);let y=J.getParameter(q.UNPACK_ROW_LENGTH),b=J.getParameter(q.UNPACK_IMAGE_HEIGHT),x=J.getParameter(q.UNPACK_SKIP_PIXELS),S=J.getParameter(q.UNPACK_SKIP_ROWS),C=J.getParameter(q.UNPACK_SKIP_IMAGES);J.pixelStorei(q.UNPACK_ROW_LENGTH,h.width),J.pixelStorei(q.UNPACK_IMAGE_HEIGHT,h.height),J.pixelStorei(q.UNPACK_SKIP_PIXELS,l),J.pixelStorei(q.UNPACK_SKIP_ROWS,u),J.pixelStorei(q.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Y.get(e),r=Y.get(t),h=Y.get(n.__renderTarget),g=Y.get(r.__renderTarget);J.bindFramebuffer(q.READ_FRAMEBUFFER,h.__webglFramebuffer),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Y.get(e).__webglTexture,i,d+n),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Y.get(t).__webglTexture,a,m+n)),q.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,q.DEPTH_BUFFER_BIT,q.NEAREST);J.bindFramebuffer(q.READ_FRAMEBUFFER,null),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Y.has(e)){let n=Y.get(e),r=Y.get(t);J.bindFramebuffer(q.READ_FRAMEBUFFER,V),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,H);for(let e=0;e<c;e++)w?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,n.__webglTexture,i),T?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,r.__webglTexture,a),i===0?T?q.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):q.copyTexSubImage2D(v,a,f,p,l,u,o,s):q.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,q.COLOR_BUFFER_BIT,q.NEAREST);J.bindFramebuffer(q.READ_FRAMEBUFFER,null),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?q.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?q.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):q.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):q.texSubImage2D(q.TEXTURE_2D,a,f,p,o,s,g,_,h);J.pixelStorei(q.UNPACK_ROW_LENGTH,y),J.pixelStorei(q.UNPACK_IMAGE_HEIGHT,b),J.pixelStorei(q.UNPACK_SKIP_PIXELS,x),J.pixelStorei(q.UNPACK_SKIP_ROWS,S),J.pixelStorei(q.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&q.generateMipmap(v),J.unbindTexture()},this.initRenderTarget=function(e){Y.get(e).__webglFramebuffer===void 0&&X.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?X.setTextureCube(e,0):e.isData3DTexture?X.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?X.setTexture2DArray(e,0):X.setTexture2D(e,0),J.unbindTexture()},this.resetState=function(){ae=0,oe=0,W=null,J.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ee}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=U._getDrawingBufferColorSpace(e),t.unpackColorSpace=U._getUnpackColorSpace()}},Si=new WeakMap,Ci=new WeakMap;function wi(e,t){let n=Si.get(e);n||Si.set(e,n=[]);let r=e.positions.length/3;for(let e=r-t;e<r;e++)n.push(e,32,0)}function Ti(e,t,n=!1){let r=Ci.get(e);r||Ci.set(e,r=[]),r.push(e.positions.length/3-4,t,+n)}function Ei(e,t){let n=Si.get(e);n||Si.set(e,n=[]),n.push(t,2900,4500,t+1,5200,3600);for(let e=0;e<10;e++){let r=e*Math.PI/5;n.push(t+e+2,4096+2980*Math.cos(r),4096+2980*Math.sin(r))}}function Di(e,t,n,r,i,a,o=!1){let s=Si.get(e);s||Si.set(e,s=[]);let c=e.positions.length/3-4,l=t%8*8192+256,u=(7-(t>>3))*8192+7936,d=l+32*(o?240-n:n),f=l+32*(o?240-i:i),p=u-32*a,m=u-32*r;s.push(c,d,p,c+1,f,p,c+2,f,m,c+3,d,m)}function Oi(e,t,n,r){let i=Si.get(e);i||Si.set(e,i=[]);let a=e.positions.length/3-t,o=1/0,s=1/0,c=-1/0,l=-1/0,u=Math.cos(r),d=Math.sin(r),f=[];for(let n=a;n<a+t;n++){let t=e.positions[3*n],r=e.positions[3*n+2],i=t*u+r*d,a=r*u-t*d;f.push([i,a]),o=Math.min(i,o),c=Math.max(i,c),s=Math.min(a,s),l=Math.max(a,l)}f.forEach(([e,t],r)=>i.push(a+r,n%8*8192+256+(e-o)*7680/Math.max(c-o,.01),256+(t-s)*7680/Math.max(l-s,.01)))}function ki(e,t){let n=Ci.get(e)??[],r=new Uint16Array(e.positions.length/3*2),i=8192;for(let e=0;e<n.length;e+=3){let t=n[e]*2,a=n[e+1],o=a%8*i+256,s=(7-(a>>3))*i+256,c=n[e+2]?o+7680:o,l=n[e+2]?o:o+7680;r.set([c,s,l,s,l,s+7680,c,s+7680],t)}let a=Si.get(e)??[];for(let e=0;e<a.length;e+=3)r[a[e]*2]=a[e+1],r[a[e]*2+1]=a[e+2];return t.setAttribute(`uv`,new G(r,2,!0)),t}var Ai={brick:40,stone:41,block:42},ji=[`#b86349`,`#f1d8ae`,`#9ecbc5`,`#e4a991`,`#80a0ae`,`#f6eddd`],Mi=[`#99312b`,`#196351`,`#244d81`,`#925225`,`#a52736`,`#285285`,`#356861`,`#823a34`],Ni=[`चिया घर`,`औषधि पसल`,`पुस्तक पसल`,`बेकरी`,`मःमः घर`,`कपडा पसल`,`किराना`,`खाजा घर`],Pi=[`TEA HOUSE`,`PHARMACY`,`BOOKS`,`BAKERY`,`MOMO`,`TEXTILES`,`GROCERY`,`SNACKS`];function Fi(){let e=document.createElement(`canvas`);e.width=e.height=2048;let t=e.getContext(`2d`),n=(e,n,r,i,a)=>{t.fillStyle=a,t.fillRect(e,n,r,i)};n(0,0,2048,2048,`white`);function r(e){t.setTransform(1,0,0,1,e%8*256+8,Math.floor(e/8)*256+8)}let i=Pe(5827),a=`#1d181654`,o=`#292c30`,s=`#f3e2ca`,c=(e,n,r,i,a)=>{let o=t.createLinearGradient(0,n,0,n+i);o.addColorStop(0,a),o.addColorStop(1,`transparent`),t.fillStyle=o,t.fillRect(e,n,r,i)};function l(e,r,a,o,s,l,u){let d=s===4,f=(s+u+l)%4,p=d?`#81aec3`:`#8d9faa`,m=t.createLinearGradient(0,r,0,r+o);m.addColorStop(0,`#28363b`),m.addColorStop(.33,p),m.addColorStop(.62,d?`#4a788a`:`#485863`),m.addColorStop(1,`#18242c`),t.fillStyle=m,t.fillRect(e,r,a,o);let h=r+o*(d?.55:.48);for(let t=0;t<a;){let s=Math.min(a-t,17+i()*41),c=h-26*i();if(n(e+t,c,s,r+o-c,`#141e2a65`),n(e+t,c,s,2,`#c5ceca66`),s>20){n(e+t+4,c-8,9,8,`#20242dad`),n(e+t+3,c-9,11,2,`#37414aaa`);for(let r=4;r<s-5;r+=12)n(e+t+r,c+10,6,8,`#c6b79937`)}t+=s}if((l===1||l===3)&&!d){let t=[`#9b664d`,`#b6926a`,`#b8a699`,`#cb9854`][f],i=a*(f===2?1:.29+f*.12),s=u%2==0?e:e+a-i;n(s,r+31,i,o-31,t);for(let e=1;e<i-4;e+=7)n(s+e,r+31,2,o-31,`#452e2761`),n(s+e+3,r+31,2,o-31,`#feeaca58`);c(s,r+31,i,o*.67,`#21161c94`)}else if(d&&f===1||l===0&&f===0){let t=r+o*(.4+i()*.47);for(let i=r+30;i<t;i+=6)n(e,i,a,4,`#aebaba92`),n(e,i+4,a,2,`#0f233677`)}if(!d&&(l===2||l===0)){for(let t=e+12;t<e+a-3;t+=15)n(t,r+30,2,o-30,`#191a1ce0`);for(let t=r+59;t<r+o;t+=28)n(e,t,a,2,`#191a1ce0`)}d&&(n(e,r,a,o,[`#86b6c429`,`#41687525`,`#2039533f`,`#89a7c02a`][f]),(l===2||l===4)&&(n(e,r+o*.72,a,o*.28,`#263f54a8`),n(e,r+o*.72,a,3,`#bfdaeb73`))),n(e,r,4,o,`#07131e87`),n(e+a-2,r,2,o,`#ccdeeb75`),n(e,r+o-3,a,3,`#091c2bb0`),c(e,r+32,a,23,`#10202e9c`)}function u(e,t,r,i,o){n(e-1,t+3,r+3,i+2,a),n(e,t,r,i,o),n(e,t,2,i,`#f2be8174`);for(let a=5;a<i-5;a+=7)n(e+4,t+a,r-8,3,`#26170ed6`),n(e+4,t+a+3,r-8,1,`#ffc38399`);n(e,t+i/2,r,6,o);for(let a of[12,i-12])n(e+3,t+a,r-6,3,`#272323`)}function d(e){let t=e?`#50281d35`:`#6753402d`;for(let e=0;e<3;e++){let r=i()*233,a=e?0:218,o=(e?40:20)*i()+8;for(let s=0;s<14;s++){let s=i()*o,c=i()*22-11;n(r+c,a,1+i()*5,(e?1:-1)*s,`#674e360c`),n(r+c,a+(e?1:-1)*s,1+i()*3,2,t)}}}for(let e=0;e<6;e++)for(let p=0;p<8;p++){if(e===5&&p<6)continue;r(e*8+p),t.save(),t.beginPath(),t.rect(-8,-8,256,256),t.clip();let m=e===0,h=e===4,g=e===5,_=p===7,v=m?`#3d221c`:p===3?`#52403b`:o,y=m?`#704031`:h?`#a6b7b7`:s;if(n(-8,-8,256,256,ji[e]),m){let e=[`#904833`,`#aa543e`,`#9c4e36`,`#ba6044`,`#b5644b`,`#c37853`];n(-8,-8,256,256,`#cc906e`);for(let t=-1;t<31;t++){for(let r=-1;r<11;r++){let a=r*24+t%2*12;n(a,t*8,23,7,e[Math.floor(i()*e.length)]),i()<.36&&n(a+1,t*8+6,20*i(),1,`#ffcd992d`)}n(-8,t*8,256,1,`#47211f47`)}}if(h||d(m),c(-8,0,256,54,`#30201c66`),n(-8,219,256,29,g?s:m?v:`#49352427`),n(-8,218,256,4,`#fff6d977`),n(-8,222,256,2,`#32150552`),p===6&&!g){t.restore();continue}let b=_?106:h?229:p===2?96:p===5?182:146,x=120-b/2,S=h?10:g?26:43,C=_?232-S:h?212:138;if(n(x-10,S+13,b+23,C+3,a),n(x-9,S-7,b+18,C+15,`#482e224a`),n(x-8,S-6,b+16,C+12,y),t.save(),g&&(t.beginPath(),t.roundRect(x,S,b,C,[b*.45,b*.45,0,0]),t.clip()),n(x,S,b,C,v),m||_)for(let e=0;e<b;e+=3)n(x+e,S+i()*25,1,C-30,i()<.5?`#f4be7742`:`#1c0a0c77`);let w=_?2:m?3:p===5?4:2;for(let r=0;r<w;r++){let a=x+5+r*(b-6)/w,o=(b-6)/w-4;if(m&&!_){t.save(),t.beginPath();let e=p%2?o*.48:2;t.roundRect(a,S+6,o,C-11,[e,e,0,0]),t.strokeStyle=`#a36c48`,t.lineWidth=3,t.stroke(),t.clip(),n(a,S+6,o,C-11,`#1b1513`),(p===1||p===4)&&r%2==0&&c(a,S+41,o,110,`#e09844bf`),t.strokeStyle=p===2?`#96684b`:`#875739`,t.lineWidth=2,t.beginPath();for(let e=-60;e<C+60;e+=11)for(let n of[-1,1])t.moveTo(a,S+e),t.lineTo(a+o,S+e+n*o);t.stroke(),n(a,S+7,3,C-12,`#210f0da8`),n(a+o-3,S+7,3,C-12,`#210f0da8`),t.restore()}else if(_&&!h){n(a,S+6,o,C-11,`#684032`),n(a+1,S+7,o-2,24,`#221a18`);for(let e=0;e<3;e++)n(a+3+e*(o-4)/3,S+9,(o-8)/3,20,`#495050`);for(let e of[S+42,S+110]){n(a+4,e,o-8,60,`#c17e46`),n(a+6,e+2,o-12,56,`#332017`),n(a+9,e+6,o-18,50,`#78432b`);for(let t=0;t<o-20;t+=5)n(a+10+t,e+7,1,46,i()<.5?`#c9926659`:`#46251b77`);c(a+9,e+6,o-18,15,`#24110f88`)}let e=r===0?a+o-8:a+8;f(e,S+97,4,5,`#cf9951`),f(e,S+99,2,3,`#5e3319`),n(e-1,S+98,2,14,`#f4c678`)}else l(a,S+6,o,C-11,e,p,r)}if(n(x,S+33,b,5,v),(p===2||g||m)&&n(x,S+C*.72,b,4,v),n(x,S+33,b,1,`#ffdcb15c`),c(x,S,b,28,`#15110ee0`),t.restore(),n(x-14,S-9,b+28,8,y),n(x-11,S+C+3,b+22,8,y),n(x-11,S+C+3,b+22,2,`#fff3bc6c`),n(x-11,S+C+10,b+22,2,`#271f1e9d`),c(x-11,S+C+12,b+22,25,`#331e1464`),(p===2||p===4)&&!h){let t=p===2?44:26,n=[`#5e3325`,`#405c51`,`#513937`,`#436359`][e];u(x-10-t,S,t,C,n),u(x+b+10,S,t,C,n)}if(m){for(let e of[S-9,S+C+2]){n(x-11,e,b+22,9,`#42251b`),n(x-11,e,b+22,1,`#bd825d`);for(let t=x-8;t<x+b+9;t+=8)n(t,e+2,4,5,`#925537`)}for(let e of[x-8,x+b]){n(e,S,8,C,`#502d20`),n(e+1,S,1,C,`#bc7a4d`);for(let t of[S,S+C-12])n(e-2,t,12,10,`#854b2e`)}}t.restore()}function f(e,n,r,i,a){t.fillStyle=a,t.beginPath(),t.ellipse(e,n,r,i,0,0,Math.PI*2),t.fill()}function p(e,t){n(e,89,73,126,`#773d27`);for(let t=0;t<73;t+=6)n(e+t,89,1,126,`#28130d6b`);if(c(e,88,73,38,`#ffe1a763`),n(e,151,73,3,`#d59a5a`),n(e,154,73,5,`#311911`),c(e,159,73,27,`#2c160e99`),n(e+34,82,2,24,o),f(e+35,107,9,5,`#ffc476`),f(e+35,109,7,2,`#fff5c0`),e>120&&t!==3){n(e+5,115,62,34,`#c4985c`),n(e+7,117,58,30,`#1b3231`);for(let t=0;t<4;t++)n(e+11,121+t*6,17+i()*17,2,`#eee6d4c5`),n(e+50,121+t*6,9,2,`#efd17bbf`)}else if(t===4){for(let t=0;t<4;t++)n(e+9,145-t*7,38,6,`#a09c96`),n(e+15,145-t*7,5,6,`#e3dacc`);f(e+28,122,19,4,`#c6c2ba`),n(e+25,115,6,4,o),n(e+51,133,9,18,`#bb3425`)}else if(t===3)for(let t of[132,151]){n(e,t-2,73,2,`#eed894`);for(let r=0;r<4;r++){let i=e+10+r*17;f(i,t-6,7,5,`#de8c3c`),n(i-3,t-10,6,2,`#ffc17f`)}}else if(t===7)for(let t=0;t<3;t++){let r=e+12+24*t;f(r,141,10,8,`#b0a398`),n(r-10,135,20,7,`#e5d8bd`),f(r,135,10,3,[`#a4411b`,`#bb8629`,`#5c6e34`][t])}else{n(e+9,128,30,23,`#252521`),n(e+9,128,30,6,`#c99962`);for(let t=0;t<3;t++)n(e+43+t*9,142,7,9,`#ffebbf`),n(e+43+t*9,141,7,2,`#d3924e`)}}function m(e,t){let r=t===1?[`#ebe9db`,`#c1d2e4`,`#acd6ce`,`#cde1eb`,`#d3c7a7`]:[`#cc9748`,`#af3b26`,`#78544c`,`#3a7a71`,`#eed7a6`],a=t===2?6:t===1?11:14;for(let o=115;o<=215;o+=25){n(e,o,73,4,`#997350`),n(e,o,73,1,`#ebce8c`),c(e,o+4,73,9,`#25150f94`);for(let s=e+1;s+a<e+73;s+=a){let e=t===1?14:10+i()*11,c=r[Math.floor(i()*r.length)];t===6&&o<165?(n(s+1,o-e,a-4,e,c),n(s+3,o-e-4,a-8,5,c),n(s+3,o-e-5,a-8,2,`#e2dfcb`)):n(s,o-e,a-1,e,c);let l=t===1?`#327c98`:`#ebdfbbab`;n(s+1,o-e+3,a-3,t===2?1:4,l),n(s+a-3,o-e,2,e,`#1e130d42`)}}}for(let e=0;e<8;e++){if(r(48+e),n(-8,-8,256,256,`#977f67`),n(8,62,224,168,`#211d1b`),e===5){for(let e=0;e<19;e++){let t=13+e*11.3;n(t,119,10,93+i()*13,[`#ab3f38`,`#b9a375`,`#326c72`,`#912b41`,`#3e6184`][e%5]),n(t+1,123,3,87,`#ffefd333`),n(t+7,122,3,88,`#1510124d`);let r=193+e%4*4;n(t,r,10,3,`#f4c987`),n(t,r+6,10,1,`#e8c386`);for(let e=0;e<3;e++)n(t+e*3,r+8,1,4+i()*9,`#e6d3ad8f`)}for(let e=0;e<10;e++)n(10,65+e*7,220,6,`#637b88`),n(10,65+e*7,220,2,`#a9bcc2`),n(10,70+e*7,220,1,`#343f49`),n(10,67+e*7,220,2,`#81959f`);for(let e of[12,217])n(e,63,11,77,`#1c191970`);n(10,134,220,6,`#303b43`),n(106,131,26,4,`#d3d0bc`),n(109,132,20,2,`#342922`),c(10,140,220,25,`#191210cc`)}else{let r=e===1||e===2;n(12,72,216,23,r?`#bbced0`:`#dba25f`),n(90,95,61,128,r?`#49585d`:`#493128`),n(103,110,34,76,r?`#232f3a`:`#221818`),c(90,95,61,93,r?`#d8eceb95`:`#ffbb6d78`),n(103,101,35,3,`#fffade`);for(let e=0;e<4;e++)n(90,185+e*e*3,61,1+e*.34,`#edd6b444`);for(let e=0;e<3;e++)n(22+e*75,80,43,6,`#fff8e3`);for(let t of[14,153])e===0||e===3||e===4||e===7?p(t,e):m(t,e);e===1&&(n(110,123,18,52,`#3fba6e`),n(93,140,52,18,`#3fba6e`));let i=t.createLinearGradient(0,75,0,222);i.addColorStop(0,`#bde1ff45`),i.addColorStop(.5,`#83b0c22b`),i.addColorStop(1,`#161b2708`),t.fillStyle=i,t.fillRect(11,68,218,158);for(let e of[28,153])t.fillStyle=`#c0e5ff17`,t.beginPath(),t.moveTo(e,207),t.lineTo(e+38,89),t.lineTo(e+57,89),t.lineTo(e+19,207),t.fill();for(let e of[13,156])n(e,178,70,2,`#d0b089`),n(e+1,179,70,4,`#1e151477`);for(let e of[10,87,150,226])n(e,64,4,165,`#ccc9b9`);for(let e of[14,91,154,222])n(e,65,3,163,`#17182070`);n(140,139,4,35,`#efc477`),n(140,139,1,35,`#f9eccc`),n(11,218,218,7,`#564637`)}c(8,62,224,55,`#0f0804b5`);for(let e of[8,229])n(e,62,4,169,`#251c1a99`);n(-8,230,256,18,`#ae9c84`),n(-8,230,256,3,s)}r(56),t.clearRect(0,0,240,240);for(let e=0;e<88;e++){let e=i()**.59*97,n=i()*Math.PI*2,r=120+e*Math.cos(n),a=120+e*Math.sin(n);for(let e=0;e<21;e++){let e=i()*25,n=i()*Math.PI*2,o=Math.floor(135+i()*120);t.fillStyle=`rgb(`+[o,o,o].join(`,`)+`)`,t.beginPath(),t.ellipse(r+Math.cos(n)*e,a+Math.sin(n)*e,3+i()*5,1.5+i()*2.8,n,0,Math.PI*2),t.fill()}}for(let e=57;e<64;e++)if(r(e),n(-8,-8,256,256,[`#bcb2a4`,`#afa59b`,`#99533a`,`#365f80`,`#374956`,`#f8ebe0`,`#a44e39`][e-57]),e<59){for(let e=0;e<600;e++)n(i()*240,i()*240,i()*20,i()*14,i()>.5?`#4c443610`:`#fff8e314`);for(let e=38;e<240;e+=60)n(0,e,240,1,`#4436264a`);for(let e=0;e<4;e++)c(0,0,240,18,`#3e332784`),t.translate(240,0),t.rotate(Math.PI/2)}else if(e===63){let e=t.createLinearGradient(0,0,240,0),r=[`#655f59`,`#585758`,`#4e4d4f`,`#5b5959`,`#4e4d4f`,`#585758`,`#655f59`];for(let[t,n]of[0,.15,.29,.5,.71,.85,1].entries())e.addColorStop(n,r[t]);t.fillStyle=e,t.fillRect(-8,-8,256,256);for(let e=0;e<3900;e++)n(i()*240,i()*240,1+i()*2,1+i()*2,i()<.5?`#211b163b`:`#fff0d321`)}else if(e===59)for(let e=0;e<240;e+=15)for(let t=0;t<240;t+=9)n(t,e,8,14,i()>.5?`#68302c48`:`#f98d612d`),n(t,e,2,15,`#61221488`),n(t+3,e,2,14,`#ffa78069`),n(t,e,9,2,`#43271f90`);else if(e===60)for(let e=0;e<240;e+=5)n(e,0,2,240,`#84b2cd`),n(e+2,0,2,240,`#254763`);else if(e===61)for(let e=0;e<240;e+=12){let t=e%60?`#547797`:`#bacad0`;n(e,0,1,240,t),n(0,e,240,1,t)}else for(let e=0;e<240;e+=24)n(e,0,12,240,`#a9412f`);for(let e of Object.values(Ai)){r(e);let a=e===Ai.brick,o=e===Ai.block,s=a?[`#b2755b`,`#ad7056`,`#b67f65`,`#be8568`,`#a76e58`]:o?[`#aa9483`,`#bca28e`,`#b29781`,`#957f72`,`#b49683`]:[`#97938b`,`#8b8985`,`#9f9a93`,`#909089`,`#a7a196`],c=a?24:o?30:48,l=a?12:o?20:30;n(-8,-8,256,256,a?`#6f4c3c`:`#67655f`),t.save(),t.beginPath(),t.rect(-8,-8,256,256),t.clip();for(let e=-1;e<=240/l;e++){let r=l*e;for(let a=-1;a<=240/c;a++){let u=a*c+(e%2?c/2:0),d=s[Math.floor(i()*s.length)];t.beginPath(),t.roundRect(u+.5,r+.5,c-1,l-1,o?3:1),t.fillStyle=d,t.fill(),n(u+2,r+1,c-4,1,`#fff4dc56`),n(u+1,r+2,1,l-4,`#fff4dc36`),n(u+2,r+l-2,c-4,1,`#402d263c`);for(let e=0;e<7;e++)n(u+1+i()*(c-4),r+1+i()*(l-3),i()*2.1,1,i()<.5?`#1b191533`:`#fff9df36`)}}t.restore()}function h(e){let i=e?[`मःम`,`फलफूल`,`चिया घर`]:[`MOMO`,`FRUIT`,`CHIYA`];for(let e=0;e<3;e++)r(43+e),n(-8,-8,256,256,[`#992e26`,`#11554a`,`#265173`][e]),n(1,10,238,218,`#f6d7a2`),n(4,18,232,202,[`#992e26`,`#11554a`,`#265173`][e]),t.textAlign=`center`,t.save(),t.scale(1,3),t.font=`bold 48px "Noto Sans Devanagari Variable", sans-serif`,t.fillStyle=`#fff3d8`,t.fillText(i[e],120,57,206),t.restore();for(let i=0;i<8;i++){r(48+i),n(-8,-8,256,70,Mi[i]);let a=i===1||i===2,o=[`#f8bf65`,`#3cba7c`,`#9ddbe6`,`#ffe5ab`,`#ffb03a`,`#d3ad6b`,`#f0b545`,`#f7d59e`][i];a&&n(4,3,232,54,`#f9edd4`),n(0,0,240,2,o),n(0,56,240,4,o);for(let e of[8,226])n(e,12,5,35,o),n(e,6,5,3,o);c(0,0,240,10,`#240f0e5c`),t.textAlign=`center`,t.fillStyle=a?Mi[i]:`#fff5de`,e?(t.font=`bold 32px "Noto Sans Devanagari Variable", sans-serif`,t.fillText(Ni[i],120,36,199),t.fillStyle=a?Mi[i]:o,t.font=`bold 13px sans-serif`,t.fillText(Pi[i],120,51,177)):(t.font=`bold 30px sans-serif`,t.fillText(Pi[i],120,40,200))}}h(!1);let g=new je(e);return g.colorSpace=Fe,g.anisotropy=4,document.fonts&&document.fonts.load(`bold 32px "Noto Sans Devanagari Variable"`,`नेपाली`).then(e=>{e.length&&(h(!0),g.needsUpdate=!0)}).catch(()=>{}),g}function Ii(e,t,n,r,i,a){let o=n()*6.28,s=[];for(let e=0;e<23;e++){let t=e*Math.PI*2/23,r=.81+.15*Math.sin(t*3+o)+.09*Math.sin(t*5-o)+n()*.18;s.push([Math.cos(t)*r*a,Math.sin(t)*r*i])}e.polygon(s.map(([e,n])=>t(e*1.12,n*1.17)),r+.009,`#444242`),e.polygon(s.map(([e,n])=>t(e,n)),r+.016,`#475050`),wi(e,s.length);for(let o of[-1,1]){let s=a*(1.11+n()*.15)*o,c=i*(.12+n()*.15);e.strip(t(s-c,0),t(s+c,0),c,r+.014,`#62696b`)}}function Li(e,t,n,r){let i=.42+n()*.74,a=.19+n()*.31,o=[];for(let e of[-1,1])for(let t=0;t<=5;t++)o.push([e*i*(1-t*.4),e*(a+n()*.045)]);e.polygon(o.map(([e,n])=>t(e*1.04,n*1.12)),r+.007,`#403d3b`),e.polygon(o.map(([e,n])=>t(e,n)),r+.012,n()>.34?`#4a4847`:`#696561`);for(let o=0;o<7;o++){let s=(n()-.5)*i*2,c=(n()-.5)*a*2;e.strip(t(s,c),t(s+.03+n()*.065,c),.018+n()*.03,r+.014,o%2?`#575454`:`#716a62`)}}function Ri(e,t,n,r){let i=.65+n()*.8,a=0,o=t(-i,0);for(let s=1;s<=11;s++){let c=i*(2*s/11-1);a+=(n()-.48)*.27;let l=t(c,a);if(e.strip(o,l,.012+n()*.025,r+.011,`#383637`),s===4||s===7){let i=t(c+.08,a-.14);e.strip(l,i,.018,r+.011,`#434040`),e.strip(i,t(c+.27,a-.21-n()*.16),.012,r+.011,`#484444`)}o=l}}function zi(e,t,n){let[r,i]=t(0,0);e.drum(r,n,i,.37,.37,.011,`#716860`,12),e.drum(r,n+.011,i,.32,.32,.005,`#363737`,12),e.drum(r,n+.016,i,.29,.29,.005,`#575553`,12);for(let r=-3;r<=3;r++){let i=Math.sqrt(.067-r*r*.0049);e.strip(t(-i,r*.07),t(i,r*.07),.023,n+.024,`#343432`)}}function Bi(e,t){let{road:n,width:r,length:i}=t,a=[...n.id].reduce((e,t)=>Math.imul(e,31)+t.charCodeAt(0),91),o=r<5,s=r/2;for(let r=5;r<i-3;r+=o?10:7.5){let i=Pe(a^Math.imul(Math.round(r*10),36691)),c=t.at(r+i()*1.6);if(Math.hypot(c.x,c.z)>102)continue;let l=i()>.5?1:-1,u=Math.cos(c.angle),d=Math.sin(c.angle),f=e=>(t,n)=>[c.x+t*u-d*(e+n),c.z+t*d+u*(e+n)],p=i(),m=o?.091:.09,h=l*(s*(.34+i()*.32));if(p<.27?Ii(e,f(l*(s-(o?.73:1.08))),i,m,o?.36:.45+i()*.32,.82+i()*1.33):p<.36?zi(e,f(h),m):n.highway!==`residential`&&n.highway!==`living_street`&&(p<.64?Li(e,f(h),i,m):Ri(e,f(h),i,m)),o)continue;let g=f(l*(s-.26));for(let t=0;t<9;t++){let n=(i()-.5)*3.7,r=-l*i()*.36;e.strip(g(n,r),g(n+i()*.16+.045,r),.014+i()*.042,m+.017,t%3?`#7e7465`:`#514a43`)}}}function Vi(e,t,n,r){let i=t.width/2;for(let a=1;a<t.segments.length;a++){let{a:[o,s],angle:c}=t.segments[a],l=t.segments[a-1].angle,u=Math.atan2(Math.sin(c-l),Math.cos(c-l));if(Math.abs(u)<.008||Math.hypot(o,s)>210)continue;let d=u<0?1:-1,f=(e,t,n)=>[o-Math.sin(l+u*e)*t*d,n,s+Math.cos(l+u*e)*t*d],[p,,m]=f(.5,i+1,0);if(!n&&r([p,m]))continue;let h=Math.ceil(Math.abs(u)*i/.56);for(let t=0;t<h;t++){let r=t/h,a=(t+1)/h,o=(t,n,i,o)=>e.quad(f(r,t,i),f(a,t,i),f(a,n,i),f(r,n,i),o);o(0,i,.091,n?`#908479`:`#585758`),n?o(i-.12,i,.099,`#706963`):(o(i-.42,i-.32,.12,`#c8a958`),o(i-.31,i,.104,`#787368`),o(i+.21,i+1.98,.205,`#a79887`),o(i-.015,i+.23,.23,`#d3c8b3`),e.quad(f(r,i-.015,.075),f(r,i-.015,.23),f(a,i-.015,.23),f(a,i-.015,.075),`#aaa08d`))}}}function Hi(e,t,n,r,i,a,o,s){if(r<2.3)return;let c=Pe(Math.imul(s,103123)),l=c()>.5?1:-1,u=Math.cos(i),d=Math.sin(i),f=r*(.35+c()*.3),p=l*(a*.5-.52),m=(e,n)=>[t[0]+(f+e)*u-(p+n)*d,t[1]+(f+e)*d+(p+n)*u],h=c();if(h<.16)Ii(e,m,c,o,.16+.11*c(),Math.min(r*.28,.4+c()*.76));else if(h<.23)zi(e,m,o);else if(h<.46){let t=.36*l;e.strip(m(-.32,t),m(.32,t),.235,.043,`#383431`);for(let n=-3;n<=3;n++)e.strip(m(n*.084-.02,t),m(n*.084+.02,t),.23,.048,`#756f68`)}else h<.6&&e.strip(t,n,.031,o+.006,`#635446`,p)}function Ui(e,t,n){let r=n[0]-t[0],i=n[1]-t[1],a=r*r+i*i,o=a===0?0:Math.max(0,Math.min(1,((e[0]-t[0])*r+(e[1]-t[1])*i)/a));return Math.hypot(e[0]-t[0]-o*r,e[1]-t[1]-o*i)}var Wi=[[`#263e31`,`#415b36`,`#657b39`,`#93a555`],[`#253c36`,`#33513f`,`#496a49`,`#819554`],[`#42462a`,`#59602f`,`#758444`,`#a0a954`],[`#343c32`,`#555444`,`#9776a5`,`#c299ce`]];function Gi(e,t,n,r,i,a,o,s){let c=e.positions.length/3,l=s()*6.28;t*t+r*r<26244&&Ei(e,c),e.vertex([t,n-a,r],o[0]),e.vertex([t,n+a,r],o[3]);for(let u=0;u<10;u++){let d=l+u*Math.PI/5,f=i*(.62+s()*.5),p=u%2?1:-1;e.vertex([t+Math.cos(d)*f,n+a*(p*.4+(s()-.5)*.45),r+Math.sin(d)*f],o[s()<.3?2+p:p>0?2:1]);let m=c+2+(u+1)%10,h=c+2+(u+2)%10,g=c+2+u;u%2?e.indices.push(c+1,h,g,g,h,m):e.indices.push(c,g,h,g,m,h)}}function Ki(e,t,n,r,i){let a=Wi[i()>.5?0:2];if(Gi(e,t,r*.35,n,r*.7,r*.56,a,i),!(t*t+n*n>7744))for(let o=0;o<3;o++){let s=o*2.095+t+n,c=t+r*.36*Math.cos(s),l=n+r*.36*Math.sin(s);Gi(e,c,r*.49,l,r*.44,r*.44,a,i)}}function qi(e,t,n,r,i,a,o,s){let c=(e,c)=>[t+(i-t)*c+Math.cos(e*2*Math.PI/3)*s*(1-.58*c),n+(a-n)*c,r+(o-r)*c+Math.sin(e*2*Math.PI/3)*s*(1-.58*c)];for(let t=0;t<3;t++)e.quad(c(t,0),c(t,1),c(t+1,1),c(t+1,0),`#5c4c3f`)}function Ji([e,t],n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function Yi(e,t,n,r){let i=new Map,a=e=>Math.floor(e/20);function o(e,t,n){let r=330,o=-330,s=330,c=-330;for(let[t,n]of e)r=Math.min(t,r),o=Math.max(t,o),s=Math.min(n,s),c=Math.max(n,c);let l=i=>{if(i[0]<r-t||i[0]>o+t||i[1]<s-t||i[1]>c+t)return!1;if(n&&Ji(i,e))return!0;for(let n=1;n<e.length;n++)if(Ui(i,e[n-1],e[n])<t)return!0;return!1};for(let e=a(Math.max(-330,r-t));e<=a(Math.min(330,o+t));e++)for(let n=a(Math.max(-330,s-t));n<=a(Math.min(330,c+t));n++){let t=e*100+n,r=i.get(t);r?r.push(l):i.set(t,[l])}}for(let{kind:e,ring:n}of t)e!==`garden`&&o(n,e===`river`?6:e===`local`?2.1:e===`lane`?.85:1.65,e===`building`||e===`water`);for(let e of n)for(let{a:t,b:n}of e.segments)o([t,n],e.width/2+.14,!1);let[s,c]=W([85.3168186,27.7075063],r),l=(e,t)=>Math.hypot(e-s,t-c)<9||i.get(a(e)*100+a(t))?.some(n=>n([e,t])),u=[];function d(t,n,i,a=!1){let o=Math.hypot(t,n);if(o>320||u.length>=465||l(t,n)||u.some(([e,r])=>(t-e)**2+(n-r)**2<14))return;u.push([t,n]);let s=Math.round(r[0]*98625+t)*673+Math.round(r[1]*110810-n),c=Pe(s),d=Wi[a?3:Math.floor(c()*3)],f=(a?.345:.22+c()*.16)*i,p=c()*Math.PI*2,m=o<85?19:o<160?10:5,h=c()<.5?`#685748`:`#53483e`;e.drum(t,-.32,n,i*.034,i*.013,i*.66+.32,h,o<95?7:4);let g=o<145;Gi(e,t,i*.71,n,f*(g?.57:.83),i*.26,d,c);for(let r=0;r<m;r++){let a=p+r*2.4,s=f*(.46+c()*.5),l=t+Math.cos(a)*s,u=n+Math.sin(a)*s,m=i*(.81+c()*.17-.31*s/f);r<(o<85?7:4)&&o<160&&qi(e,t,i*(.27+c()*.15),n,l,m,u,i*.017);let h=f*(.34+c()*.31)*(r>=10?.65:1),_=h*(g?.8:1);if(Gi(e,l,m,u,_,_*(.74+c()*.43),d,c),g)for(let t=0;t<(o<62?4:2);t++){let n=a+t*1.57,r=Math.cos(n)*h,i=Math.sin(n)*h,o=l+r*.71,s=u+i*.71,f=m+(c()-.5)*h;e.quad([o-i*.91,f,s+r*.91],[o,f+h*.97,s],[o+i*.91,f,s-r*.91],[o+r*.18,f-h*.84,s+i*.18],d[c()<.46?2:3]),Ti(e,56)}}return!0}function f(t){let n=r[0]*98625%12,i=-r[1]*110810%12,a=t.map(e=>e[0]),o=t.map(e=>e[1]),s=Math.max(-320,Math.min(...a)),c=Math.min(320,Math.max(...a)),u=Math.max(-320,Math.min(...o)),f=Math.min(320,Math.max(...o));for(let a=Math.floor((s+n)/12);a<=(c+n)/12;a++)for(let o=Math.floor((u+i)/12);o<=(f+i)/12;o++){let s=a*12-n,c=o*12-i,u=Pe(Math.round(r[0]*98625+s)*2947+Math.round(r[1]*110810-c)*37),f=s+u()*12,p=c+u()*12;if(Ji([f,p],t)){if(u()<.59)d(f,p,5+u()*8,u()<.08);else if(Math.hypot(f,p)<145&&!l(f,p))for(let t=0;t<4;t++)Ki(e,f+u()*2,p+u(),.55+u()*.8,u)}}}return{tree:d,garden:f,occupied:l,reserve:o}}function Xi(e,t){let n=e.positions.length/3;for(let r=0;r<=100;r++)for(let i=0;i<=100;i++){let a=n+r*101+i,o=r*10-500,s=i*10-500;e.vertex([o,-.1,s],t(o,s).color),r>0&&i>0&&Math.hypot(o,s)<455&&e.indices.push(a-102,a-101,a,a,a-1,a-102)}}function Zi(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n]}function Qi(e,t,n){let r=Ue.triangulateShape(t.map(e=>new E(...e)),[]),i=n?[`#4a7972`,`#547e72`,`#517d79`,`#457374`]:[`#929b56`,`#839455`,`#9c9d63`,`#929956`],a=Pe(15);function o([t,r]){let o=e.positions.length/3;return e.vertex([t,n?.016:-.036,r],i[Math.floor(a()*4)]),o}function s(t,n,r,i,a,c){if(Math.min(t[0],n[0],r[0])>475||Math.max(t[0],n[0],r[0])<-475||Math.min(t[1],n[1],r[1])>475||Math.max(t[1],n[1],r[1])<-475)return;let l=(t[0]-n[0])**2+(t[1]-n[1])**2,u=(n[0]-r[0])**2+(n[1]-r[1])**2,d=(r[0]-t[0])**2+(r[1]-t[1])**2;if(Math.max(l,u,d)<225){e.indices.push(c,a,i);return}if(u>l&&u>=d){s(n,r,t,a,c,i);return}if(d>l){s(r,t,n,c,i,a);return}let f=Zi(t,n,.5),p=o(f);s(t,f,r,i,p,c),s(f,n,r,p,a,c)}let c=t.map(o);for(let[e,n,i]of r)s(t[e],t[n],t[i],c[e],c[n],c[i])}function $i(e,t,n,r){let i=t[0]-e[0],a=t[1]-e[1],o=Math.hypot(i,a);if(o<.01)return;let s=Math.ceil(o/n),c=Math.atan2(a,i),l=e;for(let n=1;n<=s;n++){let i=Zi(e,t,n/s);Math.abs(l[0])<500&&Math.abs(l[1])<500&&r(l,i,o/s,c),l=i}}function ea(e,t,n,r,i,a,o=0){let s=Math.hypot(n[0]-t[0],n[1]-t[1]);if(s<.02)return;let c=Math.max(1,Math.round(s/2.55)),l=Math.max(1,Math.round(r/2.5));for(let s=0;s<c;s++){let u=Zi(t,n,s/c),d=Zi(t,n,(s+1)/c);for(let t=0;t<l;t++)e.strip(u,d,r/l,i,`white`,o+(t+.5)*r/l-r/2),Ti(e,a)}}function ta(e,t,n){let r=Pe(99);for(let{kind:i,ring:a}of t){if(i===`building`)continue;let t=i===`water`;if(!((t||i===`garden`)&&(Qi(e,a,t),!t))){for(let o=1;o<a.length;o++)$i(a[o-1],a[o],t?4:10,(a,o,s,c)=>{let[l,u]=Zi(a,o,.5),d=Math.hypot(l,u)<265;if(t){let t=l-n[0],r=u-n[1];if(Math.abs(t)<76&&Math.abs(r)<12)return;e.strip(a,o,2.5,.119,`#c6ac8c`),d&&(e.box(l,.23,u,s+.03,.48,1.05,`#996248`,c),e.box(l,.51,u,s+.04,.15,1.1,`#d5be9d`,c))}else if(i===`river`){if(e.strip(a,o,17,-.042,`#928672`),e.strip(a,o,12,.015,`#70867b`),d)for(let t=0;t<3;t++){let t=r()*.66;e.strip(Zi(a,o,t),Zi(a,o,t+.1+r()*.22),.08,.046,r()<.5?`#92a294`:`#62776f`,r()*11-5.5)}}else{let t=i===`lane`,r=t?2:4.5;e.strip(a,o,r+.42,-.014,`#b09e85`);let f=l-n[0],p=u-n[1],m=Math.hypot((f+710)*1.4,p+805)<465||Math.hypot((f+610)*.95,p-250)<525||Math.hypot(f-1e3,p-3840)<520,h=m&&(t||Math.sin((f+p)*.005)>.1),g=t||m;if(g&&d?ea(e,a,o,r,t?.026:.018,h?Ai.brick:m?Ai.stone:Ai.block):e.strip(a,o,r,.014,h?`#b37d65`:t?`#b09f87`:`#847e74`),Math.hypot(l,u)<85){let n=Math.imul(Math.round(f*10),4517)+Math.round(p*10);Hi(e,a,o,s,c,r,g?t?.026:.018:.014,n)}if(Math.hypot(l,u)<165&&s>1)for(let t of[-1,1]){let n=t*(r/2-.14);e.strip(a,o,.23,.032,m?`#89786b`:`#726a60`,n),e.strip(a,o,.032,.039,`#494441`,n)}}});if(t&&Math.hypot(...n)<400&&Ji([n[0]+19,n[1]],a))for(let t=0;t<525;t++){let t=n[0]+(r()-.5)*151,i=n[1]+(r()-.5)*116;Math.abs(i-n[1])<11&&t<n[0]+12||e.strip([t,i],[t+.5+r()*3,i-.15],.04+r()*.12,.049,r()<.4?`#8faea3`:`#3d6867`)}}}}function na(e,[t,n]){if(Math.hypot(t,n)>470)return;let r=.028,i=(e,i,a)=>[t+e-a*r,i,n-.98+e*r+a];for(let t=0;t<16;t++){let n=-79+t*4.5;e.box(...i(n+2.25,1.21,0),4.51,.36,3.74,`#ae7858`,r),e.box(...i(n+2.25,1.43,0),4.51,.13,3.88,`#d8c3a4`,r),e.box(...i(n,.45,0),.86,1.32,3.65,`#965436`,r);for(let t of[-1,1]){e.box(...i(n,1.89,t*1.74),.38,.93,.38,`#ece0c7`,r),e.box(...i(n+2.25,2.23,t*1.74),4.5,.14,.17,`#734031`,r),e.box(...i(n+2.25,1.75,t*1.74),4.5,.51,.22,`#a15d3f`,r);for(let r=0;r<6;r++){let a=e=>i(n+2.25-1.85*Math.cos(e*Math.PI/6),.24+.79*Math.sin(e*Math.PI/6),t*1.82),o=e=>i(n+2.25-1.85*Math.cos(e*Math.PI/6),1.11,t*1.82);e.quad(a(r),a(r+1),o(r+1),o(r),`#99583b`)}}}e.box(t+2,.6,n-.1,17.8,1.7,18.55,`#b07654`,r),e.box(t+2,1.43,n-.1,18.2,.15,18.8,`#d8c3a4`,r);for(let t=0;t<5;t++)e.box(...i(-79.45-t*.52,.59-t*.14,0),.57,1.24-t*.28,3.7,`#c9b697`,r)}var ra=new Set([0x7ee32a7,4825671,81351128,279771090,279771091,0x6b6fc2f]),ia=e=>e.direction===`one-way`&&ra.has(e.osmWayId??-1),aa=[`#3e7095`,`#f4e9cd`,`#cf4733`,`#45836b`,`#e6b52c`],oa=[`#a93633`,`#e3a341`,`#347b87`,`#c56656`,`#564284`,`#cfbf9a`],sa=`#403d39`;function ca(e){let t=new Map,n=e=>Math.floor(e/24);for(let{kind:r,ring:i,h:a}of e){if(r!==`building`||i.length<4)continue;let e=[0,0],o=i.length-1,s=0;for(let t=0;t<o;t++)e[0]+=i[t][0]/o,e[1]+=i[t][1]/o,s+=i[t][0]*i[t+1][1]-i[t][1]*i[t+1][0];if(!(Math.abs(s)<19||Math.hypot(...e)>240))for(let r=0;r<o;r++){let o=i[r],s=i[r+1],c={a:o,b:s,h:a,center:e},l=n(Math.min(o[0],s[0])-13),u=n(Math.max(o[0],s[0])+13),d=n(Math.min(o[1],s[1])-13),f=n(Math.max(o[1],s[1])+13);for(let e=l;e<=u;e++)for(let n=d;n<=f;n++){let r=e*1024+n,i=t.get(r);i||t.set(r,i=[]),i.push(c)}}}return(e,r,i,a)=>{let o=t.get(n(e)*1024+n(r)),s=[void 0,void 0];if(!o)return s;for(let t of o){let{a:n,b:o}=t,c=(n[0]-e)*i+(n[1]-r)*a,l=(o[0]-e)*i+(o[1]-r)*a;if(c*l>0||Math.abs(l-c)<.001)continue;let u=c/(c-l),d=Zi(n,o,u),f=i*(d[1]-r)-a*(d[0]-e),p=f<0?0:1,m=Math.abs(f);m>=Math.min(13,s[p]?.depth??1/0)||(s[p]={wall:t,at:d,inset:Math.min(u,1-u)*Math.hypot(o[0]-n[0],o[1]-n[1]),depth:m})}return s}}function la(e,t,n,r,i){let a=t.depth+n.depth,o=Math.min((i?5.92:6.45)+r()*.77,t.wall.h-.18,n.wall.h-.18);if(o<5.65||a<4.6||a>19)return;let s=(n.at[0]-t.at[0])/a,c=(n.at[1]-t.at[1])/a,l=.37+a*.024,u=(e,n,r)=>[t.at[0]+s*a*e-c*n,o-4*e*(1-e)*l+r,t.at[1]+c*a*e+s*n],d=Math.ceil(a/(i?.52:.95)),f=Math.floor(r()*5);for(let t=0;t<d;t++){let n=t/d,a=(t+1)/d;if(e.quad(u(n,0,0),u(a,0,0),u(a,0,.025),u(n,0,.025),sa),i){let i=.1+r()*.19,o=.33+r()*.16,s=aa[(t+f)%5],c=u((t+.47)/d,0,0),l=u((t+.48)/d,i+.091,-o*1.07);e.quad(u(n,0,0),c,l,u(n+.045/d,i+.05,-o*1.08),s),e.quad(c,u(a-.04/d,0,0),u(a,i,-o),l,s)}else{let[n,r,i]=u((t+.5)/d,0,0);e.quad(u((t+.47)/d,0,0),u((t+.53)/d,0,0),u((t+.53)/d,0,-.09),u((t+.47)/d,0,-.09),sa),e.box(n,r-.12,i,.105,.11,.105,`#ffe1a0`)}}}var ua=[[5,5,7,5,5],[7,5,5,5,7],[7,2,2,2,2],[7,4,7,4,7],[4,4,4,4,7]];function da(e,t,n,r,i){let{wall:{a,b:o,center:s,h:c},at:[l,u],depth:d,inset:f}=t,p=Math.hypot(o[0]-a[0],o[1]-a[1]);if(f<.35||c<4.9||d<2.2)return;let m=Math.atan2(o[1]-a[1],o[0]-a[0]),h=Math.cos(m),g=Math.sin(m),_=(s[0]-l)*g-(s[1]-u)*h>0?1:-1,v=(e,t,n)=>[l+e*h-_*n*g,t,u+e*g+_*n*h],y=e.positions.length,b=c>7.1&&r&&(n()<.29||Math.hypot(l-i[0],u-i[1])<2.2),x=b?2.56:.69,S=b?.64:1.68,C=Math.min(3.89+n()*1.36,c-x-.14),w=b?1.68:1.89,T=b?`#efa82f`:sa;e.box(...v(0,C+x/2,w-S/2),.118,x,S,T,m);for(let t of[C,C+x+.005])e.quad(v(-.07,t,0),v(.07,t,0),v(.07,t,w+.05),v(-.07,t,w+.05),sa);let E=[48,50,51,52,53,55][Math.floor(n()*6)];for(let t of[-1,1]){let n=(n,r,i,a,o)=>{let s=(e,n)=>v(t*.065,C+n,w-S+e);e.quad(s(n,i),s(r,i),s(r,a),s(n,a),o)};if(b)for(let e=0;e<ua.length;e++)for(let r=0;r<5;r++){let i=ua[e][r],a=x-.195-e*.476-r*.073;for(let e=0;e<3;e++){if(!(i&4>>e))continue;let r=e;for(;e<2&&i&4>>e+1;)e++;let o=t===_?2-e:r,s=t===_?2-r:e;n(.119+o*.134,.253+s*.134,a-.073,a,`#8d2b20`)}}else n(.036,S-.036,.042,x-.042,`white`),Di(e,E,0,0,240,61,t===_)}if(r&&p>3.8&&n()<.57){let t=Math.hypot(l-a[0],u-a[1])<p/2?.51-f:f-.51;for(let n of[t-.46,t+.46])e.box(...v(n,2.16,.12),.048,.048,.28,sa,m);e.box(...v(t,2.16,.25),1.08,.045,.055,sa,m);for(let r=0;r<5;r++){let i=t+(r-2)*.201,a=.51+n()*.27,o=oa[Math.floor(n()*oa.length)],s=(t,n,r,a)=>e.quad(v(i-.1,t,r),v(i+.1,t,r),v(i+.1,n,r),v(i-.1,n,r),a);s(a,2.15,.258,o),s(a+.104,a+.16,.265,`#ecca90`),s(a+.21,a+.239,.265,`#ecca90`)}}e.levelFrom(y,...s)}function fa(e,t,n,r){let[i,a]=W([85.3112,27.7149],r);if(Math.abs(i)>478||Math.abs(a)>558)return;let o=W([85.31138,27.71425],r),s=ca(t),c=new Set,l=[];function u(t,n,r,u=!1){let d=Math.hypot(n[0]-t[0],n[1]-t[1]);if(d<3.5)return;let f=(n[0]-t[0])/d,p=(n[1]-t[1])/d,m=Math.max(1,Math.round(d/8));for(let d=0;d<m;d++){let[h,g]=Zi(t,n,(d+.5)/m),_=Math.hypot(h,g);if(_>178||Math.abs(h-i)>251||g-a<-372||g-a>293)continue;let v=Pe(Math.imul(Math.round((h-i)*2),735239)^Math.imul(Math.round((g-a)*2),3212717)),y=s(h,g,f,p);for(let t of y)t&&!c.has(t.wall)&&(c.add(t.wall),v()<.69&&da(e,t,v,_<94,o));let[b,x]=y;if(!b||!x||b.depth<2||x.depth<2||_>143||l.some(([e,t])=>Math.hypot(e-h,t-g)<12))continue;l.push([h,g]);let S=!r&&g-a>-287&&b.depth+x.depth<13&&(u||v()<.65);if(la(e,b,x,v,S),S)for(let t of[-2,2]){let[n,r]=s(h+f*t,g+p*t,f,p);n&&r&&n.depth>2&&r.depth>2&&la(e,n,r,v,!0)}}}for(let e of n)for(let{a:t,b:n}of e.segments)u(t,n,e.road.highway===`primary`||e.road.highway===`secondary`,e.road.osmWayId===4825671);for(let{kind:e,ring:n}of t)if(e===`local`||e===`lane`)for(let e=1;e<n.length;e++)u(n[e-1],n[e],!1)}function pa(e,t){let n=t.filter(e=>ia(e.road)).flatMap(e=>e.segments.map(t=>({...t,length:t.end-t.start,co:Math.cos(t.angle),si:Math.sin(t.angle),clearance:e.width/2+.48})));if(n.length)for(let t of e){if(t.kind!==`building`||t.ring.length<4)continue;let[e,r]=t.ring[0];if(!(Math.abs(e)>340||Math.abs(r)>340))for(let{a:i,b:a,length:o,co:s,si:c,clearance:l}of n){if(e<Math.min(i[0],a[0])-45||e>Math.max(i[0],a[0])+45||r<Math.min(i[1],a[1])-45||r>Math.max(i[1],a[1])+45)continue;let n=t.ring,u=([e,t])=>(t-i[1])*s-(e-i[0])*c;if(!n.some(e=>{let t=(e[0]-i[0])*s+(e[1]-i[1])*c;return t>=-.35&&t<=o+.35&&Math.abs(u(e))<l-.001}))continue;let d=Math.sign(n.slice(1).reduce((e,t)=>e+u(t),0)),f=[],p=d*u(n[0])-l;for(let e=1;e<n.length;e++){let t=d*u(n[e])-l;p>=0&&f.push(n[e-1]),(p>0&&t<0||p<0&&t>0)&&f.push(Zi(n[e-1],n[e],p/(p-t))),p=t}f.length>=3&&(t.ring=[...f,f[0]])}}}function ma(e,t,n,r){let i=Math.cos(r),a=Math.sin(r),o=(e,r,o)=>[t+e*i-o*a,r,n+e*a+o*i],s=(t,n,i,a,s,c,l)=>e.box(...o(t,n,i),a,s,c,l,r),c=(t,n,i,a,s,c,l,u=8)=>e.drum(...o(t,n,i),a,s,c,l,u,r);function l(t,n,r,i,a,s,c){let l=(e,i,a)=>o(t+i*Math.cos(e*Math.PI/8),n+i*Math.sin(e*Math.PI/8),r+a);for(let u=0;u<8;u++)e.quad(o(t,n,r),l(u,i+.01,0),l(u+1,i+.01,0),o(t,n,r),c),e.quad(l(u,i+a,.03),l(u+1,i+a,.03),l(u+1,i,.03),l(u,i,.03),s)}return{p:o,box:s,round:c,arch:l}}var ha=`#fff8e9`,ga=`#e6ded2`,_a=`#394141`,va=`#44241b`,ya=`#d69439`;function ba(e,t,n,r){let i=.193,{box:a,round:o,arch:s,p:c}=ma(e,t,n,i+Math.PI/2);a(-2.85,7.65,12.54,35.9,15.6,6.65,ga),a(7.53,7.6,-9.55,15.06,15.5,37.7,ga);for(let e of[1.25,5.32,10.35,15.36,16.55])a(-2.85,e,12.54,36.44,.33,7.24,ha),a(7.53,e,-9.55,15.67,.33,38.3,ha);a(6.3,1.04,16.56,17.48,2.25,2,ha);for(let e of[-1.48,14.08])a(e,8.15,16.4,1.74,16.4,1.3,ha),a(e,16.71,16.48,2.02,1.1,1.78,ga);for(let e of[14.5,15.02,16.8])a(6.3,e,16.12,18.18,.31,3.49,ha);for(let e of[-1.9,-.92,.78,4.46,8.14,11.82,13.52,14.5])if(o(e,2.03,17.11,.46,.35,12.41,ha,r?10:6),r)for(let t of[2.51,3.26,13.58,14.09])a(e,t,17.11,1.07,.3,1.08,ha),o(e,t+.13,17.11,.56,.44,.16,ga);for(let e of[2.62,6.3,9.98])if(a(e,5.06,15.91,2,4.26,.15,_a),a(e,9.39,15.93,2.92,3.05,.15,_a),s(e,10.9,16.03,1.46,.26,ha,_a),r){for(let t of[-1,0,1])a(e+t*.77,9.51,16.055,.095,3.23,.1,ga);for(let t of[3.03,7.42,10.93])a(e,t,16.18,3.1,.22,.59,ha);for(let t of[-1,0,1])a(e+t*.98,5.1,16.055,.13,4.3,.14,ha)}for(let e of[2.22,3.18])a(6.3,e,17.67,17.47,.23,.26,ha);if(r)for(let t=0;t<16;t++){let n=6.3+(t-7.5)*1.07;a(n-.51,2.7,17.64,.13,.85,.18,ha);for(let t of[-1,1])e.quad(c(n-t*.5,2.2,17.7),c(n-t*.5+.14,2.2,17.7),c(n+t*.5+.14,3.12,17.7),c(n+t*.5,3.12,17.7),ha)}let l=ma(e,t,n,i);for(let e of[!1,!0]){let t=e?l:{box:a},n=e?15.1:15.9,i=e?13:5;for(let a=0;a<i;a++){let i=e?-13.76+a*3.29:-18.69+a*3.36;for(let e of[3.1,8.05,13.01])t.box(i,e,n,1.68,3.29,.18,_a),r&&(t.box(i,e,n+.14,.13,3.33,.12,ha),t.box(i,e+.58,n+.14,1.77,.12,.12,ha),t.box(i,e-1.72,n+.14,2.13,.25,.48,ha))}}}function xa(e,t,n,r){let{p:i,box:a,round:o,arch:s}=ma(e,t,n,.341);for(let e=0;e<3;e++)a(0,.39+e*.79,0,15.84-e*1.58,.83,10.88-e*1.37,`#a95c43`),a(0,.79+e*.79,0,16-e*1.58,.12,11.05-e*1.37,`#daa480`);for(let e=0;e<12;e++)a(0,.095+e*.2,6.31-e*.228,2.43,.21,.25,`#b59c80`);a(0,4.64,0,11.5,4.58,6.26,`#b76645`),a(0,7.77,0,11.82,2.14,6.82,va);for(let[e,t]of[[2.59,11.9],[6.61,12.03],[6.88,12.5],[8.8,13.63]])a(0,e,0,t,.2,t-4.95,`#623323`);for(let e=-2;e<=2;e++){let t=e*1.96,n=e===0?`#211912`:va;if(a(t,3.95,3.16,1.57,2.75,.15,n),s(t,5.31,3.26,.78,.15,va,n),r){for(let e of[-1,1])a(t+e*.84,4.06,3.28,.14,3,.23,`#713e29`),a(t+e*.84,5.27,3.38,.29,.16,.21,`#a66442`);if(e!==0)for(let e of[2.91,4.37,5.17])a(t,e,3.29,1.51,.085,.1,`#8a4d34`)}}for(let e of[-6.59,6.59])for(let t of[-4,4])o(e,9.67,t,.086,.02,.5,ya);let c=(e,t)=>{let n=e===0||e===3?-1:1,r=e<2?-1:1;return i(n*(t?2.65:7.16),t?11.12:9.53,t?0:r*4.57)};for(let t=0;t<4;t++){let n=(t+1)%4;e.quad(c(n,!1),c(t,!1),c(t,!0),c(n,!0),`#995539`)}a(0,11.15,0,5.62,.2,.34,`#c27c42`),a(0,9.31,0,14.35,.45,9.17,`#6b321f`),a(0,9.37,0,14.42,.17,9.23,`#a93b2c`);for(let e of[-.87,0,.87])o(e,11.2,0,.28,.16,.49,ya),o(e,11.69,0,.14,.018,.48,`#ffcf53`);if(r){for(let t=-10;t<=10;t++){let n=t*.56;a(n,7.92,3.45,.08,1.86,.1,`#7c4833`),e.quad(i(n-.07,6.99,3.42),i(n+.07,6.99,3.42),i(n+.07,9.16,4.49),i(n-.07,9.16,4.49),`#61301c`)}a(0,7.81,3.69,1.74,1.42,.19,`#1f1713`),s(0,8.27,3.83,.68,.18,`#995b2d`,`#1f1713`);for(let e of[-1,1]){o(.29*e,7.19,3.88,.26,.19,.47,e===1?`#9d4b29`:`#c1bfaa`),o(.29*e,7.66,3.9,.17,.17,.28,`#e5c389`),o(.29*e,7.94,3.89,.22,.06,.31,ya);let t=1.85*e;a(t,.35,6,1.12,.73,1.55,`#857468`),a(t,.85,6,1.27,.23,1.68,`#b9a18b`),a(t,1.59,5.95,.82,.82,1.08,`#5e5653`),o(t,1.92,6.28,.51,.4,.67,`#665c55`),a(t,2.1,6.76,.52,.28,.35,`#958675`);for(let e of[-1,1])o(t+e*.31,.96,6.35,.14,.16,.74,`#76685e`)}a(0,7.12,3.73,2.04,.17,.74,`#874823`)}}function Sa(e,t,n,r){let{box:i,round:a}=ma(e,t,n,.377);for(let e of[0,1,2])i(0,.18+.32*e,0,7.37-.56*e,.35,6.86-.57*e,`#a65b42`);for(let e of[-1,1]){let t=e*2.2;i(t,3.46,0,1.39,5,2.2,`#9d4b35`),i(t,5.83,0,1.76,.41,2.54,`#d3996f`),i(t,6.21,0,1.35,.36,2.37,va),a(t,6.4,0,.21,.03,.57,ya)}if(i(0,5.4,0,5.58,.44,.47,va),a(0,4.48,0,.16,.15,.81,`#493c2c`),a(0,2.31,0,1.24,.89,.64,`#554737`,14),a(0,2.95,0,.89,.7,1.24,`#594c38`,14),a(0,4.19,0,.7,.26,.38,`#5c4d34`,14),r)for(let[e,t]of[[2.33,1.26],[2.8,1],[3.72,.8],[4.1,.75]])a(0,e,0,t,t,.086,`#8a714a`,14)}var Ca=JSON.parse(`[[85.3508487,27.7100262,"shrine",10,"w111956443"],[85.3102176,27.7066737,"buddhist",10,"w111984917"],[85.3062815,27.704451,"shrine",10,"w111984927"],[85.3458765,27.7158751,"buddhist",10,"w112144558"],[85.3153279,27.707803,"shrine",10,"w112448570"],[85.3526768,27.7091062,"shrine",10,"w112664373"],[85.2907377,27.7151597,"buddhist",10,"w115376616"],[85.3094271,27.7060033,"shrine",10,"w136526480"],[85.3495844,27.6834597,"shrine",10,"w163347486"],[85.30722,27.7046466,"shrine",10,"w169429518"],[85.3064918,27.7044129,"shrine",10,"w185882281"],[85.344646,27.6994076,"shrine",10,"w192307565"],[85.3379123,27.7231739,"shrine",10,"w198726418"],[85.3083851,27.7051247,"shrine",10,"w199296908"],[85.3124894,27.7155654,"buddhist",10,"w201527639"],[85.3029638,27.7065216,"stupa",10,"w202983112"],[85.3592639,27.7232779,"buddhist",10,"w207562614"],[85.3622358,27.7260499,"buddhist",10,"w207562675"],[85.3428745,27.7251602,"shrine",10,"w208172021"],[85.3405881,27.7066928,"shrine",10,"w209492493"],[85.3584149,27.7216982,"buddhist",10,"w209530164"],[85.3408539,27.6803779,"shrine",10,"w222756533"],[85.2839186,27.7163148,"stupa",10,"w244356909"],[85.3495516,27.713038,"shrine",10,"w255634474"],[85.2904118,27.715647,"buddhist",10,"w257736697"],[85.3382893,27.711301,"buddhist",10,"w303137352"],[85.3421302,27.7148357,"shrine",10,"w309869905"],[85.3127941,27.71028,"shrine",10,"w325147614"],[85.2912704,27.6977897,"buddhist",10,"w501305151"],[85.3439822,27.7103268,"shrine",10,"w503538554"],[85.3620682,27.7227112,"buddhist",10,"w517153255"],[85.3097557,27.7095404,"shrine",10,"w732171321"],[85.3049229,27.7004762,"shrine",10,"w903765128"],[85.3285502,27.7156185,"shrine",10,"w1214977134"],[85.3062745,27.7039584,"shrine",10,"w1414593331"],[85.3614004,27.7222105,"buddhist",10,"w1418542893"],[85.3074257,27.7049812,"shrine",9.6,"w169429525"],[85.3611155,27.7214821,"buddhist",9.6,"w209530023"],[85.3100046,27.7091266,"shrine",9.4,"w209325746"],[85.3094685,27.7038181,"shrine",9.4,"w305746842"],[85.3024828,27.7064044,"buddhist",9.2,"w201786155"],[85.3129393,27.7021827,"buddhist",9.2,"w344321939"],[85.3098114,27.7068936,"shrine",9.2,"w1027358114"],[85.3125903,27.7119304,"shrine",9.1,"w232610446"],[85.3478786,27.6941112,"shrine",9.1,"w249688074"],[85.3128687,27.7155243,"shrine",9.1,"w304751336"],[85.2824738,27.6991303,"shrine",9.0,"w520753216"],[85.3579314,27.7252759,"statue",9.0,"w1093143119"],[85.3073069,27.7047896,"shrine",8.9,"w169429514"],[85.3179535,27.7051491,"buddhist",8.9,"w200890638"],[85.34298,27.725099,"shrine",8.9,"w1033952710"],[85.341543,27.6817046,"shrine",8.8,"w188322226"],[85.3119379,27.7020435,"shrine",8.6,"w136525992"],[85.335492,27.7168516,"shrine",8.4,"w199010451"],[85.2885452,27.7164406,"buddhist",8.4,"w906534476"],[85.3065038,27.7066259,"buddhist",8.3,"w211850393"],[85.3122865,27.7057969,"buddhist",8.3,"w302529197"],[85.353299,27.7112131,"shrine",8.2,"w112664308"],[85.3286331,27.6846963,"shrine",8.2,"w305101483"],[85.3119223,27.6934058,"shrine",8.2,"w341776926"],[85.3221191,27.7185477,"shrine",8.2,"w908905241"],[85.3009784,27.7225866,"shrine",7.8,"w226693205"],[85.3188006,27.7136811,"shrine",7.8,"w497352009"],[85.2877187,27.7159405,"buddhist",7.6,"w256276407"],[85.2860519,27.7151261,"shrine",7.6,"w649805186"],[85.3452853,27.6999343,"shrine",7.5,"w206254272"],[85.3116744,27.7151593,"shrine",7.5,"w304689735"],[85.3024554,27.7058755,"buddhist",7.5,"w501336263"],[85.362491,27.7218984,"buddhist",7.3,"w209312611"],[85.2907072,27.688946,"shrine",7.2,"w206074168"],[85.3192092,27.7078096,"shrine",7.1,"w495365591"],[85.2914382,27.6892738,"shrine",7.1,"w500910136"],[85.2861865,27.71507,"shrine",7.0,"w904330696"],[85.3234256,27.7079708,"shrine",6.9,"w238430768"],[85.2861214,27.7150964,"shrine",6.8,"w904330695"],[85.3057089,27.7040972,"shrine",6.7,"w196809462"],[85.319085,27.7077717,"shrine",6.7,"w351223347"],[85.305779,27.6938374,"shrine",6.6,"w185943145"],[85.3204222,27.7036364,"buddhist",6.6,"w221035578"],[85.3124676,27.7149047,"shrine",6.6,"w304690533"],[85.3076285,27.705328,"shrine",6.6,"w907048006"],[85.2905984,27.6890409,"shrine",6.5,"w206074216"],[85.2841926,27.7160587,"statue",6.4,"w619948099"],[85.3018096,27.700269,"shrine",6.3,"w221602061"],[85.2904846,27.7147584,"buddhist",6.3,"w255752871"],[85.3191664,27.7138981,"shrine",6.3,"w909138359"],[85.2964118,27.6800378,"shrine",6.2,"w649430191"],[85.3100854,27.7066346,"shrine",6.0,"w501427078"],[85.2905803,27.7149855,"buddhist",5.7,"w115376623"],[85.3055938,27.7038342,"shrine",5.7,"w196809346"],[85.2904335,27.7147011,"buddhist",5.7,"w257590741"],[85.343114,27.6844525,"shrine",5.7,"w501368631"],[85.3471007,27.7113137,"shrine",5.7,"w503537129"],[85.3445868,27.7166973,"shrine",5.7,"w1342473495"],[85.2902097,27.7150452,"shrine",5.6,"w257581957"],[85.3491062,27.7246837,"shrine",5.5,"w245747100"],[85.3446258,27.7117385,"shrine",5.5,"w329423411"],[85.3123954,27.7152314,"shrine",5.1,"w304684945"],[85.304382,27.7000482,"shrine",5.1,"w389514649"],[85.3001096,27.7044523,"shrine",5.1,"w643342993"],[85.3425881,27.7205067,"shrine",5.1,"w1381641615"],[85.3058771,27.7134415,"shrine",5.0,"w1416502084"],[85.3514642,27.7105296,"shrine",4.9,"w112664329"],[85.3070925,27.7047246,"shrine",4.9,"w196261745"],[85.3085049,27.7044144,"shrine",4.9,"w199296907"],[85.3353729,27.6898399,"shrine",4.9,"w206839622"],[85.3446863,27.7165972,"shrine",4.8,"w647623900"],[85.342864,27.7110496,"shrine",4.7,"w329427022"],[85.3454612,27.6971933,"shrine",4.7,"w1180114495"],[85.3081825,27.7056399,"shrine",4.6,"w519923662"],[85.2884904,27.7141376,"buddhist",4.6,"w1180014424"],[85.284175,27.7159722,"statue",4.4,"w619948098"],[85.284199,27.7161402,"statue",4.4,"w619948100"],[85.3073256,27.6988227,"shrine",4.3,"w112449570"],[85.3094178,27.7037439,"shrine",4.3,"w305746843"],[85.2905126,27.689085,"shrine",4.1,"w206073093"],[85.3086742,27.7056937,"shrine",4.1,"w519934305"],[85.3283405,27.68969,"shrine",3.9,"w184109155"],[85.2896132,27.7157882,"stupa",3.9,"w619948053"],[85.2844056,27.7158571,"stupa",3.9,"w619948085"],[85.2895246,27.7157229,"stupa",3.9,"w619948087"],[85.2896118,27.7156197,"stupa",3.9,"w619948088"],[85.288948,27.7160471,"stupa",3.9,"w619948089"],[85.3097992,27.7062324,"shrine",3.9,"w1352865374"],[85.3023727,27.7007597,"shrine",3.8,"w547407675"],[85.308026,27.7052637,"shrine",3.7,"w519923651"],[85.308078,27.7052951,"shrine",3.5,"w519923654"],[85.2842451,27.6889367,"shrine",3.4,"w369491078"],[85.3128447,27.7020827,"shrine",3.4,"w1252760259"],[85.3036267,27.6986836,"shrine",3.1,"w501323352"],[85.3042053,27.6988189,"shrine",3.1,"w904022015"],[85.30771,27.7052806,"shrine",3.1,"w907048005"],[85.2901715,27.7147511,"buddhist",3.0,"w257747924"],[85.3127518,27.7162368,"shrine",3.0,"w304750886"],[85.3025191,27.7057347,"shrine",2.8,"w501335467"],[85.2901703,27.7152356,"buddhist",2.8,"w1179997380"],[85.2932006,27.7141853,"statue",2.8,"w1180013332"],[85.329002,27.7048778,"shrine",2.5,"w500914007"],[85.2892175,27.7158423,"buddhist",2.4,"n279376643"],[85.3046155,27.6999229,"buddhist",2.4,"n564137121"],[85.3157522,27.7120545,"shrine",2.4,"n724369852"],[85.3146751,27.7071698,"shrine",2.4,"n764925206"],[85.310888,27.7104283,"buddhist",2.4,"n947910112"],[85.307694,27.705133,"buddhist",2.4,"n947955738"],[85.3072942,27.7077724,"buddhist",2.4,"n949307727"],[85.3078378,27.7053263,"shrine",2.4,"n992595493"],[85.3310708,27.7195904,"shrine",2.4,"n1144695418"],[85.3046342,27.7004708,"shrine",2.4,"n1496676801"],[85.3074345,27.7016677,"shrine",2.4,"n1496687882"],[85.3060612,27.7030165,"shrine",2.4,"n1496687887"],[85.3046825,27.7014444,"buddhist",2.4,"n1496687922"],[85.3041965,27.7024928,"shrine",2.4,"n1496690034"],[85.3096834,27.710551,"shrine",2.4,"n1497162604"],[85.3026094,27.7138935,"shrine",2.4,"n1497167623"],[85.2850611,27.694177,"shrine",2.4,"n1497177774"],[85.3074066,27.6992022,"buddhist",2.4,"n1498844458"],[85.3026904,27.7071542,"shrine",2.4,"n1518024116"],[85.3275196,27.6933054,"shrine",2.4,"n1832898441"],[85.3196187,27.7138635,"shrine",2.4,"n1836232862"],[85.3268259,27.7137139,"shrine",2.4,"n1837870771"],[85.330954,27.7248346,"shrine",2.4,"n1886640827"],[85.3241641,27.6869896,"shrine",2.4,"n1892835042"],[85.3181079,27.6911498,"shrine",2.4,"n1894356841"],[85.3276152,27.7217795,"shrine",2.4,"n1898492938"],[85.3304429,27.7170783,"shrine",2.4,"n1898593312"],[85.3408328,27.7061326,"shrine",2.4,"n1905248817"],[85.3252225,27.7055683,"shrine",2.4,"n1905390351"],[85.3020351,27.6922328,"shrine",2.4,"n1906500181"],[85.3025813,27.6920213,"shrine",2.4,"n1906502973"],[85.3051386,27.6943699,"shrine",2.4,"n1906506573"],[85.3039838,27.6982219,"shrine",2.4,"n1906507517"],[85.3354908,27.7217658,"shrine",2.4,"n1907893659"],[85.3252919,27.703302,"shrine",2.4,"n1910625700"],[85.3377928,27.735373,"shrine",2.4,"n1918582152"],[85.3449446,27.716288,"buddhist",2.4,"n1920127740"],[85.34132,27.6741059,"shrine",2.4,"n1927587723"],[85.3343784,27.6821284,"shrine",2.4,"n1933467831"],[85.3342428,27.6836422,"shrine",2.4,"n1936281019"],[85.3009584,27.7149682,"shrine",2.4,"n1940065064"],[85.3238513,27.6909723,"shrine",2.4,"n1945544795"],[85.3242237,27.6892631,"shrine",2.4,"n1945608796"],[85.3284008,27.6897149,"shrine",2.4,"n1945608811"],[85.3370706,27.7199725,"shrine",2.4,"n1947211137"],[85.3448571,27.702577,"shrine",2.4,"n1950488470"],[85.342465,27.7341189,"shrine",2.4,"n1950630081"],[85.3423814,27.7341508,"shrine",2.4,"n1950630085"],[85.3104679,27.7189146,"shrine",2.4,"n1956163053"],[85.3330497,27.7245002,"shrine",2.4,"n1962218763"],[85.3363155,27.7178247,"shrine",2.4,"n1962290905"],[85.3327242,27.7138827,"shrine",2.4,"n1962367506"],[85.3348676,27.7184757,"shrine",2.4,"n1962367533"],[85.3337231,27.7162149,"shrine",2.4,"n1962367554"],[85.3350335,27.7155314,"shrine",2.4,"n1962367571"],[85.3357173,27.7162054,"shrine",2.4,"n1962367577"],[85.3365802,27.7158611,"shrine",2.4,"n1962367578"],[85.3329603,27.7173258,"shrine",2.4,"n1962367579"],[85.3347742,27.7182431,"shrine",2.4,"n1962367594"],[85.3159465,27.719705,"shrine",2.4,"n1963998984"],[85.2997078,27.6865636,"shrine",2.4,"n1964888719"],[85.3154333,27.7204963,"shrine",2.4,"n1967824840"],[85.315751,27.7233995,"shrine",2.4,"n1967824852"],[85.3121179,27.7185934,"shrine",2.4,"n1977485230"],[85.3100344,27.7183927,"shrine",2.4,"n1977485273"],[85.3123405,27.7324186,"shrine",2.4,"n1982425176"],[85.3118491,27.7293773,"shrine",2.4,"n1982425189"],[85.3182922,27.72665,"shrine",2.4,"n1983912862"],[85.3174737,27.725922,"shrine",2.4,"n1983912863"],[85.3482155,27.6806123,"shrine",2.4,"n1989508720"],[85.3461021,27.6826884,"shrine",2.4,"n1989508797"],[85.3446994,27.6860841,"shrine",2.4,"n1989508835"],[85.3334445,27.7101115,"shrine",2.4,"n1996650878"],[85.3259275,27.7201001,"shrine",2.4,"n2003952917"],[85.3267744,27.7131832,"shrine",2.4,"n2006419477"],[85.3480267,27.6895325,"shrine",2.4,"n2024244698"],[85.349231,27.6918624,"shrine",2.4,"n2024244700"],[85.33252,27.6915013,"shrine",2.4,"n2027847563"],[85.3291229,27.6926771,"shrine",2.4,"n2027887755"],[85.3419918,27.6887066,"shrine",2.4,"n2028363753"],[85.3428596,27.6902257,"shrine",2.4,"n2028415804"],[85.3194217,27.7231476,"shrine",2.4,"n2029462274"],[85.3423298,27.70269,"shrine",2.4,"n2030361086"],[85.3192748,27.7120292,"shrine",2.4,"n2059476821"],[85.3122453,27.7181967,"shrine",2.4,"n2064586659"],[85.3257849,27.7373257,"shrine",2.4,"n2077234128"],[85.3201917,27.7351995,"shrine",2.4,"n2077279072"],[85.3391918,27.7196842,"shrine",2.4,"n2082987759"],[85.3059924,27.7037582,"shrine",2.4,"n2083743548"],[85.3068977,27.7047444,"shrine",2.4,"n2083743575"],[85.3067754,27.7046378,"shrine",2.4,"n2083751556"],[85.3062336,27.7040151,"shrine",2.4,"n2084347899"],[85.3059703,27.7041903,"shrine",2.4,"n2084347901"],[85.3216035,27.6984614,"statue",2.4,"n2088245265"],[85.3122513,27.7075298,"shrine",2.4,"n2088657256"],[85.3248935,27.7212103,"shrine",2.4,"n2089553003"],[85.3340406,27.7158644,"shrine",2.4,"n2090735387"],[85.3255316,27.7240585,"shrine",2.4,"n2090824709"],[85.3272527,27.7286709,"shrine",2.4,"n2090824734"],[85.3318406,27.706499,"shrine",2.4,"n2094670361"],[85.3368156,27.7312601,"shrine",2.4,"n2097794157"],[85.2995848,27.6899693,"shrine",2.4,"n2102489423"],[85.331486,27.7081525,"shrine",2.4,"n2106824008"],[85.3262072,27.7099169,"shrine",2.4,"n2106855875"],[85.3276152,27.7091649,"shrine",2.4,"n2108676802"],[85.3268987,27.7055019,"shrine",2.4,"n2111864389"],[85.3114332,27.7181286,"shrine",2.4,"n2127168044"],[85.308717,27.7169487,"shrine",2.4,"n2127180605"],[85.3309546,27.6880113,"shrine",2.4,"n2131315032"],[85.3451526,27.7039743,"shrine",2.4,"n2153188267"],[85.3455048,27.7000843,"shrine",2.4,"n2160826531"],[85.3445793,27.6995691,"shrine",2.4,"n2161030145"],[85.3086773,27.6966881,"shrine",2.4,"n2165424705"],[85.3548968,27.7270135,"shrine",2.4,"n2168874678"],[85.2869954,27.6965321,"buddhist",2.4,"n2214585948"],[85.3385535,27.6928172,"shrine",2.4,"n2236944118"],[85.3265188,27.7032618,"shrine",2.4,"n2249066995"],[85.2965198,27.73539,"shrine",2.4,"n2302338833"],[85.3498299,27.7125621,"shrine",2.4,"n2322977673"],[85.3485083,27.7102307,"shrine",2.4,"n2322979162"],[85.3012969,27.7228559,"shrine",2.4,"n2354572329"],[85.325639,27.707505,"shrine",2.4,"n2396118076"],[85.3340498,27.7311412,"shrine",2.4,"n2509326776"],[85.3364993,27.7314892,"shrine",2.4,"n2509326882"],[85.3426897,27.7366893,"shrine",2.4,"n2515022672"],[85.3103379,27.7082973,"shrine",2.4,"n2538142860"],[85.3069883,27.7087653,"shrine",2.4,"n2538150645"],[85.3076823,27.7087001,"shrine",2.4,"n2538151608"],[85.3386707,27.7438616,"shrine",2.4,"n2585365253"],[85.2972739,27.7037216,"shrine",2.4,"n2591256896"],[85.3068501,27.6976863,"shrine",2.4,"n2591277843"],[85.3071793,27.6984556,"shrine",2.4,"n2591277844"],[85.3041905,27.7022543,"shrine",2.4,"n2599218224"],[85.3401084,27.7015199,"shrine",2.4,"n2607616454"],[85.348373,27.7097584,"shrine",2.4,"n2620944363"],[85.3065239,27.7037702,"shrine",2.4,"n2659104413"],[85.3463102,27.7105311,"shrine",2.4,"n2671152253"],[85.3457126,27.7101631,"shrine",2.4,"n2671331583"],[85.3470006,27.711358,"shrine",2.4,"n2671331585"],[85.3462217,27.7112607,"shrine",2.4,"n2671331586"],[85.3427058,27.7284089,"shrine",2.4,"n2699873400"],[85.3085101,27.7149096,"shrine",2.4,"n2796681069"],[85.3478263,27.6940531,"shrine",2.4,"n3071249788"],[85.344737,27.6954328,"shrine",2.4,"n3071249789"],[85.3261337,27.6874872,"shrine",2.4,"n3072759751"],[85.3321943,27.7233173,"shrine",2.4,"n3072768288"],[85.3458375,27.716973,"shrine",2.4,"n3074564886"],[85.349376,27.7166076,"shrine",2.4,"n3074569076"],[85.339716,27.7094976,"shrine",2.4,"n3074569311"],[85.3390972,27.7092052,"shrine",2.4,"n3074569321"],[85.3463729,27.7160991,"shrine",2.4,"n3074575816"],[85.3446599,27.7114496,"shrine",2.4,"n3074581507"],[85.3435379,27.7109095,"shrine",2.4,"n3074596867"],[85.342175,27.6861455,"shrine",2.4,"n3079590588"],[85.31283,27.7174842,"shrine",2.4,"n3092577042"],[85.3125554,27.7156386,"buddhist",2.4,"n3095071781"],[85.3421518,27.7117788,"shrine",2.4,"n3166114447"],[85.3412188,27.7273121,"shrine",2.4,"n3393705294"],[85.3047097,27.7099056,"shrine",2.4,"n3393817990"],[85.3121723,27.7104481,"shrine",2.4,"n3478158726"],[85.3699001,27.7239063,"buddhist",2.4,"n3479586475"],[85.3665756,27.7236472,"shrine",2.4,"n3479591027"],[85.3626479,27.7254687,"buddhist",2.4,"n3480338714"],[85.367803,27.7243757,"buddhist",2.4,"n3480351238"],[85.3701237,27.7275192,"buddhist",2.4,"n3481359219"],[85.3054251,27.7013142,"shrine",2.4,"n3483704945"],[85.3021106,27.7234803,"buddhist",2.4,"n3486745927"],[85.3338068,27.716269,"shrine",2.4,"n3487340406"],[85.3063461,27.7041617,"shrine",2.4,"n3499843086"],[85.3099873,27.7098176,"buddhist",2.4,"n3508175150"],[85.3108932,27.7105153,"shrine",2.4,"n3508175171"],[85.312224,27.7073663,"shrine",2.4,"n3569849497"],[85.3112324,27.7077857,"shrine",2.4,"n3569857003"],[85.3354095,27.6900537,"shrine",2.4,"n3763288863"],[85.3305794,27.7393574,"shrine",2.4,"n3766701677"],[85.3094104,27.73887,"shrine",2.4,"n4104810307"],[85.3093687,27.7389404,"shrine",2.4,"n4104811496"],[85.3239149,27.7134812,"shrine",2.4,"n4109727625"],[85.3280515,27.7053331,"shrine",2.4,"n4210719297"],[85.3097322,27.7387899,"shrine",2.4,"n4219642800"],[85.3527595,27.7080117,"shrine",2.4,"n4221781891"],[85.3311776,27.6984576,"shrine",2.4,"n4264083856"],[85.294667,27.7372462,"shrine",2.4,"n4264091427"],[85.3423037,27.7140273,"buddhist",2.4,"n4272592389"],[85.3666189,27.7232114,"buddhist",2.4,"n4362956116"],[85.3544237,27.6942155,"shrine",2.4,"n4428735608"],[85.2852672,27.7143933,"buddhist",2.4,"n4476654489"],[85.2912588,27.7391838,"shrine",2.4,"n4488410949"],[85.3056949,27.704662,"shrine",2.4,"n4525104030"],[85.3554309,27.7172018,"shrine",2.4,"n4540412298"],[85.3044486,27.7025012,"shrine",2.4,"n4541058310"],[85.3053672,27.7115757,"shrine",2.4,"n4565205591"],[85.3211009,27.7313018,"shrine",2.4,"n4577832591"],[85.3097448,27.7096905,"shrine",2.4,"n4582884189"],[85.3055528,27.7137202,"shrine",2.4,"n4611455491"],[85.3542122,27.7233782,"shrine",2.4,"n4644276790"],[85.2997546,27.7209486,"shrine",2.4,"n4689735089"],[85.3639737,27.6901593,"shrine",2.4,"n4696591138"],[85.317103,27.6937774,"shrine",2.4,"n4713210890"],[85.3145514,27.6926175,"shrine",2.4,"n4713210990"],[85.312171,27.707519,"shrine",2.4,"n4719599589"],[85.3604393,27.6891455,"shrine",2.4,"n4730046289"],[85.311911,27.7128291,"buddhist",2.4,"n4735499028"],[85.2933049,27.7103546,"buddhist",2.4,"n4739116423"],[85.3122083,27.7053643,"shrine",2.4,"n4763981721"],[85.3132458,27.7072985,"shrine",2.4,"n4772081521"],[85.365121,27.7205533,"buddhist",2.4,"n4908895021"],[85.3033509,27.6957391,"shrine",2.4,"n4921600414"],[85.2951985,27.6863364,"shrine",2.4,"n4921888063"],[85.2876645,27.6974749,"shrine",2.4,"n4923908198"],[85.3583024,27.7254374,"shrine",2.4,"n4924701487"],[85.3260309,27.7201425,"shrine",2.4,"n4925809505"],[85.3257787,27.7134293,"shrine",2.4,"n4926158273"],[85.3288398,27.7125816,"shrine",2.4,"n4926234667"],[85.3432874,27.7062568,"shrine",2.4,"n4926473922"],[85.3224448,27.7083397,"shrine",2.4,"n4926527100"],[85.3241051,27.7065183,"shrine",2.4,"n4926527103"],[85.3243344,27.7067653,"shrine",2.4,"n4926527104"],[85.3082299,27.7051762,"shrine",2.4,"n4928107986"],[85.311344,27.7069324,"shrine",2.4,"n4928167142"],[85.3325292,27.6849872,"shrine",2.4,"n4928295406"],[85.3293555,27.6887948,"shrine",2.4,"n4928295408"],[85.3282317,27.6863627,"shrine",2.4,"n4928295413"],[85.3519749,27.6706931,"shrine",2.4,"n4928620973"],[85.344404,27.7104307,"shrine",2.4,"n4938245611"],[85.3315296,27.6985998,"shrine",2.4,"n4943524128"],[85.3403583,27.6898147,"shrine",2.4,"n4968182776"],[85.3325325,27.7279104,"shrine",2.4,"n4973727028"],[85.3281941,27.7017756,"shrine",2.4,"n5025667419"],[85.3620811,27.7220534,"shrine",2.4,"n5075026795"],[85.3362259,27.7030022,"shrine",2.4,"n5075370828"],[85.3488943,27.7100237,"shrine",2.4,"n5141971023"],[85.3108303,27.7111239,"shrine",2.4,"n5196126122"],[85.3385052,27.715947,"buddhist",2.4,"n5358760921"],[85.3177523,27.6906149,"shrine",2.4,"n5398947470"],[85.3453718,27.6999163,"shrine",2.4,"n5479588213"],[85.3453539,27.7056157,"shrine",2.4,"n5518348837"],[85.362115,27.7220235,"buddhist",2.4,"n5566335222"],[85.2876757,27.7138318,"buddhist",2.4,"n5566335621"],[85.2933832,27.7143573,"buddhist",2.4,"n5575742821"],[85.3561497,27.7229996,"shrine",2.4,"n5587298321"],[85.3029111,27.7136074,"buddhist",2.4,"n5600331476"],[85.2882641,27.7160761,"buddhist",2.4,"n5669406025"],[85.3438136,27.7006474,"shrine",2.4,"n5819599554"],[85.3333458,27.7100271,"shrine",2.4,"n5884038909"],[85.3276623,27.7090862,"shrine",2.4,"n5909455368"],[85.3514122,27.699066,"shrine",2.4,"n5921925037"],[85.331252,27.7087712,"shrine",2.4,"n5921949703"],[85.3643972,27.729786,"buddhist",2.4,"n5981623811"],[85.3338583,27.7060949,"shrine",2.4,"n6046114554"],[85.3280091,27.7095548,"shrine",2.4,"n6052523328"],[85.2845764,27.6995926,"shrine",2.4,"n6053557888"],[85.3092989,27.7383554,"buddhist",2.4,"n6069491885"],[85.3446977,27.7291004,"shrine",2.4,"n6092195498"],[85.3012607,27.7022374,"shrine",2.4,"n6113361512"],[85.3465749,27.7133005,"shrine",2.4,"n6129867290"],[85.2878698,27.7102742,"buddhist",2.4,"n6176821128"],[85.3133722,27.7093989,"shrine",2.4,"n6278264166"],[85.3614547,27.7223984,"buddhist",2.4,"n6370326877"],[85.295946,27.6984205,"shrine",2.4,"n6385093525"],[85.2934017,27.693743,"shrine",2.4,"n6546988299"],[85.2989209,27.7300868,"shrine",2.4,"n6547016478"],[85.3078568,27.7211272,"shrine",2.4,"n6699738185"],[85.3053592,27.7021737,"shrine",2.4,"n6715251785"],[85.2949953,27.6893793,"shrine",2.4,"n6760978985"],[85.3448882,27.7157805,"shrine",2.4,"n7010502419"],[85.336349,27.7001419,"shrine",2.4,"n7056593386"],[85.2998401,27.7014895,"shrine",2.4,"n7114400586"],[85.3294455,27.7093771,"shrine",2.4,"n7658115549"],[85.3423067,27.727183,"shrine",2.4,"n7735719985"],[85.3041326,27.7021318,"shrine",2.4,"n7765273341"],[85.3455801,27.6952525,"shrine",2.4,"n8187573014"],[85.3109944,27.7078424,"shrine",2.4,"n8220252945"],[85.329013,27.6958539,"shrine",2.4,"n8231317115"],[85.3453519,27.7482375,"shrine",2.4,"n8383066717"],[85.3099111,27.7097097,"buddhist",2.4,"n8417015938"],[85.3142938,27.7302478,"shrine",2.4,"n8426007041"],[85.3153523,27.7309624,"shrine",2.4,"n8429364457"],[85.3153791,27.7308181,"shrine",2.4,"n8429364458"],[85.315365,27.7307807,"shrine",2.4,"n8429364459"],[85.3517671,27.7153311,"shrine",2.4,"n8575744917"],[85.3508487,27.717556,"shrine",2.4,"n9401668334"],[85.3116435,27.7087643,"buddhist",2.4,"n9494794657"],[85.3403813,27.7244671,"shrine",2.4,"n9523303867"],[85.3402834,27.7244416,"shrine",2.4,"n9523303868"],[85.312882,27.7033459,"shrine",2.4,"n9529639386"],[85.3664821,27.7278288,"buddhist",2.4,"n9717696317"],[85.3701286,27.7341868,"shrine",2.4,"n9722113220"],[85.3715969,27.7336531,"shrine",2.4,"n9722113420"],[85.3177972,27.7081395,"shrine",2.4,"n9926053085"],[85.3547226,27.7139741,"shrine",2.4,"n9927079918"],[85.3510172,27.6711336,"shrine",2.4,"n9993397553"],[85.3576756,27.724985,"shrine",2.4,"n10011338682"],[85.2904662,27.7148428,"buddhist",2.4,"n10959587873"],[85.2902624,27.7149301,"buddhist",2.4,"n10959599249"],[85.2905159,27.7149085,"buddhist",2.4,"n10959612608"],[85.2904018,27.7150456,"buddhist",2.4,"n10959612609"],[85.2903659,27.714819,"buddhist",2.4,"n10959612610"],[85.2902999,27.7148544,"buddhist",2.4,"n10959612611"],[85.2902999,27.7150095,"buddhist",2.4,"n10959612612"],[85.2904898,27.7149958,"buddhist",2.4,"n10959612613"],[85.2905167,27.7149482,"buddhist",2.4,"n10959618751"],[85.2915416,27.7147162,"statue",2.4,"n10959703544"],[85.3090471,27.707929,"shrine",2.4,"n11043384653"],[85.3077977,27.7077569,"shrine",2.4,"n11043384682"],[85.3084689,27.7081125,"shrine",2.4,"n11043430714"],[85.3089613,27.7076154,"shrine",2.4,"n11043430731"],[85.3081378,27.7072389,"shrine",2.4,"n11052092387"],[85.3072064,27.7071424,"shrine",2.4,"n11052105624"],[85.31132,27.707163,"shrine",2.4,"n11052130892"],[85.3115788,27.7126088,"buddhist",2.4,"n11260169813"],[85.310563,27.7114517,"shrine",2.4,"n11373030865"],[85.3015573,27.7343705,"shrine",2.4,"n11505220268"],[85.3585835,27.7199767,"buddhist",2.4,"n12301047401"],[85.2846784,27.7120079,"shrine",2.4,"n12309281301"],[85.3118255,27.708393,"shrine",2.4,"n12409826769"],[85.3630848,27.7218183,"buddhist",2.4,"n12959355617"],[85.2996952,27.7077969,"shrine",2.4,"n13008988097"],[85.3047826,27.7056161,"shrine",2.4,"n13011477282"],[85.3212776,27.7231449,"shrine",2.4,"n13154752394"],[85.3205791,27.7221476,"shrine",2.4,"n13164298383"],[85.3217039,27.7261115,"shrine",2.4,"n13164317456"],[85.3104125,27.7094722,"shrine",2.4,"n13164317458"],[85.318434,27.7195877,"shrine",2.4,"n13164320623"],[85.3189351,27.7201454,"shrine",2.4,"n13164329534"],[85.3116108,27.7160172,"shrine",2.4,"n13164330292"],[85.3115811,27.715121,"shrine",2.4,"n13164331513"],[85.3195962,27.7208367,"shrine",2.4,"n13164339584"],[85.3065101,27.7045749,"shrine",2.4,"n13164639885"],[85.311126,27.7113724,"shrine",2.4,"n13172567519"],[85.3173594,27.6993087,"statue",2.4,"n13240105816"],[85.3100943,27.7167182,"shrine",2.4,"n13311127701"],[85.2974277,27.7306611,"shrine",2.4,"n14165288801"],[85.3258955,27.7301287,"shrine",2.4,"w196967552"],[85.3234282,27.7078667,"shrine",2.4,"w501328687"],[85.3138818,27.7167712,"buddhist",2.4,"w732171322"],[85.2948308,27.6917996,"shrine",2.4,"w903321815"],[85.3573655,27.7247384,"statue",2.4,"w1093143125"],[85.2902637,27.7151145,"buddhist",2.4,"w1179992315"],[85.3066611,27.706707,"shrine",2.4,"w1415377501"]]`),wa=`#fff9e9`,Ta=`#edb845`,Ea=`#a86521`,Da=`#40261d`,Oa=2*Math.PI,ka=[`#216ebe`,`#fff7e8`,`#dc3f2d`,`#149467`,`#ffcc32`];function Aa(e,t,n){let r=Math.cos(n),i=Math.sin(n);return(n,a,o)=>[e+r*n-i*o,a,t+i*n+r*o]}function ja(e,t,n,r,i){for(let a=0;a<4;a++){let o=Aa(t,n,a*Oa/4),s=(e,t,n)=>o(e*i,r+t*i,(.502+n)*i);for(let t of[-1,1]){let n=(n,r,i,a,o,c,l,u)=>e.quad(s(t*n,i,l),s(t*r,a,l),s(t*r,a+c,l),s(t*n,i+o,l),u);n(.035,.235,.01,-.057,.024,.134,.002,`#812f1d`),n(.235,.445,-.057,.04,.134,.002,.002,`#812f1d`),n(.055,.235,.01,-.041,.007,.098,.006,wa),n(.235,.418,-.041,.04,.098,.003,.006,wa),n(.182,.281,-.035,-.035,.097,.097,.009,`#215d82`),n(.205,.258,-.008,-.008,.07,.07,.012,`#132138`),n(.03,.115,.06,.112,.026,.02,.002,`#252132`),n(.115,.425,.112,.076,.02,.005,.002,`#252132`)}e.quad(s(-.033,-.02,.003),s(0,.02,.003),s(.033,-.02,.003),s(0,-.072,.003),`#953823`),e.quad(s(-.009,-.04,.003),s(.009,-.04,.003),s(.006,-.153,.003),s(-.015,-.117,.003),`#953823`)}}function Ma(e,t,n,r,i,a,o){for(let s=0;s<o;s++){let c=Aa(t,n,s*Oa/o+.18),l=Math.round(i*.95),u=(e,t)=>c(.65+(i-.65)*e,r+(a-r)*e-6*e*(1-e)-t,.15*Math.sin(13*e+s)*Math.sin(Math.PI*e)),[d,,f]=c(i,0,0);e.drum(d,0,f,.085,.06,a+.16,Da,5);for(let t=0;t<l;t++){let n=t/l,r=(t+.89)/l;e.quad(u(n,0),u(r,0),u(r,.58),u(n,.62),ka[(t+s)%5])}}}function Na(e,t,n,r){let i=r?16:20,a=r?45.55:13.88;for(let o=0;o<i;o++){if(!r&&o%5==0)continue;let s=o*Oa/i+(r?Math.PI/i-.13:0),c=Aa(t,n,s),l=r?wa:`#34424a`,u=r?`#d3b993`:`#202d37`,d=(t,n,r,i,o,l)=>e.box(...c(0,t,a+n),r,i,o,l,s);d(.76,0,3.25,1.69,.56,l),d(.54,.29,3.27,.12,.29,u),d(1.56,.04,3.42,.14,.88,u);let f=(e,t,n)=>c(e,t,a+n);e.quad(f(-1.5,.6,.29),f(1.5,.6,.29),f(1.5,1.49,.29),f(-1.5,1.49,.29),`#2d1e19`);for(let t=-2;t<=2;t++){let n=t*.56,r=(t,r,i,a,o,s,c)=>e.quad(f(n+t,i,o),f(n+r,i,s),f(n+r,a,s),f(n+t,a,o),c);r(-.022,.022,.6,1.49,.315,.315,Ea),r(-.18,-.1,.77,1.32,.32,.45,`#8a542f`),r(-.1,.1,.77,1.32,.45,.45,`#bf8650`),r(.1,.18,.77,1.32,.45,.32,`#764329`);for(let e of[.77,1.03,1.29])r(-.18,.18,e,e+.033,.455,.455,`#e4b873`)}}}function Pa(e,t,n,r,i,a,o,s){function c(e,c){let l=Math.PI/4+e*Oa/o,u=1.38/s,d=Math.floor(Math.asin(c/a)/u)*u,f=(c/a-Math.sin(d))/(Math.sin(d+u)-Math.sin(d)),p=i*((1-f)*Math.cos(d)+f*Math.cos(d+u))+.044;return[t+Math.cos(l)*p,r+c,n+Math.sin(l)*p]}for(let t=0;t<o;t++){let n=e=>.24+2.3*Math.sin(e%6*Math.PI/6),r=n(t),i=n(t+1);e.quad(c(t,r),c(t+1,i),c(t+1,i+.39),c(t,r+.39),`#d9a755`)}}function Fa(e){return(t,n,r,i)=>{let a=i?36:18,o=e?6.7:1.05,s=e?18:12.6,c=o+(e?1.7:1.1),l=e?11.2:9.9,u=(e,i,o,s,c,l=a)=>t.drum(n,e,r,i,o,s,c,l,Math.PI/4);if(e){u(-.16,49.5,49.5,.32,`#c89e7b`);for(let e=0;e<3;e++){let i=36-e*6.3;for(let a=0;a<3;a++){let o=i*(2-a*.36),s=i*(1.28+a*.36),c=e*2.05+a*.012;t.box(n,c+1.05,r,o,2.1,s,wa,-.13),t.box(n,c+2.02,r,o+.35,.22,s+.35,`#e0d2b8`,-.13)}}for(let e=0;e<16;e++){let[i,,a]=Aa(n,r,e*Oa/16-.13)(47,.1,0);t.drum(i,.12,a,1.02,.63,1.15,wa,8),t.drum(i,1.27,a,.59,.08,1.22,Ta,8)}}u(e?6:-.15,s+1.05,s+1.05,e?.7:1.2,wa),u(o,s+.54,s,.3,e?`#d9c6a4`:`#3f5360`),u(o+.3,s,s,c-o-.3,wa);let d=i?9:5;for(let e=0;e<d;e++){let t=1.38*e/d,n=1.38*(e+1)/d;u(c+l*Math.sin(t),s*Math.cos(t),s*Math.cos(n),l*(Math.sin(n)-Math.sin(t)),wa)}if(i){Na(t,n,r,e),Pa(t,n,r,c,s,l,a,d);for(let e=0;e<4;e++){let i=e*Oa/4,a=Aa(n,r,i),[c,,l]=a(0,0,s+.08);t.box(c,o+1.2,l,2.1,2.45,1.27,Ea,i),t.box(c,o+2.5,l,2.37,.25,1.6,Ta,i),t.drum(c,o+2.6,l,1.24,.2,1.36,Ta,4,Math.PI/4),t.drum(c,o+3.96,l,.19,.01,.64,Ea,6);let u=(e,t)=>a(e,o+t,s+.73);t.quad(u(-.67,.19),u(.67,.19),u(.67,2.04),u(-.67,2.04),`#4e3023`)}}let f=c+l*.97,p=e?7.25:5.6;t.box(n,f+.16,r,p+.5,.55,p+.5,Ea),t.box(n,f+p*.23,r,p,p*.46,p,e?wa:Ta),i&&ja(t,n,r,f+p*.24,p),t.box(n,f+p*.46,r,p+.43,.35,p+.43,`#a02d1b`),t.box(n,f+p*.46+.27,r,p+.62,.21,p+.62,Ta);let m=f+p*.46+.36,h=e?10.5:8.4,g=i?13:7;for(let t=0;t<g;t++){let n=(1-t/g)*p*.5+.55,r=n-p*.5/g,i=h/g,a=m+t*i,o=e?4:14;u(a,n+.16,n+.13,.14,e?Ea:`#41382d`,o),u(a+.14,n,r,i-.14,Ta,o)}let _=m+h;u(_,.67,.72,.76,`#972e23`,14),u(_+.76,1.62,.72,.79,Ta,14),u(_+1.55,.6,.02,1.58,Ta,12),i&&Ma(t,n,r,_+.68,e?43:15.8,e?3.6:3.1,e?14:12)}}function Ia(e,t,n,r){if(e.drum(t,-.15,n,4.1,4,1.25,`#a18876`,12),e.drum(t,1.1,n,3.68,3.63,3.9,wa,12),e.drum(t,5,n,3.9,3.8,.4,`#c3af8b`,12),e.drum(t,5.4,n,3.7,1.18,8.74,wa,12),r)for(let r=0;r<12;r++){let i=Aa(t,n,Oa*r/12);e.quad(i(3.9,5.4,-.22),i(1.2,14.14,-.1),i(1.2,14.14,.1),i(3.9,5.4,.22),`#d2b893`)}e.drum(t,14.14,n,1.44,.97,.62,Ea,12),e.drum(t,14.76,n,.82,.02,2.24,Ta,10)}function La(e,t,n,r,i,a=!1){return(o,s,c,l)=>{let u=r*.34,d=r>t*1.2?r:t,f=0;for(let n=0;n<i;n++){let r=d-(d-t*.77)*n/i,a=u/i;o.box(s,f+a*.5-.08,c,r,a+.16,r,n%2?`#a4583f`:`#b76442`,e),f+=a,l&&o.box(s,f,c,r+.09,.105,r+.09,`#d39267`,e)}if(l&&i>=8){let n=(d-t*.77)/i/2,r=u/i;for(let a=0;a<4;a++){let l=e+a*Oa/4,f=Aa(s,c,l),p=i===9;if(p)for(let e of[-1,1]){let r=e*t*.102,a=d/2+n,s=a-n*i,c=u+.56;o.quad(f(r-.18,.56,a),f(r+.18,.56,a),f(r+.18,c,s),f(r-.18,c,s),`#eadfcf`);for(let e of[r-.18,r+.18])o.quad(f(e,.56,a),f(e,c,s),f(e,u-.38,s),f(e,-.38,a),`#c1bbae`)}for(let e=0;e<i*3;e++){let[i,,a]=f(0,0,d/2+n*(.84-e/3));o.box(i,(e+.5)*r/3,a,t*.21,r/3+.02,n*.36,p?`#998674`:`#c7825d`,l)}}}for(let r=0;r<n;r++){let i=t*.5*.72**r,u=f+i*(r===0?a?.74:.54:.49),d=u+i*(r===n-1?.65:.39),p=i*.59;o.box(s,(f+u)/2,c,p*2,u-f,p*2,r===0?`#8d462d`:Da,e),o.box(s,u-.18,c,1.47*i,.4,1.47*i,`#321c17`,e);for(let t=0;t<4;t++){let m=e+t*Oa/4,h=Aa(s,c,m),g=(e,t,a=0)=>{let o=i*(1-(r===n-1?.95:.67)*t),s=e*e*.076*i*(1-t);return h(e*o,u+s+(d-u)*(.65*t+.35*t*t)+a,o)},_=l?6:2;for(let e=0;e<_;e++){let t=2*e/_-1,n=2*(e+1)/_-1;o.quad(g(t,0,-.19),g(n,0,-.19),g(n,0),g(t,0),a?Ea:`#6d3423`),o.quad(g(t,0),g(n,0),g(n,.48),g(t,.48),a?`#edae41`:`#7c5643`),o.quad(g(t,.48),g(n,.48),g(n,1),g(t,1),a?`#d78d29`:`#533e36`),l&&o.quad(g(t,0,.025),g(n,0,.025),g(n,.045,.025),g(t,.045,.025),a?Ta:`#c48861`)}if(!l)continue;for(let e of[0,.48]){let t=e===0?.48:1;o.quad(g(.945,e,.045),g(1,e,.045),g(1,t,.045),g(.945,t,.045),a?`#ffd678`:`#b68361`)}let v=r===0?5:3;for(let e=0;e<v;e++){let t=p*((2*e+1)/v-1),n=t-p*.71/v,s=t+p*.71/v,c=f+(u-f)*(r===0?.07:.19),l=u-(u-f)*.2;o.quad(h(n,c,p+.02),h(s,c,p+.02),h(s,l,p+.02),h(n,l,p+.02),`#231916`);let[d,,g]=h(t,l,p+.06);o.box(d,l,g,p*1.68/v,.14,.16,a?Ta:`#b06031`,m);let[_,,y]=h(t,0,p*1.19);o.box(_,(f+u)*.5,y,.19,u-f,.19,Da,m),o.quad(h(t-.1,l,p*1.19),h(t+.1,l,p*1.19),h(t+.1,u,i*.92),h(t-.1,u,i*.92),Da)}}f=d-.035}let p=t*.042;o.drum(s,f,c,p,p*.56,p,Ta,8),o.drum(s,f+p,c,p*.54,.02,p*2.4,Ta,8)}}function Ra(e,t,n,r){let i=r?32:16,a=(r,a,o,s,c)=>e.drum(t,r,n,a,o,s,c,i);a(-.2,12,12,.65,`#c0ab96`),a(.45,10,9.8,.75,wa),a(1.2,7.8,7.8,3.8,`#e8dece`),a(5,8.2,7.9,.73,wa),a(5.73,6.1,4.82,50.27,`#fcf7ed`);for(let i=0;i<8;i++){let o=6.1+i*6.21,s=6.1-(o-5.73)*1.28/50.27;if(a(o,s+.19,s+.25,.21,`#ac9e87`),a(o+.21,s+.25,s+.15,.19,wa),r)for(let r=0;r<6;r++){let a=Aa(t,n,Oa*(r+i%2*.5)/6);e.quad(a(-.2,o+2.35,s),a(.2,o+2.35,s),a(.2,o+3.12,s),a(-.2,o+3.12,s),`#39414a`)}}a(55.5,5,7.52,1.54,`#dbcdba`),a(57.04,7.62,7.62,.52,wa),a(57.56,4.56,4.56,4.1,`#434d56`),a(58.58,7.62,7.62,.15,`#805932`);for(let a=0;a<i;a++){let o=Oa*a/i,s=Aa(t,n,o);if(a%(r?2:1)==0){let[t,,n]=s(0,0,4.55);e.box(t,59.61,n,.48,4.1,.55,wa,o)}let[c,,l]=s(0,0,7.48);e.box(c,58.12,l,.095,1.11,.095,`#806145`,o)}a(61.66,5.28,5.28,.48,wa),a(62.14,4.56,4.56,.65,`#c9b69c`),a(62.79,4.7,4.41,1.35,wa),a(64.14,4.41,3.62,1.5,wa),a(65.64,3.62,1.4,1.7,wa),a(67.34,1.4,.62,.42,Ea),a(67.76,.48,0,4.24,Ta)}function za(e,t,n,r){let i=.21,a=Aa(t,n,i),o=(t,n,r,o,s,c,l)=>e.box(...a(t,n,r),o,s,c,l,i),s=`#f6e8d3`,c=`#fff8eb`,l=`#433937`;o(0,7,0,37,14,29,s);for(let e of[1,7.5,13.9,14.5,15.6])o(0,e,0,38.4,.38,30.4,c);for(let e of[-1,1])for(let t=-4;t<=4;t++){for(let n of[4,10.4])o(e*18.55,n,t*3,.18,4.1,1.72,l),o(e*18.7,n,t*3,.17,4.3,.13,c),o(e*18.7,n-2.14,t*3,.35,.3,2.35,c);o(t*4,9.4,e*14.6,1.6,4,.23,l)}for(let e=0;e<9;e++)o(-22-e*.42,1-e*.12,0,1,.24,18,s);for(let t=-3;t<=3;t++){let[n,,r]=a(-21.6,0,t*2.65);e.drum(n,1,r,.52,.4,12.6,c,12);for(let e of[1.1,1.7,12.9,13.4])o(-21.6,e,t*2.65,1.36,.38,1.36,s)}for(let e of[13.8,14.3,16])o(-20.35,e,0,5.3,.48,19.7,c);if(r)for(let e=-18;e<=18;e++)o(-22.7,15,e*.5,.24,1.8,.24,s)}function Ba(e,t){return(n,r,i)=>{let a=t*.46;if(n.box(r,.22,i,t,.5,t,`#ad6850`),e===`statue`)n.box(r,1.2,i,1,2,1,`#67564d`),n.drum(r,2.2,i,.42,.28,1.2,`#344339`,8),n.drum(r,3.4,i,.23,.2,.4,`#485c49`,8);else if(e===`stupa`||e===`buddhist`)n.drum(r,.48,i,a,a*.84,a*.55,wa,12),n.drum(r,.48+a*.55,i,a*.84,a*.32,a*.45,wa,12),n.box(r,.48+a*1.16,i,a*.53,a*.35,a*.53,Ea),n.drum(r,.48+a*1.33,i,a*.33,.035,a*1.06,Ta,8);else{n.box(r,.48+a*.55,i,a*1.03,a*1.1,a*1.03,`#a44c30`),n.box(r,.48+a*.43,i+a*.53,a*.49,a*.87,.1,Da);for(let e=0;e<2;e++){let t=a*(1.47-.52*e),o=.48+a*(1.1+.52*e);n.drum(r,o,i,t,t*.31,a*.55,`#99422a`,4,Math.PI/4),n.drum(r,o-.09,i,t,t,.11,Da,4,Math.PI/4)}n.drum(r,.48+a*2.1,i,a*.18,.015,a*.48,Ta,8)}}}var Va=(e,t,n,r)=>{let i=.106,a=Aa(t,n,i),o=(t,n,r,o,s,c,l)=>e.box(...a(t,n,r),o,s,c,l,i),s=`#f1c9b5`,c=`#bf6343`,l=`#52625e`,u=`#293539`,d=(t,n,i,s,c,u)=>{o(t,i-.18,n,s,.38,c,`#503c30`);let d=(e,r)=>{let o=1-.61*r;return a(t+e*s*o/2,i+u*r,n+c*o/2)};for(let r of[-1,1])e.quad(d(-1,0),d(1,0),d(1,1),d(-1,1),l),e.quad(d(r,0),d(r,1),a(t+r*s*.195,i+u,n-c*.195),a(t+r*s*.5,i,n-c*.5),`#4a534e`);if(e.quad(a(t-s/2,i,n-c/2),a(t+s/2,i,n-c/2),a(t+s*.195,i+u,n-c*.195),a(t-s*.195,i+u,n-c*.195),l),o(t,i+u,n,s*.4,.17,c*.4,`#384544`),r)for(let e=-s/2+1;e<s/2;e+=1.2)o(t+e,i-.42,n+c/2-.98,.22,.41,1.94,Da)};o(0,4.8,0,94,9.6,12,c);for(let e of[-1,1]){for(let[t,n,i,a]of[[15,14,16,1],[29,14,12,0],[43,14,9,-2]]){o(t*e,i/2,a,n,i,18,c),d(t*e,a,i,n+1.8,20,1.55);for(let c=3;c<i;c+=4){o(t*e,c,a+9.04,n-.6,1.85,.17,u),o(t*e,c-1,a+9.24,n,.21,.6,s);for(let n=-6;n<7;n+=r?1.55:3)o(t*e+n,c,a+9.15,.19,2,.24,s)}}for(let t=0;t<3;t++)o(e*(2.5-t*1.15),3.5,12.88,.085,6.95,.18,Ea);o(7.2*e,13,8,3.6,26,12,s),o(4.5*e,4,14,.74,8,2.4,s)}o(0,12.5,3,17.4,25,19,s),o(0,7.9,13,16,.75,5.2,c);for(let e of[-1,1])o(5.6*e,5.1,14,.48,5.5,.48,s),o(0,5.1+e*1.9,12.94,7.9,.12,.21,Ea);o(0,4,12.61,8,7.9,.3,u);for(let e=-6;e<=6;e++){let t=e/6,n=22-2.6*t*t;o(e*.51,(8+n)/2,12.84,.53,n-8,.16,u),o(e*.51,(8+n)/2,12.96,.058,n-8,.1,`#b9afa5`)}for(let e=9;e<=21;e+=1.7)o(0,e,13,e>20?5:6.65,.09,.11,`#a4927b`);d(0,6,25.4,23,22,2.85),o(0,29,6,8.3,1.65,8.3,u),d(0,6,30,11,11,1.5),e.drum(...a(0,31.5,6),.56,.03,2.5,Ea),e.drum(...a(24,0,6),4.4,2.6,19,s,8),e.drum(...a(24,19,6),2.6,2,17,s,8),e.drum(...a(24,36,6),2,.24,2.4,`#938678`,8),e.drum(...a(24,38,6),.28,.04,1.7,Ea);for(let e=0;e<8;e++){let t=e*Oa/8;o(24+1.92*Math.sin(t),34.6,6+1.92*Math.cos(t),.52,2,.52,u)}for(let e=0;e<7;e++)o(0,.15+e*.21,20-e*.68,10,.3,.75,`#b89d88`)},Ha=(e,t,n,r)=>{let i=-.055,a=Aa(t,n,i);for(let t of[-1,1]){e.box(...a(25*t,.62,0),40,1.25,.86,`#9e5440`,i),e.box(...a(25*t,1.4,-1),40,2.8,1.5,`#315028`,i);for(let n=5;n<=45;n+=r?1:4){let r=n%10==5;e.box(...a(n*t,r?2:1.94,0),r?.72:.06,r?4:2,r?.72:.06,r?`#dbb391`:Da,i),r&&e.drum(...a(n*t,4,0),.55,.05,.7,`#626d65`,4),n%4==1&&e.drum(...a(n*t,.05,-3),.084,.056,7.6,`#cecbc1`,6)}}},Ua=(e,t,n,r)=>{let i=.19,a=Aa(t,n,i),o=(t,n,r,o,s,c,l)=>e.box(...a(t,n,r),o,s,c,l,i);o(0,5.4,0,12,10.8,45,`#ae5737`);for(let e of[.55,3.8,7.2,10.6])o(-.15,e,0,12.8,.28,45.5,Da);for(let e=-6;e<=6;e++){for(let t of[2,5.5,8.9]){let n=!e&&t===2;if(o(-6.1,t,e*3.25,.4,n?3.5:2,2.6,n?Ta:Da),o(-6.36,t,e*3.25,.2,n?3.1:1.65,2.14,`#211513`),r)for(let r of[-1,0,1])o(-6.5,t,e*3.25+r*.88,.17,1.8,.12,n?Ea:`#7e492d`)}r&&o(-7.05,10.4,e*3.25,2.65,.24,.24,`#43261a`)}for(let t of[-1,1])e.quad(a(8.6*t,10.8,-24),a(8.6*t,10.8,24),a(0,14,20),a(0,14,-20),`#8d4329`),e.quad(a(-8.6,10.8,24*t),a(8.6,10.8,24*t),a(0,14,20*t),a(0,14,20*t),`#ab5734`);o(0,14,0,.47,.44,41,`#d48152`);for(let t of[-1,1])e.drum(...a(0,14,19*t),.37,.08,1.43,Ta)},Wa=(e,t,n,r)=>{let i=.26,a=`#847664`,o=`#b6a58c`,s=`#463d36`;for(let r=0;r<6;r++)e.box(t,.24+r*.42,n,14.4-.57*r,.48,14.4-.57*r,r%2?a:o,i);for(let[c,l,u,d]of[[2.55,5.5,3.6,7],[6.6,4.45,3.2,5],[10.25,2.75,2.9,3]]){e.box(t,c+u/2,n,l*1.18,u,l*1.18,s,i);for(let s=0;s<4;s++){let f=i+s*Oa/4,p=Aa(t,n,f);for(let t=0;t<d;t++){let n=l*(t*2/d-1),i=2*l/d;if(e.box(...p(n,c+u/2,l),.36,u,.36,a,f),e.box(...p(n,c+u-.49,l),.65,.46,.65,o,f),r){let t=(e,t=!1)=>p(n+e*i,c+u-(t?0:.2+.68*(2*e-1)**2),l+.09);for(let n=0;n<6;n++)e.quad(t(n/6),t((n+1)/6),t((n+1)/6,!0),t(n/6,!0),a)}}}e.box(t,c+u+.2,n,2*l+1.1,.45,2*l+1.1,o,i),e.box(t,c+u+.09,n,2*l+1.25,.14,2*l+1.25,a,i)}for(let[r,s,c]of[[12,5.3,6.6],[8,4,10.25]])for(let l=0;l<r;l++){let[u,,d]=Aa(t,n,i+Math.floor(l*4/r)*Oa/4)(s*(8*(l%(r/4))/r-1),0,s);e.drum(u,c,d,.88,.83,.45,a,4,i+Math.PI/4),e.drum(u,c+.45,d,1,.33,.84,o,4,i+Math.PI/4),e.drum(u,c+1.29,d,.25,.02,.72,Ta)}if(e.drum(t,13.55,n,3.15,2.34,4.85,a,16),e.drum(t,18.4,n,2.34,1.17,2.72,o,16),r)for(let r=0;r<16;r++){let a=Aa(t,n,i+Oa*r/16);e.quad(a(-.12,13.56,3.25),a(.12,13.56,3.25),a(.1,18.4,2.4),a(-.1,18.4,2.4),o)}e.drum(t,21.12,n,1.45,1.28,.66,s,16),e.drum(t,21.78,n,.84,.075,2.45,Ta,12)},Ga=(e,t,n,r)=>{let i=Aa(t,n,.07),a=`#b29d78`,o=`#897c63`,s=(t,n,s,c,l)=>{for(let u of[-1,1]){let d=(e,r,a)=>i(t+u*e*n,s+c*(1-e**1.89)*(.98+.02*Math.cos(e*5))+r,a),f=r?18:7;for(let t=0;t<f;t++){let n=t/f,r=(t+1)/f;for(let i of[-.72,.72])e.quad(d(n,0,i),d(r,0,i),d(r,l,i),d(n,l,i),t%3?a:`#bea986`);for(let t of[0,l])e.quad(d(n,t,-.72),d(r,t,-.72),d(r,t,.72),d(n,t,.72),o)}}};s(0,6.8,1.5,6.7,1.44),s(0,2.15,9.52,3.15,.59);for(let t of[-1,1]){e.box(...i(t*2.06,10.96,0),.58,4.05,1.5,a,.07),e.box(...i(t*9.9,.86,0),5.8,1.73,1.45,a,.07),e.box(...i(t*9.9,1.64,0),5.95,.21,1.7,o,.07);for(let n of[7.14,12.69])e.box(...i(t*n,3.5,0),.67,3.64,1.52,a,.07);s(t*9.9,2.9,1.47,3.05,.83),e.box(...i(t*10,5.38,0),6.3,.36,1.89,o,.07);for(let n of[6.8,12.8])e.box(...i(t*n,1,0),1.32,2.1,1.68,a,.07)}e.box(t,13.22,n,6.1,.44,2,o,.07);for(let[t,n]of[[0,13.4],[10,5.51],[-10,5.51]])for(let r of[-1,1])for(let o of[-1,1]){let s=(e,a)=>i(t+r*e*3.1,n+(a===0?0:a+(1-e)**3*1.42),o);for(let t=0;t<6;t++)e.quad(s(t/6,0),s((t+1)/6,0),s((t+1)/6,.34),s(t/6,.34),a)}let c=(t,n)=>{e.box(...i(t,n+.22,0),1,.44,1,`#564b39`),e.drum(...i(t,n+.44,0),.32,.48,.66,`#39332d`),e.drum(...i(t,n+1.1,0),.19,.24,.4,`#483629`),e.drum(...i(t,n+1.5,0),.25,.05,.26,Ea)};c(0,9.55);for(let e of[-10.65,-9.15,9.15,10.65])c(e,1.7)},Ka=(e,t,n,r)=>{for(let r=0;r<3;r++)e.drum(t,r*.37,n,7-r*.6,7-r*.6,.39,wa,24);for(let r=0;r<9;r++){let i=e=>5.5*Math.cos(e*.146),a=e=>1.15+5.6*Math.sin(e*.146);e.drum(t,a(r),n,i(r),i(r+1),a(r+1)-a(r),wa,24)}e.box(t,7.73,n,3.1,2.46,3.1,`#d5a953`),ja(e,t,n,7.8,3.1);for(let r=0;r<13;r++)e.drum(t,8.96+r*.42,n,1.65-r*.1,1.44-r*.1,.42,Ea,12);e.drum(t,14.42,n,1,.05,1.4,Ta),r&&Ma(e,t,n,14.36,9,2,10)};function qa(e){return(t,n,r)=>{if(t.box(n,.38,r,1.72,.82,1.72,`#776651`),t.drum(n,.78,r,.53,.41,5.9,`#aba188`,8),t.drum(n,6.68,r,.43,.96,.47,`#3f3935`),t.drum(n,7.15,r,.68,.38,.86,Ta),t.drum(n,8.01,r,.29,.24,.48,Ea),t.drum(n,8.49,r,.34,.03,.55,Ta),e)for(let e of[-1,1])t.quad([n,7.4,r],[n+.27,7.85,r+e*.85],[n+.73,8.67,r+e*1.02],[n+.17,7.97,r],Ea);else t.drum(n-.32,7.66,r,.15,.24,1.52,Ea),t.drum(n-.22,9.18,r,.65,.43,.26,Ea),t.drum(n-.22,9.44,r,.12,.03,.26,Ta)}}var Ja=[{center:[85.3180179,27.7149086],radius:51,model:Va},{center:[85.317849,27.7133161],radius:0,model:Ha},{center:[85.3149734,27.69958],radius:2,model:Ga},{center:[85.3097563,27.7095419],radius:6.3,model:Ka},{center:[85.312224,27.7073663],radius:3.5,model:La(.25,7.2,3,2.1,2,!0)},{center:[85.3249641,27.6736225],radius:7.7,model:Wa},{center:[85.3253354,27.6734438],radius:15,model:Ua},{center:[85.325062,27.6735977],radius:1,model:qa(!0)},{center:[85.3250167,27.6732932],radius:1,model:qa(!1)},{center:[85.3251827,27.6738729],radius:7.1,model:La(.22,14,3,4.5,4)},{center:[85.3251336,27.6737111],radius:7,model:La(.27,13.4,2,4.8,4,!0)},{center:[85.3249561,27.6732096],radius:6.2,model:La(.24,12,3,4.5,5)},{center:[85.3246111,27.6731453],radius:9.5,model:La(.14,14,3,18,8)},{center:[85.3252229,27.6732017],radius:8.5,model:La(.2,15.5,3,5,4,!0)},{center:[85.3260464,27.6765808],radius:10,model:La(.18,17,5,4,4)},{center:[85.324622,27.6752375],radius:6,model:La(.2,11,3,2,2,!0)},{center:[85.30633,27.704257],radius:3.5,model:Ba(`shrine`,4)},{center:[85.3066962,27.704578],radius:4.5,model:(e,t,n)=>{for(let r of[-1,1])e.box(t+r*1.95,2.5,n,.56,5,.56,Da);e.box(t,5,n,5.3,.54,.76,Da),e.drum(t,1.9,n,1.39,1.03,.46,Ea,16),e.drum(t,2.36,n,1.03,.76,1.65,`#685338`,16),e.drum(t,4,n,.38,.14,.8,Ea,12)}},{center:[85.3067955,27.7040503],radius:21,model:za},{center:[85.3064918,27.7044129],radius:8,model:La(.21,14,2,10,5)},{center:[85.3074257,27.7049812],radius:6,model:La(.23,10,2,7,4)},{center:[85.3055938,27.7038342],radius:4,model:La(.2,6,1,4,3)},{center:[85.3057089,27.7040972],radius:5,model:La(.2,8,2,4,3)},{center:[85.3619719,27.7214802],radius:46,model:Fa(!0)},{center:[85.290391,27.7149311],radius:13,model:Fa(!1)},{center:[85.2905803,27.7149855],radius:4,model:Ia},{center:[85.2904846,27.7147584],radius:4.3,model:Ia},{center:[85.2902097,27.7150452],radius:3.8,model:La(.224,7,2,2,2,!0)},{center:[85.3486653,27.7104646],radius:10.8,model:La(.65,19.3,2,4.3,3,!0)},{center:[85.3121692,27.700545],radius:10,model:Ra},{center:[85.3067571,27.7040431],radius:6,model:ba},{center:[85.3064918,27.7044128],radius:7.82,model:xa},{center:[85.3066961,27.7045708],radius:3.9,model:Sa},{center:[85.3063467,27.7041616],radius:3.9,model:Ia},{center:[85.3061733,27.7042636],radius:11,model:La(.293,13.5,3,22.2,9)},{center:[85.3057787,27.7039337],radius:10.7,model:La(.201,21.4,3,2.7,2)},{center:[85.3079574,27.7049025],radius:22,model:La(.22,22,3,45.2,12)},{center:[85.30722,27.7046466],radius:7,model:La(.192,14.5,2,6,3)},{center:[85.3073069,27.7047896],radius:5,model:La(.218,10.2,2,5,3)},{center:[85.3062815,27.704451],radius:6.4,model:La(.37,12.5,2,5,3)},{center:[85.3062745,27.7039584],radius:5,model:La(.26,12,3,5,3)}],Ya=new WeakMap;function Xa(e){let t=Ya.get(e);if(t)return t;let n=Ja.filter(t=>Math.hypot(...W(t.center,e))<780);for(let[t,r,i,a]of Ca){let o=[t,r];Math.hypot(...W(o,e))>720||n.some(e=>Math.hypot(...W(o,e.center))<e.radius+a/2)||Math.hypot(...W(o,[85.31531,27.70781]))<15||n.push({center:o,radius:a*.57,model:Ba(i,a)})}return Ya.set(e,n),n}function Za(e,t,n){for(let{center:r,radius:i,model:a}of Xa(n)){let o=(r[0]-n[0])*98625-e;if(Math.abs(o)>i)continue;let s=(n[1]-r[1])*110810-t;if(a===Va||a===Ua){let e=a===Va?.106:.19,t=o*Math.cos(e)+s*Math.sin(e),n=s*Math.cos(e)-o*Math.sin(e);if(a===Va?Math.abs(n)<14:Math.abs(t)<7.4&&Math.abs(n)<23)return!0}else if(o*o+s*s<i*i)return!0}return!1}function Qa(e,t){let[n,r]=W([85.32504,27.67334],t);if(Math.hypot(n,r)<285){let t=[n-11.75,r+55],i=[n+11.75,r-55];ea(e,t,i,33,.048,Ai.brick);for(let n of[-1,1])ea(e,t,i,1.5,.05,Ai.stone,n*17.25)}let[i,a]=W([85.30643,27.70423],t);if(Math.hypot(i,a)<280){function t(t,n,r,o,s,c){let l=o*Math.cos(r)/2,u=o*Math.sin(r)/2,d=[i+t-l,a+n-u],f=[i+t+l,a+n+u];ea(e,d,f,s,c,Ai.brick);for(let t of[-1,1])ea(e,d,f,.84,c+.004,Ai.stone,t*(s/2-.42))}t(-24,3,.244,81,64,.052),t(49,38,.193,100,14,.064),t(47,-29,-.901,72,14,.058)}for(let{center:n,model:r}of Xa(t)){let[i,a]=W(n,t);Math.abs(i)>490||Math.abs(a)>490||r(e,i,a,Math.hypot(i,a)<185)}}var $a=e=>e===`wall`||e===`fence`||e===`hedge`,eo=({kind:e})=>!Re(e)||$a(e);function to(e,t,n,r,i){let a=[],o=e.filter(e=>e.kind===`gate`),s=Yi(new Ce,t.filter(e=>e.kind===`local`||e.kind===`lane`),n,r),[c,l]=W(r,[85.32,27.71]);for(let{curb:[e,t],road:[n,r],depth:a}of i){let i=a/Math.max(.01,Math.hypot(e-n,t-r)),o=[n-c,r-l],u=[e-c+(e-n)*i,t-l+(t-r)*i];Ui([0,0],o,u)<315&&s.reserve([o,u],3,!1)}for(let t of e)if(!$a(t.kind))a.push(t);else for(let e=1;e<t.ring.length;e++)$i(t.ring[e-1],t.ring[e],2.4,(e,n,i)=>{let[c,l]=Zi(e,n,.5);i<.15||Math.hypot(c,l)>285||Za(c,l,r)||s.occupied(c,l)||s.occupied(...e)||s.occupied(...n)||o.some(t=>Ui(t.ring[0],e,n)<1.5)||a.push({...t,ring:[e,n]})});return a}function no([e,t]){let n=Math.atan2(t[1]-e[1],t[0]-e[0]),r=.15*Math.sin(n),i=.15*Math.cos(n);return[[e[0]+r,e[1]-i],[t[0]+r,t[1]-i],[t[0]-r,t[1]+i],[e[0]-r,e[1]+i]]}function ro(e,{kind:t,ring:[n,r],h:i,paint:a}){let[o,s]=Zi(n,r,.5),c=Math.hypot(o,s)<125,l=Math.hypot(r[0]-n[0],r[1]-n[1]),u=Math.atan2(r[1]-n[1],r[0]-n[0]),d=Math.min(i||(t===`wall`?1.74:1.34),3.5),f=`#384542`,p=[`#996049`,`#b78366`,`#94533e`,`#c6ae8e`,`#d7c6a8`,`#b06c50`][a%6],m=(t,n,r,i)=>e.box(o,t,s,l+.02,n,r,i,u);if(t===`hedge`){if(m(d*.4,d,.54,`#42502f`),c){let t=Pe(a);for(let i=0;i<l;i+=.72){let[a,o]=Zi(n,r,i/l);Ki(e,a,o,d*(.97+.22*t()),t)}}return}let h=t===`fence`,g=h?Math.min(.45,d*.33):d;if(m((g-.18)/2,g+.18,.24,p),m(g+.03,.09,.34,`#ccbc9f`),c&&(m(.115,.25,.32,`#746052`),m(g-.075,.06,.278,`#7c5745`),e.box(n[0],d*.5,n[1],.37,d+.18,.37,p,u),e.box(n[0],d+.115,n[1],.47,.108,.47,`#ad9d84`,u)),h){for(let e of[g+.2,d])m(e,.07,.075,f);for(let t=0;t<l;t+=c?.165:.48){let[i,a]=Zi(n,r,t/l),o=.021*Math.cos(u),s=.021*Math.sin(u);e.quad([i-o,g,a-s],[i+o,g,a+s],[i+o,d+.095,a+s],[i-o,d+.095,a-s],f)}}}function io(e,t){for(let n=1;n<t.length;n++)$i(t[n-1],t[n],2.5,(t,n,r,i)=>{let[a,o]=Zi(t,n,.5);if(Math.hypot(a,o)>196)return;let s=Math.max(1,Math.round(r/.37));for(let a=0;a<s;a++){let o=Zi(t,n,a/s),c=Zi(t,n,(a+1)/s),[l,u]=Zi(o,c,.5),d=e.positions.length;e.box(l,-.023,u,r/s,.23,1.85,a%2?`#9d9488`:`#aea294`,i),e.strip(o,Zi(o,c,.12),1.85,.097,`#655e52`),e.levelFrom(d,l,u)}for(let r of[-1,1])e.strip(t,n,.12,.117,`#847461`,r*.94)})}function ao(e,t,n,r,i){let a=`#445353`;for(let o of t){let{kind:t,ring:s,h:c,paint:l}=o;if($a(t)){ro(e,o);continue}if(t===`steps`){io(e,s);continue}let[u,d]=s[0];if(Math.hypot(u,d)>245||Za(u,d,i))continue;if(t===`tree`){r.tree(u,d,Math.min(19,c||6+l%7));continue}if(![`gate`,`bench`,`lamp`,`tap`,`bollard`].includes(t))continue;let f=0,p=1/0;for(let e of n)for(let t of e.segments){let n=Ui([u,d],t.a,t.b)-e.width/2;n<p&&(p=n,f=t.angle,(u-t.a[0])*Math.sin(f)-(d-t.a[1])*Math.cos(f)<0&&(f+=Math.PI))}if(p<.48)continue;let m=Math.cos(f),h=Math.sin(f),g=(t,n,r,i,a,o,s)=>e.box(u+m*t-h*r,n,d+h*t+m*r,i,a,o,s,f);if(t===`gate`)for(let e of[-1,1]){let t=e*1.7;r.occupied(u+t*m,d+t*h)||(g(t,1,0,.46,2.22,.46,`#a16347`),g(t,.19,0,.58,.45,.58,`#746656`),g(t,2.14,0,.6,.14,.6,`#dbb994`),g(t,2.27,0,.4,.145,.4,`#8c4a36`))}else if(!r.occupied(u,d)){if(t===`bench`){for(let e of[-1,1])g(e*.7,.36,0,.085,.62,.42,a),g(e*.7,.84,-.22,.065,.65,.065,a);for(let e=0;e<4;e++)g(0,.68,.143*e-.21,1.84,.065,.12,`#ae724b`);for(let e=0;e<3;e++)g(0,.83+.14*e,-.22,1.84,.116,.054,`#915336`)}else if(t===`lamp`){let t=Math.max(3,Math.min(c||5.3,9));e.drum(u,-.18,d,.094,.055,t+.18,a,6),e.drum(u,.02,d,.18,.12,.7,`#697268`,7),g(0,t,.42,.086,.095,.92,a),g(0,t-.024,.93,.32,.14,.62,`#61665e`),g(0,t-.113,.93,.25,.048,.49,`#fff0cd`)}else t===`tap`?(g(0,.19,0,1.15,.38,.93,`#888077`),g(0,.83,-.28,.54,1.04,.29,`#998a78`),g(0,1.37,-.28,.64,.1,.37,`#c4b395`),g(0,1.1,-.09,.095,.1,.38,`#ac8344`),g(0,1.04,.102,.084,.13,.082,`#b99852`),g(0,.39,.095,.76,.024,.5,`#555c55`)):(e.drum(u,0,d,.1,.075,1,`#484749`,6),e.drum(u,.75,d,.086,.086,.15,`#ecc565`,6))}}}var oo=new K;function so(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;oo.copy(t),oo[r]=0,oo.normalize();let l=.5*o/(o+s),u=1-oo.angleTo(e)/c;return Math.sign(oo[n])===1?u*l:s/(o+s)+l+l*(1-u)}var co=class e extends He{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new K,c=new K,l=new K(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new K,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=so(m,c,`z`,`y`,i,n),f[a+1]=1-so(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-so(m,c,`z`,`y`,i,n),f[a+1]=1-so(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-so(m,c,`x`,`z`,i,e),f[a+1]=so(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-so(m,c,`x`,`z`,i,e),f[a+1]=1-so(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-so(m,c,`x`,`y`,i,e),f[a+1]=1-so(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=so(m,c,`x`,`y`,i,e),f[a+1]=1-so(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},lo=`#171a22`,uo=`#2b333d`,fo=`#a8b3bc`,po=`#085455`,mo=`#e44224`,ho=`#ff621b`,go=`#fff4ce`,_o=`#293847`,vo=new K(0,1,0),yo=Math.PI*2,bo=class{positions=[];normals=[];colors=[];indices=[];add(e,t,[n,r,i]){let a=this.positions.length/3,o=new ye(t),{position:s,normal:c}=e.attributes;for(let e=0;e<s.count;e++)this.positions.push(n+s.getX(e),r+s.getY(e),i+s.getZ(e)),this.normals.push(c.getX(e),c.getY(e),c.getZ(e)),this.colors.push(o.r,o.g,o.b);if(e.index)for(let t=0;t<e.index.count;t++)this.indices.push(a+e.index.getX(t));else for(let e=0;e<s.count;e++)this.indices.push(a+e);e.dispose()}box(e,t,n,r=0,i=0){let a=r?new co(...n,1,r):new He(...n);this.add(a.rotateX(i),e,t)}oval(e,t,n,r=0){this.add(new Le(.5,14,10).scale(...n).rotateX(r),e,t)}rod(e,t,n,r,i=r){let a=new K(...n).sub(new K(...t)),o=new Xe(i,r,a.length(),10);o.applyQuaternion(new ve().setFromUnitVectors(vo,a.normalize())),this.add(o,e,[(t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2])}mesh(){let e=new ge;return e.setAttribute(`position`,new x(this.positions,3)),e.setAttribute(`normal`,new x(this.normals,3)),e.setAttribute(`color`,new x(this.colors,3)),e.setIndex(this.indices),new H(e,new q({vertexColors:!0,specular:`#292b2d`,shininess:24}))}};function xo(){let e=new bo;for(let[t,n,r]of[[.246,.069,lo],[.186,.018,uo],[.118,.012,fo]])e.add(new be(t,n,10,32).rotateY(Math.PI/2),r,[0,0,0]);e.rod(fo,[-.075,0,0],[.075,0,0],.054);for(let t=0;t<8;t++){let n=t*yo/8;e.rod(uo,[0,0,0],[0,.19*Math.sin(n),.19*Math.cos(n)],.017,.012)}for(let t of[-1,1]){e.add(new be(.208,.006,5,32).rotateY(Math.PI/2),mo,[t*.057,0,0]);for(let n=0;n<20;n++){let r=n*yo/20,i=new He(.066,.005,.013).rotateY(t*.42).rotateX(r);e.add(i,`#292c31`,[t*.028,.31*Math.cos(r),.31*Math.sin(r)])}}return e.mesh()}function So(e){e.box(uo,[0,.44,.02],[.33,.29,.47],.076);for(let t=0;t<5;t++)e.box(`#65747e`,[0,.395+t*.033,-.08],[.37,.016,.25]);e.oval(mo,[0,.755,-.285],[.434,.392,.574],.22),e.oval(`#9d1f17`,[0,.625,.34],[.416,.29,.95],-.115),e.box(lo,[0,.757,.252],[.41,.144,.886],.067,-.065),e.box(uo,[0,.832,.534],[.534,.045,.46],.02),e.box(lo,[0,.572,.935],[.194,.35,.055],.016,-.52),e.box(uo,[0,.715,.84],[.36,.13,.132],.042),e.box(`#a12323`,[0,.51,1.023],[.237,.097,.018],.009,-.24),e.rod(go,[-.06,.495,1.04],[-.017,.532,1.034],.006),e.rod(go,[-.017,.532,1.034],[.02,.495,1.04],.006),e.rod(go,[.008,.507,1.038],[.031,.524,1.035],.006),e.rod(go,[.031,.524,1.035],[.062,.495,1.04],.006);for(let t of[-1,1])e.box(go,[t*.087,.52,1.034],[.016,.014,.006]),e.rod(fo,[t*.132,.328,.65],[t*.129,.704,.356],.025),e.rod(uo,[t*.114,.316,.67],[t*.128,.344,0],.045),e.rod(fo,[t*.118,.315,-.69],[t*.121,.995,-.484],.027),e.rod(uo,[t*.119,.32,-.69],[t*.119,.58,-.61],.041),e.rod(lo,[t*.12,.67,.77],[t*.23,.67,.814],.019),e.oval(`#ffa024`,[t*.225,.675,.822],[.081,.063,.074]),e.rod(uo,[t*.107,.57,-.284],[t*.107,.372,.406],.032),e.rod(lo,[t*.15,.282,.054],[t*.316,.282,.054],.023),e.rod(uo,[0,1.015,-.495],[t*.343,1.089,-.475],.022),e.rod(lo,[t*.254,1.089,-.475],[t*.404,1.089,-.475],.026),e.rod(uo,[t*.261,1.092,-.487],[t*.417,1.365,-.536],.013),e.oval(lo,[t*.435,1.375,-.54],[.18,.114,.075]),e.oval(`#a4c9cf`,[t*.435,1.375,-.52],[.148,.086,.043]);e.rod(uo,[.204,.334,.008],[.23,.398,.815],.063,.081),e.rod(fo,[.227,.362,.36],[.231,.39,.73],.085),e.rod(`#0c111a`,[.23,.398,.813],[.23,.401,.829],.05),e.oval(mo,[0,.631,-.682],[.183,.121,.505]),e.oval(uo,[0,.933,-.558],[.358,.355,.267]),e.oval(`#ffefaa`,[0,.926,-.611],[.292,.275,.21]),e.oval(`#516b7b`,[0,1.063,-.55],[.32,.201,.148],.31)}function Co(e){e.box(lo,[0,1.078,.528],[.566,.461,.438],.033),e.box(ho,[0,1.077,.528],[.58,.406,.458],.031),e.box(`#932b14`,[0,1.231,.528],[.59,.043,.47],.02),e.box(ho,[0,1.273,.528],[.601,.078,.486],.028),e.box(go,[0,.916,.528],[.585,.027,.462],.012);for(let t of[-1,1])e.box(uo,[t*.235,1.09,.528],[.036,.46,.495],.014),e.box(lo,[t*.235,1.195,.765],[.073,.064,.034],.007),e.box(fo,[t*.235,1.194,.785],[.043,.026,.01]),e.box(go,[t*.292,1.086,.51],[.01,.038,.252]);e.box(uo,[0,1.313,.521],[.181,.026,.056],.012);let t=(t,n,r,i)=>e.rod(go,[t,1.069+n,.762],[r,1.069+i,.762],.0115);for(let e of[-1,1])t(0,.112,e*.103,.06),t(e*.103,.063,e*.103,-.052),t(e*.106,-.05,0,-.108),t(e*.103,.061,0,.007);t(0,.007,0,-.109),t(-.05,.086,.054,.035)}function wo(e){let t=new bo;t.oval(_o,[0,.87,.028],[.419,.227,.307]);let n=-.034*e,r=-.096*e;t.rod(po,[0,.912,.021],[0,1.301+n,-.081+r],.18,.222),t.oval(po,[0,1.315+n,-.087+r],[.529,.245,.35]),t.rod(`#102d31`,[0,1.342+n,-.087+r],[0,1.47+n,-.119+r],.139,.119),t.oval(go,[0,1.281+n,-.067+r],[.534,.051,.465]);for(let i of[-1,1]){let a=[.229*i,1.311+n,-.08+r],o=[(.336+.043*e)*i,1.096+n,-.202+r*.17],s=[.337*i,1.096,-.473];t.oval(mo,a,[.164,.18,.19]),t.rod(mo,a,o,.084,.071),t.rod(go,[(.271+.017*e)*i,1.225+n,-.128+r*.67],[(.289+.024*e)*i,1.19+n,-.151+r*.54],.083),t.oval(po,o,[.154,.147,.15]),t.rod(po,o,s,.072,.051),t.oval(lo,s,[.119,.127,.145])}return t}function To(){let e=new bo;e.oval(`#15242e`,[0,0,0],[.375,.403,.434]);for(let t of[-1,1]){let n=new Le(.5,24,5,0,yo,Math.PI/2+t*.166-.09,.18);e.add(n.rotateZ(Math.PI/2).scale(.381,.409,.44),mo,[0,0,0])}e.oval(`#354f62`,[0,.017,-.103],[.362,.201,.31]),e.oval(`#7396a8`,[0,.066,-.131],[.309,.037,.204]),e.oval(lo,[0,-.119,-.046],[.336,.112,.363]),e.box(go,[0,-.038,.212],[.106,.026,.014],.005);for(let t of[-1,1])e.rod(`#344554`,[t*.163,0,-.068],[t*.191,0,-.068],.046),e.rod(fo,[t*.19,0,-.068],[t*.196,0,-.068],.023);return e.mesh()}function Eo(){let e=document.createElement(`canvas`);e.width=128,e.height=256;let t=e.getContext(`2d`);t.scale(64,128);function n(e,n,r,i){t.save(),t.translate(e,n),t.scale(r,i);let a=t.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,`rgba(15, 18, 28, .85)`),a.addColorStop(1,`rgba(15, 18, 28, 0)`),t.fillStyle=a,t.fillRect(-1,-1,2,2),t.restore()}n(1,1,1,1),n(1,.455,.28,.22),n(1,1.545,.28,.22);let r=new H(new pe(1.76,2.5),new k({map:new je(e),transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=.025,r}function Do(){function e(e){let t=new bo;for(let n of[-1,1]){let r=e&&n<0,i=r?[-.308,.476,-.123]:[n*.258,.623,-.248],a=r?[-.386,.096,.046]:[n*.239,.375,.046],[o,s]=a;t.rod(_o,[n*.139,.873,.04],i,.115,.097),t.oval(_o,i,[.198,.195,.198]),t.rod(_o,i,a,.098,.072),t.oval(lo,[o,s-.015,-.014],[.161,.164,.294]),t.box(`#ded5bd`,[o,s-.077,-.014],[.15,.036,.285],.016)}return t}return Oo(e(!1),e(!0))}function Oo(e,t){let n=e.mesh();return n.geometry.morphAttributes.position=[new x(t.positions,3)],n.geometry.morphAttributes.normal=[new x(t.normals,3)],n.updateMorphTargets(),n}function ko(){let e=new j,t=new j,n=new bo;So(n),Co(n);let r=xo(),i=xo(),a=Oo(wo(0),wo(1)),o=To(),s=Do();r.position.set(0,.315,-.69),i.position.set(0,.315,.669);let c=new H(new co(.285,.071,.044,1,.021),new k({color:`#f63420`}));c.position.set(0,.731,.902);let l=new j,u=new j,d=Eo();l.add(a,o,s),l.position.y=-.87,u.add(l);let f=new j;f.add(n.mesh(),c),t.add(f,r,i);let p=Eo();p.scale.set(.68,1,.95),e.add(d,p,t,u);let m=0,h=1,g=0,_=0,v=0,y=0;return{root:e,update(e,n,l,b){m=(m-n*e/.315)%yo,i.rotation.x=r.rotation.x=m;let x=Math.max(0,1-Math.abs(n)/1.7),S=Math.abs(n)/20,C=e>0?Math.max(-16,Math.min(9,(n-g)/e)):0;g=n,h+=(x-h)*(1-Math.exp(-e*14));let w=b?.lean??0,T=b?.spill,E=T?st(T.age):0,D=T?.side??1,O=T?.age!==void 0&&T.age<.65?Math.sin(Math.PI*T.age/.65)*.26:0,k=T?Math.min(1,T.age/.84)*(1-Math.max(0,T.age-2.3)):0,A=T?0:C*.0032,j=Math.ceil(e*90);for(let t=0;t<j;t++){let t=e/j;v+=((A-_)*178-v*19)*t,_+=v*t}let M=w*(1-E),ee=(Math.sin(m)*.004+Math.sin(m*2)*.002)*S-Math.abs(_)*.22;f.rotation.x=_,f.position.y=ee,t.rotation.z=M+D*E*1.37,t.position.y=E*.29;let te=.87*Math.cos(_)+ee;u.position.set(-Math.sin(M)*te+D*E*1.08,Math.cos(M)*te-.52*E+O,Math.sin(_)*.87-k*Math.min(1.75,(T?.speed??0)*.125)),u.rotation.set(_-E*1.49,-D*E*.32,M-D*.12*E,`ZXY`),p.visible=E>.035,p.position.set(u.position.x,.038,u.position.z),p.rotation.z=-D*E*.32,p.material.opacity=E,d.position.x=-E*D*.18,d.scale.x=1+E*.45,s.morphTargetInfluences[0]=h*(1-E);let N=b?.steering??0;r.rotation.set(m,-N*(.36-.28*S)+D*E*.35,0,`YXZ`),y+=(Math.min(1,S*.78+Math.max(0,_)*8+Math.abs(M)*.26)-y)*(1-Math.exp(-e*7)),a.morphTargetInfluences[0]=y;let P=.005*Math.sin(l*2.3);o.position.set(0,1.597+P-y*.034-ee*.4,-.135-y*.096),o.rotation.set(P*3-_*.55,M*.38-N*.21+D*E*.52,-M*.54),c.material.color.setHex(b?.brake?0xff9774:0xe82216)}}}var Ao=`#1d3049`,jo=`#81bfec`,Mo=`#161f2d`,No=`#d6ef34`,Po=`#fffef2`,Fo=`#e5f3fc`,Io=`#b7744f`,Lo=`#ffc754`;function Ro(){let e=new bo;e.box(Ao,[0,0,0],[.411,.19,.296],.074),e.box(jo,[0,.298,0],[.473,.493,.303],.093),e.box(Mo,[0,.088,0],[.432,.073,.32],.03),e.box(Lo,[0,.088,.167],[.088,.053,.013],.005),e.box(Ao,[-.225,.066,0],[.066,.141,.114],.02),e.box(Mo,[.216,.07,0],[.064,.13,.163],.017),e.rod(Io,[0,.484,0],[0,.609,0],.088),e.box(Ao,[0,.385,.154],[.052,.259,.018]);for(let t of[-1,1]){e.rod(`#d3e6fa`,[.094*t,.523,.058],[.033*t,.434,.159],.036,.013),e.box(Ao,[.186*t,.537,0],[.116,.026,.125],.008),e.box(Lo,[.21*t,.554,0],[.012,.006,.111]),e.box(No,[.14*t,.299,.142],[.192,.334,.067],.016),e.rod(No,[.157*t,.403,.155],[.157*t,.511,.058],.072,.043),e.box(Fo,[.142*t,.374,.177],[.044,.174,.012]);for(let n of[.175,.258])e.box(Fo,[.14*t,n,.177],[.193,.039,.014])}e.box(Mo,[-.156,.362,.2],[.091,.134,.043],.012),e.rod(Mo,[-.184,.41,.202],[-.2,.533,.18],.008);for(let t=0;t<3;t++)e.box(`#697687`,[-.156,.35+t*.019,.225],[.061,.008,.007]);return e.box(`#9d2125`,[-.155,.314,.224],[.024,.012,.006]),e.box(Ao,[.137,.334,.184],[.141,.055,.013],.003),e.box(Po,[.137,.334,.193],[.108,.012,.003]),e.oval(Lo,[.093,.405,.191],[.049,.057,.015]),e.mesh()}function zo(){let e=new bo;e.oval(Io,[0,0,0],[.315,.381,.322]),e.oval(`#24232a`,[0,.048,-.055],[.329,.332,.273]);for(let t of[-1,1])e.oval(Io,[t*.154,0,0],[.052,.085,.068]),e.oval(`#281d19`,[t*.062,.01,.146],[.029,.027,.019]),e.rod(`#35251f`,[t*.032,.039,.151],[t*.094,.051,.126],.011,.007),e.rod(`#2a2022`,[t*.004,-.057,.152],[t*.066,-.074,.127],.018,.013);return e.oval(`#c58460`,[0,-.028,.151],[.052,.055,.046]),e.rod(`#743d36`,[-.032,-.094,.133],[.032,-.094,.133],.006),e.rod(Ao,[0,.082,0],[0,.15,0],.17,.181),e.oval(Mo,[0,.093,.126],[.344,.032,.25],.14),e.rod(Po,[0,.137,0],[0,.209,.022],.18,.219),e.oval(Po,[0,.208,.022],[.438,.079,.438]),e.oval(Ao,[0,.153,.204],[.09,.098,.031]),e.oval(Lo,[0,.157,.218],[.064,.076,.02]),e.oval(`#b42539`,[0,.157,.23],[.029,.038,.008]),e.mesh()}function Bo(e){let t=new bo;if(e){t.box(Po,[0,.053,0],[.127,.129,.064],.03);for(let e=0;e<4;e++){let n=e-1.5;t.rod(Po,[.031*n,.09,0],[.039*n,.222-.022*Math.abs(n),0],.017,.014)}t.rod(Po,[.038,.031,0],[.108,.117,.011],.026,.018)}else t.oval(Po,[0,.046,0],[.137,.119,.132]),t.box(`#283447`,[0,.139,.041],[.123,.235,.083],.02),t.box(`#83e6ff`,[0,.187,.087],[.086,.064,.009]),t.oval(`#e14833`,[0,.124,.089],[.035,.035,.01]),t.rod(Po,[0,.233,.043],[0,.294,.043],.024),t.rod(Po,[-.117,.294,.1],[.071,.294,.019],.016),t.rod(Po,[-.061,.058,.027],[-.023,.094,.08],.022);return t.mesh()}function Vo(e){let t=new bo,n=new bo,r=new bo,i=new bo,a=new bo;t.rod(Ao,[0,0,0],[0,-.416,0],.111,.087),n.oval(Ao,[0,0,0],[.178,.18,.183]),n.rod(Ao,[0,0,0],[0,-.416,0],.091,.076),r.box(Mo,[0,-.03,.047],[.162,.104,.298],.045),r.box(`#292932`,[0,-.077,.047],[.17,.03,.303],.012),i.oval(jo,[0,0,0],[.176,.177,.179]),i.rod(jo,[0,0,0],[0,-.303,0],.084,.066),i.rod(Ao,[0,-.101,0],[0,-.176,0],.084,.082),i.box(`#df3b45`,[0,-.136,.082],[.055,.045,.009]),a.oval(jo,[0,0,0],[.137,.142,.136]),a.rod(jo,[0,0,0],[0,-.193,0],.067,.06),a.rod(Po,[0,-.179,0],[0,-.274,0],.069,.05);let o=i.mesh(),s=a.mesh(),c=Bo(e<0);o.position.set(e*.261,.464,0),s.position.y=-.303,c.position.y=-.274,o.add(s),s.add(c);let l=t.mesh(),u=n.mesh(),d=r.mesh();return l.position.x=e*.115,u.position.y=d.position.y=-.416,l.add(u),u.add(d),{side:e,upper:o,lower:s,wrist:c,hip:l,knee:u,boot:d}}function Ho(){let e=new Uint8Array(4096);for(let t=0;t<1024;t++){let n=Math.hypot(t%32-15.5,Math.floor(t/32)-15.5)/16;e[4*t+3]=Math.round(133*Math.max(0,1-n*n)**2)}let t=new Je(e,32,32);t.magFilter=R,t.needsUpdate=!0;let n=new H(new pe(1.04,1.44),new k({map:t,transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.069,n}function Uo(e){let t=Math.min(1,Math.max(e,0));return t*t*(3-2*t)}function Wo(e,t=1){let n=new j,r=Ro(),i=zo(),a=Ho(),o=[Vo(-1),Vo(1)];i.position.y=.715,r.add(i),n.add(r,a);for(let e of o)n.add(e.hip),r.add(e.upper);function s(n,r,i){for(let a of[.16,-.16,.56,-.56,.97,-.97,1.34,-1.34,1.72,-1.72]){let o=i+a*t,s=Math.sin(o),c=Math.cos(o),l=2.46;for(;l<7.9&&!e?.(n-s*l,r-c*l);)l+=.3;if(l>=7.9)return o}return i+t*1.36}let c;return{group:n,update(e,t,a,l,u){c??=s(e,t,a);let d=Math.max(0,u-.19),f=Uo((d-2.1)/.78),p=Math.min(.78,Math.max(0,d-2.1))/.78,m=2.12*(Math.min(2.1,d)+.78*(p-p**3+.5*p**4)),h=7.7388-m,g=e-Math.sin(c)*h,_=t-Math.cos(c)*h;n.visible=u>=.19,n.position.set(g,l(g,_)+.137,_),n.rotation.y=c;let v=1-f,y=m/1.32,b=Math.sin(y*2*Math.PI)*v,x=.911-.068*Math.cos(2*Math.PI*y)**2*v,S=Uo((u-1.5)/.68),C=Uo((u-2.64)/.68);r.position.set(0,x,0),r.rotation.set(.05*v,.083*b,-.032*b),i.rotation.set(.1+.13*f+.065*Math.sin(u*6)*C,-.085*b+.139*C,0);for(let{side:e,hip:t,knee:n,boot:r,upper:i,lower:a,wrist:s}of o){let o=(y+(e>0?.5:0))%1,c=Math.max(0,2*o-1),l=(.33-1.32*o+1.32*Uo(c))*v+e*.043*f,u=.112*Math.sin(Math.PI*c)*v,d=x-.092-u,p=Math.acos(Math.min(1,Math.hypot(d,l)/.832));t.position.y=x,t.rotation.x=-Math.atan2(l,d)-p,n.rotation.x=2*p,r.rotation.x=-t.rotation.x-n.rotation.x+.087*u;let m=e<0,h=m?S:C;i.rotation.x=(.89*l-.085)*(1-h)-(m?1.3:.57)*h,i.rotation.z=e*(.132+.31*h),a.rotation.x=-.37-(m?1.18:1.28)*h,s.rotation.x=-Math.PI-i.rotation.x-a.rotation.x+(m?3.14:3.28)*h}},dispose(){n.removeFromParent(),a.material.map?.dispose(),n.traverse(e=>{e instanceof H&&(e.geometry.dispose(),e.material.dispose())})}}}var Go=`#e1a24b`,Ko=`#2c3034`,qo=`#573227`,Jo=`#c6ccc9`,Yo=`#ffedbf`,Xo=`#a64932`,Zo=`#30221f`;function Qo(e,t){e.box(0,-.105,-.98,3.87,.5,1.9,`#a79e8e`),e.box(0,1.35,-1.79,3.78,2.6,.34,`#7b4227`),e.box(0,1.43,-1.6,3.41,1.9,.08,`#cf803e`),e.box(0,2.25,-1.54,3.44,.48,.14,`#9f522b`);for(let n of[-1,1])e.box(n*1.82,1.34,-1.12,.18,2.6,1.55,t),e.box(n*1.81,1.45,-.34,.08,2.2,.05,Go),e.box(n*1.81,.33,-.34,.23,.54,.14,Ko),e.drum(n*.95,2.31,-.84,.015,.015,.24,Ko),e.drum(n*.95,2.18,-.84,.2,.055,.16,`#8b4528`),e.drum(n*.95,2.14,-.84,.15,.17,.05,`#fff6cd`);for(let t of[1.17,1.64]){e.box(0,t,-1.4,3.4,.07,.3,qo);for(let n=-5;n<=5;n++){let r=n*.288,i=n%2==0?`#d64b28`:`#e9ba57`;if(n<1)e.drum(r,t+.04,-1.38,.086,.086,.23,i,7),e.drum(r,t+.27,-1.38,.09,.085,.05,Yo,7);else for(let n=0;n<3;n++)e.drum(r,t+.04+n*.04,-1.38,.089,.13,.053,Jo,7)}}e.box(-.37,.58,-.79,2.7,.88,.62,t),e.box(-.37,1.05,-.79,2.81,.09,.76,Jo);for(let t of[.25,.92])e.box(-.37,t,-.48,2.69,.04,.03,Go);for(let t=-4;t<6;t++)e.box(-.5+t*.26,.59,-.479,.036,.63,.05,qo);for(let t=0;t<3;t++)e.drum(-1.17,1.09+t*.169,-.8,.26,.26,.166,Jo,14),e.drum(-1.17,1.23+t*.169,-.8,.27,.27,.029,`#757c81`,14),e.box(-1.17,1.21+t*.169,-.8,.68,.039,.064,Ko);e.drum(-1.17,1.6,-.8,.264,.072,.095,Jo,14),e.drum(-1.17,1.695,-.8,.059,.041,.043,Ko),e.drum(-.32,1.09,-.7,.23,.27,.05,`#f8eee0`,12);for(let t=0;t<7;t++){let n=t*2*Math.PI/7;e.drum(-.32+.177*Math.sin(n),1.14,-.7+.177*Math.cos(n),.073,.025,.09,Yo,6)}e.drum(-.32,1.14,-.7,.074,.083,.063,`#cf4622`),e.box(.57,1.32,-.8,.41,.45,.26,`#d9af72`),e.box(.57,1.47,-.8,.42,.05,.28,`#b9834d`),e.box(.57,1.32,-.668,.13,.15,.01,t),e.box(0,2.97,-1.11,3.85,.84,1.53,qo);for(let n=0;n<16;n++){let r=(n-8)*.24,i=n%2==0?t:Yo;e.quad([r,2.62,-.63],[r,2.4,-.02],[r+.24,2.4,-.02],[r+.24,2.62,-.63],i),e.box(r+.12,2.33,-.02,.24,.14,.035,i)}}function $o(e,t,n){e.drum(t,.12,n,.135,.22,.33,`#b95736`),e.drum(t,.42,n,.236,.236,.056,`#d67b52`),e.drum(t,.47,n,.2,.19,.014,Zo);for(let r=0;r<8;r++){let i=r*Math.PI/4,a=(e,r)=>[t+Math.sin(i+e)*.205,r,n+Math.cos(i+e)*.205];e.quad([t,.47,n],a(-.29,.66),a(0,.8),a(.29,.66),r%2?`#497444`:`#2e5534`),e.drum(t+.13*Math.sin(i),.48,n+.13*Math.cos(i),.034,.06,.31+r%3*.07,`#42653b`,5),e.drum(t+.13*Math.sin(i),.78+r%3*.07,n+.13*Math.cos(i),.085,.051,.094,r%3?Go:`#e96024`,6)}}function es(e,t,n){let r=[`#f4d69a`,`#c2cfc5`,`#e2a370`,`#f0e2c1`][n],i=`#be8a4b`;e.box(0,-.14,-.97,3.88,.52,1.93,`#918477`),e.box(0,.175,-1.06,2.3,.14,1.57,`#b9a697`),e.box(0,.3,-1.22,2.3,.14,1.25,`#d4c4ad`),e.box(0,1.52,-1.6,3.85,2.9,.71,r),e.box(0,1.53,-1.18,2.26,2.46,.18,qo);for(let n of[-1,1]){e.box(1.53*n,1.44,-1.03,.8,2.79,.85,Xo);for(let t=0;t<16;t++){let r=.28+t*.148;e.box(1.53*n,r,-.602,.8,.014,.01,`#d39977`),e.box((1.41+t%2*.22)*n,r+.074,-.601,.015,.145,.01,`#d39977`)}e.box(1.53*n,.21,-1.04,.83,.25,1,qo),e.box(1.53*n,2.6,-1.04,.83,.21,1,qo),e.box(.533*n,1.435,-1.055,1.05,2.18,.135,t);for(let t=0;t<6;t++){let r=(.103+t*.17)*n;e.box(r,1.46,-.98,.027,2.08,.045,Ko),e.drum(r,2.53,-1.03,.024,.024,.205,i,5)}for(let t of[.43,1.41,2.43])e.box(n*.537,t,-.946,1.045,.084,.049,i);e.box(.124*n,1.26,-.895,.04,.29,.055,Go);for(let r of[.94,1.92])e.quad([n*.53,r+.31,-.931],[n*.84,r,-.931],[n*.53,r-.31,-.931],[n*.22,r,-.931],i),e.box(n*.53,r,-.927,.21,.21,.03,t);e.box(1.53*n,2.14,-.5,.055,.14,.26,Ko),e.drum(1.53*n,1.94,-.36,.098,.145,.29,`#fff1a5`,6),e.drum(1.53*n,2.23,-.36,.18,.025,.13,Ko,6),e.drum(1.53*n,1.89,-.36,.045,.122,.056,Ko,6),$o(e,n*1.51,-.287)}e.box(0,2.772,-1.07,3.9,.13,1.75,qo);for(let t=0;t<32;t++){let n=(t-16)*.12;e.quad([n,3.24,-1.83],[n,2.83,-.124],[n+.12,2.83,-.124],[n+.12,3.24,-1.83],t%3?Xo:`#b85c42`),e.box(n+.06,2.804,-.15,.079,.07,.083,Xo)}for(let t of[-1,1]){let n=t*1.919;e.quad([n,2.83,-1.83],[n,3.24,-1.83],[n,2.83,-.124],[n,2.83,-.124],qo)}e.box(0,2.46,-1.074,.16,.088,.18,Go),e.box(-1.52,1.37,-.6,.61,.34,.089,Ko),e.box(1.52,1.3,-.5,.12,.18,.11,qo),e.box(1.52,1.31,-.437,.058,.065,.03,Yo)}function ts(e,t,n,r){let i=new j,a=e===`pickup`,o=Math.abs(Math.trunc(r))%4,s=(a?[`#a82320`,`#115957`,`#8b3531`,`#1a4974`]:[`#274941`,`#354659`,`#743928`,`#483838`])[o],c=new Ce;a?Qo(c,s):es(c,s,o);let l=Math.max(.8,t-1.65),u=Math.floor((l-.68)/.55);for(let e=0;e<u;e++)for(let t of[-1,1])c.box(t*.43,-.144,.55*e+.255,.845,.36,.535,(e+ +(t>0))%2?`#ab9c84`:`#b8ad96`);let d=c.geometry(),f=new Ve({vertexColors:!0,side:2}),p=new H(d,f),m=document.createElement(`canvas`);m.width=a?1024:256,m.height=a?208:128;let h=m.getContext(`2d`);h.fillStyle=a?s:`#193a65`,h.fillRect(0,0,m.width,m.height),h.strokeStyle=a?Go:`#fff8e6`,h.lineWidth=5,h.strokeRect(8,8,m.width-16,m.height-16),h.textAlign=`center`,h.textBaseline=`middle`,h.font=a?`bold 123px sans-serif`:`bold 61px sans-serif`,h.fillStyle=`#fff8e6`,h.fillText(a?n.toUpperCase():n,m.width/2,m.height*.54,m.width-54);let g=new je(m);g.colorSpace=Fe,g.anisotropy=4;let _=new Ce;if(a){_.quad([-1.9,2.596,-.334],[1.9,2.596,-.334],[1.9,3.356,-.334],[-1.9,3.356,-.334],`white`);for(let e of[-1,1]){let t=e*1.934,n=-1.11+e*.74,r=-1.11-e*.74;_.quad([t,2.767,n],[t,2.767,r],[t,3.185,r],[t,3.185,n],`white`)}}else _.quad([-1.81,1.225,-.545],[-1.23,1.225,-.545],[-1.23,1.515,-.545],[-1.81,1.515,-.545],`white`);let v=_.geometry(),y=[0,0,1,0,1,1,0,1];v.setAttribute(`uv`,new x(a?[...y,...y,...y]:y,2));let b=new H(v,new k({map:g}));return p.position.z=b.position.z=-l,i.add(p,b),{group:i,dispose(){i.removeFromParent(),d.dispose(),f.dispose(),b.geometry.dispose(),b.material.dispose(),g.dispose()}}}function ns(e){let t=Object.keys(it).map((e,t)=>({kind:`pickup`,variant:t,site:nt[e][0],label:it[e][0]})),n=new Map;function r(r,i,a,o,s){let c=e=>Math.hypot(e.curb[0]-a[0]-r,e.curb[1]-a[1]-i);function l({kind:t,site:r,variant:i,label:a}){if(n.has(r)||c(r)>130)return;let o=ts(t,r.depth,a,i);n.set(r,o),o.group.rotation.y=Math.atan2(r.road[0]-r.curb[0],r.road[1]-r.curb[1]),e.add(o.group)}for(let e of t)l(e);s?.kind===`drop`&&l(s);for(let[e,t]of n){if(c(e)>160){t.dispose(),n.delete(e);continue}let r=e.curb[0]-a[0],i=e.curb[1]-a[1];t.group.position.set(r,o(r,i)+.15,i)}}function i(e,t){for(let[r,{group:i}]of n){let n=e-i.position.x,a=t-i.position.z;if(Math.abs(n)>14||Math.abs(a)>14)continue;let o=i.rotation.y,s=Math.cos(o),c=Math.sin(o),l=-(n*c+a*s)-Math.max(.8,r.depth-1.65);if(Math.abs(n*s-a*c)<2.18&&l>=-.2&&l<2.15)return!0}return!1}return{update:r,blocked:i,dispose(){for(let e of n.values())e.dispose();n.clear()}}}function rs(e,t,n){let r=new Map,i=e.index.array,a=e.attributes.position.array;if(n)for(let e=0;e<i.length;e+=3){let t=i[e]*3,n=Math.floor(a[t]/56)*1e4+Math.floor(a[t+2]/56),o=r.get(n);o||(o={bounds:new Oe,indices:[]},r.set(n,o));let{min:s,max:c}=o.bounds;for(let t=e;t<e+3;t++){let e=i[t]*3;o.indices.push(i[t]),s.x=Math.min(s.x,a[e]),s.y=Math.min(s.y,a[e+1]),s.z=Math.min(s.z,a[e+2]),c.x=Math.max(c.x,a[e]),c.y=Math.max(c.y,a[e+1]),c.z=Math.max(c.z,a[e+2])}}return(n?Array.from(r.values(),({indices:t,bounds:n})=>{let r=new ge;return r.attributes=e.attributes,r.setIndex(t),r.boundingSphere=n.getBoundingSphere(new _e),r}):[e]).map(e=>{let n=new H(e,t);return n.receiveShadow=n.castShadow=!0,n})}var is=`#201e24`,as=`#b7714f`,os=`#fff2d9`;function ss(e,t,n,r,i,a,o,s,c=`box`){let l=new H(c===`box`?new He:c===`round`?new Le(.5,12,10):new Xe(.5,.5,1,16),new Ve({color:t}));return l.position.set(n,r,i),l.scale.set(a,o,s),e.add(l),l}function cs(e,t,n,r){let i=new bo,a=new bo;if(e){i.box(`#344040`,[0,1.053,-.159],[.382,.57,.032],.008),i.box(`#506060`,[0,.911,-.182],[.22,.143,.012]),i.box(os,[0,1.186,-.18],[.139,.063,.011]);for(let e of[-1,1])i.rod(`#344040`,[.119*e,1.31,-.158],[.108*e,1.433,-.057],.022),a.rod(`#97531f`,[.082*e,-.112,0],[.04*e,-.034,0],.011);let e=new bo;e.oval(`#f4ebd8`,[0,.139,.015],[.394,.258,.407]),e.oval(`#ae3f24`,[0,.101,-.165],[.351,.039,.249]),n.add(e.mesh()),a.rod(`#97531f`,[-.041,-.034,0],[.041,-.034,0],.013),a.box(`#e0a356`,[0,-.255,0],[.31,.297,.197],.009),a.box(`#b76e34`,[0,-.129,0],[.321,.042,.209]),a.oval(`#b73321`,[0,-.243,-.098],[.118,.118,.016]),a.box(os,[0,-.238,-.109],[.081,.019,.008])}else i.box(`#e4d7b0`,[0,1.112,-.159],[.014,.528,.014]),i.oval(`#373443`,[0,1.395,.067],[.45,.152,.308]),a.box(is,[.024,.053,-.023],[.107,.192,.023],.01),a.box(`#9cdcff`,[.024,.06,-.01],[.095,.165,.004]),a.oval(`#647988`,[-.006,.121,-.036],[.026,.026,.005]);t.add(i.mesh()),r.add(a.mesh())}function ls(e,t,n){let r=new j,i=new j;r.add(i);let a=[`#ef611b`,`#216272`,`#7e2336`,t][e],o=e===1?`#284261`:`#373443`,s=[],c=[],l=[],u=new j,d=new j;u.position.y=1.63,i.add(u);let f=[ss(i,a,0,1.09,0,.48,.63,.31,`tube`),ss(i,a,0,1.34,0,.5,.24,.32,`round`)];ss(i,as,0,1.45,0,.16,.21,.17,`tube`),ss(u,as,0,0,0,.34,.42,.35,`round`),ss(u,e===2?`#c2bbb1`:is,0,.09,.036,.37,.3,.36,`round`);for(let t of[-1,1]){ss(u,is,t*.071,.01,-.16,.035,.034,.024,`round`);let r=new j,d=new j;s.push(r),c.push(d),i.add(r,d),r.position.set(t*.263,1.34,0),d.position.set(t*.117,.85,0);let p=new j;l.push(p),p.position.y=-.286,r.add(p);let m=e===2?os:a;f.push(ss(r,m,0,-.127,0,.147,.346,.157,`tube`),ss(p,n===`seller`?as:m,0,-.098,0,.126,.257,.136,`tube`)),ss(p,as,0,-.259,0,.106,.148,.103,`round`),ss(d,o,0,-.185,0,.21,.44,.24,`tube`);let h=new j;h.position.y=-.39,d.add(h),ss(h,o,0,-.19,0,.18,.4,.193,`tube`),ss(h,e===1?os:is,0,-.39,-.042,.195,.14,.32,`round`)}if(n&&(d.position.y=-.259,l[0].add(d),cs(n===`seller`,i,u,d),ss(u,`#744733`,0,-.069,-.151,.064,.015,.019)),e===1)ss(i,is,0,1.58,.16,.31,.48,.19,`round`),ss(i,is,0,1.33,.224,.21,.54,.15,`round`),ss(i,os,-.2,1.18,.17,.055,.52,.06),ss(i,os,-.235,.89,.23,.32,.42,.14),ss(i,`#d44a23`,-.235,.93,.306,.12,.12,.016,`round`);else if(e===2){ss(i,`#c6463b`,0,1.84,0,.37,.225,.38,`tube`).rotation.z=.13;for(let e=0;e<12;e++){let t=e*Math.PI/6;ss(i,e%2?os:is,.185*Math.cos(t),1.83,.19*Math.sin(t),.065,.072,.06).rotation.z=.78}ss(i,os,0,1.54,-.155,.18,.05,.04);for(let e of[.83,.87,1.35])ss(i,`#af4b4d`,0,e,0,.49,.018,.32,`tube`)}let p=new H(new Xe(.42,.42,.01,20),new k({color:1709857,transparent:!0,opacity:.35})),m=n===`recipient`?ss(u,is,0,.173,.155,.228,.217,.24,`round`):void 0,h=0,g=-1;return p.scale.z=.72,r.add(p),{root:r,body:i,shadow:p,dress(e){if(!m||g===e)return;g=e;let t=[`#215e77`,`#b04453`,`#bd722a`,`#3d7463`,`#77467e`,`#38415b`];for(let n of f)n.material.color.set(t[e%t.length]);m.visible=e%2==1,i.scale.y=.94+e%7*.017},pose:(e,t,r=!1,a=0,o=0)=>{let f=t?Math.sin(e)*.62:0;if(i.position.y=Math.abs(f)*.065,c.forEach((n,i)=>{n.rotation.x=i?f:-f,n.children[1].rotation.x=t?Math.min(0,Math.cos(e)*(i?1:-1))*.55:0,s[i].rotation.x=-n.rotation.x*.77,s[i].rotation.z=r&&i?2.45+.23*Math.sin(e):0}),!n)return;let p=n===`seller`;h+=(Number(r)-h)*(1-Math.exp(-a*6));let m=h*(1-o),g=Math.sin(e*.42);u.rotation.x=(p?-.05:-.49)*(1-m)+g*.038,u.rotation.y=(1-m)*(p?.25*Math.sin(e*.27):.34),s[1].rotation.set(.12+.25*m,0,.09+1.33*m+.48*o),l[1].rotation.set(.19,0,(1.21+.35*Math.sin(e*1.65))*m);let _=p?.25+m*.58:.42-m*.32,v=p?1.33+m*.61:2.25-m*1.04;s[0].rotation.set(_,p?0:-.24,0),l[0].rotation.x=v-_,d.rotation.x=(p?.066*Math.sin(e):-.42)-v,d.visible=o<.2}}}function us(e){let t=new j,n={"Snowman Café":`#813034`,"Himalayan Java":`#302520`,"French Bakery":`#284f66`,"Roadhouse Café":`#8a4a28`,"Kar.ma Coffee":`#416152`}[e]||is;ss(t,n,0,1.68,0,6,3.4,.3);for(let n=-2;n<=2;n++)if(ss(t,`#284044`,n*1.14,1.37,.17,1.04,2.48,.1),ss(t,`#f6be5c`,n*1.14,2.27,.25,.32,.25,.21,`round`),n!==0){if(ss(t,`#9b6940`,n*1.14,1,.3,1.04,.09,.33),e===`Roadhouse Café`)for(let e=0;e<3;e++)for(let r=0;r<5;r++)ss(t,[`#ceb787`,`#46817f`,`#935332`,`#295f75`][(e+r+Math.abs(n))%4],n*1.14+(r-2)*.209,.25+.21*e,.233,.198,.2,.024);else if(e===`Snowman Café`||e===`French Bakery`)for(let r of[-.23,.23])ss(t,os,n*1.14+r,1.06,.37,.39,.035,.29,`tube`),e===`French Bakery`?ss(t,`#daa355`,n*1.14+r,1.14,.37,.35,.15,.2,`round`):(ss(t,`#522e25`,n*1.14+r,1.14,.37,.26,.15,.24,`tube`),ss(t,`#fff0c3`,n*1.14+r,1.22,.37,.27,.024,.25,`tube`));else for(let e=-2;e<=2;e++)ss(t,e%2?`#d29b52`:`#faf0c2`,n*1.14+e*.18,1.2,.3,.15,.32,.14)}else ss(t,`#ccad78`,.37,1.24,.27,.04,.58,.07),ss(t,`#a99986`,0,.08,.3,1.16,.15,.64);ss(t,n,0,2.76,.54,6.13,.14,1.6).rotation.x=.14;for(let r=-9;r<=9;r++)ss(t,r%2||e!==`French Bakery`?n:os,r*.32,2.58,1.32,.32,.26,.05);let r=document.createElement(`canvas`);r.width=1024,r.height=128;let i=r.getContext(`2d`);i.fillStyle=n,i.fillRect(0,0,1024,128),i.fillStyle=os,i.textAlign=`center`,i.font=`bold 79px Georgia`,i.fillText(e,512,93,970);let a=new je(r);a.colorSpace=Fe;let o=new H(new pe(5.9,.72),new k({map:a}));t.add(o),o.position.set(0,3.16,.38);let s=o.clone();s.material=o.material.clone(),s.material.side=2,s.scale.set(.29,.62,1),s.rotation.y=Math.PI/2,s.position.set(2.7,3.35,1.14),t.add(s);for(let e of[-1,1])ss(t,`#b25531`,e*2.54,.24,.76,.47,.48,.47,`tube`),ss(t,`#417338`,e*2.54,.72,.76,.68,.83,.61,`round`);return t}function ds(e,t){let n=e===0?ko():ls(e,is),r=ls(3,[`#39728c`,`#ae4a32`,`#ac6933`,`#226a56`][t.person.length%4],e===0?`recipient`:void 0),i=e===0?ls(3,`#dc6330`,`seller`):void 0,a=new j;i&&a.add(i.root),a.add(n.root,r.root);let o=e===1?us(t.name):void 0;o&&a.add(o);let s=0;return{group:a,update(e,a,c,l,u,d,f,p,m,h,g){let _=d(e,a)+(`update`in n?.11:.18);if(n.root.position.set(e,_,a),n.root.rotation.y=c,`update`in n){let t=Math.sin(c)*.68,r=Math.cos(c)*.68,i=Math.atan2(d(e-t,a-r)-d(e+t,a+r),1.36);n.root.rotation.set(i,c,0,`YXZ`),n.update(f,p,m,g)}else s+=f*p*2.7,n.pose(s,p>.01);if(g&&i){let t=!!g.hasGoal&&Math.hypot(e-l,a-u)<110;if(i.root.visible=t&&!h,r.root.visible=t&&h,t){let t=h?r:i;h&&r.dress(g.variant??Math.round(Math.abs(l+u*7)));let n=g.struckGoal&&g.spill?st(g.spill.age):0;if(t.root.position.set(l,d(l,u)+.15,u),t.body.rotation.x=n*1.5,t.shadow.position.z=.78*n,t.shadow.scale.z=.72+1.85*n,!n){let n=Math.atan2(l-e,u-a)-t.root.rotation.y;t.root.rotation.y+=Math.atan2(Math.sin(n),Math.cos(n))*(1-Math.exp(-f*8))}t.pose(m*5,!1,n===0&&Math.hypot(e-l,a-u)<16,f,n),t.body.position.y=.15*n}return}if(i){let n=(t.distance-15)*Math.sin(t.yaw),r=(t.distance-15)*Math.cos(t.yaw);h||(l-=n,u-=r),i.root.position.set(l+n,d(l+n,u+r)+.18,u+r),i.root.rotation.y=Math.atan2(l+n-e,u+r-a),i.pose(m*5,!1,!h&&Math.hypot(e-l-n,a-u-r)<8,f),i.root.visible=!h||Math.hypot(e-l-n,a-u-r)>6}let v=Math.hypot(e-l,a-u);if(r.root.position.set(l,d(l,u)+.18,u),r.root.rotation.y=Math.atan2(l-e,u-a),r.pose(m*6,!1,v<8,f),o){let e=t.target[0]*Math.cos(t.yaw)-t.target[1]*Math.sin(t.yaw)>0?-1:1;o.rotation.y=t.yaw-e*Math.PI/2,o.position.set(l+e*2.45*Math.cos(t.yaw),d(l,u),u-e*2.45*Math.sin(t.yaw))}},dispose(){a.traverse(e=>{e instanceof H&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())})}}}function fs(e,t,n,r=Yi(new Ce,e,t,n).occupied){let i=[];function a(e,t,a,o){if(e*e+t*t>25600||i.some(n=>(e-n.x)**2+(t-n.z)**2<225)||r(e,t)||Za(e,t,n))return;let s=Math.cos(a),c=Math.sin(a),l=(n,r)=>[e+n*s-r*c,t+n*c+r*s],u=[l(-.85,-.72),l(.85,-.72),l(.85,.72),l(-.85,.72)];if(u.some(([e,t])=>r(e,t)))return;u.push(u[0]);let d=Math.round(n[0]*98625+e)*311+Math.round(n[1]*110810-t);i.push({x:e,z:t,angle:a,base:o,kind:Math.floor(Pe(d)()*3),ring:u})}for(let e of t){let t=Pe((e.road.osmWayId??123)*31);for(let n=10+t()*14;n<e.length-6;n+=35){let r=t()<.5?-1:1;for(let t of[r,-r]){let{x:r,z:i,angle:o}=e.at(n,t*(e.width/2+1.83));a(r,i,o+(t===1?Math.PI:0),.205)}}}for(let{kind:t,ring:n}of e)if(t===`local`||t===`lane`)for(let e=1;e<n.length;e++){let[r,i]=n[e-1],[o,s]=n[e],c=Math.hypot(o-r,s-i);if(c<10)continue;let l=Math.atan2(s-i,o-r);for(let e=6;e<c-3;e+=32)for(let n of[1,-1]){let u=n*(t===`lane`?2.1:3.2);a(r+((o-r)*e-(s-i)*u)/c,i+((s-i)*e+(o-r)*u)/c,l+(n===1?Math.PI:0),.04)}}return i.sort((e,t)=>e.x*e.x+e.z*e.z-t.x*t.x-t.z*t.z).slice(0,24)}function ps(e,{x:t,z:n,angle:r,base:i,kind:a}){let o=Math.cos(r),s=Math.sin(r),c=(e,r,a)=>[t+e*o-a*s,i+r,n+e*s+a*o],l=(t,n,i,a,o,s,l)=>e.box(...c(t,n,i),a,o,s,l,r),u=(t,n,r,i,a,o,s,l=7)=>e.drum(...c(t,n,r),i,a,o,s,l),d=[`#a33128`,`#186460`,`#2b5480`][a],f=`#323131`,p=`#d5d2c8`,m=`#ffe5ab`,h=Math.hypot(t,n)<95;l(0,.63,.25,1.62,.52,.75,d),l(0,.92,.25,1.77,.07,.81,p),l(0,.41,.25,1.67,.075,.78,f);for(let t of[-1,1]){l(.76*t,1.52,.01,.045,1.46,.045,p);for(let n of[-.04,.55]){let r=(e,r)=>c(.62*t+r*Math.cos(e*Math.PI/5),.228+r*Math.sin(e*Math.PI/5),n);for(let t=0;t<5;t++)e.quad(r(t,.226),r(t+1,.226),r(9-t,.226),r(10-t,.226),f);h&&l(.62*t,.23,n,.134,.134,.07,p)}}l(0,2.22,.12,2.03,.07,1.72,d);for(let e=-5;e<=5;e++)l(e*.184,2.1,.94,.181,.2,.03,e%2?m:d);e.quad(c(-.76,.435,.631),c(.76,.435,.631),c(.76,.844,.631),c(-.76,.844,.631),`white`),Ti(e,43+a);let g=[`#537278`,`#c74b39`,`#92733b`][a],_=[`#b77551`,`#c48962`,`#a86b46`][a];for(let e of[-1,1])l(e*.107,.43,-.35,.17,.86,.2,`#34373e`),l(e*.245,1.2,-.31,.12,.36,.16,g),l(e*.245,1.08,-.095,.1,.115,.4,_);if(u(0,.78,-.35,.23,.248,.63,g),l(0,1.06,-.149,.32,.58,.074,m),u(0,1.36,-.35,.08,.09,.12,_),u(0,1.45,-.33,.12,.174,.29,_,9),u(0,1.67,-.35,.181,.138,.12,f,9),h){if(a===0)u(0,1.69,-.35,.188,.174,.112,m,10),l(0,1.704,-.17,.27,.024,.178,m);else if(a===1){u(.02,1.72,-.46,.098,.12,.17,f,8),u(0,1.365,-.34,.166,.165,.064,`#d99c47`);for(let e of[-1,1])u(.166*e,1.501,-.328,.026,.015,.081,`#f2c67a`,5)}else u(0,1.73,-.34,.186,.16,.138,`#a84641`,8),u(0,1.787,-.34,.185,.184,.028,m,8),l(0,1.548,-.19,.123,.026,.021,f);for(let e of[-1,1])l(e*.06,1.596,-.192,.029,.02,.02,f);l(0,1.533,-.196,.072,.013,.014,`#73362b`)}if(a===0){u(-.37,.956,.3,.235,.235,.37,p,12);for(let e of[1,1.14,1.29])u(-.37,e,.3,.246,.246,.023,`#858985`,12);u(-.37,1.326,.3,.24,.066,.098,`#f2f1df`,12),u(-.37,1.424,.3,.05,.05,.034,f);for(let e of[.23,.46])u(e,.96,.34,.081,.095,.19,e<.3?`#ae351e`:`#b98136`)}else if(a===1)for(let e=-1;e<=1;e++)if(l(e*.52,1,.32,.48,.105,.5,`#bd8a52`),h)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)u(e*.52+t*.145,1.05,.32+n*.14,.076,.05,.119,[`#e7a427`,`#b72c1c`,`#88a245`][e+1],5);else l(e*.52,1.07,.32,.43,.11,.4,[`#e7a427`,`#b72c1c`,`#88a245`][e+1]);else{u(.44,.96,.3,.17,.18,.41,p),u(.44,1.36,.3,.19,.09,.06,f);for(let e=0;e<5;e++)u(e*.155-.62,.96,.43,.049,.063,.14,m,6)}}function ms(e){return Math.atan2(Math.sin(e),Math.cos(e))}function hs(e,t,n){return e+Math.sign(t-e)*Math.min(n,Math.abs(t-e))}function gs(e=0){return{speed:0,yaw:e,steering:0,lean:0,braking:!1}}function _s(e,t,n,r,i,a){if(t<=0)return;let o=Math.ceil(t*90),s=t/o;r=Math.max(-1,Math.min(1,r)),n=Math.max(-1,Math.min(1,n));for(let t=0;t<o;t++){e.steering=hs(e.steering,n,s*(n===0?8:5.8));let t=e.speed*r<0;e.braking=i||t;let o=i?0:r*(r>0?20:4.4),c=i?17.5:t?11:r===0?3.2:r<0?4.5:7.4;e.speed=hs(e.speed,o,s*c);let l=Math.abs(e.speed),u=(1.96-Math.min(1,l/20)*1.02)*(e.speed<0?-1:1),d=-e.steering*u;e.yaw=ms(e.yaw+d*s);let f=Math.atan(d*e.speed*.065)*.54;if(e.lean+=(f-e.lean)*(1-Math.exp(-s*9)),e.speed!==0&&!a(-Math.sin(e.yaw)*e.speed*s,-Math.cos(e.yaw)*e.speed*s)){e.speed=0,e.braking=!0;break}}}function vs(e,t){let n=new Map,r=(e,t)=>Math.floor(e/12)*1e4+Math.floor(t/12);for(let t of e){if(t.length<3)continue;let e=1/0,r=-1/0,i=1/0,a=-1/0;for(let[n,o]of t)e=Math.min(e,n),r=Math.max(r,n),i=Math.min(i,o),a=Math.max(a,o);let o={ring:t,west:e,east:r,north:i,south:a};for(let t=Math.max(-26,Math.floor(e/12));t<=Math.min(26,Math.floor(r/12));t++)for(let e=Math.max(-26,Math.floor(i/12));e<=Math.min(26,Math.floor(a/12));e++){let r=t*1e4+e,i=n.get(r);i?i.push(o):n.set(r,[o])}}function i(e,t){return!!n.get(r(e,t))?.some(n=>e>=n.west&&e<=n.east&&t>=n.north&&t<=n.south&&Ji([e,t],n.ring))}function a(e,n){return!!t?.(e,n)||i(e,n)||i(e+.4,n)||i(e-.4,n)||i(e,n+.4)||i(e,n-.4)}function o(e,t,n,r){let i=Math.sin(n),o=Math.cos(n);for(let n=.35;n<r+.5;n+=.35)if(a(e+n*i,t+n*o))return Math.max(.12,n-.56);return r}return{blocked:a,footBlocked:a,cameraRange:o}}function ys(e,t,n){let r=[],i=[],a=[],o=[];for(let{kind:t,ring:s}of e){if(t===`water`&&i.push(s),$a(t)&&s.length===2&&r.push(no(s)),t===`river`||t===`local`||t===`lane`)for(let e=1;e<s.length;e++){let n=s[e-1],r=s[e];Ui([0,0],n,r)>285||(t===`river`?a.push([n,r]):o.push([n,r,t===`local`?2.25:1]))}if(t!==`building`||s.length<4)continue;let e=s.length-1,c=0,l=0,u=0;for(let t=0;t<e;t++)c+=s[t][0]/e,l+=s[t][1]/e,u+=s[t][0]*s[t+1][1]-s[t+1][0]*s[t][1];Math.abs(u)>=19&&Math.hypot(c,l)<280&&!Za(c,l,n)&&r.push(s)}let s=vs(r,(e,t)=>Za(e,t,n)),c=vs(i),l=vs(fs(e.filter(eo),t,n).map(e=>e.ring)),u=(e,t)=>s.blocked(e,t)||c.blocked(e,t)||a.some(([n,r])=>Ui([e,t],n,r)<6),d=(e,t)=>l.blocked(e,t)||u(e,t);function f(e,n){if(l.blocked(e,n))return!0;if(!u(e,n))return!1;let r=[e,n];return!t.some(e=>e.segments.some(({a:t,b:n})=>Ui(r,t,n)<e.width*.5))&&!o.some(([e,t,n])=>Ui(r,e,t)<n)}return{blocked:f,footBlocked:d,cameraRange:s.cameraRange}}function bs(){let e=new ge,t=new x(new Float32Array(1980),3);e.setAttribute(`position`,t);let n=new k({color:`#ffd253`,transparent:!0,opacity:.86,side:2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3}),r=new H(e,n);r.frustumCulled=!1;let i,a,o,s,c=0;function l(e,n){t.setXYZ(c++,e,s(e,n)+.205,n)}function u(n,u,d,f){if(i===n&&o===d&&u===a)return;i=n,o=d,s=f,a=u,c=0;let[p,m]=d;if(u&&Math.hypot(u[0]-p,u[1]-m)<320){let e=u[0]-p,t=u[1]-m,n=(n,r)=>l(e+Math.cos(n)*r,t+Math.sin(n)*r);for(let e=0;e<48;e++){let t=Math.PI*e/24,r=Math.PI*(e+1)/24;n(t,2.6),n(t,2.82),n(r,2.6),n(r,2.6),n(t,2.82),n(r,2.82)}}if(n&&u){let e=3;for(let t=1;t<n.length&&c<620;t++){let[r,i]=n[t-1],a=n[t][0]-r,o=n[t][1]-i,s=Math.hypot(a,o);if(s<.001)continue;let d=a/s,f=o/s;for(;e<s&&c<620;e+=6.8){let t=r-p+d*e,n=i-m+f*e;if(Math.hypot(t+p-u[0],n+m-u[1])<3)continue;let a=(e,r)=>l(t+d*e-f*r,n+f*e+d*r);for(let e of[-.54,.54])a(.38,0),a(-.08,e),a(-.36,e),a(-.36,e),a(.1,0),a(.38,0)}e-=s}}e.setDrawRange(0,c),t.needsUpdate=!0,r.visible=c>0}return{mesh:r,update:u,dispose(){e.dispose(),n.dispose()}}}function xs(e,t){let n={position:new G(e.position,3),normal:new G(e.normal,3),color:new G(e.color,3,!0),uv:new G(e.uv,2,!0)};return e.parts.map(({index:e,sphere:r})=>{let i=new ge;i.attributes=n,i.setIndex(new G(e,1)),i.boundingSphere=new _e(new K().fromArray(r),r[3]);let a=new H(i,t);return a.castShadow=a.receiveShadow=!0,a})}function Ss(e){let t,n=!1,r;function i(){n=!0,t?.terminate(),t=void 0,r?.()}async function a(a,o,s,c,l){if(!n&&globalThis.Worker)try{let n=t??=new Worker(new URL(new URL(`rideDistrict.worker-D3mviaeA.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),u=[];for(let e=-50;e<=50;e++)for(let t=-50;t<=50;t++)u.push(l(t*10,e*10));let d=new Float32Array(16641);for(let e=0;e<129;e++)for(let t=0;t<129;t++)d[t+129*e]=c((t-64)*12,(e-64)*12);let f={features:a,origin:o,roads:s.map(e=>e.road),cover:u,heights:d},p=await new Promise((e,t)=>{let a=setTimeout(i,12e3),o=t=>{clearTimeout(a),n.onmessage=n.onerror=n.onmessageerror=null,r=void 0,e(t)};r=o,n.onmessage=({data:e})=>o(e),n.onmessageerror=i,n.onerror=i;try{n.postMessage(f,[d.buffer])}catch(e){t(e)}});if(p)return xs(p,e)}catch{i()}}return{build:a,stop:i}}var Cs={source:`city`,"source-layer":`city`,minzoom:15};({...Cs}),{...Cs},{...Cs},{...Cs},{...Cs};function ws(e){let t=e.coordinates,n=t.slice(1).map(([e,n],r)=>Math.hypot((e-t[r][0])*.885,n-t[r][1])),r=n.reduce((e,t)=>e+t,0)/2;for(let e=0;e<n.length;e++){if(r<=n[e]&&n[e]>0){let i=r/n[e],[a,o]=t[e];return[a+(t[e+1][0]-a)*i,o+(t[e+1][1]-o)*i]}r-=n[e]}return t[0]}function Ts([e,t],n,r){let i,a=1/0;for(let o of n)if(!(o.width<5))for(let{a:n,b:s,start:c,end:l}of o.segments){let u=l-c;if(u<.01)continue;let d=(s[0]-n[0])/u,f=(s[1]-n[1])/u,p=e-n[0],m=t-n[1],h=Math.max(0,Math.min(u,p*d+m*f)),g=Math.hypot(p-h*d,m-h*f);g>o.width/2+r||g>=a||(a=g,i={path:o,along:c+h,offset:m*d-p*f})}return i}function Es(e,t){let n=[];function r(e,t,r){let{x:i,z:a,angle:o}=e.at(t);Math.hypot(i,a)>345||n.some(({x:e,z:t})=>(i-e)**2+(a-t)**2<r*r)||n.push({path:e,along:t,x:i,z:a,angle:o})}for(let{kind:n,ring:i}of e){if(n!==`crossing`||!i[0]||Math.hypot(...i[0])>275)continue;let e=Ts(i[0],t,1.2);e&&r(e.path,e.along,5.4)}for(let e of t)if(!(e.width<5||e.length<=35))for(let t of[7.17,e.length-6.83])r(e,t,12);return n}function Ds(e,{path:t,x:n,z:r,angle:i}){let a=Math.cos(i)*1.19,o=Math.sin(i)*1.19,s=Math.max(4,Math.floor((t.width-.7)/.86));for(let t=0;t<s;t++)e.strip([n-a,r-o],[n+a,r+o],.42,.136,t%3?`#e4ddc9`:`#d4cfc3`,(t-(s-1)/2)*.86)}function Os(e,t,n,r){let i=Math.cos(r),a=Math.sin(r),o=(e,r,o)=>[t+i*e-a*o,r,n+a*e+i*o];return{box:(t,n,i,a,s,c,l)=>e.box(...o(t,n,i),a,s,c,l,r),at:o}}var ks=`#485359`,As=`#232c32`,js=`#f1eddb`,Ms=`#20538c`;function Ns(e,{box:t,at:n}){let[r,,i]=n(0,0,0);e.drum(r,-.1,i,.109,.066,4.68,ks,7),t(0,.35,0,.35,.45,.35,`#8e887a`);for(let t=0;t<4;t++)e.drum(r,.66+.4*t,i,.109-.0035*t,.107-.0035*t,.18,`#ebaf36`,7);t(0,4.43,.49,.12,.12,1.13,ks),t(0,3.72,.94,.23,1.31,.51,As),t(-.118,3.72,.94,.022,1.26,.47,`#d4c199`),t(-.138,3.72,.94,.029,1.22,.43,As);for(let[r,i]of[`#762e2a`,`#96571f`,`#4aecac`].entries()){let a=4.103-r*.383;t(-.231,a+.153,.94,.19,.038,.35,ks);let o=e=>n(-.16,a+Math.cos(e*Math.PI/5)*.135,.94+Math.sin(e*Math.PI/5)*.135);for(let t=0;t<5;t++)e.quad(o(2*t),o(2*t+1),o(2*t+2),n(-.17,a,.94),i)}}function Ps({box:e},t){if(e(0,1.48,0,.084,3.12,.084,ks),e(0,.345,0,.22,.39,.22,`#a09c8b`),e(0,2.64,0,.77,.93,.097,js),e(0,2.64,.015,.71,.86,.086,Ms),t){e(0,2.68,.06,.46,.49,.018,js),e(0,2.735,.072,.389,.19,.014,As),e(0,2.87,.072,.217,.04,.014,Ms);for(let t of[-1,1])e(t*.155,2.507,.073,.077,.055,.015,As),e(t*.152,2.402,.062,.074,.085,.022,js)}else e(-.13,2.64,.067,.092,.553,.024,js),e(.03,2.72,.067,.31,.38,.024,js),e(.013,2.717,.084,.178,.202,.02,Ms)}function Fs({box:e}){for(let t of[-1.18,1.18])e(t,1.38,-.3,.086,2.82,.1,ks),e(t,2.64,.19,.09,.09,1.38,ks),e(t,.287,.05,.072,.86,.49,ks);e(0,2.763,.17,2.95,.147,1.47,`#4f7f89`),e(0,2.704,.91,3,.18,.066,Ms),e(0,2.623,.91,3,.036,.075,js);for(let t=0;t<5;t++)e(0,.76+t*.134,-.273,2.34,.094,.054,`#8aa2a1`);for(let t of[-.12,.033,.186])e(0,.716,t,2.59,.073,.134,`#965f3b`)}function Is({box:e}){for(let t=-1;t<=1;t++){let n=t*.8;for(let t of[-.36,.36])e(n,.48,t,.068,1.23,.068,ks),e(n,.92,t,.072,.11,.072,`#e6ad34`);e(n,1.09,0,.071,.061,.78,ks)}}function Ls(e,t,n,r){let i=new Set,a=[];for(let{kind:o,ring:s}of t){if(o!==`signal`&&o!==`busStop`&&o!==`bikeParking`||!s[0]||Math.hypot(...s[0])>275)continue;let t=o+`:`+s[0].join(`,`);if(i.has(t))continue;i.add(t);let c=o===`bikeParking`,l=Ts(s[0],n,c?15:7);if(!l)continue;let{path:u,along:d,offset:f}=l,p=o===`signal`,m=p&&u.road.direction===`one-way`||f<=.1?-1:1,h=p?.58:c?Math.max(1.65,Math.abs(f)-u.width/2):1.68;for(let t of p?[0,3,-3,6,-6,9,-9,12,-12]:[0,2.6,-2.6,5,-5]){let n=d+m*t;if(n<0||n>u.length)continue;let{x:i,z:o,angle:s}=u.at(n,m*(u.width/2+h));if(r.occupied(i,o)||a.some(([e,t])=>(i-e)**2+(o-t)**2<12))continue;let l=Os(e,i,o,s+(m>0?Math.PI:0)),f=(e,t)=>{let[n,,i]=l.at(e,0,t);return!r.occupied(n,i)};if(!p&&(!f(-.4,0)||!f(.4,0)))continue;a.push([i,o]);let g=e.positions.length;if(p)Ns(e,l);else{Ps(l,!c);let[t,,n]=l.at(-1.95,0,0),a=c?.92:1.46;if([-a,0,a].every(e=>f(e-1.95,-.46)&&f(e-1.95,.52))){let a=Os(e,t,n,s+(m>0?Math.PI:0));c?Is(a):Fs(a),r.reserve([[i,o],[t,n]],1.32,!1)}}e.levelFrom(g,i,o),r.reserve([[i,o],[i,o]],.6,!1);break}}for(let r of Es(t,n))Ds(e,r)}var Rs=()=>({green:!1,color:`#baab96`});async function zs(){let e=await new Se().loadAsync(`./terrain/centre-s2.webp`),t=document.createElement(`canvas`),n=t.width=t.height=1536,r=t.getContext(`2d`);r.drawImage(e.image,0,0),e.dispose();let i=r.getImageData(0,0,n,n).data;return([e,t])=>(r,a)=>{let o=Math.floor((e+r/98625-85.242)*n/.16),s=Math.floor((27.773-t+a/110810)*n/.14);if(o<0||s<0||o>=n||s>=n)return Rs(r,a);let c=(o+s*n)*4,l=i[c],u=i[c+1],d=i[c+2],f=u>l+1&&u>d+4,p=Math.min(6,Math.floor((l+u+d)/58));return{green:f,color:f?[`#405335`,`#566739`,`#6d793c`,`#82904c`,`#93974e`,`#99955a`,`#a7a465`][p]:[`#757063`,`#857966`,`#94856f`,`#9c8d79`,`#afa08c`,`#b6a692`,`#c1b39f`][p]}}}var Bs=[`#fffaf4`,`#e6dbcc`,`#ebedef`,`#eed3ba`,`#f2eddb`,`#d6ccc5`],Vs=[0,1,3,4],Hs=[`#b5a79a`,`#bbb3a9`,`#bfada1`,`#aab5b1`,`#889eac`,`#c49782`],Us=[85.3168186,27.7075063],Ws=[85.31531,27.70781];function Gs(e,t){let n=new Map;function r([e,t],[r,i],a){if(Math.min(e,r)>240||Math.max(e,r)<-240||Math.min(t,i)>240||Math.max(t,i)<-240)return;let o=Math.ceil(Math.hypot(r-e,i-t)/4);for(let s=0;s<o;s++){let c=e+(r-e)*s/o,l=t+(i-t)*s/o,u=Math.floor(c/24)*1e3+Math.floor(l/24),d=n.get(u);d||n.set(u,d=[]),d.push([c,a,l])}}for(let{kind:t,ring:n}of e)if(t===`local`||t===`lane`)for(let e=1;e<n.length;e++)r(n[e-1],n[e],2);for(let e of t)for(let t of e.segments)r(t.a,t.b,e.width/2);return(e,t,r,i)=>{let a=Math.floor(e/24)*1e3+Math.floor(t/24);for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=n.get(a+o*1e3+s);if(c)for(let[n,a,o]of c){let s=(n-e)*r+(o-t)*i;if(s>0&&s<a+7&&Math.abs((o-t)*r-(n-e)*i)<Math.max(2.6,s*.62))return!0}}return!1}}function Ks(e){let t=new Map,n=e=>Math.floor(e/14);for(let r of e){if(r.kind!==`building`)continue;let e=225,i=225,a=-225,o=-225;for(let[t,n]of r.ring)e=Math.min(e,t),a=Math.max(a,t),i=Math.min(i,n),o=Math.max(o,n);if(!(e>=225||a<=-225||i>=225||o<=-225))for(let s=n(e);s<=n(a);s++)for(let e=n(i);e<=n(o);e++){let n=s*1e3+e,i=t.get(n);i?i.push(r):t.set(n,[r])}}return(e,r)=>{let i=t.get(n(e[0])*1e3+n(e[1]));if(i){for(let t of i)if(t.ring!==r&&Ji(e,t.ring))return!0}return!1}}function qs(e,t,n,r,i,a,o,s,c,l,u,d,f,p=`white`){let m=(e,o,s=0)=>t(n+r*e/240,i+a*(1-o/240),s),h=(t,n,r,i,a=0)=>{e.quad(m(t,i,a),m(r,i,a),m(r,n,a),m(t,n,a),p),Di(e,o,t,n,r,i,s)},g=240-c;h(0,0,c,240),h(g,0,240,240),h(c,0,g,l),h(c,u,g,240),h(c,l,g,u,d);for(let t of[c,g])e.quad(m(t,u),m(t,u,d),m(t,l,d),m(t,l),f);for(let t of[l,u])e.quad(m(c,t),m(g,t),m(g,t,d),m(c,t,d),f)}function Js(e,t,n,r,i,a){let o=r+.44;for(let s of[-1,1]){let c=n+s*.041;e.quad(t(c,r,.14),t(c,r,1.44),t(c,o,1.44),t(c,o,.14),`white`),Di(e,i,0,0,240,61,s!==a)}for(let i of[.14,1.44])e.quad(t(n-.041,r,i),t(n+.041,r,i),t(n+.041,o,i),t(n-.041,o,i),`#6b5d53`);for(let i of[r,o])e.quad(t(n-.041,i,0),t(n+.041,i,0),t(n+.041,i,1.44),t(n-.041,i,1.44),`#584e46`)}function Ys(e,t,n,r,i,a,o,s){let c=`#383c40`,l=Math.min(8,n-.48),u=(n-l)*.5,d=u+l;e.box(...t(n/2,i,.51),l,.18,1.08,a,r),e.quad(t(u,i-.09,0),t(d,i-.09,0),t(d,i-.09,1.05),t(u,i-.09,1.05),`#968477`);for(let n of[.48,.92])e.quad(t(u,i+n,1),t(d,i+n,1),t(d,i+n+.06,1),t(u,i+n+.06,1),c);for(let n=0,r=Math.ceil(l/(o?.54:1.5));n<=r;n++){let a=u+n*l/r;e.quad(t(a-.025,i,1),t(a+.025,i,1),t(a+.025,i+.95,1),t(a-.025,i+.95,1),c)}for(let n of[u,d])e.quad(t(n,i+.92,0),t(n,i+.92,1),t(n,i+.98,1),t(n,i+.98,0),c);if(!o)return;let f=Pe(s);if(f()<.54){let n=f()<.5?u+.67:d-.67;e.box(...t(n,i+.26,.74),1.02,.34,.36,`#a35637`,r),e.box(...t(n,i+.417,.74),1.1,.083,.41,`#bf724c`,r);for(let r=0;r<7;r++){let a=n+(f()-.5)*.94,o=i+.59+f()*.35,s=.68+f()*.14,c=a+(f()-.5)*.45;e.quad(t(a-.052,i+.45,s),t(a+.052,i+.45,s),t(c+.087,o-.09,s+.14),t(c,o,s+.12),r%2?`#46613b`:`#739151`)}}else if(f()<.55){let n=[`#a0493d`,`#d0b692`,`#546c86`,`#de995c`],r=u+(l-1.18)*f(),a=n[Math.floor(f()*n.length)],o=(n,a,o)=>{let s=(e,n)=>t(e,i+.985-n,1.012+n*.13);e.quad(s(r,n),s(r+.99,n),s(r+.99,a),s(r,a),o)};o(0,.56,a),o(.56,.601,`#efe0bf`),o(.601,.66,a)}}function Xs(e,t,n,r){let i=`#a9aba7`;e.quad(t(-3.4,.16,1.28),t(-1.98,.16,1.28),t(-1.98,1.15,-1.02),t(-3.4,1.15,-1.02),`white`),Ti(e,61);for(let n of[-3.31,-2.07])e.quad(t(n-.04,0,-1.04),t(n+.04,0,-1.04),t(n+.04,1.15,-1.04),t(n-.04,1.15,-1.04),`#55554f`),e.quad(t(n,0,-1.04),t(n,0,-.96),t(n,1.15,-.96),t(n,1.15,-1.04),`#55554f`);if(e.box(...t(-2.69,.11,1.28),1.48,.22,.1,i,n),!r){e.box(...t(-2.69,1.27,-1.08),1.58,.36,.38,i,n);return}let a=(e,n)=>t(e,1.29+.235*Math.cos(n*Math.PI/4),-1.09+.235*Math.sin(n*Math.PI/4));for(let n=0;n<8;n++){e.quad(a(-3.48,n),a(-1.9,n),a(-1.9,n+1),a(-3.48,n+1),i);for(let r of[-3.48,-1.9]){let i=t(r,1.29,-1.09);e.quad(i,a(r,n),a(r,n+1),i,`#384558`)}}}function Zs(e,t,n,r,i,a,o,s,c,l){let u=Pe(c),d=Math.cos(r),f=Math.sin(r),p=s>2.45&&u()<.71,m=p?2.52:0,h=Math.min(1.35,s-(p?2.45:1.22))*((c>>>16)/65535),g=t+d*h,_=n+f*h,v=(e,t,n)=>[g+e*d-n*f,i+t,_+e*f+n*d],y=(e,t,n)=>v(e-h,t,n);if(p&&(e.box(...v(0,1.18,0),3.32,2.36,2.88,o,r),e.box(...v(0,2.44,0),3.61,.16,3.18,a,r),e.quad(v(-.4,.03,1.45),v(.46,.03,1.45),v(.46,2.02,1.45),v(-.4,2.02,1.45),`#4a413a`),l))for(let t of[-1,1]){let n=(n,r,i,a,o,s)=>e.quad(v(t*o,i,n),v(t*o,i,r),v(t*o,a,r),v(t*o,a,n),s);n(-.89,.89,.94,1.97,1.67,a),n(-.8,.8,1.02,1.89,1.69,`#344754`);for(let e of[-.4,0,.4])n(e-.024,e+.024,1.02,1.89,1.701,a)}let b=u()<.84?`#2d3235`:`#4783a0`;if(!l)e.drum(g,i+m,_,.72,.69,1.34,b,7);else{e.box(...v(.79,m+.735,0),.058,1.47,.058,`#657477`,r),e.box(...v(.56,m+1.44,0),.52,.065,.07,`#819194`,r);let t=(e,t,n=.72)=>[g+n*Math.cos(2*Math.PI*e/8),i+m+t,_+n*Math.sin(2*Math.PI*e/8)];for(let n=0;n<8;n++){e.quad(t(n,0),t(n,1.19),t(n+1,1.19),t(n+1,0),b),e.quad(t(n,1.19),t(n,1.38,.4),t(n+1,1.38,.4),t(n+1,1.19),b);for(let r of[.16,.6,1.03])e.quad(t(n,r,.74),t(n,r+.06,.74),t(n+1,r+.06,.74),t(n+1,r,.74),`#444847`)}e.drum(g,i+m+1.38,_,.4,.4,.1,`#1c2225`,9)}if(s>4.05&&u()<.57&&Xs(e,y,r,l),l&&s>3.5&&u()<.5){for(let t of[-1.7,1.7])e.box(...y(t,.84,2.56),.06,1.68,.06,`#54453d`,r);e.box(...y(0,1.64,2.56),3.4,.03,.03,`#393936`,r);let t=[`#a73832`,`#e8dac5`,`#eeab52`,`#61818e`,`#ebd7bf`];for(let n=0;n<5;n++){let r=n*.62-1.51,i=.6+u()*.49;e.quad(y(r,i,2.68),y(r+.54,i,2.68),y(r+.54,1.64,2.56),y(r,1.64,2.56),t[n])}}}function Qs(e,t,n,r,i,a,o,s){let c=Math.cos(i),l=Math.sin(i),u=(e,i,a)=>[t+e*c-a*l,r+i,n+e*l+a*c],d=a/2+.55,f=o/2+.5,p=Math.max(.12,d-f*.7),m=Math.min(2.9,f*.57);for(let t of[-1,1]){let n=u(-d,0,f*t),r=u(d,0,f*t),a=u(p*t,m,0);e.quad(n,r,u(p,m,0),u(-p,m,0),`white`),Ti(e,s),e.quad(u(d*t,0,-f),u(d*t,0,f),a,a,`white`),Ti(e,s),e.box(...u(0,-.07,f*t),2*d,.2,.15,`#573326`,i),e.box(...u(d*t,-.07,0),.15,.2,2*f,`#573326`,i)}e.box(...u(0,m,0),p*2+.38,.19,.21,`#743429`,i)}function $s(e,t,n,r=[]){let[i,a]=W(Us,n),[o,s]=W(Ws,n),[c,l]=W([85.3078,27.7056],n),[u,d]=W([85.3172,27.7114],n),[f,p]=W([85.3112,27.7149],n),[m,h]=W([85.325,27.6735],n),g=n[0]*32768/360*1083.5,_=-Math.asinh(Math.tan(n[1]*Math.PI/180))/Math.PI*16384*1077.4,v=Gs(t,r),y=Ks(t);for(let{kind:r,ring:b,h:x,paint:S}of t){if(r!==`building`||b.length<4)continue;let t=b.length-1,C=0,w=0,T=0,E=0,D=0;for(let e=0;e<t;e++){C+=b[e][0]/t,w+=b[e][1]/t,T+=b[e][0]*b[e+1][1]-b[e+1][0]*b[e][1];let n=b[e+1][0]-b[e][0],r=b[e+1][1]-b[e][1],i=Math.hypot(n,r);i>E+1e-5&&(E=i,D=Math.atan2(r,n))}if(Math.abs(T)<19||Math.hypot(C-i,w-a)<6||Math.hypot(C-o,w-s)<9||Za(C,w,n))continue;let O=e.positions.length,k=Math.imul(Math.round((g+C)*10),73856093)^Math.imul(Math.round((_+w)*10),19349663)^S,A=Pe(k),j=Math.hypot(C,w),M=Math.hypot(C-i-19,w-a)<22,ee=Math.hypot((C-c)*.8,w-l)<486||Math.hypot(C-m,w-h)<470,te=Math.hypot((C-u)*3,w-d)<368,N=ee||te||Math.hypot(C-f,w-p)<385,P=M?11:x,F=!M&&A()<(ee?.69:N?.28:.19),I=!F&&P>=9&&A()<(te?.63:N?.21:.084),L=M?5:F?0:I?4:1+Math.floor(A()*3),ne=ji[L],R=F?`#593428`:I?`#6c797c`:`#f1e3ca`,z=M?`white`:Bs[(k>>>8)%Bs.length],re=Math.max(1,Math.round(P/3.25)),ie=P/re,B=!F&&!I&&!M&&A()<.73,V=!M&&P>5&&A()<(N?.71:.43),H=Math.floor(A()*6),ae=T>0?1:-1,U=Math.abs(T)/(2*E),oe=j<225&&t===4&&P<=16&&E<25&&U>3&&A()<(F?.62:.08)&&b.every(([e,t])=>Math.abs(Math.abs((e-C)*Math.cos(D)+(t-w)*Math.sin(D))-E/2)<.35&&Math.abs(Math.abs((t-w)*Math.cos(D)-(e-C)*Math.sin(D))-U/2)<.35),W=Math.floor(A()*Hs.length),se=-.35;e.polygon(b,P,j<190?`white`:Hs[W]),j<190&&Oi(e,b.length,W===4&&!oe?60:57+W%2,D),oe&&Qs(e,C,w,P,D,E,U,59);let ce=1/0;for(let n=0;n<t;n++){let[t,r]=b[n],[i,a]=b[n+1],o=Math.hypot(i-t,a-r);if(o<.1)continue;let s=(i-t)/o,c=(a-r)/o;ce=Math.min(ce,ae*((t-C)*c-(r-w)*s));let l=(e,n,i)=>[t+s*e+ae*c*i,n,r+c*e-ae*s*i];function u(t,n,r,i,a,o){e.quad(l(t,r,a),l(n,r,a),l(n,i,a),l(t,i,a),o)}!oe&&j<178&&(u(0,o,P,P+.46,0,R),j<100&&e.strip(b[n],b[n+1],.24,P+.46,R));let d=ae*(t*c-r*s)>142,f=(t+i)*.5,p=(r+a)*.5,m=ae*c,h=-ae*s;if(j>213||o<1.6||d||y([f+m*.8,p+h*.8],b)){u(0,o,se,P,0,ne);continue}u(0,o,se,0,0,F?`#764e42`:`#898172`);let g=v(f,p,m,h),_=g&&V&&o>2.1,x=Math.max(1,Math.round(o/(I?4.1:3.3))),S=o/x,T=Math.atan2(c,s),E=j<85,D=Pe(k+n*14761),O=j<140&&B&&g&&o>4;if(E&&!oe&&!I&&o>3.6&&(k+n)%3==0){let t=F?`#604634`:`#827d75`;u(.051,.159,.24,P+.35,.12,t);for(let n of[.051,.159])e.quad(l(n,.24,0),l(n,.24,.12),l(n,P+.35,.12),l(n,P+.35,0),t);for(let e=1.1;e<P;e+=ie)u(.021,.189,e,e+.098,.132,`#494542`)}let A=-1;for(let t=0;t<re;t++){let r=t*ie;for(let i=0;i<x;i++){let a=i*S,o=a+S,s=!g&&D()<.24,c=t===0&&g&&i===Math.floor(x/2),d=O&&t>0&&i===Math.floor((x-1)/2),f=_&&t===0&&(x<3||!c),p=H===2||H===5?H:Vs[Math.floor(D()*Vs.length)],m=f?48+Math.floor(D()*8):L*8+(c||d?7:s?6:p);if(f&&(A===m&&(m=48+(m-48+3)%8),A=m),E&&(c||f)){if(qs(e,l,a,S,r,ie,m,ae>0,f?8:67,f?62:I?10:M?26:43,230,f?-.38:-.23,F?`#513025`:f?`#82725f`:`#bdaa93`,f?`white`:z),f&&i===0&&N&&(k+n)%3!=0){let t=Math.max(2.68,ie-.41);Js(e,l,a+.21,t,m,ae)}if(f&&m!==53)for(let e of[89,152]){let t=a+(ae>0?240-e:e)*S/240;u(t-.027,t+.027,.23,ie*.73,-.24,`#baa995`)}}else if(E&&g&&F&&t===1&&S>2.3){let t=m===2?63:m===5?19:37;qs(e,l,a,S,r,ie,m,ae>0,t,33,193,.285,`#563123`,z);let n=S*t/240,i=r+ie*47/240,s=a+n,c=o-n;u(s,c,i-.11,i,.35,`#4a281c`),e.quad(l(s,i-.11,0),l(s,i-.11,.35),l(c,i-.11,.35),l(c,i-.11,0),`#41271f`);for(let t of[s,c])e.quad(l(t,i-.11,0),l(t,i-.11,.35),l(t,i,.35),l(t,i,0),`#503125`);for(let t of[a+n+.09,o-n-.09])e.quad(l(t,i-.46,0),l(t,i-.34,0),l(t,i,.33),l(t,i,.19),`#5e3423`)}else g&&!M&&!F&&t>0&&j<55&&S>2.3?qs(e,l,a,S,r,ie,m,ae>0,d?67:I?6:p===2?72:p===5?29:47,I?10:43,d?232:I?222:181,-.13,I?`#4a5054`:`#a99b88`,z):(u(a,o,r,r+ie,0,f?`white`:z),Ti(e,M&&m<46?46:m,ae>0));if(E&&(c||f)){let t=(a+o)*.5,n=f?S-.11:Math.min(S,1.55);if(e.box(...l(t,.089,.25),n,.19,.5,`#887c71`,T),e.box(...l(t,.19,-.03),n-.06,.188,.73,`#b3a598`,T),F&&!f){for(let r of[-1,1])e.box(...l(t+r*n*.47,ie*.45,.046),.094,ie*.9,.144,`#462a21`,T);e.box(...l(t,ie*.897,.1),n+.19,.14,.29,`#5b3528`,T)}}if(f&&m!==53&&D()<.67&&j<142){let t=ie*.73;if(e.quad(l(a,t,0),l(o,t,0),l(o,t-.23,.92),l(a,t-.23,.92),m===51||m===48?`white`:Mi[m-48]),(m===51||m===48)&&Ti(e,62),E&&(m===54||m===55||m===48)){let t=a+.45;e.box(...l(t,.395,.35),.58,.29,.45,`#996239`,T),e.box(...l(t,.545,.35),.54,.069,.42,`#68823d`,T);for(let n=0;n<4;n++)e.box(...l(t-.19+n*.124,.62,.45),.103,.116,.15,n%2?`#db842b`:`#bd5035`,T)}u(a,o,t-.36,t-.23,.92,Mi[m-48])}if(E&&g&&t>0&&!s&&!I){let t=Math.min(S*.405,1.425),n=a+S*.5,i=F?.58:.34,o=r+ie*.85;e.quad(l(n-t,o,0),l(n+t,o,0),l(n+t,o,i),l(n-t,o,i),R),u(n-t,n+t,o-.12,o,i,R)}}O&&t>0&&Ys(e,l,o,T,r,R,E,k+Math.imul(t,79291)+n*3853),M&&g&&e.box(...l(0,r+ie/2,.19),.47,ie,.39,`#fff9e4`,T)}}!oe&&!M&&j<174&&P>5&&ce>1.22&&A()<.79&&Zs(e,C,w,D,P,R,ne,ce,k,j<76),e.levelFrom(O,C,w)}Math.hypot(i,a)<440&&ec(e,i,a),Math.hypot(o,s)<440&&tc(e,o,s)}function ec(e,t,n){let r=`#fff4da`,i=`#ddac53`,a=`#4e4442`,o=.25,s=(r,i,a,s)=>e.box(t,r,n,i,a,i,s,o);s(13,8.1,26,r),s(1.2,9.6,2.4,`#ba8a62`);for(let e of[5,18.6,19.3,25.3,26,29.3,29.8])s(e,e===29.8?11:e>24?9.8:8.7,.38,e===18.6||e===25.3?i:r);for(let s=0;s<4;s++){let c=o+s*Math.PI/2,l=(e,r,i)=>[t+Math.cos(c)*e-Math.sin(c)*i,r,n+Math.sin(c)*e+Math.cos(c)*i];for(let t of[-1,0,1])e.box(...l(t*1.75,11.8,4.09),.52,12,.18,i,c),e.box(...l(t*1.75,12,4.22),.62,2.6,.1,a,c);for(let t of[-1.5,-.5,.5,1.5])e.box(...l(t*2.35,27.74,3.5),.58,3.3,.58,r,c);for(let[t,n,a]of[[2.55,4.12,i],[2.1,4.16,`#2b456d`],[1.78,4.2,r]]){let r=e=>l(Math.cos(e*Math.PI/12)*t,22.35+Math.sin(e*Math.PI/12)*t,n);for(let t=0;t<12;t++)e.quad(r(t),r(t+1),r(23-t),r(24-t),a)}for(let t=0;t<12;t++)e.box(...l(Math.cos(t*Math.PI/6)*1.51,22.35+Math.sin(t*Math.PI/6)*1.51,4.25),.22,.22,.08,a,c);e.box(...l(0,22.97,4.28),.2,1.35,.1,a,c),e.box(...l(.47,22.35,4.28),1.1,.21,.1,a,c)}e.drum(t,30,n,4.35,4.1,1.5,r,12),e.drum(t,31.5,n,4.1,3.4,1.45,`#e6decb`,12),e.drum(t,32.95,n,3.4,1.8,1.36,`#d1c3b1`,12),e.drum(t,34.31,n,1.8,.5,.5,r,12),e.drum(t,34.8,n,.56,.03,2.8,i)}function tc(e,t,n){for(let r=0;r<3;r++)e.box(t,1+r*.5,n,15-r*2,1,15-r*2,`#dbcec0`);e.box(t,5,n,8,5,8,`#fcefdc`);for(let r=0;r<3;r++)e.drum(t,7.5+r*2.3,n,8-r*1.9,4-r*1.1,2.3,`#986343`,4,Math.PI/4),e.drum(t,7.45+r*2.3,n,8.1-r*1.9,8.1-r*1.9,.21,`#e1b760`,4,Math.PI/4);e.drum(t,14,n,1,.08,3,`#dfa337`)}function nc(e,t){return e.map(e=>{let n=e.coordinates.map(e=>W(e,t)),r=0,i=n.slice(1).map((e,t)=>{let i=n[t],a=r,o=e[0]-i[0],s=e[1]-i[1];return r+=Math.hypot(o,s),{a:i,b:e,start:a,end:r,angle:Math.atan2(s,o)}}),a=e.highway===`residential`||e.highway===`living_street`,o=ia(e),s=a||o?1:Math.max(e.direction===`two-way`?2:1,e.lanes),c=o?4.25:e.osmWayId===0x7ee32a1?5.4:a?e.highway===`living_street`?3:3.6:Math.max(5,s*3.8)+(e.name===`Durbar Marg`?2:0);return{road:e,segments:i,length:r,width:c,at:(e,t=0)=>{let{a:n,start:r,angle:a}=i.find(t=>t.end>=e)??i[i.length-1],o=Math.cos(a),s=Math.sin(a);return{x:n[0]+o*(e-r)-s*t,z:n[1]+s*(e-r)+o*t,angle:a}},laneCount:s}}).filter(e=>e.segments.some(({a:e,b:t})=>Ui([0,0],e,t)<440))}function rc(e,t,n){let r=[7.34,6.84,6.36,6.26];for(let i=0;i<r.length;i++){let a=(e,a)=>{let[o,s]=Zi(t,n,e);return[o,r[i]-4*e*(1-e)*(.41+.18*i)+a,s]};for(let t=0;t<7;t++){let n=t/7,r=(t+1)/7,o=i===2?.065:.035;e.quad(a(n,0),a(n,o),a(r,o),a(r,0),`#2e302f`)}}}function ic(e,t,n,r){let{segments:i,width:a,length:o,road:s,laneCount:c,at:l}=t;if(Bi(e,t),s.highway===`residential`||s.highway===`living_street`){Vi(e,t,!0,()=>!1);let n=s.highway===`living_street`;for(let{a:t,b:r}of i)$i(t,r,6,(t,r)=>{Math.hypot(...t)<220?ea(e,t,r,a,.091,n?Ai.brick:Ai.stone):e.strip(t,r,a,.091,n?`#b37d65`:`#92918c`);for(let n of[-1,1])e.strip(t,r,.118,.097,`#706963`,n*(a/2-.06))});return}let u=a<5,d=s.name===`Durbar Marg`,f=Pe([...s.id].reduce((e,t)=>Math.imul(e,31)+t.charCodeAt(0),3)),p=(e,t)=>{let{x:n,z:r}=l(e,t);return[n,r]},m=e=>n.some(n=>n!==t&&n.segments.some(({a:t,b:r})=>Ui(e,t,r)<n.width/2+1.35));Vi(e,t,u,m);let h=Pe(Math.round(o*100));for(let t=15;t<o-10;t+=24){let n=(h()<.5?-1:1)*(a/2-.16),[r,i]=p(t,n);if(!(Math.hypot(r,i)>85||m([r,i]))){e.strip(p(t-.38,n),p(t+.38,n),.29,.115,`#393a38`);for(let r=-3;r<=3;r++){let i=t+r*.093;e.strip(p(i-.019,n),p(i+.019,n),.28,.124,`#66665f`)}}}for(let{a:t,b:n,angle:r}of i)$i(t,n,6,(t,n,i)=>{let[o,l]=Zi(t,n,.5),f=Math.hypot(o,l)<128;if(f){let r=a/c;for(let i=0;i<c;i++)e.strip(t,n,r,.09,`white`,(i+.5)*r-a/2),Ti(e,63)}else e.strip(t,n,a,.09,`#585758`);for(let c of[-1,1]){let p=c*(a/2+.98),h=o-Math.sin(r)*p,g=l+Math.cos(r)*p;if(m([h,g]))continue;if(e.strip(t,n,.31,.104,`#787368`,c*(a/2-.155)),e.strip(t,n,u?.065:.1,.12,`#d7b864`,c*(a/2-.37)),u){ea(e,t,n,1.45,.113,Ai.stone,c*(a/2+.72)),e.strip(t,n,.098,.13,`#4e4942`,c*(a/2-.035));continue}Math.hypot(o,l)<185?ea(e,t,n,2,.205,s.name===`New Road`||d?Ai.block:Ai.stone,p):e.strip(t,n,2,.205,d?`#bfaa98`:`#baa892`,p);let _=c*(a/2+.105),v=o-Math.sin(r)*_,y=l+Math.cos(r)*_;if(f){e.box(v,.1,y,i+.02,.26,.245,`#d3c8b3`,r);let a=Math.ceil(i/1.4);for(let t=0;t<a;t++)d&&t%2==0&&e.box(v+Math.cos(r)*i*((t+.5)/a-.5),.113,y+Math.sin(r)*i*((t+.5)/a-.5),i/a,.25,.254,`#55534e`,r);d&&e.strip(t,n,.21,.214,`#d7b363`,p+c*.26)}else e.strip(t,n,.26,.23,`#cfc2a9`,_)}}),Math.hypot(...t)<460&&e.drum(t[0],.04,t[1],a/2,a/2,.04,`#585758`,10);for(let t=1;a>=6&&t<c;t++){let n=t*a/c-a/2;for(let r=10;r<o-11;r+=5){let i=p(r,n);Math.hypot(...i)<455&&e.strip(i,p(r+2.68,n),.13,.126,s.direction===`two-way`&&t===c/2?`#d7b864`:`#e7dfc7`)}}let g;for(let t=13;t<o-7;t+=27){let{x:n,z:i,angle:o}=l(t,a/2+.55);if(Math.hypot(n,i)>258||r.occupied(n,i)){g=void 0;continue}let s=d?`#475250`:`#9d988d`;if(e.drum(n,-.18,i,.146,.078,7.85,s,6),e.drum(n,.23,i,.176,.17,.63,`#474c4b`,6),!d){if(g&&rc(e,g,[n,i]),g=[n,i],Math.hypot(n,i)<105){e.box(n,4.42,i,.27,.48,.32,`#424846`,o),e.box(n,4.34,i,.29,.048,.34,`#8a8476`,o);let t=(e,t)=>{let r=e*Math.PI/6,a=.32+t*Math.cos(r);return[n+Math.cos(o)*a,5.13+t*Math.sin(r)*1.16,i+Math.sin(o)*a]};for(let n=0;n<12;n++)e.quad(t(n,.31),t(n,.255),t(n+1,.255),t(n+1,.31),`#2d2b2a`)}for(let t of[7.36,6.84,6.37])e.box(n,t,i,.17,.1,.45,`#434644`,o);if(t%2==0)continue}let c=l(t,a/2-.48),u=l(t,a/2-1.41);e.box(c.x,7.63,c.z,.115,.13,2.21,s,o),e.box(u.x,7.59,u.z,.42,.16,.93,`#647270`,o),e.box(u.x,7.49,u.z,.35,.06,.82,`#fcf1cf`,o)}for(let t=11;t<o-7;t+=d?12:21)for(let n of[-1,1]){let{x:i,z:o}=l(t,n*(a/2+(d?3.28:1.73)));if(!d&&f()>=.38)continue;let s=(d?7:5)+f()*4,c=d&&f()<.42;if(r.tree(i,o,s,c)&&c&&Math.hypot(i,o)<78){let r=Pe(Math.round(t*123));for(let i=0;i<46;i++){let i=t+(r()-.5)*7,o=r()<.78,s=n*(a/2+(o?.28+r()*1.56:-.08-r()*.24));e.strip(p(i,s),p(i+.04+r()*.09,s+.037),.035+r()*.06,o?.226:.129,r()<.5?`#926496`:`#b984c9`)}}}if(d)for(let t=6;t<o-9;t+=3){let{x:n,z:i,angle:o}=l(t+1.5,a/2+2.05);if(Math.hypot(n,i)>215)continue;if(!m([n,i])&&!r.occupied(n,i)){e.box(n,.23,i,3.04,.46,.32,`#b3997c`,o);for(let t of[.55,1.18])e.box(n,t,i,3.04,.07,.073,`#3c4547`,o);let r=l(t,a/2+2.05);if(e.box(r.x,.7,r.z,.23,1.36,.23,`#ded7c0`,o),Math.hypot(n,i)<115)for(let n=1;n<12;n++){let r=l(t+.25*n,a/2+2.05),i=Math.cos(o)*.019,s=Math.sin(o)*.019;e.quad([r.x-i,.44,r.z-s],[r.x-i,1.18,r.z-s],[r.x+i,1.18,r.z+s],[r.x+i,.44,r.z+s],`#45504f`)}}let s=l(t+1.5,-a/2-2.5);if(!r.occupied(s.x,s.z)){e.box(s.x,.13,s.z,3.05,.5,.92,`#9e7157`,s.angle);for(let n=0;n<4;n++){let r=l(t+n*.8,-a/2-2.5);Ki(e,r.x,r.z,.92+f()*.37,f)}}}}function ac(e,t,n,r=Rs,i=[]){let a=new Ce,o=W([85.3153,27.7078],t);Xi(a,r);let s=e.filter(e=>Re(e.kind));ta(a,e.filter(e=>!Re(e.kind)),o),na(a,o);let c=Yi(a,e.filter(eo),n,t);for(let r of fs(e,n,t,c.occupied))ps(a,r);let l=(t[0]-85.32)*98625,u=(27.71-t[1])*110810;for(let{curb:[e,t],road:[n,r],depth:a}of i){let i=e-l,o=t-u;if(Math.abs(i)>330||Math.abs(o)>330)continue;let s=a/Math.hypot(e-n,t-r);c.reserve([[i,o],[i+(e-n)*s,o+(t-r)*s]],2.9,!1)}ao(a,s,n,c,t);for(let e of n)ic(a,e,n,c);if(Ls(a,s,n,c),Math.hypot(...o)<425){let e=Pe(984);for(let t of[-1,1])for(let n=0;n<16;n++){let n=o[0]+(e()-.5)*150,r=o[1]+t*(69+e()*4);c.tree(n,r,5+e()*6,e()<.16)}for(let t=0;t<14;t++)c.tree(o[0]+94+e()*6,o[1]+(t-7)*10,5+e()*5,e()<.33);for(let t=0;t<17;t++)c.tree(o[0]+115+e()*22,o[1]+142+e()*19,6+e()*6,e()<.24)}for(let{kind:t,ring:n}of e)t===`garden`&&c.garden(n);let d=Pe(476);for(let e=1;e<40;e++)for(let n=0;n<6*e;n++){let i=(n+d())*Math.PI/(3*e),a=(e+d())*8.5,o=Math.sin(i)*a,s=Math.cos(i)*a;r(o,s).green&&!Za(o,s,t)&&c.tree(o,s,6+d()*9)}return $s(a,e,t,n),fa(a,e,n,t),Qa(a,t),ki(a,a.geometry())}function oc(e){let t=new Map,n=e=>Math.floor(e/24);for(let r of e){if(r.width<5)continue;let e=r.width/2+1;for(let{a:i,b:a}of r.segments){let o=Math.max(-14,n(Math.min(i[0],a[0])-e)),s=Math.min(14,n(Math.max(i[0],a[0])+e)),c=Math.max(-14,n(Math.min(i[1],a[1])-e)),l=Math.min(14,n(Math.max(i[1],a[1])+e));for(let e=o;e<=s;e++)for(let n=c;n<=l;n++){let o=e*100+n,s=t.get(o);s?s.push({a:i,b:a,path:r}):t.set(o,[{a:i,b:a,path:r}])}}}return(e,r)=>t.get(n(e[0])*100+n(e[1]))?.some(({a:t,b:n,path:i})=>i!==r&&Ui(e,t,n)<i.width/2+.74)}function sc(e,t,n,r,i=!0){let a=oc(e),o=[],s=[];function c(e,t,n){let r=Pe(n),i=e.crossing?1:Math.floor(e.length/t+r());for(let t=0;t<i;t++){let n=e.loop||r()<.5?1:-1,a=e.crossing?n>0?0:e.length:e.length*(t+r())/i;o.push({track:e,d:a,model:Math.floor(r()*4),speed:n*((e.crossing?1.28:e.loop?.75:.95)+r()*.46),travel:r(),wait:e.crossing?2+r()*11:0,fall:-10,fallYaw:0,heading:NaN,glance:0})}}function l(e,t,n,i,o=!1){let s=[],l=0;function u(){if(l>=7){let e=s[0],r=s[s.length-1],a=o&&Math.hypot(e.x-r.x,e.z-r.z)<.01;c({points:s,length:l,height:t,loop:a},n,i++)}s=[],l=0}for(let t=1;t<e.length;t++){let n=e[t-1],i=e[t];if(Ui([0,0],n,i)>293){u();continue}let o=i[0]-n[0],c=i[1]-n[1],d=Math.hypot(o,c);if(d<.01)continue;let f=Math.ceil(d/.9);for(let e=+!!s.length;e<=f;e++){let t=n[0]+o*e/f,i=n[1]+c*e/f;t*t+i*i>293**2||a([t,i])||r?.(t,i)?s.length&&u():(s.length&&(l+=d/f),s.push({x:t,z:i,d:l}))}}u()}for(let t of e){let e=t.width<5;for(let n of[-1,1]){let r=n*(e?t.width*.28:t.width/2+1.06),a=[];for(let{a:e,b:n,angle:i}of t.segments){let t=-Math.sin(i)*r,o=Math.cos(i)*r;a.push([e[0]+t,e[1]+o],[n[0]+t,n[1]+o])}l(a,e?.094:.205,i?22:32,(t.road.osmWayId??731)*29+n*1379)}}for(let{kind:e,ring:n,paint:r}of t)e!==`lane`||n.length<2||l(n,.035,32,r*293+Math.round(Math.hypot(n[0][0]-n[1][0],n[0][1]-n[1][1])*100));if(n){let[e,t]=W([85.3619719,27.7214802],n);if(Math.hypot(e,t)<250)for(let n of[50.9,52.1,53.3])l(Array.from({length:401},(r,i)=>[e+n*Math.cos(i*Math.PI/200),t+n*Math.sin(i*Math.PI/200)]),.16,11,n*100,!0);let[r,i]=W([85.30639,27.70423],n);if(Math.hypot(r,i)<250)for(let e=0;e<6;e++)l([[r+2+e,i-10],[r+2+e,i+19]],.205,8,903+e)}for(let n of Es(t,e)){let{path:e,along:t,x:i,z:o}=n;if(Math.hypot(i,o)>275)continue;let l=e.width/2+1.02,u=e.at(t,-l),d=e.at(t,l);if(r?.(u.x,u.z)||r?.(d.x,d.z)||a([u.x,u.z])||a([d.x,d.z]))continue;let f=!0;for(let n=-l;n<l;n+=.75){let r=e.at(t,n);if(a([r.x,r.z],e)){f=!1;break}}if(!f)continue;let p={...n,busy:!1,occupied:!1};s.push(p);let m=l*2;c({points:[{...u,d:0},{...d,d:m}],length:m,height:.136,loop:!1,crossing:p},m,Math.round(t*1e3)+(e.road.osmWayId??82))}return{walkers:o,crossings:s}}function cc(e,t,n){let{points:r,length:i,loop:a,crossing:o,height:s}=e.track,c=n-e.fall>=3.35&&e.wait<=0;if(e.wait>0&&(e.wait-=t),o&&(e.d===0||e.d===i)&&o.busy&&(c=!1),c&&t>0){let n=e.d+e.speed*t;a?e.d=n%i:n<=0||n>=i?(e.d=n<=0?0:i,e.speed*=-1,e.wait=o?12+e.model*3:.5+e.model*.23):e.d=n,e.travel+=Math.abs(e.speed)*t}let l=0,u=r.length-1;for(;u-l>1;){let t=u+l>>1;r[t].d>e.d?u=t:l=t}let d=r[l],f=r[u],p=(e.d-d.d)/(f.d-d.d),m=Math.min(e.d,i-e.d);return o&&m>0&&(o.occupied=!0),{x:d.x+(f.x-d.x)*p,z:d.z+(f.z-d.z)*p,angle:Math.atan2(f.z-d.z,f.x-d.x),moving:c,height:o?s+.069*Math.max(0,Math.min(1,(1.3-m)*2)):s}}var $={private:1,public:2,electric:3,taxi:4,route:5,bus:6,express:7,windshield:8,hatch:9,pane:10,headlight:11,tail:12,grille:13,alloy:14,rear:15},lc=class extends Ce{tiles=[];panel(e,t,n,r,i,a=`white`){this.tiles.push(this.positions.length/3,i),this.quad(e,t,n,r,a)}badge(e,t,n,r,i,a,o=`white`,s=Math.sign(e)){let c=s*r/2;this.panel([e,t-i/2,n+c],[e,t-i/2,n-c],[e,t+i/2,n-c],[e,t+i/2,n+c],a,o)}geometry(){let e=super.geometry(),t=new Float32Array(this.positions.length/3*2);for(let n=0;n<t.length;n+=2){let r=n/2*3,i=.5+.5*Math.min(1,this.positions[r+1]/.86);if(i<1){let t=e.getAttribute(`color`);t.setXYZ(n/2,t.getX(n/2)*i,t.getY(n/2)*i,t.getZ(n/2)*i)}t[n]=.125,t[n+1]=.875}for(let e=0;e<this.tiles.length;e+=2){let n=this.tiles[e+1],r=(n%4+.5)/4,i=1-(Math.floor(n/4)+.5)/4,a=.117;t.set([r-a,i-a,r+a,i-a,r+a,i+a,r-a,i+a],this.tiles[e]*2)}return e.setAttribute(`uv`,new x(t,2)),e}};function uc(e){let t=(t,n,r,i,a)=>{e.fillStyle=a,e.fillRect(t,n,r,i)},n=(t,n,r,i=`white`)=>{e.font=`bold `+n+`px "Noto Sans Devanagari Variable","Noto Sans Devanagari",sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=i,e.fillText(t,128,r,216)},r=t=>{let n=e.createLinearGradient(0,0,0,128);return t.forEach((e,r)=>n.addColorStop(r/(t.length-1),e)),n};for(let i=0;i<16;i++){if(e.setTransform(1,0,0,1,i%4*256,Math.floor(i/4)*128),e.save(),e.beginPath(),e.rect(0,0,256,128),e.clip(),t(0,0,256,128,`white`),i>=$.private&&i<=$.electric&&(t(0,0,256,128,`#262a2b`),t(12,9,232,110,[``,`#b1241b`,`#11171b`,`#16774f`][i]),n([``,`बा २ च`,`बा ३ ज`,`बा १ ह`][i],42,43),n([``,`४८२३`,`७२८५`,`३६४१`][i],51,90)),i===$.taxi||i===$.route){let e=i===$.taxi;t(0,0,256,128,e?`#ffc83a`:`#161c1e`),n(e?`TAXI`:`रत्नपार्क`,83,70,e?`#161b1e`:`#ffcc52`)}if((i===$.bus||i===$.express)&&(t(0,0,256,128,i===$.bus?`#22844b`:`#237da0`),e.fillStyle=`#fffff4`,e.beginPath(),e.moveTo(4,108),e.bezierCurveTo(28,-55,85,124,243,64),e.lineTo(256,119),e.lineTo(0,119),e.fill(),e.strokeStyle=i===$.bus?`#89bb50`:`#f49836`,e.lineWidth=5,e.beginPath(),e.moveTo(5,90),e.bezierCurveTo(26,-44,95,126,251,53),e.stroke(),t(5,101,251,8,`#b2b7b0`)),i>=$.windshield&&i<=$.pane){t(0,0,256,128,r([`#687f89`,`#9eb7c6`,`#657d8e`,`#314252`,`#162126`,`#263136`]));for(let n of[59,179])e.fillStyle=`#151e268c`,e.beginPath(),e.roundRect(n-18,71,36,40,9),e.fill(),t(n-29,98,58,30,`#171c25ad`);for(let t of[24,56,196])e.fillStyle=`#b7cfda33`,e.beginPath(),e.moveTo(t,0),e.lineTo(t+20,0),e.lineTo(t-43,125),e.lineTo(t-63,125),e.fill();if(i===$.hatch)for(let e=30;e<104;e+=11)t(0,e,256,1,`#452e2159`);if(i!==$.pane)for(let t of i===$.hatch?[88]:[35,143])e.strokeStyle=`#15181c`,e.lineWidth=3,e.beginPath(),e.moveTo(t,123),e.lineTo(t+68,97),e.moveTo(t+16,104),e.lineTo(t+93,93),e.stroke();e.strokeStyle=`#141e24`,e.lineWidth=19,e.strokeRect(0,0,256,128)}if(i===$.headlight||i===$.tail){let n=i===$.tail;t(0,0,256,128,r(n?[`#5c0807`,`#ff4830`,`#be221b`,`#810d14`]:[`#415463`,`#eaece2`,`#fcf3db`,`#727f83`]));for(let t of[68,160])e.fillStyle=n?`#e33c21`:`#50555b`,e.beginPath(),e.arc(t,68,42,0,Math.PI*2),e.fill(),e.fillStyle=n?`#ff6951`:`#fffbdc`,e.beginPath(),e.arc(t,68,32,0,Math.PI*2),e.fill();t(215,20,34,84,`#fda837`),t(10,94,197,10,n?`#ffcb8a`:`white`)}if(i===$.grille){t(0,0,256,128,`#111516`);for(let e=10;e<121;e+=21)t(0,e,256,4,`#61686a`);t(101,50,54,31,`#c3c6c7`),t(106,55,44,21,`#2a373c`)}if(i===$.alloy){t(0,0,256,128,`#252930`),e.translate(128,64),e.scale(2,1);for(let t of[55,17])e.strokeStyle=`#ced0cd`,e.lineWidth=6,e.beginPath(),e.arc(0,0,t,0,Math.PI*2),e.stroke();for(let n=0;n<6;n++)e.rotate(Math.PI/3),t(-7,12,14,42,`#abb3bc`)}i===$.rear&&(t(0,0,256,128,`#166e40`),n(`नगर यातायात`,68,66)),e.restore()}}function dc(){let e=new Ve({vertexColors:!0,side:2});if(typeof document>`u`)return e;let t=document.createElement(`canvas`);t.width=1024,t.height=512;let n=t.getContext(`2d`);if(!n)return e;uc(n);let r=new je(t);r.colorSpace=Fe,e.map=r;let i=document.fonts;return i&&!i.check(`bold 42px "Noto Sans Devanagari Variable"`,`नगर`)&&i.load(`bold 42px "Noto Sans Devanagari Variable"`,`नगर`).then(()=>{uc(n),r.needsUpdate=!0}).catch(()=>{}),e}var fc=`#242328`,pc=`#b0b6b4`;function mc(e,t,n,r,i){let a=n+(Math.sign(n)||1)*i*.5,o=2*n-a,s=(e,n,i)=>{let a=(e+.5)*Math.PI*2/10;return[t+r*Math.cos(a)*n,r*(1+Math.sin(a)*n),i]};for(let t=0;t<10;t++){e.quad(s(t,1,a),s(t,1,o),s(t+1,1,o),s(t+1,1,a),fc);for(let r of n===0?[a,o]:[a])e.quad(s(t,1,r),s(t,.57,r),s(t+1,.57,r),s(t+1,1,r),fc)}if(n!==0){let t=a-Math.sign(n)*.014;for(let n=-1;n<5;n++)e.quad(s(n,.985,t),s(n,1.098,t),s(n+1,1.098,t),s(n+1,.985,t),`#29282a`)}let c=r*.587;for(let a of n===0?[-1,1]:[Math.sign(n)]){let o=n+a*(i*.5-.012);e.panel([t-c,r-c,o],[t+c,r-c,o],[t+c,r+c,o],[t-c,r+c,o],$.alloy)}}function hc(e,t,n,r){let i=([e,t,n,r])=>[[t,e,-r],[t,e,r],[n,e,r],[n,e,-r]],a=i(t),o=i(n);for(let t=0;t<4;t++){let n=(t+1)%4;e.quad(a[t],a[n],o[n],o[t],r)}e.quad(o[0],o[1],o[2],o[3],r)}function gc(e,t,n,r,i=!1,a=!1){let o=([e,t,n,r])=>[[t,e,-r+.15],[t,e,r-.15],[t+.15,e,r],[n-.15,e,r],[n,e,r-.15],[n,e,-r+.15],[n-.15,e,-r],[t+.15,e,-r]],s=o(t),c=o(n);for(let t=0;t<8;t++){let n=(t+1)%8;if(i&&t%2==0){let r=t===0?$.hatch:t===4?$.windshield:$.pane;e.panel(s[t],s[n],c[n],c[t],r)}else e.quad(s[t],s[n],c[n],c[t],r)}a&&(e.quad(c[0],c[1],c[2],c[7],r),e.quad(c[7],c[2],c[3],c[6],r),e.quad(c[6],c[3],c[4],c[5],r))}function _c(e,t=!1,n=!1,r=!1){let i=new lc,a=r?1.93:n?1.6:1.43,o=r?-2.1:-1.9,s=-o,c=r?1.01:.9,l=[a,r?-2:n?-1.68:-1.54,r?1.42:n?.59:.43,r?.79:.692],u=r?.856:.831,d=[.24,o+.09,s-.1,u-.045],f=[.44,o,s,u],p=[c-.12,o+.015,s-.025,u],m=[c,o+.06,s-(r?.065:.15),u-.03];gc(i,d,f,n||t?fc:e),gc(i,f,p,e),gc(i,p,m,e,!1,!0);let h=[c+.004,o+.075,r?1.955:1.105,u-.038];gc(i,h,l,e,!0),gc(i,l,[a+.074,l[1]+.065,l[2]-.07,l[3]-.042],e,!1,!0);let g=o-.01,_=r||t?$.public:$.private;if(i.box(0,.206,0,s*1.81,.13,u*1.76,fc),i.box(g,.39,0,.048,.105,1.39,fc),i.box(g-.009,c-.315,0,.052,.23,.52,`#3f4245`),i.badge(g-.039,c-.315,0,.47,.203,_),i.box(g,c-.172,0,.042,.037,.62,pc),i.box(g+.03,c-.104,0,.028,.07,.103,pc),i.box(g,.247,-.52,.085,.063,.089,pc),i.box(l[1]+.031,a+.021,0,.213,.047,l[3]*1.94,e),i.box(l[1]-.08,a+.02,0,.017,.037,.47,`#cd1919`),i.box(s-.004,.37,0,.07,.09,u*1.83,fc),i.badge(s+.008,c-.216,0,.8,.182,$.grille),i.badge(s+.037,.424,0,.438,.178,_),t){i.box(1.41,c+.013,0,.65,.022,1.301,`#26242a`),i.box(-.416,a+.154,0,.282,.158,.472,`#ffbd21`);for(let e of[-1,1])i.badge(-.416+e*.144,a+.154,0,.465,.15,$.taxi,`white`,e)}for(let t of[-1,1]){let d=t*(u+.005),f=[[h[1]+.14,l[1]+.14,.135],[-.4,-.43,.093],[h[2]-.245,l[2]-.229,.098]];r&&f.push([.74,.73,.12],[-1.18,-1.21,.06]);for(let[n,r,o]of f){let s=t*(h[3]+.006),u=t*(l[3]+.006);i.quad([n,c,s],[n+o,c,s],[r+o,a,u],[r,a,u],o>.095?e:fc)}n&&!r&&i.box(-.54,a+.105,t*.505,1.84,.065,.052,fc),i.box(r?1.75:.9,c+.097,d,.136,.13,.256,e),i.box(r?1.678:.829,c+.095,d+t*.03,.022,.093,.16,`#99acb4`);for(let e of r?[-1.17,.75]:[-.395,.765])i.quad([e,.403,d],[e+.012,.403,d],[e+.014,c-.119,d],[e,c-.119,d],`#49494a`),i.box(e+(r?.126:-.104),c-.179,d,.15,.035,.033,pc);i.quad([o+.13,.466,d],[s-.13,.466,d],[s-.13,.533,d],[o+.13,.533,d],r?`#258094`:`#3a3c3d`),i.box(s-.033,c-.193,t*.566,.081,.184,.338,`#c1bda8`),i.badge(s+.012,c-.193,t*.566,.345,.17,$.headlight),i.box(s+.012,.37,t*.591,.043,.075,.123,`#eadbb3`),i.box(g+.022,c-.221,t*.589,.084,.211,.317,`#951e24`),i.badge(g-.027,c-.222,t*.589,.312,.183,$.tail),i.box(o+.14,c-.212,t*(u-.033),.15,.189,.057,`#a31d21`);for(let e of[-1,1])mc(i,e*(r?1.34:1.212),t*(u-.05),n?.349:.318,.2)}return i.geometry()}function vc(e){let t=new lc,n=[2.78,-4.36,4.235,1.199],r=[1.46,-4.416,4.42,1.211];gc(t,[.3,-4.38,4.38,1.18],[.61,-4.421,4.431,1.215],fc),gc(t,[.61,-4.421,4.431,1.215],r,e),gc(t,r,n,fc,!0),gc(t,n,[2.96,-4.266,4.171,1.12],e,!1,!0),t.box(-.92,3.04,0,2.51,.194,1.51,`#d5d2c9`);for(let e=0;e<6;e++)t.box(-1.9+e*.19,3.14,0,.09,.025,1.25,`#737d83`);t.box(4.296,2.6,0,.052,.256,2.03,fc),t.badge(4.33,2.6,0,1.21,.246,$.route),t.badge(4.442,.934,0,1.61,.388,$.grille),t.badge(4.44,.602,0,.53,.217,$.public),t.badge(-4.44,.767,0,.53,.217,$.public),t.badge(-4.44,1.224,0,1.544,.308,$.rear),t.box(-4.422,.399,0,.075,.156,2.26,`#3f4446`);for(let n of[-1,1]){let r=n*1.222,i=e===`#22844b`?$.bus:$.express;t.panel([-4.26,.611,r],[4.26,.611,r],[4.26,1.46,r],[-4.26,1.46,r],i);for(let e=0;e<7;e++){let n=-4.201+e*1.18;t.panel([n,1.496,r],[n+1.103,1.496,r],[n+1.103,2.709,r],[n,2.709,r],$.pane)}t.box(0,2.456,r,8.449,.062,.041,fc),t.box(4.4,2.28,n*1.39,.14,.4,.17,fc),t.box(4.32,2.51,n*1.31,.31,.065,.27,fc),t.box(4.319,2.26,n*1.39,.03,.32,.123,`#99acbb`),t.badge(4.451,.802,n*.972,.307,.209,$.headlight),t.box(-4.424,.86,n*.958,.04,.482,.225,`#ac2018`),t.badge(-4.451,.942,n*.958,.217,.22,$.tail),t.box(-4.443,.777,n*.958,.024,.056,.209,`#ffb945`);for(let e of[-2.65,2.68])mc(t,e,n*1.114,.525,.29)}for(let e of[-1.478,3.578]){t.box(e,1.43,-1.246,.91,2.15,.042,fc);for(let n of[-1,1]){let r=e+.22*n;t.panel([r-.177,.69,-1.269],[r+.177,.69,-1.269],[r+.177,2.367,-1.269],[r-.177,2.367,-1.269],$.pane)}t.box(e,.392,-1.274,.916,.095,.095,pc)}return t.geometry()}function yc(){let e=new lc,t=`#f4efde`,n=`#22734e`;e.box(-.186,.838,0,2.63,.908,1.46,t),e.box(-.266,.338,0,2.381,.145,1.315,fc),e.box(-.18,1.061,0,2.66,.132,1.48,n),gc(e,[1.29,-1.502,1.135,.73],[2.011,-1.502,.727,.717],t,!0),e.box(-.373,2.073,0,2.33,.126,1.52,t),e.box(-1.529,1.17,0,.038,1.56,.807,fc),e.box(-1.55,.421,0,.229,.084,.768,`#686968`),e.badge(-1.556,.687,0,.415,.198,$.electric),e.badge(1.152,1.066,0,.401,.165,$.electric),e.box(1.161,.789,0,.11,.145,1.37,`#378359`),e.box(1.241,.687,0,.636,.074,.27,n),e.box(1.149,.537,0,.076,.395,.214,fc);for(let n of[-1,1]){e.box(1.211,.801,n*.514,.094,.194,.21,fc),e.badge(1.263,.808,n*.514,.179,.155,$.headlight),e.box(-1.507,.824,n*.566,.067,.17,.192,`#af251e`);for(let r of[-1.406,-.573,.239])e.box(r,1.647,n*.723,.118,.729,.044,t);e.quad([.891,1.29,n*.736],[.998,1.29,n*.736],[.594,2.011,n*.727],[.482,2.011,n*.727],t),e.box(.631,1.478,n*.778,.12,.116,.149,fc),e.box(-.627,.545,n*.704,1.668,.083,.088,`#707980`),mc(e,-.912,n*.687,.315,.175)}return mc(e,1.221,0,.326,.176),e.geometry()}function bc(e){let t=new lc;for(let e of[-.69,.69])mc(t,e,0,.315,.154);t.box(-.02,.52,0,1.05,.41,.37,`#424346`),t.box(-.34,.76,0,.91,.15,.38,fc),t.box(.23,.8,0,.41,.25,.42,`#aa3421`),t.box(.65,.68,0,.14,.61,.16,pc),t.box(.66,1,0,.2,.22,.26,`#fff2c3`),t.box(-.8,.76,0,.08,.1,.22,`#c83226`),t.badge(-.823,.755,0,.175,.087,$.tail),t.badge(-.844,.648,0,.253,.113,$.private),t.box(-.818,.645,0,.045,.132,.265,fc),t.box(-.359,.326,.211,.627,.116,.109,pc),t.box(.326,1.079,0,.105,.085,.664,fc),hc(t,[.82,-.33,.04,.2],[1.37,-.15,.2,.24],e);for(let n of[-1,1])t.box(.36,1.19,n*.307,.024,.21,.024,pc),t.box(.36,1.31,n*.324,.049,.076,.133,fc),t.box(.331,1.31,n*.324,.016,.058,.102,`#8b9caa`),t.box(0,.82,n*.22,.52,.19,.16,fc),t.box(-.14,.58,n*.22,.17,.44,.16,fc),t.box(-.081,.37,n*.239,.274,.109,.129,`#53443c`),t.box(.25,1.18,n*.246,.54,.15,.13,e);return t.drum(.11,1.36,0,.16,.205,.24,fc,8),t.drum(.11,1.6,0,.205,.096,.105,fc,8),t.box(.289,1.52,0,.06,.13,.26,`#6a7a84`),t.drum(.11,1.58,0,.212,.21,.034,`#d96235`,8),t.geometry()}function xc(){return[_c(`#f6f3e8`,!0),...[`#ac392e`,`#efeee9`,`#597897`,`#444e59`,`#c6ccce`].map((e,t)=>_c(e,!1,t===2||t===4,t===4)),vc(`#22844b`),vc(`#237da0`),bc(`#354d68`),bc(`#853e3b`),yc()]}function Sc(e,t,n){let r=e();return r<.1&&t>=14&&n===0?e()<.65?6:7:r<.45?e()<.5?8:9:r<.52?10:Math.floor(e()*6)}function Cc(e){let t=new Uint8Array(4096);for(let e=0;e<1024;++e){let n=(e%32+.5)/32*2-1,r=(Math.floor(e/32)+.5)/32*2-1,i=Math.max(0,1-n**4-r**4);t[4*e+3]=148*i**2}let n=new Je(t,32,32);n.magFilter=R,n.needsUpdate=!0;let r=new k({map:n,transparent:!0,depthWrite:!1});return new L(new pe(1,1).rotateX(-Math.PI/2),r,e)}function wc(e,t){let n=new Ce,r=`#2d2423`,i=[`#ab7250`,`#955837`,`#c98d61`,`#af6c48`][t];n.drum(0,t%2?.81:.61,0,.208,.182,t%2?.6:.8,e,7),n.drum(0,1.39,0,.078,.08,.14,i,6),n.drum(.025,1.47,0,.098,.132,.186,i,7),n.drum(.01,1.63,0,.144,.096,.09,r,7);for(let e of[-1,1])n.box(.134,1.578,e*.049,.021,.014,.03,r);return n.box(-.078,1.586,0,.099,.16,.196,r),t%2?(n.box(-.18,1.162,0,.172,.392,.28,`#4a3831`),n.box(-.265,1.093,0,.058,.161,.241,`#705546`)):(n.drum(0,1.338,0,.201,.151,.096,`#b2393c`,7),n.box(-.18,1.13,.045,.074,.416,.128,`#b2393c`)),n.geometry()}var Tc=180,Ec=240;function Dc(e,t,n,r=()=>0,i,a=!1,o=[],s){let c=new j,l=new Map(t.map(e=>[e.id,e])),u=new Ve({vertexColors:!0,side:2}),d=new ze,f=dc(),p=(a?xc():[]).map(e=>(e.computeBoundingBox(),new L(e,f,Ec))),m=[-1,1].map(e=>{let t=new Ce;return t.quad([-.27,0,0],[.25,0,0],[.29,.17,.59*e],[-.12,.14,.59*e],`#32303a`),t.quad([-.12,.14,.59*e],[.29,.17,.59*e],[-.29,0,1.08*e],[-.29,0,1.08*e],`#262732`),e<0&&(t.box(0,0,0,.61,.117,.143,`#333338`),t.box(.284,.046,0,.143,.135,.133,`#423e3b`),t.quad([-.22,0,-.055],[-.5,0,-.161],[-.5,0,.161],[-.22,0,.055],`#262732`)),new L(t.geometry(),u,9)});c.add(...p,...m);let{walkers:h,crossings:g}=sc(e,o,i,s,a),_=[`#b9364e`,`#354361`,`#efaf45`,`#487f74`].map((e,t)=>new L(wc(e,t),u,Tc)),v=Tc*_.length,y=new Ce,b=.403;y.drum(0,-.403-.026,0,.072,.087,.453,`#373746`,6);let x=new L(y.geometry(),u,v*4),S=new Ce;S.box(.046,-.003,0,.237,.105,.136,`#27252a`),S.box(.046,-.054,0,.24,.022,.142,`#c5bbac`);let C=new L(S.geometry(),u,v*2),w=new Ce;w.box(0,-.15,0,.12,.376,.126,`#3c3e48`),w.box(.029,-.41,0,.101,.191,.102,`#b67a52`),w.box(.087,-.555,0,.112,.133,.101,`#b67a52`);let T=new L(w.geometry(),u,v*2),E=Cc(v+p.length*Ec),D=[...p,..._,x,C,T,E];c.add(..._,x,C,T,E);for(let e of[...D,...m])e.frustumCulled=!1,e.instanceMatrix.setUsage(De);function O(e,t){d.scale.set(e,1,t),d.updateMatrix(),E.setMatrixAt(E.count++,d.matrix),d.scale.setScalar(1)}let k=[];for(let t of e){if(!p.length||t.road.id===n)continue;let e=g.filter(e=>e.path===t);for(let[n,r]of t.road.flowEdgeIds.entries()){let i=l.get(r);if(!a&&(!i?.travelTimeSeconds||i.closed||i.flowPcuPerHour<1))continue;let o=Pe((t.road.osmWayId??332)*17+n*8849),s=n===1,c=t.road.direction===`one-way`?t.laneCount:Math.max(1,Math.floor(t.laneCount/2));for(let n=0;n<c;n++){let r=(s?-1:1)*((n+.5)*t.width/t.laneCount-t.width/2),l=a?Math.round(t.length/(62+22*o())):Math.min(Math.floor(t.length/7),Math.max(1,Math.round(i.flowPcuPerHour*i.travelTimeSeconds/3600/c)));if(!l)continue;let u=t.length/l,d=Array.from({length:l},(e,r)=>{let i=Sc(o,t.width<6?10:u,n),a=p[i].geometry.boundingBox,s=Math.max(0,t.width/t.laneCount-(a.max.z-a.min.z));return{model:i,bias:(o()-.5)*s*(s>3?.42:.19),wait:0,hold:0,shift:(r+o()*.22)*u}});k.push({marks:e,s:t,cars:d,offset:r,reverse:s,speed:a?Math.min(t.width<5?3.5:12,t.road.speedKph/3.6)*(.68+o()*.26):t.length/i.travelTimeSeconds*(.92+n*.08),start:o()*t.length})}}}let A=k,M=new at,ee,te=0,N=0;function P(e,t,n,i=0){let o=Math.max(0,Math.min(.16,e-te));te=e,N+=i,M.clear();let s=0,c=0,[l,u]=t??[0,0];for(let e of D)e.count=0;for(let e of g){e.occupied=!1;let n=Math.hypot(e.x-l,e.z-u),r=ee&&o>0?(Math.hypot(e.x-ee[0],e.z-ee[1])-n)/o:0;e.busy=!!t&&n<Math.max(14,4+r*3)}ee=t;for(let{marks:t,s:n,cars:r,reverse:i,speed:a,start:o}of A)if(t.length)for(let s of r){let r=((e-s.wait)*a+o+s.shift)%n.length,c=p[s.model].geometry.boundingBox.max.x+1.5;for(let e of t){let t=(i?n.length-e.along:e.along)-r;t>=-c&&t<c+a*2.4&&(e.busy=!0)}}for(let n of h){let i=N-n.fall,a=cc(n,o,N),{model:s,speed:f}=n,p=_[s];if(p.count>=Tc||(a.x-l)**2+(a.z-u)**2>148**2)continue;let m=Math.hypot(a.x-l,a.z-u),h=st(i),g=(a.z-u)*Math.cos(a.angle)-(a.x-l)*Math.sin(a.angle),v=!a.moving&&n.track.crossing?Math.sin(e*2.1)*.59:t&&m<5&&i>3.5?Math.sign(g||1)*Math.min(.57,(5-m)*.2):0;n.glance+=(v-n.glance)*Math.min(1,o*3.5),t&&m<12&&(c++,i>3.5&&M.bodies.push({x:a.x,z:a.z,c:1,s:0,half:.29,width:.29,kind:`pedestrian`,hit:()=>{n.fall=N,n.fallYaw=Math.atan2(u-a.z,a.x-l)}}));let y=.46+.107*Math.abs(f),S=a.moving?n.travel/(2*y)%1:.25,w=Math.cos(S*Math.PI*2)*(1-h),E=r(a.x,a.z)+a.height,D=-a.angle+(f<0?Math.PI:0),k=D-n.heading;n.heading=Number.isFinite(k)?n.heading+Math.atan2(Math.sin(k),Math.cos(k))*Math.min(1,o*6):D;let A=n.heading,j=n.fallYaw-A,ee=A+Math.atan2(Math.sin(j),Math.cos(j))*h,te=Math.sin(ee),P=Math.cos(ee);d.position.set(a.x+P*h*.91,E+.015,a.z-te*h*.91),d.rotation.set(0,ee,0,`YXZ`),O(1.48+h*1.5,1.04);let F=-h*1.48,I=Math.sin(F),L=Math.cos(F),ne=.858-.063*w**2,R=.023*Math.sin(S*Math.PI*2)*(1-h);function z(e,t,n,r=0){let i=-I*t+h*.2+L*r;d.position.set(a.x+te*(e+R)+P*i,E+t*L+.177*h+I*r,a.z+P*(e+R)-te*i),d.rotation.set(0,ee,F+n,`YXZ`)}z(0,ne-.844,-.031*(1-h));let re=n.glance*Math.sign(f)*(1-h);d.rotation.y+=re*.63-w*.08,d.updateMatrix(),p.setMatrixAt(p.count++,d.matrix);for(let e of[-1,1]){let t=(S+(e<0?.5:0))%1,n=a.moving?Math.max(0,2*t-1):0,r=y*(t<.5?.5-2*t:n*n*(3-2*n)-.5),i=.065+.129*Math.sin(n*Math.PI)**2,o=a.moving?(1-h)*r:0,s=Math.acos(Math.min(1,Math.hypot(o,ne-i)/(2*b))),c=Math.atan2(o,ne-i)+h*e*.09,l=c+s,u=c-s,f=(.09+.045*h)*e;z(f,ne,l),d.updateMatrix(),x.setMatrixAt(x.count++,d.matrix);let p=ne-b*Math.cos(l),m=b*Math.sin(l);z(f,p,u,m),d.updateMatrix(),x.setMatrixAt(x.count++,d.matrix),z(f,p-b*Math.cos(u),-.26*Math.sin(n*Math.PI*2),m+b*Math.sin(u)),d.updateMatrix(),C.setMatrixAt(C.count++,d.matrix),z((.213+.12*h)*e,ne+.48,-w*e*.324+h*.42+Math.abs(re)*e*.45,.04),d.updateMatrix(),T.setMatrixAt(T.count++,d.matrix)}}for(let{marks:i,s:c,cars:f,offset:m,reverse:h,speed:g,start:_}of A)for(let v of f){v.hold>N&&(v.wait+=o);let f=((e-v.wait)*g+_+v.shift)%c.length,y=h?c.length-f:f,b=p[v.model];if(b.count>=Ec)continue;for(let e of i){let t=(e.along-y)*(h?-1:1);e.occupied&&t>0&&t<b.geometry.boundingBox.max.x+2.6+g*.15&&(v.hold=Math.max(N+.28,v.hold))}let x=c.at(y+1.6),S=c.at(y-1.6),C=Math.atan2(x.z-S.z,x.x-S.x),w=m+v.bias,T=(x.x+S.x)*.5,E=(x.z+S.z)*.5;if((T-l)**2+(E-u)**2>(a?185:370)**2)continue;if(t){let e=-(l-T)*Math.sin(C)+(u-E)*Math.cos(C),t=(l-T)*Math.cos(C)+(u-E)*Math.sin(C),n=b.geometry.boundingBox.max.z,r=Math.min(1,Math.max(0,(18-Math.abs(t))/12)),i=Math.max(0,n+.68-Math.abs(w-e));Math.abs(w-e)<n+.8&&t*(h?-1:1)>0&&Math.abs(t)<b.geometry.boundingBox.max.x+4&&(v.hold=Math.max(v.hold,N+.25));let a=w>e?1:-1,o=c.width/2-n-.15;w=Math.max(-o,Math.min(o,w+i*a*r*r*(3-2*r)))}let D=T-Math.sin(C)*w,k=E+Math.cos(C)*w;if(t&&Math.hypot(D-l,k-u)<14){s++;let e=b.geometry.boundingBox;M.bodies.push({x:D,z:k,c:Math.cos(C),s:Math.sin(C),half:e.max.x,width:e.max.z,kind:`vehicle`,hit:()=>{v.hold=N+3.5}})}if(t&&n){let e=b.geometry.boundingBox,t=(t,n)=>Math.abs((D-t)*Math.cos(C)+(k-n)*Math.sin(C))<e.max.x+.71&&Math.abs(-(D-t)*Math.sin(C)+(k-n)*Math.cos(C))<e.max.z+.47;if(e.max.y>1.8&&(t(...n)||t((n[0]+l)/2,(n[1]+u)/2)))continue}let A=-C+(h?Math.PI:0),j=Math.cos(A),ee=-Math.sin(A),te=Math.atan2(r(D+j,k+ee)-r(D-j,k-ee),2),P=Math.atan2(r(D+ee,k-j)-r(D-ee,k+j),2);d.position.set(D,r(D,k)+.115,k),d.rotation.set(P,A,te,`YXZ`),d.updateMatrix(),b.setMatrixAt(b.count++,d.matrix);let F=b.geometry.boundingBox;O((F.max.x-F.min.x)*1.4,(F.max.z-F.min.z)*1.55)}for(let e of D)e.count&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0);return m.forEach((t,n)=>{for(let i=0;i<t.count;i++){let a=e*(.112+i*.001)+i*.096+1.05,o=55+10*Math.sin(i*9.2);d.position.set(Math.cos(a)*o,r(0,0)+31+Math.sin(a*3+i)*3+i*.57,Math.sin(a)*o-28),d.rotation.set((n===0?-1:1)*(.17+Math.sin(e*12+i*4)*.51),-a-Math.PI/2,.12,`YXZ`),d.updateMatrix(),t.setMatrixAt(i,d.matrix)}t.instanceMatrix.needsUpdate=!0}),{nearbyCars:s,nearbyPeople:c}}return{group:c,contacts:M,update:P,dispose(){for(let e of[...D,...m])e.geometry.dispose(),e.dispose();E.material.map?.dispose(),E.material.dispose(),f.map?.dispose(),f.dispose(),u.dispose()}}}function Oc(e){let t=new Ce;for(let n of[6,e.length-6]){let{x:r,z:i,angle:a}=e.at(n),o=Math.round(e.width/.55);for(let r=0;r<o;r++){let i=e.at(n,(r-(o-1)/2)*.55);t.box(i.x,.91,i.z,.51,1.27,.56,r%2?`#ff4c21`:`#fff8e3`,a)}t.box(r,.27,i,.91,.33,e.width,`#c4361c`,a)}for(let n=0;n<e.length;n+=6){let r=e.at(n),i=e.at(Math.min(n+6,e.length));t.strip([r.x,r.z],[i.x,i.z],e.width-.4,.18,`#a5442e`)}return t.geometry()}function kc(e){return e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)}function Ac(e,t){let n=t(...e),r=[[[85.30685,27.70425],130,102,0],[[85.3153,27.7078],115,120,0],[[85.3619719,27.7214802],39,39,0],[[85.290391,27.7149311],28,28,0],[[85.3486653,27.7104646],24,24,0]].filter(([t])=>Math.hypot(...W(t,e))<1200);function i(r,i){return t(e[0]+r/98625,e[1]-i/110810)-n}for(let t of r)t[0]=W(t[0],e),t[3]=i(...t[0]);let a=new Float32Array(16641);for(let e=0;e<129;e++)for(let t=0;t<129;t++){let n=(e-64)*12,o=(t-64)*12,s=0;for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)s+=i(n+e*30,o+t*30)*(3-Math.abs(e))*(3-Math.abs(t));s/=81;for(let[[e,t],i,a,c]of r){let r=Math.hypot((n-e)/i,(o-t)/a);s=c+(s-c)*kc((r-1)*Math.min(i,a)/95)}a[e+t*129]=s}return{ground:(e,t)=>{let n=e/12+64,r=t/12+64,o=Math.floor(n),s=Math.floor(r);if(o<0||s<0||o>=128||s>=128)return i(e,t);let c=n-o,l=r-s,u=o+s*129,d=a[u]*(1-c)+a[u+1]*c,f=a[u+129]*(1-c)+a[u+129+1]*c,p=d*(1-l)+f*l,m=Math.max(Math.abs(e),Math.abs(t));return m<590?p:p+(i(e,t)-p)*kc((m-590)/160)},reference:n}}function jc(e,t){let n=e.getAttribute(`position`),r=n.array,i=e.userData.foundations??[],a=0;function o(e){for(;a<e;a+=3)r[a+1]+=t(r[a],r[a+2])}for(let e=0;e<i.length;e+=4){o(i[e]);let n=t(i[e+2],i[e+3]);for(;a<i[e+1];a+=3){let e=r[a+1];r[a+1]=e+(e<0?Math.min(n,t(r[a],r[a+2])):n)}}return o(r.length),n.needsUpdate=!0,e}var Mc=1083.5,Nc=1077.4,Pc=2050,Fc=[`#b98268`,`#e3cdb6`,`#dba598`,`#dfdbcf`,`#a0bcb8`,`#dec8ab`,`#af6a4d`,`#d7c6b5`,`#a8aebd`,`#b88877`].map(e=>new ye(e)),Ic=new WeakMap,Lc=8,Rc=()=>new Promise(e=>setTimeout(e,0));async function zc(e){let t=Ic.get(e);if(t)return t;let n=new Float32Array(e.length*Lc),r=0,i=performance.now(),a=Mc/e.extent,o=Nc/e.extent;for(let t=0;t<e.length;t++){t%256==0&&performance.now()-i>4&&(await Rc(),i=performance.now());let s=e.feature(t),c=s.properties;if(c.kind!==`building`)continue;let l=s.loadGeometry()[0];if(!l||l.length<4)continue;let u=0,d=0,f=0,p=0,m=0,h=0;for(let e=0;e<l.length;e++){let t=l[e],n=l[e+1];if(u+=t.x,d+=t.y,!n)break;f+=t.x*n.y-n.x*t.y;let r=(n.x-t.x)*a,i=(n.y-t.y)*o;r*r+i*i>p&&(m=r,h=i,p=r*r+i*i)}if(p===0||(u/=l.length,d/=l.length,u<0||d<0||u>=e.extent||d>=e.extent))continue;let g=Number(c.paint),_=Number(c.h);if(f=Math.abs(f)*a*o/2,f<12||!Number.isFinite(_)||_<2||!Fc[g])continue;let v=Math.sqrt(p);m/=v,h/=v;let y=1/0,b=-1/0,x=1/0,S=-1/0;for(let e of l){let t=e.x*a*m+e.y*o*h,n=-e.x*a*h+e.y*o*m;y=Math.min(y,t),b=Math.max(b,t),x=Math.min(x,n),S=Math.max(S,n)}let C=b-y,w=S-x;if(C<1||w<1)continue;let T=C*Math.sqrt(f/(C*w));n[r++]=((y+b)*m-(x+S)*h)/2,n[r++]=((y+b)*h+(x+S)*m)/2,n[r++]=m*T,n[r++]=h*T,n[r++]=w/C,n[r++]=_,n[r++]=g,n[r++]=f}let s=n.subarray(0,r);return Ic.set(e,s),s}function Bc(e,t,n,r,i,a){let o=(r[0]-85.32)*98625,s=(27.71-r[1])*110810;for(let c=0;c<e.length;c+=Lc){let l=t+e[c],u=n+e[c+1],d=e[c+2],f=e[c+3],p=e[c+4],m=e[c+5],h=e[c+6],g=e[c+7];if(Math.abs(l)<420+(Math.abs(d)+Math.abs(f*p))*.5&&Math.abs(u)<420+(Math.abs(f)+Math.abs(d*p))*.5)continue;let _=Math.sqrt(l*l+u*u);if(_>Pc-h*25||_<660&&Za(l,u,r))continue;let v=_<820?0:_<1340?1:2,y=(a?15:11)*(v+1),b=v*1e7+Math.floor((l+o)/y)*3e3+Math.floor((u+s)/y),x=g*m*m;(i.get(b)?.score??0)>=x||i.set(b,{x:l,z:u,dx:d,dz:f,depthRatio:p,height:m,paint:h,score:x})}}async function Vc(e,t,n=()=>!1){let r=(e[0]+180)/360*32768,i=(1-Math.asinh(Math.tan(e[1]*Math.PI/180))/Math.PI)*16384,a=[];for(let e=Math.max(24146,Math.floor(r-Pc/Mc));e<=Math.min(24154,r+Pc/Mc);e++)for(let t=Math.max(13753,Math.floor(i-Pc/Nc));t<=Math.min(13761,i+Pc/Nc);t++){let n=(e-r)*Mc,o=(t-i)*Nc;if(Math.hypot(Math.max(0,n,-n-Mc),Math.max(0,o,-o-Nc))>Pc)continue;let s=[13758,13759,13759,13760,13760][e-24148],c=t>=s?[`city`,`patan`]:[`city`];for(let r of c)a.push(lt(e,t,r).then(e=>({layer:e.layers.city,west:n,north:o})).catch(()=>void 0))}let o=typeof matchMedia<`u`&&matchMedia(`(pointer: coarse)`).matches,s=new Map,c=performance.now();for(let t of a){let r=await t;if(n())return;r?.layer&&(Bc(await zc(r.layer),r.west,r.north,e,s,o),performance.now()-c>6&&(await Rc(),c=performance.now()))}if(!s.size||n())return;let l=new Ce;l.box(0,0,0,1,1,1,`#ffffff`);let u=l.geometry(),d=u.getAttribute(`color`),f=u.getAttribute(`normal`),p=u.getAttribute(`position`);for(let e=0;e<d.count;e++)f.getY(e)>0?d.setXYZ(e,.76,.8,.87):p.getY(e)<0&&d.setXYZ(e,.32,.31,.3);let m=new L(u,new Ve({vertexColors:!0}),s.size+Math.ceil(s.size/4));m.boundingSphere=new _e,m.boundingSphere.radius=Pc*1.25,m.material.onBeforeCompile=e=>{let t=`varying vec4 facade; varying vec2 roofEdge;
`;e.vertexShader=t+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vec2 extent=vec2(length(instanceMatrix[0].xz),length(instanceMatrix[2].xz));
      float along=dot(position.xz*extent,abs(normal.zx));
      float style=fract(dot(extent,vec2(.432,.81)));
      float unit=2.3+style*1.15;
      facade=vec4(along/unit,(position.y-.5)*instanceMatrix[1].y/3.1,normal.y,style);
      roofEdge=position.xz;
    `),e.fragmentShader=t+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      vec2 t=abs(fract(facade.xy)-.5);
      float panes=1.-smoothstep(.19,.31,max(t.x,t.y));
      float sill=smoothstep(.39,.47,t.y);
      float wall=mix(.97-.65*panes-.17*sill,.78,smoothstep(.24,.56,fwidth(facade.y)));
      float parapet=smoothstep(.39,.47,max(abs(roofEdge.x),abs(roofEdge.y)));
      vec3 roof=mix(vec3(.76,.73,.70),vec3(.48,.66,.76),step(.83,facade.w));
      roof*=.78+.33*parapet;
      diffuseColor.rgb=mix(diffuseColor.rgb*wall,mix(roof,diffuseColor.rgb,.62),facade.z);
    `)};let h=new re,g=0,_=s.size;for(let{x:e,z:r,dx:i,dz:a,height:o,depthRatio:l,paint:d}of s.values()){if(g%512==0&&performance.now()-c>6&&(await Rc(),c=performance.now(),n())){u.dispose(),m.material.dispose(),m.dispose();return}let s=t(e,r);h.set(i,0,-a*l,e,0,o+4,0,s+(o-4)/2,a,0,i*l,r,0,0,0,1),m.setMatrixAt(g,h),m.setColorAt(g++,Fc[d]);let f=Math.sqrt(i*i+a*a);if(e*e+r*r<902500&&d%2==0&&o>=6&&f>6&&f*l>6&&_<m.instanceMatrix.count){let t=d%4?.19:-.19,n=Math.min(4,f*.45)/f,c=Math.min(3.4,f*l*.45)/f;h.set(i*n,0,-a*c,e+i*t-a*l*.18,0,2.55,0,s+o+1.24,a*n,0,i*c,r+a*t+i*l*.18,0,0,0,1),m.setMatrixAt(_,h),m.setColorAt(_++,Fc[d])}}return m.count=_,m}function Hc(){let e=new Uint8Array(65536),t=Pe(4203);for(let n=0;n<e.length;n++)e[n]=t()*256;let n=new Je(e,256,256,A);return n.wrapS=n.wrapT=me,n.magFilter=R,n.minFilter=p,n.generateMipmaps=!0,n.needsUpdate=!0,n}var Uc=`
uniform sampler2D grain;
float cloud(vec2 p){
  float n=texture2D(grain,p).r*.52;
  n+=texture2D(grain,p*2.11).r*.26;
  n+=texture2D(grain,p*4.32).r*.14;
  n+=texture2D(grain,p*8.15).r*.08;
  return n;
}
`,Wc=Uc+`
varying vec3 dir;
void main(){
  vec3 d=normalize(dir);
  float h=max(.0,d.y);
  vec3 haze=vec3(.93,.869,.752);
  vec3 blue=mix(vec3(.34,.635,.89),vec3(.036,.24,.54),smoothstep(.1,.8,h));
  vec3 sky=mix(haze,blue,1.-exp(-h*5.2));
  float sun=max(0.,dot(d,normalize(vec3(.72,.67,.46))));
  sky+=vec3(.76,.55,.26)*pow(sun,14.)+vec3(1.)*pow(sun,490.);
  vec2 p=d.xz/max(.056,h);
  float m=cloud(p*vec2(.006,.015)+.74);
  float w=cloud(p*.036+.39);
  float clouds=smoothstep(.50,.69,m*.75+w*.25)*smoothstep(.05,.25,h);
  sky=mix(sky,vec3(1.,.961,.911)*(.82+.31*w),clouds*.84);
  gl_FragColor=vec4(sky,1.);
}`,Gc=Uc+`
uniform sampler2D satellite,centre;
uniform float useCentre;
uniform float usePhoto;
varying vec3 world, slope;
varying vec2 coord;
varying float altitude;
void main() {
  vec3 n=normalize(slope);
  float d=length(world-cameraPosition);
  // The texture coordinate is geographic and stays fixed across district
  // changes. Tie the hillside detail and ridge shading to that coordinate.
  vec2 valley=(coord-.5)*vec2(59175.,57621.);
  float grainy=cloud(valley/11650.);
  float light=max(0.,dot(n,normalize(vec3(.72,.67,.46))));
  vec3 earth=mix(vec3(.056,.087,.058),vec3(.27,.21,.132),grainy);
  vec3 raw=texture2D(satellite,coord).rgb;
  vec2 centerUV=(coord*vec2(.60,.52)-vec2(.207,.173))/vec2(.16,.14);
  float coverage=smoothstep(.0,.07,min(.5-abs(centerUV.x-.5),.5-abs(centerUV.y-.5)))*useCentre;
  raw=mix(raw,texture2D(centre,centerUV).rgb,coverage);
  vec3 photo=pow(raw,vec3(2.0))*vec3(1.67,1.85,1.55);
  float speckle=texture2D(grain,valley/530.).r;
  photo*=.81+.38*speckle;
  vec2 edge=min(coord,1.-coord);
  float blend=smoothstep(.0,.11,min(edge.x,edge.y))*max(usePhoto,coverage);
  earth=mix(earth,photo,blend);
  float urban=smoothstep(.28,.48,raw.r)*(1.-smoothstep(.038,.105,raw.g-raw.r));
  // Indicate the finer grain of built-up slopes beyond the physical roofs.
  // Never scatter a repeating grid across the forests or terraces.
  vec2 blocks=mat2(.966,.259,-.259,.966)*valley/19.;
  float lots=texture2D(grain,blocks/256.).r;
  float roof=smoothstep(.22,.78,lots)*smoothstep(1100.,2600.,d);
  earth+=mix(vec3(.038,.037,.036),vec3(.205,.174,.152),roof)*urban*blend;
  float wood=smoothstep(.009,.07,raw.g-raw.r)*smoothstep(.006,.063,raw.g-raw.b)*blend;
  earth=mix(earth,earth*vec3(.78,.86,.82)+vec3(.025,.048,.029)*grainy,wood);
  earth+=vec3(.083,.069,.048)*(1.-smoothstep(420.,2000.,d));
  // In the valley, cut bands of skylight into receding folds.
  float shade=smoothstep(.39,.81,light);
  earth*=mix(vec3(.38,.46,.55),vec3(1.21,1.15,1.05),shade);
  // Fine strata and shaded gullies break up the smoothed radar samples.
  vec2 ridge=vec2(valley.x+valley.y*.37,altitude)*.00017;
  float fleck=cloud(ridge);
  float rock=smoothstep(3000.,4300.,altitude);
  float snow=smoothstep(4290.,5620.,altitude+1980.*(grainy-.5)+1200.*(n.y-.7)+3700.*(fleck-.5));
  snow*=smoothstep(.22,.68,fleck+.28*light+.28*(n.y-.67));
  vec3 ice=mix(vec3(.12,.145,.185),vec3(1.13,1.13,1.19),snow);
  ice*=(vec3(.17,.26,.41)+light*vec3(1.2,1.08,.9))*(.52+.89*fleck);
  earth=mix(earth,ice,rock);
  // A warmer layer of trapped haze sits below the forested ridgelines.
  float basin=1.-smoothstep(1390.,2160.,altitude);
  float mist=1.-exp(-d*(1.+basin*.83)/22500.);
  vec3 air=mix(vec3(.435,.555,.70),vec3(.66,.69,.72),basin);
  air=mix(air,vec3(.52,.65,.8),smoothstep(11000.,45000.,d));
  float thin=1.-.76*smoothstep(2900.,5700.,altitude);
  vec3 color=mix(earth,air,mist*thin);
  color=mix(color,vec3(.94,.86,.75),.26*smoothstep(19000.,85000.,d)*thin);
  gl_FragColor=vec4(color,1.);
}`;function Kc(e,t,n){let r=matchMedia(`(pointer: coarse)`).matches,i=r?480:640,a=r?148:174,o=i*a,s=new Float32Array(o*3),c=new Float32Array(o*2),l=new Float32Array(o),u=new Uint32Array(6*i*(a-1));for(let r=0;r<a;r++){let o=290*420**(r/(a-1));for(let a=0;a<i;a++){let d=a*Math.PI*2/i,f=o*Math.sin(d),p=o*Math.cos(d),m=r*i+a,h=t(f,p),g=1+.18*Math.min(1,Math.max(0,(o-2250)/6200))+1.02*Math.min(1,Math.max(0,(o-22e3)/45e3));if(s.set([f,h*g-1.45,p],m*3),c.set([(e[0]+f/98625-85.035)/.6,(e[1]-p/110810-27.46)/.52],m*2),l[m]=n+h,r){let e=r*i+(a+1)%i;u.set([m-i,m,e,e,e-i,m-i],(m-i)*6)}}}let d=new ge;return d.setAttribute(`position`,new G(s,3)),d.setAttribute(`uv`,new G(c,2)),d.setAttribute(`heightM`,new G(l,1)),d.setIndex(new G(u,1)),d.computeVertexNormals(),d}function qc(e,t,n,r){let i=new de,a=new Ae,o=i.fog=new D(`#b8c6d4`,52e-5),s=new T(n.color,n.intensity*.83);s.position.copy(n.position);let c=new H(new Le(15e4,32,20),new ke({uniforms:{grain:{value:t}},side:1,depthWrite:!1,vertexShader:`varying vec3 dir;
    void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Wc}));c.renderOrder=-1,i.add(c,s,r.clone());let l={value:0},u=0,d=!1,f=new Se().load(`./terrain/valley-s2.webp`,()=>{l.value=1,d||e()});f.anisotropy=4;let p={value:0},m=new Se().load(`./terrain/centre-s2.webp`,()=>{p.value=1,d||e()});m.anisotropy=4;let h=new H(new ge,new ke({uniforms:{grain:{value:t},satellite:{value:f},usePhoto:l,centre:{value:m},useCentre:p},side:2,vertexShader:`varying vec3 world, slope;
    varying vec2 coord;
    varying float altitude;
    attribute float heightM;
    void main(){
      coord=uv;world=position;slope=normal;altitude=heightM;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:Gc}));i.add(h);let g,_;function v(e){e&&(i.remove(e),e.geometry.dispose(),e.material.dispose(),e.dispose())}function y(t,n,r){if(h.geometry.dispose(),h.geometry=Kc(t,n,r),g&&_){let[e,n]=W(_.origin,t);Math.hypot(e,n)<275?g.position.set(e,_.reference-r,n):(v(g),g=void 0)}let a=++u,o=()=>d||u!==a;Vc(t,n,o).then(n=>{if(o())return v(n);v(g),g=n,n&&(_={origin:t,reference:r},i.add(n)),e()}).catch(()=>{})}return{focus:y,render(e,t){a.copy(t),o.density=69e-5/(1+Math.max(0,t.position.y)/420),a.near=Math.max(t.near,2),a.far=165e3,a.updateProjectionMatrix(),c.position.copy(a.position),e.render(i,a),t.far<165e3&&e.clearDepth()},dispose(){d=!0,v(g),f.dispose(),m.dispose();for(let e of[h,c])e.geometry.dispose(),e.material.dispose()}}}function Jc(e){let t=new Ve({side:2,vertexColors:!0,map:Fi(),alphaTest:.36}),n=new K;return t.userData.origin=n,t.onBeforeCompile=t=>{t.uniforms.worldOrigin={value:n},t.uniforms.grain={value:e},t.vertexShader=`uniform vec3 worldOrigin; varying vec3 surface;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
surface=position+worldOrigin;`),t.fragmentShader=`uniform sampler2D grain; varying vec3 surface;
`+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      vec2 p=surface.xz+surface.y*vec2(.76,.59);
      float broad=texture2D(grain,p*.0034).r;
      float fine=texture2D(grain,p*.079).r;
      float grit=texture2D(grain,p*.221).r;
      // Mottled road repairs and subtle variations in plaster.
      float worn=smoothstep(.25,.75,broad*.68+fine*.32);
      diffuseColor.rgb*=.685+.21*worn+.20*fine+.22*grit;
      diffuseColor.rgb+=vec3(.025,.021,.017)*(1.-worn)*diffuseColor.rgb;
    `).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
      if (vMapUv.y==0. && vMapUv.x>0. && vMapUv.x<.001) gl_FragColor.a=.08+.12*fine;
    `)},t}function Yc(e){return new ke({uniforms:{picture:{value:e.texture},depthMap:{value:e.depthTexture},up:{value:new K},project:{value:new E},planes:{value:new E}},vertexShader:`varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 coord;
    uniform sampler2D picture,depthMap;
    uniform vec2 planes,project;
    uniform vec3 up;
    float linearZ(float depth){
      return planes.x*planes.y/(planes.y-depth*(planes.y-planes.x));
    }
    // The opaque city is already rendered. Trace short reflected rays in its
    // depth buffer only for puddles. Off-screen rays fade into the sky.
    vec3 wet(vec3 bed,float z,float noise){
      vec3 ray=vec3((coord*2.-1.)/project,-1.);
      float ripple=(noise-.14)*.13;
      vec3 eye=normalize(ray);
      vec3 bounce=reflect(eye,normalize(up+vec3(ripple,0.,-ripple)));
      float incidence=clamp(-dot(eye,up),0.,1.);
      vec3 reflection=vec3(.43,.58,.74);
      if (incidence<.86) {
        float travel=.35;
        for(int i=0;i<13;i++){
          vec3 p=ray*z+bounce*travel;
          if(p.z>-.2)break;
          vec2 point=.5-.5*project*p.xy/p.z;
          if(any(lessThan(point,vec2(0.)))||any(greaterThan(point,vec2(1.))))break;
          float sceneZ=linearZ(texture2D(depthMap,point).r);
          if(sceneZ < -p.z && sceneZ > -p.z-travel*.42){
            reflection=texture2D(picture,point).rgb;
            break;
          }
          travel*=1.47;
        }
      }
      return mix(bed*.77,reflection,.065+.52*pow(1.-incidence,2.1));
    }
    float dip(vec2 p,float z,float scale){
      float a=z-linearZ(texture2D(depthMap,coord+p).x);
      float b=z-linearZ(texture2D(depthMap,coord-p).x);
      return smoothstep(.18,2.8,(a+b)/scale)*
        (1.-smoothstep(4.,22.,max(abs(a),abs(b))/scale));
    }
    void main(){
      float depth=texture2D(depthMap,coord).x;
      gl_FragDepth=depth;
      vec4 pixel=texture2D(picture,coord);
      vec3 light=pixel.rgb;
      if(depth<1. && linearZ(depth)<650.){
        float z=linearZ(depth);
        if(pixel.a>.06 && pixel.a<.22 && z<100.) light=wet(light,z,pixel.a);
        vec2 sz=vec2(textureSize(depthMap,0));
        float radius=clamp(1.1*sz.y/z,2.,16.);
        vec2 delta=radius/sz;
        float scale=radius*z/sz.y;
        float contact=dip(vec2(delta.x,0.),z,scale)+dip(vec2(0.,delta.y),z,scale)
          +dip(delta*.38,z,scale*.54)+dip(delta*vec2(-.38,.38),z,scale*.54);
        light*=1.-min(contact*.139,.49);
        // A small warm bounce on sunlit surfaces and cooler shadow color.
        float sun=smoothstep(.035,.45,dot(light,vec3(.25,.66,.09)));
        light*=mix(vec3(.99,1.015,1.054),vec3(1.063,1.02,.976),sun);
      }
      vec2 q=coord-.5;
      light*=1.03-.32*dot(q,q);
      gl_FragColor=vec4(light,1.);
      #include <colorspace_fragment>
    }`})}function Xc(e,t,n,r,a){let o=a?.ride,c=gs(),l,u=0,d,f=0,p=!1;function m(e,t,n){let r=Math.abs(c.speed);if(!o||d||f>0||r<.45)return;let i=rt(e,r).hard;f=i?4.25:.5,i&&(n?.(),d={age:0,speed:r,kind:e,side:t<0?-1:1},o.recovering=!0,oe=te=0,y=W=0),o.impact(e,r),o.trafficStop&&d&&(l=Wo((e,t)=>h.blocked(e,t)||!!j?.blocked(e,t),d.side),A.add(l.group),Y=1,v=y=W=0)}let h=vs([]),g=o?bs():void 0,_=[0,0],v=0,y=0,b=4.8,x=0,C=0,w=0,E=matchMedia(`(prefers-reduced-motion: reduce)`).matches,O=new xi({canvas:e,antialias:!0,alpha:!1,powerPreference:o?`high-performance`:`low-power`});O.shadowMap.enabled=!0,O.shadowMap.type=1,O.shadowMap.autoUpdate=!0,O.autoClear=!1;let k=new de,A=new de,j=o?ns(k):void 0,M=a?ds(a.id,a.stop):void 0;M&&A.add(M.group),g&&A.add(g.mesh);let ee=[],te=0,N=0;function P(){if(o){let e=o.goal??(p?o.handoff?.site.curb:void 0);return e?[e[0]-_[0],e[1]-_[1]]:[B,V]}if(!a)return ce;let{target:e,yaw:t,distance:n}=a.stop,r=a.id===0&&!a.picked?n-15:0;return[ce[0]+e[0]+r*Math.sin(t),ce[1]+e[1]+r*Math.cos(t)]}let F=new Ae(58,1,1,1400),I=new Ae(70,1,.12,900),L=F,ne,R=()=>0,z=ct().catch(()=>()=>1310),re=zs().catch(()=>()=>Rs),ie=matchMedia(`(pointer: coarse)`).matches,B=0,V=0,ae=!1,U=0,oe=0,W=0,se=[0,0],ce=[0,0],le=!1,ue=0,fe=new i(`#e1ebff`,`#e4c5a3`,1.45),G=new T(`#ffedcf`,3.03);G.position.set(200,186,128),G.castShadow=!0,G.shadow.autoUpdate=!1,G.shadow.mapSize.setScalar(ie?1536:2048),Object.assign(G.shadow.camera,{left:-195,right:195,top:195,bottom:-195,near:2,far:600}),G.shadow.camera.updateProjectionMatrix(),G.shadow.normalBias=.125,G.shadow.bias=-19e-5,G.shadow.radius=2,k.add(G,fe);let me=new T(G.color,G.intensity*.88);me.position.copy(G.position),A.add(fe.clone(),me);let he=k.fog=A.fog=new D(`#c0d2e0`,66e-5),ge=Hc(),_e=Jc(ge),ve=o?Ss(_e):void 0,ye=new Ve({vertexColors:!0,side:2}),be=qc(()=>{Re=!0,et()},ge,G,fe),xe=new S(1,1,{samples:ie||a?0:2,depthTexture:new s(1,1)}),Se=new de,Ce=new H(new pe(2,2),Yc(xe));Ce.frustumCulled=!1,Se.add(Ce);let we,Te,Ee,De=[],Oe=[],ke=1/0,je=1/0,Me=0,Ne={edges:[],paused:!0},q,Pe=0,Fe=!1,Ie=0,Le=0,J=0,Re=!0,Y=1,X=-.63,ze=.83,Be=0,He=0;function Ue(){B=ce[0],V=ce[1],W=0,U=oe=0,Y=1;let e=q?.name===`Durbar Marg`;ze=ne?.pitch??(e?.215:.6);let t=De.find(e=>e.road.id===q?.id)?.at((q?.lengthMeters??0)/2).angle??0;if(X=ne?.yaw??(e?-.105:Math.PI/2-t-.34),o)ae=!0,L=I,We(o.position??{x:_[0],z:_[1],yaw:X});else if(a){ae=!0,L=I;let{target:e,yaw:t,distance:n}=a.stop;B+=e[0]+n*Math.sin(t),V+=e[1]+n*Math.cos(t),X=t,N=X,a.id===2&&(W=.28)}else if(ae){if(ne&&ne.slug!==`valley`){let e=ne.slug===`boudhanath`?46:ne.slug===`swayambhunath`?22:34;B+=e*Math.sin(X),V+=e*Math.cos(X),W=Math.min(.7,ne.height/e)}else X=-Math.PI/2-t}Re=!0,et()}function We(e){o&&(d=void 0,o.recovering=!1,p=!1,f=.35,v=U=oe=te=y=W=C=0,x=N=X=e.yaw,Object.assign(c,gs(X)),B=e.x-_[0],V=e.z-_[1],b=4.8/Y,J=0,Re=!0,et())}function Ge(e,t){if(!f&&o){let n=B+e,r=V+t,i=Ee?.contacts.probe(n,r,c.yaw,Math.sign(c.speed));if(i)return m(i.kind,(B-i.x)*Math.cos(X)-(V-i.z)*Math.sin(X),i.hit),!1;if(o.handoff){let[i,a]=P();if(Math.hypot(n-i,r-a)<1.04&&(i-B)*e+(a-V)*t>0)return m(`pedestrian`,1,()=>{p=!0}),!1}}let n=(e,t)=>{let n=e+_[0],r=t+_[1];return n<-4231.012499998899||n>5315.887500001276||r<-4532.129000000067||r>4753.748999999944||j?.blocked(e,t)&&!j.blocked(B,V)?!1:!h.blocked(e,t)||h.blocked(B,V)};if(n(B+e,V+t))B+=e,V+=t;else if(Math.abs(e)>Math.abs(t)*.45&&n(B+e,V))B+=e;else if(Math.abs(t)>Math.abs(e)*.45&&n(B,V+t))V+=t;else return m(`obstacle`,c.steering),!1;return!0}function Ke(e,t){if(!o)return;let n=Math.abs(c.speed),r=Be<He,i=d?st(d.age):0,a=l?6.8:(4.7+i*1.2+(E?0:n*.027))/Y,s=x+y+v+(o.lookBack?Math.PI:0);if(l){let e=l.group.position,t=ms(Math.atan2(B-e.x,V-e.z)-x);s=x+t*Math.min(1,u*1.7)*.88}let f=l?0:6.5*Math.max(0,1/Y-1/.39),p=Math.min(1,Math.max(0,(f-9)/33)),m=h.cameraRange(B,V,s,Math.min(a,15)),g=m+(a-m)*p*p*(3-2*p);b=Math.min(g,b+(g-b)*(1-Math.exp(-t*6.5)));let S=B+b*Math.sin(s),C=V+b*Math.cos(s),w=Math.max(0,b-5),T=i*.75+Math.max(2.62,2.91+w*.53+(R(S,C)-e)*.72),D=e+f+T+Math.max(0,2.6-b)*.59;I.near=.12+Math.min(2,f*.03),I.fov=(r?71:61)-10*p+(E?0:n*.22),I.position.set(S,D,C),I.lookAt(B,e+1.99-i*1.36+W*(1.25+b*.24)+w*.052,V),o.report({x:B+_[0],z:V+_[1],yaw:N},c.speed*3.6)}function qe(e){ae=e,L=ae?I:F,Ue()}function Je(e,t,n=0){te=n,U=e,oe=t,et()}function Ye(e,t){let n=B+e*Math.cos(X)+t*Math.sin(X),r=V+t*Math.cos(X)-e*Math.sin(X),i=(e,t,n,r)=>Math.min(Math.max(n,r),Math.max(Math.min(t,r),e));if(a){let[e,t]=P(),i=Math.hypot(n-e,r-t);if(i<(a.id===0?3.5:2.4)&&i<Math.hypot(B-e,V-t)){U=oe=0;return}}a&&ee.some(e=>Ji([n,r],e)&&!Ji([B,V],e))||(B=i(n,(85.2771-se[0])*98625,(85.3739-se[0])*98625,B),V=i(r,(se[1]-27.7509)*110810,(se[1]-27.6671)*110810,V),Re=!0),et()}function Xe(){if(Be=e.clientWidth,He=e.clientHeight,!Be||!He)return;let t=Math.min(2,devicePixelRatio,Math.sqrt((a?ie?64e4:11e5:ie?13e5:2073600)/(Be*He)));O.setPixelRatio(t),O.setSize(Be,He,!1),xe.setSize(Math.floor(Be*t),Math.floor(He*t)),Re=!0,et()}let Ze=new ResizeObserver(Xe);Ze.observe(e);function Qe(){return(ne?.distance??112)/Y}function $e(e){if(Ie=0,Fe||!Be||!He||!we||document.hidden)return;let n=o?o.paused:Ne.paused;if(!Re&&!n&&e-J<(o&&(U||oe||c.speed)?15:32)){et();return}let r=o?J&&!n?Math.min(.14,(e-J)/1e3):0:Math.min(.2,(e-J)/1e3);!n&&!Ne.paused&&J&&(Le+=Math.min(.15,r));let i=a?.id===0,s=i?12:a?3.8:5;if(o){if(!n){let t=c.speed||c.steering||Math.abs(c.lean)>.001;if(f=Math.max(0,f-r),d){if(Re=!0,l){let t=u;u+=J?Math.min(.6,(e-J)/1e3):0,d.age=Math.min(1.8,u),t<1.3&&u>=1.3&&o.officerArrived()}else d.age+=r;!l&&d.age>=3.3&&(d=void 0,o.recovering=!1,p=!1)}else _s(c,r,U,-oe,o.brake,Ge);if(X=N=c.yaw,te&&(y=ms(y-te*r*2.3),w=.35),w=Math.max(0,w-r),!dt.size&&w<=0&&(Math.abs(c.speed)>1||U)&&!te){let e=E?0:Math.exp(-r*4.8);y*=e,W*=e}let n=ms(X-x);x=ms(x+n*(E?1:1-Math.exp(-r*12))),Math.abs(n)<.001&&(x=X);let i=0;if(o.handoff&&!d&&!o.lookBack&&!oe&&!U&&!dt.size&&Math.abs(y)<.02&&!w){let[e,t]=P(),{curb:n,road:r,depth:a}=o.handoff.site,s=n[0]-r[0],l=n[1]-r[1],u=Be<He?a*.4/Math.hypot(s,l):0,d=ms(Math.atan2(B-e-s*u,V-t-l*u)-x),f=Math.min(1,Math.max(0,(17-Math.hypot(B-e,V-t))/8)),p=Math.min(1,Math.max(0,(8-Math.abs(c.speed))/6));Math.abs(d)<2.65&&(i=d*f*p*(Be<He?1:.69))}Math.abs(i-v)>.001&&(v+=(i-v)*(E?1:1-Math.exp(-r*6)),Re=!0),C!==Number(!!o.lookBack)&&(Re=!0,C=Number(!!o.lookBack)),(t||U||oe||te||Math.abs(n)>1e-4||o.brake)&&(Re=!0)}}else if(ae&&(U||oe||te)){X-=(te+(i?U:0))*r*1.85;let e=i?0:U,t=r*s/Math.max(1,Math.hypot(e,oe));N=X+(i?0:Math.atan2(-e,-oe)),!e&&!oe&&(N=X),Ye(e*t,oe*t)}if(J=o?.paused?0:e,Re){if(!le&&e>=ue&&q&&Math.hypot(B,V)>(o?145:a?195:135)&&(ae||dt.size===0||Math.hypot(B,V)>310)){let e=[se[0]+B/98625,se[1]-V/110810];e[0]>85.277&&e[0]<85.374&&e[1]>27.667&&e[1]<27.751&&it(q,e,ne).catch(()=>{le=!1,ue=performance.now()+3e3,Fe||(Re=!0,et())})}let n=R(B,V);if(L.aspect=Be/He,o)l?.update(B,V,N,R,u),Ke(n,r),j?.update(B,V,_,R,o.handoff),g?.update(o.route,o.goal,_,R);else if(a){let e=i?5:3.65;I.fov=Be<He?76:65,I.position.set(B+e*Math.sin(X),n+2.65,V+e*Math.cos(X)),I.lookAt(B,n+1.72+W*2,V);let[t,r]=P();a.report({x:B-ce[0],z:V-ce[1],yaw:X},Math.hypot(B-t,V-r),Math.atan2(B-t,V-r)-X)}else if(L===I)I.position.set(B,n+1.85,V),I.lookAt(B-Math.sin(X),n+1.85+W,V-Math.cos(X));else{let e=Qe()*Math.cos(ze);F.fov=Be<He?64:Math.max(46,Math.min(58,105/F.aspect)),F.near=Math.max(.45,Qe()*.006),F.far=Qe()>360?165e3:Qe()+1080;let t=n+(ne?.height??4);F.position.set(B+e*Math.sin(X),t+Qe()*Math.sin(ze),V+e*Math.cos(X)),F.lookAt(B,t,V)}he.density=L===I?.00112:58e-5/(1+Math.max(0,L.position.y)/340),L.updateProjectionMatrix(),Ce.material.uniforms.planes.value.set(L.near,L.far),O.setRenderTarget(xe),O.clear(),be.render(O,L),O.render(k,L),Ce.material.uniforms.up.value.set(0,1,0).transformDirection(L.matrixWorldInverse);let s=L.projectionMatrix.elements;Ce.material.uniforms.project.value.set(s[0],s[5]),O.setRenderTarget(null);let c=at();t.style.left=(1+c.x)*50+`%`,t.style.top=(1-c.y)*50+`%`,t.hidden=!!o&&!o.goal||!a&&(ae||!!ne)||Math.abs(c.z)>1||Math.abs(c.x)>.9||Math.abs(c.y)>.85,Re=!1}M?.update(B,V,N,...P(),R,r,o?c.speed:Math.hypot(U,oe)*s,Le,a?.picked??!1,o?{spill:d,struckGoal:p,lean:c.lean,steering:c.steering,variant:o.handoff?.variant,brake:c.braking,hasGoal:!!o.handoff&&(!l||p)}:void 0);let m=Ee?.update(Le,o?[B,V]:void 0,o?[I.position.x,I.position.z]:void 0,r);if(o&&m&&!n){if(Math.hypot(B-ke,V-je)>3){ke=B,je=V;let e=25;for(let t of De)if(!(t.width<5))for(let{a:n,b:r}of t.segments)e=Math.min(e,Ui([B,V],n,r)-t.width/2);Me=Math.max(0,(e-3)/22)}o.ambience(m.nearbyCars,m.nearbyPeople,Me)}O.clear(),O.render(Se,L),O.render(A,L),l&&u>=4&&!n?o?.finishStop():n||et()}function et(){!Ie&&!Fe&&(Ie=requestAnimationFrame($e))}function tt(){Ee&&=(A.remove(Ee.group),Ee.dispose(),void 0),Te&&=(A.remove(Te),Te.geometry.dispose(),void 0)}function nt(e,t=!1){if(t||Ne.edges!==e.edges||Ne.closed!==e.closed){tt(),Ee=Dc(De,e.edges,e.closed,R,se,!!o,Oe,o?h.footBlocked:void 0),A.add(Ee.group);let t=De.find(t=>t.road.id===e.closed);t&&(Te=new H(jc(Oc(t),R),ye),A.add(Te))}Ne=e,et()}async function it(e,t,r){clearTimeout(Z),Z=void 0;let i=++Pe;le=!0;let s=o?.position?[85.32+o.position.x/98625,27.71-o.position.z/110810]:r?.location??ws(e),c=t??s,[l,u,d]=await Promise.all([ut(c),z,re]);if(Fe||i!==Pe)return;let f=Ac(c,u),p=nc(n,c);pa(l.features,p);let m=d(c);l.features.push(...to(l.details,l.features,p,c,o?ot:[]));let g=await ve?.build(l.features,c,p,f.ground,m);if(Fe||i!==Pe){g?.forEach(e=>e.geometry.dispose());return}let v=g??rs(jc(ac(l.features,c,p,m,o?ot:[]),f.ground),_e,!!a);if(le=!1,ne=r,R=f.ground,be.focus(c,R,f.reference),t&&(B-=(c[0]-se[0])*98625,V-=(se[1]-c[1])*110810),se=c,_=[(se[0]-85.32)*98625,(27.71-se[1])*110810],_e.userData.origin.set(_[0],f.reference,_[1]),ce=[(s[0]-se[0])*98625,(se[1]-s[1])*110810],we){k.remove(...we);for(let e of we)e.geometry.dispose()}return q=e,De=p,Oe=l.features,ke=1/0,o?h=ys(l.features,De,se):a&&(ee=l.features.filter(e=>e.kind===`building`&&e.ring.some(e=>Math.hypot(...e)<210)).map(e=>e.ring)),we=v,k.add(...we),G.shadow.needsUpdate=!0,nt(Ne,!0),t||(Ue(),!o&&a?.position&&(B=a.position.x,V=a.position.z,X=N=a.position.yaw)),Be&&He||Xe(),Re=!0,cancelAnimationFrame(Ie),$e(performance.now()),l.partial?`partial`:`ready`}function at(){let[e,t]=P();return new K(e,R(e,t)+(a?2.36:0),t).project(L)}function lt(e,t){let n=([e,t])=>{let n=new K(e,R(e,t)+.1,t).project(L);return Math.abs(n.z)>1?[NaN,NaN]:[(n.x+1)*Be/2,(1-n.y)*He/2]},i=24,a;for(let r of De)for(let o of r.segments){let s=Ui([e,t],n(o.a),n(o.b));s<i&&(i=s,a=r.road)}a&&r(a)}let dt=new Map,ft=0,Z,Q=[0,0];function pt(){let[e,t]=[...dt.values()];return Math.atan2(t[1]-e[1],t[0]-e[0])}function mt(e,t){let n=2*Math.min(1100,Qe())*Math.tan(F.fov*Math.PI/360)/He;Ye(-e*n,-t*n/Math.max(.35,Math.sin(ze)))}function ht(){let[e,t]=[...dt.values()];return Math.hypot(e[0]-t[0],e[1]-t[1])}function gt(t){e.setPointerCapture(t.pointerId),dt.set(t.pointerId,[t.clientX,t.clientY]),ft=dt.size>1?10:0}function _t(e,t=0){l||(o?(Y=Math.max(.05,Math.min(1.52,Y*e)),y=ms(y+t),w=.5,b=4.7/Y,Re=!0,et()):(Y=Math.min((ne?.distance??112)/32,Math.max((ne?.distance??112)/4700,Y*e)),X+=t,Re=!0,et()))}function vt(e){let t=dt.get(e.pointerId);if(!t)return;let n=dt.size===2?pt():0,r=dt.size===2?ht():0,i=e.clientX-t[0],a=e.clientY-t[1];dt.set(e.pointerId,[e.clientX,e.clientY]),ft+=Math.abs(i)+Math.abs(a),r>0&&o?_t(ht()/r):r>0&&!ae?(ze=Math.max(.13,Math.min(1.48,ze+a*.003)),_t(ht()/r,pt()-n)):dt.size===1&&ft>=5&&(ae?(W=o?Math.min(.22,Math.max(-.5,W+a*.003)):Math.min(.9,Math.max(-.9,W+a*.004)),_t(1,-i*.006)):mt(i,a))}function yt(e){if(!dt.delete(e.pointerId)||(!dt.size&&Math.hypot(B,V)>(o?145:a?195:135)&&(Re=!0,et()),dt.size||ae||ft>=7||e.type!==`pointerup`))return;let t=e.offsetX,n=e.offsetY;if(Z&&Math.hypot(t-Q[0],n-Q[1])<38){clearTimeout(Z),Z=void 0;let e=Math.min(1.65,Qe()/32);mt((Be/2-t)*(1-1/e),(He/2-n)*(1-1/e)),_t(e)}else clearTimeout(Z),Q=[t,n],Z=setTimeout(()=>{Z=void 0,lt(t,n)},310)}function bt(e){e.preventDefault(),_t(Math.exp(-e.deltaY*.001))}let xt=new AbortController,St={signal:xt.signal};return e.addEventListener(`pointerdown`,gt,St),e.addEventListener(`pointermove`,vt,St),e.addEventListener(`pointerup`,yt,St),e.addEventListener(`pointercancel`,yt,St),e.addEventListener(`wheel`,bt,{...St,passive:!1}),document.addEventListener(`visibilitychange`,()=>{J=0,o&&document.hidden&&(U=oe=te=0,Object.assign(c,gs(X)),Re=!0),et()},St),{focus:it,recover:We,aim(){let[e,t]=P();o?(y=0,Y=1,b=4.7,x=X):X=N=Math.atan2(B-e,V-t),W=0,Re=!0,et()},refresh(){Re=!0,et()},walk:qe,drive:Je,traffic:nt,adjust:_t,reset:Ue,dispose(){clearTimeout(Z),Fe=!0,cancelAnimationFrame(Ie),xt.abort(),Ze.disconnect(),tt(),we?.forEach(e=>e.geometry.dispose()),ve?.stop(),l?.dispose(),j?.dispose(),g?.dispose(),M?.dispose(),be.dispose(),ge.dispose(),_e.map?.dispose(),_e.dispose(),ye.dispose(),xe.dispose(),Ce.geometry.dispose(),Ce.material.dispose(),G.shadow.dispose(),O.dispose()}}}export{Xc as createView};