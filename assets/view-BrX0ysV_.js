import{$ as e,$t as t,A as n,An as r,B as i,Bn as a,C as o,Cn as s,D as c,Dn as l,E as u,En as d,F as f,Fn as p,G as m,Gn as h,H as g,Hn as _,I as v,In as y,J as b,K as x,Kn as S,L as C,Ln as w,M as T,Mn as E,N as D,Nn as O,O as k,On as ee,P as A,Pn as j,Q as M,Qt as N,Rn as P,S as F,T as I,Tn as te,Un as L,V as ne,Vn as R,W as re,Wn as ie,X as z,Xt as ae,Y as oe,Z as B,Zt as V,_ as H,_n as se,a as U,at as ce,b as W,bn as le,bt as ue,c as de,cn as fe,ct as pe,d as G,dn as me,dt as he,en as ge,et as _e,f as ve,ft as ye,g as be,gn as xe,h as Se,hn as Ce,ht as we,i as Te,it as Ee,j as De,jn as Oe,k as ke,kn as Ae,l as je,ln as Me,lt as Ne,m as Pe,mn as Fe,nn as K,nt as Ie,o as q,ot as Le,pn as J,pt as Re,q as Y,r as ze,rt as Be,sn as Ve,st as He,tn as Ue,tt as X,u as We,un as Ge,ut as Ke,v as qe,vn as Je,w as Ye,x as Xe,xn as Ze,y as Qe,yn as $e,yt as et,z as tt,zn as nt}from"./detailData-D7FVd6yn.js";import{a as rt,c as it,i as at,l as ot,o as st,r as ct,s as lt,t as ut}from"./index-DEHd836S.js";import{r as dt,t as ft}from"./district-25F-bKCz.js";function pt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function mt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var ht={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Z={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},gt={basic:{uniforms:L([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:L([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:L([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:L([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:L([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new H(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:L([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:L([Z.points,Z.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:L([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:L([Z.common,Z.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:L([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:L([Z.sprite,Z.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:L([Z.common,Z.displacementmap,{referencePosition:{value:new r},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:L([Z.lights,Z.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};gt.physical={uniforms:L([gt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var _t={r:0,b:0,g:0},vt=new B,yt=new z;yt.set(-1,0,0,0,1,0,0,0,1);function bt(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=m(n);i&&i.isCubeTexture?(l===void 0&&(l=new M(new We(1,1,1),new Ge({name:`BackgroundCubeMaterial`,uniforms:p(gt.backgroundCube.uniforms),vertexShader:gt.backgroundCube.vertexShader,fragmentShader:gt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yt),l.material.toneMapped=qe.getTransfer(i.colorSpace)!==fe,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new M(new ye(2,2),new Ge({name:`BackgroundMaterial`,uniforms:p(gt.background.uniforms),vertexShader:gt.background.vertexShader,fragmentShader:gt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=qe.getTransfer(i.colorSpace)!==fe,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function _(t,r){t.getRGB(_t,R(e)),n.buffers.color.setClear(_t.r,_t.g,_t.b,r,a)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:h,addToRenderList:g,dispose:v}}function xt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function St(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ct(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(h(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&h(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&h(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:S,samples:C}}function wt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new he,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Tt=class extends O{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Xe(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new We(5,5,5),i=new Ge({name:`CubemapFromEquirect`,uniforms:p(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new M(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=m),new Qe(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Et=256,Dt=3,Ot=20,kt=256,At=16,jt=3,Mt=new r,Nt=new H,Pt=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qe(1,10,null),this._boxMesh=new M(new We(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Mt}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Nt));let h=new Qe(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Et,nt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Et:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ft(e,!1,!1),n=Math.log2(e)-Dt;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ft(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vt()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bt()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Lt(),this._integrationMaterial=Rt());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/At);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-jt)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(kt*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zt());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ft(e,t,n){return new Tt(e,{minFilter:x,generateMipmaps:t,type:i,colorSpace:b,depthBuffer:n})}function It(e,t,n){return new Ge({name:e,uniforms:t,vertexShader:ht.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Lt(){return It(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kt}u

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
	`)}function Rt(){return It(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:At}},`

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
	`)}function zt(){return It(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ot}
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
	`)}function Bt(){return It(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Vt(){return It(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ht(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Tt(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Pt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Pt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ut(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&S(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Wt(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?$e:Je)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Gt(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Kt(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:P(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function qt(e,t,n){let r=new WeakMap,i=new Oe;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ye(h,p,m,u);g.type=A,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Ae(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Jt(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Yt={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Xt(e,t,n,r,a,o){let l=new O(t,n,{type:e,depthBuffer:a,stencilBuffer:o,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),u=null,d=null,f=null,p=new ve;p.setAttribute(`position`,new D([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute(`uv`,new D([0,2,0,0,2,0],2));let m=new N({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new M(p,m),g=new Ne(-1,1,1,-1,0,1),_=null,v=null,y=!1,b,x=null,S=[],C=!1;this.setSize=function(e,t){l.setSize(e,t),u!==null&&u.setSize(e,t),d!==null&&d.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=l.width,n=l.height;S.length>0&&u===null&&(u=new O(t,n,{type:i,depthBuffer:!1,stencilBuffer:!1}),d=new O(t,n,{type:i,depthBuffer:!1,stencilBuffer:!1}));let r=a===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(l.depthTexture!==null)&&(r===!0&&f===null&&(f=new k(t,n),o===!0&&(f.format=c,f.type=s)),l.dispose(),l.depthTexture=r?f:null,l.resolveDepthBuffer=r,l.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(f)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(l.width!==e||l.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(l),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e,t){e.toneMapping=b,y=!0;let n=l,r=u;for(let i=0;i<S.length;i++){let a=S[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===u?d:u))}if(_!==e.outputColorSpace||v!==e.toneMapping){_=e.outputColorSpace,v=e.toneMapping,m.defines={},qe.getTransfer(_)===`srgb`&&(m.defines.SRGB_TRANSFER=``);let t=Yt[v];t&&(m.defines[t]=``),m.needsUpdate=!0}m.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(x),e.render(h,g),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){l.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),p.dispose(),m.dispose()}}var Zt=new Ce,Qt=new k(1,1),$t=new W(1),en=new Ye,tn=new o,nn=new Xe,rn=[],an=[],on=new Float32Array(16),sn=new Float32Array(9),cn=new Float32Array(4);function ln(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=rn[i];if(a===void 0&&(a=new Float32Array(i),rn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function un(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function dn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function fn(e,t){let n=an[t];n===void 0&&(n=new Int32Array(t),an[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function pn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function mn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2fv(this.addr,t),dn(n,t)}}function hn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(un(n,t))return;e.uniform3fv(this.addr,t),dn(n,t)}}function gn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4fv(this.addr,t),dn(n,t)}}function _n(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(un(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),dn(n,t)}else{if(un(n,r))return;cn.set(r),e.uniformMatrix2fv(this.addr,!1,cn),dn(n,r)}}function vn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(un(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),dn(n,t)}else{if(un(n,r))return;sn.set(r),e.uniformMatrix3fv(this.addr,!1,sn),dn(n,r)}}function yn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(un(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),dn(n,t)}else{if(un(n,r))return;on.set(r),e.uniformMatrix4fv(this.addr,!1,on),dn(n,r)}}function bn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function xn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2iv(this.addr,t),dn(n,t)}}function Sn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;e.uniform3iv(this.addr,t),dn(n,t)}}function Cn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4iv(this.addr,t),dn(n,t)}}function wn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Tn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2uiv(this.addr,t),dn(n,t)}}function En(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;e.uniform3uiv(this.addr,t),dn(n,t)}}function Dn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4uiv(this.addr,t),dn(n,t)}}function On(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function kn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?On(Qt):Zt,n.setTexture2D(t||a,i)}function An(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||tn,i)}function jn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?On($t):nn,n.setTextureCube(t||a,i)}function Mn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||en,i)}function Nn(e){switch(e){case 5126:return pn;case 35664:return mn;case 35665:return hn;case 35666:return gn;case 35674:return _n;case 35675:return vn;case 35676:return yn;case 5124:case 35670:return bn;case 35667:case 35671:return xn;case 35668:case 35672:return Sn;case 35669:case 35673:return Cn;case 5125:return wn;case 36294:return Tn;case 36295:return En;case 36296:return Dn;case 35678:case 36198:case 36298:case 36306:case 35682:return kn;case 35679:case 36299:case 36307:return An;case 35680:case 36300:case 36308:case 36293:return jn;case 36289:case 36303:case 36311:case 36292:return Mn}}function Pn(e,t){e.uniform1fv(this.addr,t)}function Fn(e,t){let n=ln(t,this.size,2);e.uniform2fv(this.addr,n)}function In(e,t){let n=ln(t,this.size,3);e.uniform3fv(this.addr,n)}function Ln(e,t){let n=ln(t,this.size,4);e.uniform4fv(this.addr,n)}function Rn(e,t){let n=ln(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function zn(e,t){let n=ln(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Bn(e,t){let n=ln(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Vn(e,t){e.uniform1iv(this.addr,t)}function Hn(e,t){e.uniform2iv(this.addr,t)}function Un(e,t){e.uniform3iv(this.addr,t)}function Wn(e,t){e.uniform4iv(this.addr,t)}function Gn(e,t){e.uniform1uiv(this.addr,t)}function Kn(e,t){e.uniform2uiv(this.addr,t)}function qn(e,t){e.uniform3uiv(this.addr,t)}function Jn(e,t){e.uniform4uiv(this.addr,t)}function Yn(e,t,n){let r=this.cache,i=t.length,a=fn(n,i);un(r,a)||(e.uniform1iv(this.addr,a),dn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?On(Qt):Zt;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Xn(e,t,n){let r=this.cache,i=t.length,a=fn(n,i);un(r,a)||(e.uniform1iv(this.addr,a),dn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||tn,a[e])}function Zn(e,t,n){let r=this.cache,i=t.length,a=fn(n,i);un(r,a)||(e.uniform1iv(this.addr,a),dn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?On($t):nn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Qn(e,t,n){let r=this.cache,i=t.length,a=fn(n,i);un(r,a)||(e.uniform1iv(this.addr,a),dn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||en,a[e])}function $n(e){switch(e){case 5126:return Pn;case 35664:return Fn;case 35665:return In;case 35666:return Ln;case 35674:return Rn;case 35675:return zn;case 35676:return Bn;case 5124:case 35670:return Vn;case 35667:case 35671:return Hn;case 35668:case 35672:return Un;case 35669:case 35673:return Wn;case 5125:return Gn;case 36294:return Kn;case 36295:return qn;case 36296:return Jn;case 35678:case 36198:case 36298:case 36306:case 35682:return Yn;case 35679:case 36299:case 36307:return Xn;case 35680:case 36300:case 36308:case 36293:return Zn;case 36289:case 36303:case 36311:case 36292:return Qn}}var er=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Nn(t.type)}},tr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$n(t.type)}},nr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},rr=/(\w+)(\])?(\[|\.)?/g;function ir(e,t){e.seq.push(t),e.map[t.id]=t}function ar(e,t,n){let r=e.name,i=r.length;for(rr.lastIndex=0;;){let a=rr.exec(r),o=rr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ir(n,l===void 0?new er(s,e,t):new tr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new nr(s),ir(n,e)),n=e}}}var or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ar(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function sr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var cr=37297,lr=0;function ur(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var dr=new z;function fr(e){qe._getMatrix(dr,qe.workingColorSpace,e);let t=`mat3( ${dr.elements.map(e=>e.toFixed(4))} )`;switch(qe.getTransfer(e)){case oe:return[t,`LinearTransferOETF`];case fe:return[t,`sRGBTransferOETF`];default:return h(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function pr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ur(e.getShaderSource(t),r)}return i}function mr(e,t){let n=fr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var hr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function gr(e,t){let n=hr[t];return n===void 0?(h(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var _r=new r;function vr(){return qe.getLuminanceCoefficients(_r),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_r.x.toFixed(4)}, ${_r.y.toFixed(4)}, ${_r.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function yr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Sr).join(`
`)}function br(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function xr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Sr(e){return e!==``}function Cr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tr=/^[ \t]*#include +<([\w\d./]+)>/gm;function Er(e){return e.replace(Tr,Dr)}function Dr(e,t){let n=ht[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Er(n)}var Or=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kr(e){return e.replace(Or,Ar)}function Ar(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function jr(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Mr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Nr(e){return Mr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Pr={302:`ENVMAP_MODE_REFRACTION`};function Fr(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Pr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ir={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Lr(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ir[e.combine]||`ENVMAP_BLENDING_NONE`}function Rr(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Nr(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Fr(n),d=Lr(n),f=yr(n),p=br(a),m=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Sr).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Sr).join(`
`),_.length>0&&(_+=`
`)):(g=[jr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Sr).join(`
`),_=[jr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ht.tonemapping_pars_fragment,n.toneMapping===0?``:gr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ht.colorspace_pars_fragment,mr(`linearToOutputTexel`,n.outputColorSpace),vr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Sr).join(`
`)),o=Er(o),o=Cr(o,n),o=wr(o,n),s=Er(s),s=Cr(s,n),s=wr(s,n),o=kr(o),s=kr(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=sr(i,i.VERTEX_SHADER,y),S=sr(i,i.FRAGMENT_SHADER,b);i.attachShader(m,x),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,S);else{let e=pr(i,x,`vertex`),n=pr(i,S,`fragment`);P(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):h(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new or(i,m),T=xr(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,cr)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var zr=0,Br=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vr(e),t.set(e,n)),n}},Vr=class{constructor(e){this.id=zr++,this.code=e,this.usedTimes=0}};function Hr(e){return e===1030||e===37490||e===36285}function Ur(e,t,n,r,i,a){let o=new re,s=new Br,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,g){let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision),C!==i.precision&&h(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,ee;if(S){let e=gt[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,ee=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!x,te=I&&x.isPMREMTexture===!0,L=!!i.aoMap,ne=!!i.lightMap,R=!!i.bumpMap&&i.wireframe===!1,re=!!i.normalMap,ie=!!i.displacementMap,z=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,B=i.anisotropy>0,V=i.clearcoat>0,H=i.diffuseRoughness>0,se=i.dispersion>0,U=i.retroreflectivity>0,ce=i.iridescence>0,W=i.sheen>0,le=i.transmission>0,ue=B&&!!i.anisotropyMap,de=V&&!!i.clearcoatMap,fe=V&&!!i.clearcoatNormalMap,pe=V&&!!i.clearcoatRoughnessMap,G=H&&!!i.diffuseRoughnessMap,me=ce&&!!i.iridescenceMap,he=ce&&!!i.iridescenceThicknessMap,ge=W&&!!i.sheenColorMap,_e=W&&!!i.sheenRoughnessMap,ve=!!i.specularMap,ye=!!i.specularColorMap,be=!!i.specularIntensityMap,xe=le&&!!i.transmissionMap,Se=le&&!!i.thicknessMap,Ce=!!i.gradientMap,we=!!i.alphaMap,Te=i.alphaTest>0,Ee=!!i.alphaHash,De=!!i.extensions,Oe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Oe=e.toneMapping);let ke=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,Ae={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:te,envMapMaxLod:te?ke.length-1:null,envMapSize:te?ke[0].width:null,aoMap:L,lightMap:ne,bumpMap:R,normalMap:re,displacementMap:ie,emissiveMap:z,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,packedNormalMap:re&&i.normalMapType===0&&Hr(i.normalMap.format),metalnessMap:ae,roughnessMap:oe,anisotropy:B,anisotropyMap:ue,clearcoat:V,clearcoatMap:de,clearcoatNormalMap:fe,clearcoatRoughnessMap:pe,diffuseRoughness:H,diffuseRoughnessMap:G,dispersion:se,retroreflection:U,iridescence:ce,iridescenceMap:me,iridescenceThicknessMap:he,sheen:W,sheenColorMap:ge,sheenRoughnessMap:_e,specularMap:ve,specularColorMap:ye,specularIntensityMap:be,transmission:le,transmissionMap:xe,thicknessMap:Se,gradientMap:Ce,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:we,alphaTest:Te,alphaHash:Ee,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:R&&p(i.bumpMap.channel),normalMapUv:re&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:z&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:ue&&p(i.anisotropyMap.channel),clearcoatMapUv:de&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:fe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:G&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:me&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:_e&&p(i.sheenRoughnessMap.channel),specularMapUv:ve&&p(i.specularMap.channel),specularColorMapUv:ye&&p(i.specularColorMap.channel),specularIntensityMapUv:be&&p(i.specularIntensityMap.channel),transmissionMapUv:xe&&p(i.transmissionMap.channel),thicknessMapUv:Se&&p(i.thicknessMap.channel),alphaMapUv:we&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(re||B),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||we),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&qe.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:z&&i.emissiveMap.isVideoTexture===!0&&qe.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:De&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(De&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=f[e.type],n;if(t){let e=gt[t];n=le.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Rr(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Wr(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Gr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Kr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function qr(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Gr),r.length>1&&r.sort(t||Kr),i.length>1&&i.sort(t||Kr)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Jr(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new qr,e.set(t,[i])):n>=r.length?(i=new qr,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Yr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new r,color:new H};break;case`SpotLight`:n={position:new r,direction:new r,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new r,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new r,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new r,halfWidth:new r,halfHeight:new r}}return e[t.id]=n,n}}}function Xr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Zr=0;function Qr(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function $r(e){let t=new Yr,n=Xr(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)i.probe.push(new r);let a=new r,o=new B,s=new B;function c(r){let a=0,o=0,s=0;for(let e=0;e<9;e++)i.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;r.sort(Qr);for(let e=0,S=r.length;e<S;e++){let S=r[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)i.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),i.sunShadow[l]=t,i.sunShadowMap[l]=E;let r=e.getViewportCount();for(let t=0;t<r;t++)i.sunShadowMatrix[u+t]=e.getMatrix(t),i.sunShadowCascade[u+t]=e._cascadeData[t];u+=r,l++}i.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,i.directionalShadow[d]=t,i.directionalShadowMap[d]=E,i.directionalShadowMatrix[d]=S.shadow.matrix,g++}i.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,i.spot[p]=e;let r=S.shadow;if(S.map&&(i.spotLightMap[y]=S.map,y++,r.updateMatrices(S),S.castShadow&&b++),i.spotLightMatrix[p]=r.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=r.intensity,e.shadowBias=r.bias,e.shadowNormalBias=r.normalBias,e.shadowRadius=r.radius,e.shadowMapSize=r.mapSize,i.spotShadow[p]=e,i.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),i.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,i.pointShadow[f]=t,i.pointShadowMap[f]=E,i.pointShadowMatrix[f]=S.shadow.matrix,_++}i.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),i.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=Z.LTC_FLOAT_1,i.rectAreaLTC2=Z.LTC_FLOAT_2):(i.rectAreaLTC1=Z.LTC_HALF_1,i.rectAreaLTC2=Z.LTC_HALF_2)),i.ambient[0]=a,i.ambient[1]=o,i.ambient[2]=s;let S=i.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(i.sun.length=c,i.directional.length=d,i.spot.length=p,i.rectArea.length=m,i.point.length=f,i.hemi.length=h,i.sunShadow.length=l,i.sunShadowMap.length=l,i.sunShadowMatrix.length=u,i.sunShadowCascade.length=u,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.directionalShadowMatrix.length=g,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+y-b,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,i.version=Zr++)}function l(e,t){let n=0,r=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=i.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=i.directional[r];e.direction.setFromMatrixPosition(p.matrixWorld),a.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(f),r++}else if(p.isSpotLight){let e=i.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),a.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=i.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),s.identity(),o.copy(p.matrixWorld),o.premultiply(f),s.extractRotation(o),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),u++}else if(p.isPointLight){let e=i.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=i.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:c,setupView:l,state:i}}function ei(e){let t=new $r(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function ti(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ei(e),t.set(n,[a])):r>=i.length?(a=new ei(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ni=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ri=`uniform sampler2D shadow_pass;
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
}`,ii=[new r(1,0,0),new r(-1,0,0),new r(0,1,0),new r(0,-1,0),new r(0,0,1),new r(0,0,-1)],ai=[new r(0,-1,0),new r(0,-1,0),new r(0,0,1),new r(0,0,-1),new r(0,-1,0),new r(0,-1,0)],oi=new B,si=new r,ci=new r;function li(e,t,n){let r=new v,a=new Ae,o=new Ae,s=new Oe,c=new _e,l=new X,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},g=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:ni,fragmentShader:ri}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let y=new ve;y.setAttribute(`position`,new G(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new M(y,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(h(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.state;g.setBlending(0),g.buffers.depth.getReversed()===!0?g.buffers.color.setClear(0,0,0,0):g.buffers.color.setClear(1,1,1,1),g.buffers.depth.setTest(!0),g.setScissorTest(!1);let _=S!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,d=t.length;l<d;l++){let d=t[l],p=d.shadow;if(p===void 0){h(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let v=p.getFrameExtents();a.multiply(v),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/v.x),a.x=o.x*v.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/v.y),a.y=o.y*v.y,p.mapSize.y=o.y));let y=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=y,p.map===null||_===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){h(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new O(a.x,a.y,{format:ae,type:i,minFilter:m,magFilter:m,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new k(a.x,a.y,A),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=u,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=ce,p.map.depthTexture.magFilter=ce}else d.isPointLight?(p.map=new Tt(a.x),p.map.depthTexture=new W(a.x,te)):(p.map=new O(a.x,a.y),p.map.depthTexture=new k(a.x,a.y,te)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=u,this.type===1?(p.map.depthTexture.compareFunction=y?518:515,p.map.depthTexture.minFilter=m,p.map.depthTexture.magFilter=m):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=ce,p.map.depthTexture.magFilter=ce);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let b=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let x=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<b;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),si.setFromMatrixPosition(d.matrixWorld),e.position.copy(si),ci.copy(e.position),ci.add(ii[t]),e.up.copy(ai[t]),e.lookAt(ci),e.updateMatrixWorld(),n.makeTranslation(-si.x,-si.y,-si.z),oi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(oi,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),g.viewport(s)}r=p.getFrustum(t),T(n,c,i,d,x,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(l,d,p)};function C(n,r){let o=t.update(b);g.defines.VSM_SAMPLES!==n.blurSamples&&(g.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new O(a.x,a.y,{format:ae,type:i}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),g.uniforms.shadow_pass.value=n.map.depthTexture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,o,g,b,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,o,_,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ui(e,t){function n(){let t=!1,n=new Oe,r=null,i=new Oe(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=K[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new H(0,0,0),T=0,E=!1,D=null,O=null,k=null,ee=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(F)[1]),M=N>=1);let I=null,te={},L=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),R=new Oe().fromArray(L),re=new Oe().fromArray(ne);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let z={};z[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ae(e.DEPTH_TEST),o.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),W(0);function ae(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function oe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function B(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function V(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function se(t){return h!==t&&(e.useProgram(t),h=t,!0)}let U={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};U[103]=e.MIN,U[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function W(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(oe(e.BLEND),g=!1);else if(g===!1&&(ae(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:P(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:P(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:P(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:P(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(U[n],U[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function le(t,n){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ue(r),t.blending===1&&t.transparent===!1?W(0):W(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function ue(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function fe(t){t!==k&&(M&&e.lineWidth(t),k=t)}function pe(t,n,r){t?(ae(e.POLYGON_OFFSET_FILL),(ee!==n||A!==r)&&(ee=n,A=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):oe(e.POLYGON_OFFSET_FILL)}function G(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function me(t){t===void 0&&(t=e.TEXTURE0+j-1),I!==t&&(e.activeTexture(t),I=t)}function he(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+j-1:I);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||z[t]),i.type=t,i.texture=n)}function ge(){let t=te[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function _e(){try{e.compressedTexImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}}function ve(){try{e.compressedTexImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}}function ye(){try{e.texSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}}function be(){try{e.texSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}}function xe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Se(){try{e.compressedTexSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Ce(){try{e.texStorage2D(...arguments)}catch(e){P(`WebGLState:`,e)}}function we(){try{e.texStorage3D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Te(){try{e.texImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Ee(){try{e.texImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}}function De(t){return d[t]===void 0?e.getParameter(t):d[t]}function ke(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ae(t){R.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),R.copy(t))}function je(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))}function Me(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ne(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,te={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new H(0,0,0),T=0,E=!1,D=null,O=null,k=null,ee=null,A=null,R.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ae,disable:oe,bindFramebuffer:B,drawBuffers:V,useProgram:se,setBlending:W,setMaterial:le,setFlipSided:ue,setCullFace:de,setLineWidth:fe,setPolygonOffset:pe,setScissorTest:G,activeTexture:me,bindTexture:he,unbindTexture:ge,compressedTexImage2D:_e,compressedTexImage3D:ve,texImage2D:Te,texImage3D:Ee,pixelStorei:ke,getParameter:De,updateUBOMapping:Me,uniformBlockBinding:Ne,texStorage2D:Ce,texStorage3D:we,texSubImage2D:ye,texSubImage3D:be,compressedTexSubImage2D:xe,compressedTexSubImage3D:Se,scissor:Ae,viewport:je,reset:Pe}}function di(e,t,n,r,i,o,s){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ae,f=new WeakMap,p=new Set,g,_=new WeakMap,v=new Set,y=new FinalizationRegistry(e=>v.delete(e)),b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return b?new OffscreenCanvas(e,t):w(`canvas`)}function C(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);g===void 0&&(g=S(n,a));let o=t?S(n,a):g;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),h(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&h(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];h(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||h(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?oe:qe.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,h(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=new WeakRef(e);r.get(e).__ref=t,v.add(t),y.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(v.delete(t),y.unregister(t))}function M(e){F(e.target)}function N(e){I(e.target)}function F(e){e.removeEventListener(`dispose`,M),j(e),te(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&p.delete(e)}function I(e){e.removeEventListener(`dispose`,N),j(e),ne(e)}function te(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=_.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&L(e),Object.keys(i).length===0&&_.delete(n)}r.remove(e)}function L(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=_.get(i);delete a[n.__cacheKey],s.memory.textures--}function ne(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&F(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let R=0;function re(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&_e(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)h(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)h(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function z(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[Ue]:e.REPEAT,[be]:e.CLAMP_TO_EDGE,[Ee]:e.MIRRORED_REPEAT},B={[ce]:e.NEAREST,[He]:e.NEAREST_MIPMAP_NEAREST,[Le]:e.NEAREST_MIPMAP_LINEAR,[m]:e.LINEAR,[Y]:e.LINEAR_MIPMAP_NEAREST,[x]:e.LINEAR_MIPMAP_LINEAR},V={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function H(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&h(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,B[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,B[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,V[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),A(n));let i=n.source,a=_.get(i);a===void 0&&(a={},_.set(i,a));let o=re(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&L(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function U(e,t,n){return Math.floor(Math.floor(e/n)/t)}function W(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=U(n.start,r.width,4),c=U(t.start,r.width,4);n.start<=i+1&&a===c&&U(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function le(t,s,l){let u=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(u=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(u=e.TEXTURE_3D);let d=se(t,s),f=s.source;n.bindTexture(u,t.__webglTexture,e.TEXTURE0+l);let m=r.get(f);if(f.version!==m.__version||d===!0){if(n.activeTexture(e.TEXTURE0+l),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=qe.getPrimaries(qe.workingColorSpace),r=s.colorSpace===``?null:qe.getPrimaries(s.colorSpace),i=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let t=C(s.image,!1,i.maxTextureSize);t=ve(s,t);let r=o.convert(s.format,s.colorSpace),g=o.convert(s.type),_=O(s.internalFormat,r,g,s.normalized,s.colorSpace,s.isVideoTexture);H(u,s);let v,y=s.mipmaps,b=s.isVideoTexture!==!0,x=m.__version===void 0||d===!0,S=f.dataReady,w=ee(s,t);if(s.isDepthTexture)_=k(s.format===c,s.type),x&&(b?n.texStorage2D(e.TEXTURE_2D,1,_,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,_,t.width,t.height,0,r,g,null));else if(s.isDataTexture){if(y.length>0){b&&x&&n.texStorage2D(e.TEXTURE_2D,w,_,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)v=y[t],b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,r,g,v.data):n.texImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,r,g,v.data);s.generateMipmaps=!1}else b?(x&&n.texStorage2D(e.TEXTURE_2D,w,_,t.width,t.height),S&&W(s,t,r,g)):n.texImage2D(e.TEXTURE_2D,0,_,t.width,t.height,0,r,g,t.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){b&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,_,y[0].width,y[0].height,t.depth);for(let i=0,o=y.length;i<o;i++)if(v=y[i],s.format!==1023){if(r!==null){if(b){if(S){if(s.layerUpdates.size>0){let t=a(v.width,v.height,s.format,s.type);for(let a of s.layerUpdates){let o=v.data.subarray(a*t/v.data.BYTES_PER_ELEMENT,(a+1)*t/v.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,v.width,v.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,v.width,v.height,t.depth,r,v.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,_,v.width,v.height,t.depth,0,v.data,0,0)}else h(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else b?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,v.width,v.height,t.depth,r,g,v.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,_,v.width,v.height,t.depth,0,r,g,v.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{b&&x&&n.texStorage2D(e.TEXTURE_2D,w,_,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)v=y[t],s.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,r,g,v.data):n.texImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,r,g,v.data):r===null?h(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,r,v.data):n.compressedTexImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,v.data)}}else if(s.isDataArrayTexture){if(b){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,_,t.width,t.height,t.depth),S){if(s.layerUpdates.size>0){let i=a(t.width,t.height,s.format,s.type);for(let a of s.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,g,o)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,g,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,_,t.width,t.height,t.depth,0,r,g,t.data)}else if(s.isData3DTexture)b?(x&&n.texStorage3D(e.TEXTURE_3D,w,_,t.width,t.height,t.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,g,t.data)):n.texImage3D(e.TEXTURE_3D,0,_,t.width,t.height,t.depth,0,r,g,t.data);else if(s.isFramebufferTexture){if(x){if(b)n.texStorage2D(e.TEXTURE_2D,w,_,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<w;t++)n.texImage2D(e.TEXTURE_2D,t,_,i,a,0,r,g,null),i>>=1,a>>=1}}}else if(s.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),p.add(s),n.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(b&&x){let t=ye(y[0]);n.texStorage2D(e.TEXTURE_2D,w,_,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)v=y[t],b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,g,v):n.texImage2D(e.TEXTURE_2D,t,_,r,g,v);s.generateMipmaps=!1}else if(b){if(x){let r=ye(t);n.texStorage2D(e.TEXTURE_2D,w,_,r.width,r.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,g,t)}else n.texImage2D(e.TEXTURE_2D,0,_,r,g,t);T(s)&&s.mipmapsAutoUpdate===!0&&E(u),m.__version=f.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function ue(t,a,s){if(a.image.length!==6)return;let l=se(t,a),u=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=qe.getPrimaries(qe.workingColorSpace),r=a.colorSpace===``?null:qe.getPrimaries(a.colorSpace),f=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=a.isCompressedTexture||a.image[0].isCompressedTexture,m=a.image[0]&&a.image[0].isDataTexture,g=[];for(let e=0;e<6;e++)!p&&!m?g[e]=C(a.image[e],!0,i.maxCubemapSize):g[e]=m?a.image[e].image:a.image[e],g[e]=ve(a,g[e]);let _=g[0],v=o.convert(a.format,a.colorSpace),y=o.convert(a.type),b=O(a.internalFormat,v,y,a.normalized,a.colorSpace),x=a.isVideoTexture!==!0,S=d.__version===void 0||l===!0,w=u.dataReady,D=ee(a,_);H(e.TEXTURE_CUBE_MAP,a);let A;if(a.isDepthTexture){if(b=k(a.format===c,a.type),S){if(x)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,b,_.width,_.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,_.width,_.height,0,v,y,null)}}else if(p){x&&S&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,b,_.width,_.height);for(let t=0;t<6;t++){A=g[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];a.format===1023?x?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,v,y,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,b,i.width,i.height,0,v,y,i.data):v===null?h(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):x?w&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,v,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,b,i.width,i.height,0,i.data)}}}else{if(A=a.mipmaps,x&&S){A.length>0&&D++;let t=ye(g[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,b,t.width,t.height)}for(let t=0;t<6;t++)if(m){x?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g[t].width,g[t].height,v,y,g[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,g[t].width,g[t].height,0,v,y,g[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;x?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,v,y,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,b,i.width,i.height,0,v,y,i.data)}}else{x?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,v,y,g[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,v,y,g[t]);for(let r=0;r<A.length;r++){let i=A[r];x?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,v,y,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,b,v,y,i.image[t])}}}T(a)&&a.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),d.__version=u.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function de(t,i,a,s,c,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=O(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(c,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,h.__webglTexture,0,he(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),c=o.convert(a.type),u=O(a.internalFormat,s,c,a.normalized,a.colorSpace);ge(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?z(i.depthTexture,0):ie(i.depthTexture,0);let u=s.__webglTexture,d=he(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ge(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function G(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e){let t=s.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(qe.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&h(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):P(`WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=R;return e>=i.maxTextures&&h(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),R+=1,e},this.resetTextureUnits=function(){R=0},this.getTextureUnits=function(){return R},this.setTextureUnits=function(e){R=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=z,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&G(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,N),A(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&ge(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=O(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),H(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),H(c,o),de(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),T(o)&&E(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),H(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&G(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of v){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?I(t):F(t))}v.clear(),p.clear()}}function fi(e,t){function n(n,r=``){let i,a=qe.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var pi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mi=`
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

}`,hi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new T(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ge({vertexShader:pi,fragmentShader:mi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new M(new ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gi=class extends De{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,l=1,d=null,f=null,p=null,m=null,g=null,_=null,v=typeof XRWebGLBinding<`u`,y=new hi,b={},x=t.getContextAttributes(),S=null,C=null,w=[],E=[],D=new Ae,ee=null,A=null,M=new Ke;M.viewport=new Oe;let N=new Ke;N.viewport=new Oe;let P=[M,N],F=new de,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new j,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new j,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new j,w[e]=t),t.getHandSpace()};function ne(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<w.length;e++){let t=E[e];t!==null&&(E[e]=null,w[e].disconnect(t))}I=null,L=null,y.reset();for(let e in b)delete b[e];if(e.setRenderTarget(S),g=null,m=null,p=null,r=null,C=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(D.width,D.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&h(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&h(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return m===null?g:m},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(f){if(r=f,r!==null){if(S=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,re),x.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(D),v&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;x.depth&&(o=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=x.stencil?c:u,a=x.stencil?s:te);let l={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};p=this.getBinding(),m=p.createProjectionLayer(l),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),C=new O(m.textureWidth,m.textureHeight,{format:et,type:Ze,depthTexture:new k(m.textureWidth,m.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:i};g=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),C=new O(g.framebufferWidth,g.framebufferHeight,{format:et,type:Ze,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),d=null,a=await r.requestReferenceSpace(o),B.setContext(r),B.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;y.texture!==null&&(y.depthNear>0&&(t=y.depthNear),y.depthFar>0&&(n=y.depthFar)),F.near=N.near=M.near=t,F.far=N.far=M.far=n,(I!==F.near||L!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,L=F.far),F.layers.mask=e.layers.mask|6,M.layers.mask=F.layers.mask&-5,N.layers.mask=F.layers.mask&-3;let i=e.parent,a=F.cameras;ie(F,i);for(let e=0;e<a.length;e++)ie(a[e],i);F.projectionMatrix.copy(M.projectionMatrix),F.projectionMatrixInverse.copy(M.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),z(e,F,i)};function z(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=we*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(m!==null||g!==null)return l},this.setFoveation=function(e){l=e,m!==null&&(m.fixedFoveation=e),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=e)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(F)},this.getCameraTexture=function(e){return b[e]};let ae=null;function oe(t,i){if(f=i.getViewerPose(d||a),_=i,f!==null){let t=f.views;g!==null&&(e.setRenderTargetFramebuffer(C,g.framebuffer),e.setRenderTarget(C));let i=!1;t.length!==F.cameras.length&&(F.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(g!==null)a=g.getViewport(r);else{let t=p.getViewSubImage(m,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let o=P[n];o===void 0&&(o=new Ke,o.layers.enable(n),o.viewport=new Oe,P[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(F.matrix.copy(o.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),i===!0&&F.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&v){p=n.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&y.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&v){e.state.unbindTexture(),p=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=b[n];e||(e=new T,b[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=E[e],n=w[e];t!==null&&n!==void 0&&n.update(t,i,d||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),_=null}let B=new pt;B.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},_i=new B,vi=new z;vi.set(-1,0,0,0,1,0,0,0,1);function yi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,R(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(_i.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(vi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function bi(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,_));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=g(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=g(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function g(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?h(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):h(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function _(t){let n=t.target;n.removeEventListener(`dispose`,_),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function v(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:v}}var xi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function Ci(){return Si===null&&(Si=new I(xi,16,16,ae,i),Si.name=`DFG_LUT`,Si.minFilter=m,Si.magFilter=m,Si.wrapS=be,Si.wrapT=be,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var wi=class{constructor(e={}){let{canvas:t=y(),context:n=null,depth:a=!0,stencil:o=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:m=`default`,failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:b=!1,outputBufferType:S=Ze}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);w=n.getContextAttributes().alpha}else w=c;let T=S,D=new Set([ue,V,ge]),k=new Set([Ze,te,ee,s,d,l]),A=new Uint32Array(4),j=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},N=null,F=null,I=[],L=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,re=!1,z=null,ae=null,oe=null,se=null;this._outputColorSpace=Ve;let U=0,ce=0,W=null,le=-1,de=null,fe=new Oe,pe=new Oe,G=null,me=new H(0),he=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new Oe(0,0,_e,ve),Ce=new Oe(0,0,_e,ve),we=!1,Te=new v,Ee=new C,De=!1,ke=!1,Ae=new B,je=new r,Me=new Oe,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return W===null?ye:1}let K=n;function Ie(e,n){return t.getContext(e,n)}let q,Le,J,Re,Y,ze,Be,He,Ue,X,We,Ge,Ke,Je,Ye,Xe,Qe,$e,et,tt,nt,rt,it;try{let e={alpha:!0,depth:a,stencil:o,antialias:u,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:g};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),K===null){let t=`webgl2`;if(K=Ie(t,e),K===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),P(`WebGLRenderer: `+e.message),e}function at(){q=new Ut(K),q.init(),nt=new fi(K,q),Le=new Ct(K,q,e,nt),J=new ui(K,q),Le.reversedDepthBuffer&&b&&J.buffers.depth.setReversed(!0),ae=K.createFramebuffer(),oe=K.createFramebuffer(),se=K.createFramebuffer(),Re=new Kt(K),Y=new Wr,ze=new di(K,q,J,Y,Le,nt,Re),Be=new Ht(R),He=new mt(K),rt=new xt(K,He),Ue=new Wt(K,He,Re,rt),X=new Jt(K,Ue,He,rt,Re),$e=new qt(K,Le,ze),Ye=new wt(Y),We=new Ur(R,Be,q,Le,rt,Ye),Ge=new yi(R,Y),Ke=new Jr,Je=new ti(q),Qe=new bt(R,Be,J,X,w,f),Xe=new li(R,X,Le),it=new bi(K,Re,Le,J),et=new St(K,q,Re),tt=new Gt(K,q,Re),Re.programs=We.programs,R.capabilities=Le,R.extensions=q,R.properties=Y,R.renderLists=Ke,R.shadowMap=Xe,R.state=J,R.info=Re}T!==1009&&(ne=new Xt(T,t.width,t.height,u,a,o));let ot=new gi(R,K);this.xr=ot,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let e=q.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=q.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){ot.isPresenting?h(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(T===1009)P(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){h(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),J.viewport(fe.copy(Se).multiplyScalar(Fe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),J.scissor(pe.copy(Ce).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){J.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(W!==null){let t=W.texture.format;e=D.has(t)}if(e){let e=W.texture.type,t=k.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(A[0]=i,A[1]=a,A[2]=o,A[3]=r,K.clearBufferuiv(K.COLOR,0,A)):(j[0]=i,j[1]=a,j[2]=o,j[3]=r,K.clearBufferiv(K.COLOR,0,j))}else r|=K.COLOR_BUFFER_BIT}t&&(r|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&K.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),z=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Qe.dispose(),Ke.dispose(),Je.dispose(),ze.dispose(),Y.dispose(),Be.dispose(),X.dispose(),Ue.dispose(),rt.dispose(),it.dispose(),We.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,_t),ot.removeEventListener(`sessionend`,vt),yt.stop()};function st(e){e.preventDefault(),_(`WebGLRenderer: Context Lost.`),re=!0}function ct(){_(`WebGLRenderer: Context Restored.`),re=!1;let e=Re.autoReset,t=Xe.enabled,n=Xe.autoUpdate,r=Xe.needsUpdate,i=Xe.type;at(),Re.autoReset=e,Xe.enabled=t,Xe.autoUpdate=n,Xe.needsUpdate=r,Xe.type=i}function lt(e){P(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),Y.remove(e)}function ft(e){let t=Y.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ft(e,t,n,r,i);J.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=et;if(c!==null&&(h=He.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(J.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(K.LINES)):g.setMode(K.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),J.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(K.LINES):i.isLineLoop?g.setMode(K.LINE_LOOP):g.setMode(K.LINE_STRIP)}else i.isPoints?g.setMode(K.POINTS):i.isSprite&&g.setMode(K.TRIANGLES);if(i.isBatchedMesh){if(q.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=Y.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(K,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){z!==null&&e.isNodeMaterial&&z.setObject(r,e),De===!0&&Ye.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,jt(e,t,r),e.side=0,e.needsUpdate=!0,jt(e,t,r),e.side=2):jt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),z!==null&&z.renderStart(e,t,n),F=Je.get(n),F.init(t),L.push(F),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(F.pushLight(e),e.castShadow&&F.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(F.pushLight(e),e.castShadow&&F.pushShadow(e))}),F.setupLights(),z!==null&&z.updateLights(F.state.lightsArray),ke=this.localClippingEnabled,De=Ye.init(this.clippingPlanes,ke),De===!0&&Ye.setGlobalState(this.clippingPlanes,t),z!==null&&Xe.render(F.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),F=L.pop(),z!==null&&z.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Y.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}q.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Z=null;function gt(e){Z&&Z(e)}function _t(){yt.stop()}function vt(){yt.start()}let yt=new pt;yt.setAnimationLoop(gt),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){Z=e,ot.setAnimationLoop(e),e===null?yt.stop():yt.start()},ot.addEventListener(`sessionstart`,_t),ot.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){P(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;z!==null&&z.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=ne!==null&&(W===null||n)&&ne.begin(R,W);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(R,e,t,W),F=Je.get(e,L.length),F.init(t),F.state.textureUnits=ze.getTextureUnits(),L.push(F),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(Ae,E,t.reversedDepth),ke=this.localClippingEnabled,De=Ye.init(this.clippingPlanes,ke),N=Ke.get(e,I.length),N.init(),I.push(N),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let e=R.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,R.sortObjects)}Tt(e,t,0,R.sortObjects),N.finish(),z!==null&&z.updateLights(F.state.lightsArray),R.sortObjects===!0&&N.sort(be,xe),Pe=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Pe&&Qe.addToRenderList(N,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Ye.beginShadows();let i=F.state.shadowsArray;if(Xe.render(i,e,t),De===!0&&Ye.endShadows(),(r&&ne.hasRenderPass())===!1){let n=N.opaque,r=N.transmissive;if(F.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Dt(n,r,e,i[t]);Pe&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Et(N,e,n,n.viewport)}}else r.length>0&&Dt(n,r,e,t),Pe&&Qe.render(e),Et(N,e,t)}W!==null&&ce===0&&(ze.updateMultisampleRenderTarget(W),ze.updateRenderTargetMipmap(W)),r&&ne.end(R),e.isScene===!0&&e.onAfterRender(R,e,t),rt.resetDefaultState(),le=-1,de=null,L.pop(),L.length>0?(F=L[L.length-1],ze.setTextureUnits(F.state.textureUnits),De===!0&&Ye.setGlobalState(R.clippingPlanes,F.state.camera)):F=null,I.pop(),N=I.length>0?I[I.length-1]:null,z!==null&&z.renderEnd()};function Tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)F.pushLight(e),e.castShadow&&F.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=X.update(e),a=e.material;a.visible&&N.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=X.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&N.push(e,i,c,n,Me.z,s,t)}}else a.visible&&N.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function Et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;F.setupLightsView(n),De===!0&&Ye.setGlobalState(R.clippingPlanes,n),r&&J.viewport(fe.copy(r)),i.length>0&&Ot(i,t,n),a.length>0&&Ot(a,t,n),o.length>0&&Ot(o,t,n),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Dt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[r.id]===void 0){let e=q.has(`EXT_color_buffer_half_float`)||q.has(`EXT_color_buffer_float`);F.state.transmissionRenderTarget[r.id]=new O(1,1,{generateMipmaps:!0,type:e?i:Ze,minFilter:x,samples:Math.max(4,Le.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let a=F.state.transmissionRenderTarget[r.id],s=r.viewport||fe;a.setSize(s.z*R.transmissionResolutionScale,s.w*R.transmissionResolutionScale);let c=R.getRenderTarget(),l=R.getActiveCubeFace(),u=R.getActiveMipmapLevel();R.setRenderTarget(a),R.getClearColor(me),he=R.getClearAlpha(),he<1&&R.setClearColor(0xffffff,.5),R.clear(),Pe&&Qe.render(n);let d=R.toneMapping;R.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),F.setupLightsView(r),De===!0&&Ye.setGlobalState(R.clippingPlanes,r),Ot(e,n,r),ze.updateMultisampleRenderTarget(a),ze.updateRenderTargetMipmap(a),q.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,kt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ze.updateMultisampleRenderTarget(a),ze.updateRenderTargetMipmap(a))}R.setRenderTarget(c,l,u),R.setClearColor(me,he),f!==void 0&&(r.viewport=f),R.toneMapping=d}function Ot(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&kt(o,t,n,s,l,c)}}function kt(e,t,n,r,i,a){z!==null&&i.isNodeMaterial&&z.setObject(e,i),e.onBeforeRender(R,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(R,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=2):R.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(R,t,n,r,i,a)}function At(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function jt(e,t,n){t.isScene!==!0&&(t=Ne);let r=Y.get(e),i=F.state.lights,a=F.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,F.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Pt(e,s),d}else s.uniforms=We.getUniforms(e),z!==null&&e.isNodeMaterial&&z.build(e,n,s),e.onBeforeCompile(s,R),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ye.uniform),Pt(e,s),r.needsLights=Lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=At(F.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Mt(e,t,n,r,i){let a=Y.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=jt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Nt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=or.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Pt(e,t){let n=Y.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ft(e,t,n,r,i){t.isScene!==!0&&(t=Ne),ze.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:qe.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(h=R.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Y.get(r),y=F.state.lights;if(De===!0&&(ke===!0||e!==de)){let t=e===de&&r.id===le;Ye.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ye.numPlanes||v.numIntersection!==Ye.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===At(F.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Mt(r,t,i,s,h):jt(r,t,i),z&&r.isNodeMaterial&&z.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(J.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==le&&(le=r.id,w=!0),C||de!==e){J.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(K,`projectionMatrix`,e.projectionMatrix),E.setValue(K,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(K,je.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(K,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(K,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(K,`sunShadowMap`,y.state.sunShadowMap,ze),y.state.directionalShadowMap.length>0&&E.setValue(K,`directionalShadowMap`,y.state.directionalShadowMap,ze),y.state.spotShadowMap.length>0&&E.setValue(K,`spotShadowMap`,y.state.spotShadowMap,ze),y.state.pointShadowMap.length>0&&E.setValue(K,`pointShadowMap`,y.state.pointShadowMap,ze)),i.isSkinnedMesh){E.setOptional(K,i,`bindMatrix`),E.setOptional(K,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(K,`boneTexture`,e.boneTexture,ze))}i.isBatchedMesh&&(E.setOptional(K,i,`batchingTexture`),E.setValue(K,`batchingTexture`,i._matricesTexture,ze),E.setOptional(K,i,`batchingIdTexture`),E.setValue(K,`batchingIdTexture`,i._indirectTexture,ze),E.setOptional(K,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(K,`batchingColorTexture`,i._colorsTexture,ze));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&$e.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(K,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=Ci()),w){if(E.setValue(K,`toneMappingExposure`,R.toneMappingExposure),v.needsLights&&It(D,T),a&&r.fog===!0&&Ge.refreshFogUniforms(D,a),Ge.refreshMaterialUniforms(D,r,ye,ve,F.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=M,t=0;for(let n of F.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}or.upload(K,Nt(v),D,ze)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(or.upload(K,Nt(v),D,ze),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(K,`center`,i.center),E.setValue(K,`modelViewMatrix`,i.modelViewMatrix),E.setValue(K,`normalMatrix`,i.normalMatrix),E.setValue(K,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,S),it.bind(n,S)}}return S}function It(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(e,t,n){let r=Y.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Y.get(e.texture).__webglTexture=t,Y.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Y.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){W=e,U=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=Y.get(e);if(o.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(K.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),G=e.scissorTest,J.viewport(fe),J.scissor(pe),J.setScissorTest(G),le=-1;return}if(o.__webglFramebuffer===void 0)ze.setupRenderTarget(e);else if(o.__hasExternalTextures)ze.rebindTextures(e,Y.get(e.texture).__webglTexture,Y.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Y.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ze.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Y.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ze.useMultisampledRTT(e)===!1?Y.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),G=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),G=we;if(n!==0&&(r=ae),J.bindFramebuffer(K.FRAMEBUFFER,r)&&J.drawBuffers(e,r),J.viewport(fe),J.scissor(pe),J.setScissorTest(G),i){let r=Y.get(e.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Y.get(e.textures[t]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Y.get(e.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,t.__webglTexture,n)}le=-1};function Rt(e){let t=Y.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Y.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){J.bindFramebuffer(K.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+s);let u=Rt(o);if(u.__formatReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&K.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=W===null?null:Y.get(W).__webglFramebuffer;J.bindFramebuffer(K.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Y.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){J.bindFramebuffer(K.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+s);let d=Rt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,f),K.bufferData(K.PIXEL_PACK_BUFFER,a.byteLength,K.STREAM_READ),K.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let p=W===null?null:Y.get(W).__webglFramebuffer;J.bindFramebuffer(K.FRAMEBUFFER,p);let m=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await ie(K,m,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,f),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,a),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(f),K.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ze.setTexture2D(e,0),K.copyTexSubImage2D(K.TEXTURE_2D,n,0,0,o,s,i,a),J.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(ze.setTexture3D(t,0),v=K.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ze.setTexture2DArray(t,0),v=K.TEXTURE_2D_ARRAY):(ze.setTexture2D(t,0),v=K.TEXTURE_2D),J.activeTexture(K.TEXTURE0),J.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,t.flipY),J.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),J.pixelStorei(K.UNPACK_ALIGNMENT,t.unpackAlignment);let y=J.getParameter(K.UNPACK_ROW_LENGTH),b=J.getParameter(K.UNPACK_IMAGE_HEIGHT),x=J.getParameter(K.UNPACK_SKIP_PIXELS),S=J.getParameter(K.UNPACK_SKIP_ROWS),C=J.getParameter(K.UNPACK_SKIP_IMAGES);J.pixelStorei(K.UNPACK_ROW_LENGTH,h.width),J.pixelStorei(K.UNPACK_IMAGE_HEIGHT,h.height),J.pixelStorei(K.UNPACK_SKIP_PIXELS,l),J.pixelStorei(K.UNPACK_SKIP_ROWS,u),J.pixelStorei(K.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Y.get(e),r=Y.get(t),h=Y.get(n.__renderTarget),g=Y.get(r.__renderTarget);J.bindFramebuffer(K.READ_FRAMEBUFFER,h.__webglFramebuffer),J.bindFramebuffer(K.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Y.get(e).__webglTexture,i,d+n),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Y.get(t).__webglTexture,a,m+n)),K.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,K.DEPTH_BUFFER_BIT,K.NEAREST);J.bindFramebuffer(K.READ_FRAMEBUFFER,null),J.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Y.has(e)){let n=Y.get(e),r=Y.get(t);J.bindFramebuffer(K.READ_FRAMEBUFFER,oe),J.bindFramebuffer(K.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,n.__webglTexture,i),T?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,r.__webglTexture,a),i===0?T?K.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):K.copyTexSubImage2D(v,a,f,p,l,u,o,s):K.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,K.COLOR_BUFFER_BIT,K.NEAREST);J.bindFramebuffer(K.READ_FRAMEBUFFER,null),J.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?K.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?K.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):K.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):K.texSubImage2D(K.TEXTURE_2D,a,f,p,o,s,g,_,h);J.pixelStorei(K.UNPACK_ROW_LENGTH,y),J.pixelStorei(K.UNPACK_IMAGE_HEIGHT,b),J.pixelStorei(K.UNPACK_SKIP_PIXELS,x),J.pixelStorei(K.UNPACK_SKIP_ROWS,S),J.pixelStorei(K.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&K.generateMipmap(v),J.unbindTexture()},this.initRenderTarget=function(e){Y.get(e).__webglFramebuffer===void 0&&ze.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ze.setTextureCube(e,0):e.isData3DTexture?ze.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ze.setTexture2DArray(e,0):ze.setTexture2D(e,0),J.unbindTexture()},this.resetState=function(){U=0,ce=0,W=null,J.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return E}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};function Ti(e,t,n){let r=n[0]-t[0],i=n[1]-t[1],a=r*r+i*i,o=a===0?0:Math.max(0,Math.min(1,((e[0]-t[0])*r+(e[1]-t[1])*i)/a));return Math.hypot(e[0]-t[0]-o*r,e[1]-t[1]-o*i)}var Ei=new WeakMap,Di=new WeakMap;function Oi(e,t){let n=Ei.get(e);n||Ei.set(e,n=[]);let r=e.positions.length/3;for(let e=r-t;e<r;e++)n.push(e,32,0)}function ki(e,t,n=!1){let r=Di.get(e);r||Di.set(e,r=[]),r.push(e.positions.length/3-4,t,+n)}function Ai(e,t){let n=Ei.get(e);n||Ei.set(e,n=[]),n.push(t,2900,4500,t+1,5200,3600);for(let e=0;e<10;e++){let r=e*Math.PI/5;n.push(t+e+2,4096+2980*Math.cos(r),4096+2980*Math.sin(r))}}function ji(e,t,n,r,i,a,o=!1){let s=Ei.get(e);s||Ei.set(e,s=[]);let c=e.positions.length/3-4,l=t%8*8192+256,u=(7-(t>>3))*8192+7936,d=l+32*(o?240-n:n),f=l+32*(o?240-i:i),p=u-32*a,m=u-32*r;s.push(c,d,p,c+1,f,p,c+2,f,m,c+3,d,m)}function Mi(e,t,n,r){let i=Ei.get(e);i||Ei.set(e,i=[]);let a=e.positions.length/3-t,o=1/0,s=1/0,c=-1/0,l=-1/0,u=Math.cos(r),d=Math.sin(r),f=[];for(let n=a;n<a+t;n++){let t=e.positions[3*n],r=e.positions[3*n+2],i=t*u+r*d,a=r*u-t*d;f.push([i,a]),o=Math.min(i,o),c=Math.max(i,c),s=Math.min(a,s),l=Math.max(a,l)}f.forEach(([e,t],r)=>i.push(a+r,n%8*8192+256+(e-o)*7680/Math.max(c-o,.01),256+(t-s)*7680/Math.max(l-s,.01)))}function Ni(e,t){let n=Di.get(e)??[],r=new Uint16Array(e.positions.length/3*2),i=8192;for(let e=0;e<n.length;e+=3){let t=n[e]*2,a=n[e+1],o=a%8*i+256,s=(7-(a>>3))*i+256,c=n[e+2]?o+7680:o,l=n[e+2]?o:o+7680;r.set([c,s,l,s,l,s+7680,c,s+7680],t)}let a=Ei.get(e)??[];for(let e=0;e<a.length;e+=3)r[a[e]*2]=a[e+1],r[a[e]*2+1]=a[e+2];return t.setAttribute(`uv`,new G(r,2,!0)),t}var Pi={brick:40,stone:41,block:42},Fi=[`#b86349`,`#f1d8ae`,`#9ecbc5`,`#e4a991`,`#80a0ae`,`#f6eddd`],Ii=[`#99312b`,`#196351`,`#244d81`,`#925225`,`#a52736`,`#285285`,`#356861`,`#823a34`],Li=[`चिया घर`,`औषधि पसल`,`पुस्तक पसल`,`बेकरी`,`मःमः घर`,`कपडा पसल`,`किराना`,`खाजा घर`],Ri=[`TEA HOUSE`,`PHARMACY`,`BOOKS`,`BAKERY`,`MOMO`,`TEXTILES`,`GROCERY`,`SNACKS`];function zi(){let e=document.createElement(`canvas`);e.width=e.height=2048;let t=e.getContext(`2d`),n=(e,n,r,i,a)=>{t.fillStyle=a,t.fillRect(e,n,r,i)};n(0,0,2048,2048,`white`);function r(e){t.setTransform(1,0,0,1,e%8*256+8,Math.floor(e/8)*256+8)}let i=q(5827),a=`#1d181654`,o=`#292c30`,s=`#f3e2ca`,c=(e,n,r,i,a)=>{let o=t.createLinearGradient(0,n,0,n+i);o.addColorStop(0,a),o.addColorStop(1,`transparent`),t.fillStyle=o,t.fillRect(e,n,r,i)};function l(e,r,a,o,s,l,u){let d=s===4,f=(s+u+l)%4,p=d?`#81aec3`:`#8d9faa`,m=t.createLinearGradient(0,r,0,r+o);m.addColorStop(0,`#28363b`),m.addColorStop(.33,p),m.addColorStop(.62,d?`#4a788a`:`#485863`),m.addColorStop(1,`#18242c`),t.fillStyle=m,t.fillRect(e,r,a,o);let h=r+o*(d?.55:.48);for(let t=0;t<a;){let s=Math.min(a-t,17+i()*41),c=h-26*i();if(n(e+t,c,s,r+o-c,`#141e2a65`),n(e+t,c,s,2,`#c5ceca66`),s>20){n(e+t+4,c-8,9,8,`#20242dad`),n(e+t+3,c-9,11,2,`#37414aaa`);for(let r=4;r<s-5;r+=12)n(e+t+r,c+10,6,8,`#c6b79937`)}t+=s}if((l===1||l===3)&&!d){let t=[`#9b664d`,`#b6926a`,`#b8a699`,`#cb9854`][f],i=a*(f===2?1:.29+f*.12),s=u%2==0?e:e+a-i;n(s,r+31,i,o-31,t);for(let e=1;e<i-4;e+=7)n(s+e,r+31,2,o-31,`#452e2761`),n(s+e+3,r+31,2,o-31,`#feeaca58`);c(s,r+31,i,o*.67,`#21161c94`)}else if(d&&f===1||l===0&&f===0){let t=r+o*(.4+i()*.47);for(let i=r+30;i<t;i+=6)n(e,i,a,4,`#aebaba92`),n(e,i+4,a,2,`#0f233677`)}if(!d&&(l===2||l===0)){for(let t=e+12;t<e+a-3;t+=15)n(t,r+30,2,o-30,`#191a1ce0`);for(let t=r+59;t<r+o;t+=28)n(e,t,a,2,`#191a1ce0`)}d&&(n(e,r,a,o,[`#86b6c429`,`#41687525`,`#2039533f`,`#89a7c02a`][f]),(l===2||l===4)&&(n(e,r+o*.72,a,o*.28,`#263f54a8`),n(e,r+o*.72,a,3,`#bfdaeb73`))),n(e,r,4,o,`#07131e87`),n(e+a-2,r,2,o,`#ccdeeb75`),n(e,r+o-3,a,3,`#091c2bb0`),c(e,r+32,a,23,`#10202e9c`)}function u(e,t,r,i,o){n(e-1,t+3,r+3,i+2,a),n(e,t,r,i,o),n(e,t,2,i,`#f2be8174`);for(let a=5;a<i-5;a+=7)n(e+4,t+a,r-8,3,`#26170ed6`),n(e+4,t+a+3,r-8,1,`#ffc38399`);n(e,t+i/2,r,6,o);for(let a of[12,i-12])n(e+3,t+a,r-6,3,`#272323`)}function d(e){let t=e?`#50281d35`:`#6753402d`;for(let e=0;e<3;e++){let r=i()*233,a=e?0:218,o=(e?40:20)*i()+8;for(let s=0;s<14;s++){let s=i()*o,c=i()*22-11;n(r+c,a,1+i()*5,(e?1:-1)*s,`#674e360c`),n(r+c,a+(e?1:-1)*s,1+i()*3,2,t)}}}for(let e=0;e<6;e++)for(let p=0;p<8;p++){if(e===5&&p<6)continue;r(e*8+p),t.save(),t.beginPath(),t.rect(-8,-8,256,256),t.clip();let m=e===0,h=e===4,g=e===5,_=p===7,v=m?`#3d221c`:p===3?`#52403b`:o,y=m?`#704031`:h?`#a6b7b7`:s;if(n(-8,-8,256,256,Fi[e]),m){let e=[`#904833`,`#aa543e`,`#9c4e36`,`#ba6044`,`#b5644b`,`#c37853`];n(-8,-8,256,256,`#cc906e`);for(let t=-1;t<31;t++){for(let r=-1;r<11;r++){let a=r*24+t%2*12;n(a,t*8,23,7,e[Math.floor(i()*e.length)]),i()<.36&&n(a+1,t*8+6,20*i(),1,`#ffcd992d`)}n(-8,t*8,256,1,`#47211f47`)}}if(h||d(m),c(-8,0,256,54,`#30201c66`),n(-8,219,256,29,g?s:m?v:`#49352427`),n(-8,218,256,4,`#fff6d977`),n(-8,222,256,2,`#32150552`),p===6&&!g){t.restore();continue}let b=_?106:h?229:p===2?96:p===5?182:146,x=120-b/2,S=h?10:g?26:43,C=_?232-S:h?212:138;if(n(x-10,S+13,b+23,C+3,a),n(x-9,S-7,b+18,C+15,`#482e224a`),n(x-8,S-6,b+16,C+12,y),t.save(),g&&(t.beginPath(),t.roundRect(x,S,b,C,[b*.45,b*.45,0,0]),t.clip()),n(x,S,b,C,v),m||_)for(let e=0;e<b;e+=3)n(x+e,S+i()*25,1,C-30,i()<.5?`#f4be7742`:`#1c0a0c77`);let w=_?2:m?3:p===5?4:2;for(let r=0;r<w;r++){let a=x+5+r*(b-6)/w,o=(b-6)/w-4;if(m&&!_){t.save(),t.beginPath();let e=p%2?o*.48:2;t.roundRect(a,S+6,o,C-11,[e,e,0,0]),t.strokeStyle=`#a36c48`,t.lineWidth=3,t.stroke(),t.clip(),n(a,S+6,o,C-11,`#1b1513`),(p===1||p===4)&&r%2==0&&c(a,S+41,o,110,`#e09844bf`),t.strokeStyle=p===2?`#96684b`:`#875739`,t.lineWidth=2,t.beginPath();for(let e=-60;e<C+60;e+=11)for(let n of[-1,1])t.moveTo(a,S+e),t.lineTo(a+o,S+e+n*o);t.stroke(),n(a,S+7,3,C-12,`#210f0da8`),n(a+o-3,S+7,3,C-12,`#210f0da8`),t.restore()}else if(_&&!h){n(a,S+6,o,C-11,`#684032`),n(a+1,S+7,o-2,24,`#221a18`);for(let e=0;e<3;e++)n(a+3+e*(o-4)/3,S+9,(o-8)/3,20,`#495050`);for(let e of[S+42,S+110]){n(a+4,e,o-8,60,`#c17e46`),n(a+6,e+2,o-12,56,`#332017`),n(a+9,e+6,o-18,50,`#78432b`);for(let t=0;t<o-20;t+=5)n(a+10+t,e+7,1,46,i()<.5?`#c9926659`:`#46251b77`);c(a+9,e+6,o-18,15,`#24110f88`)}let e=r===0?a+o-8:a+8;f(e,S+97,4,5,`#cf9951`),f(e,S+99,2,3,`#5e3319`),n(e-1,S+98,2,14,`#f4c678`)}else l(a,S+6,o,C-11,e,p,r)}if(n(x,S+33,b,5,v),(p===2||g||m)&&n(x,S+C*.72,b,4,v),n(x,S+33,b,1,`#ffdcb15c`),c(x,S,b,28,`#15110ee0`),t.restore(),n(x-14,S-9,b+28,8,y),n(x-11,S+C+3,b+22,8,y),n(x-11,S+C+3,b+22,2,`#fff3bc6c`),n(x-11,S+C+10,b+22,2,`#271f1e9d`),c(x-11,S+C+12,b+22,25,`#331e1464`),(p===2||p===4)&&!h){let t=p===2?44:26,n=[`#5e3325`,`#405c51`,`#513937`,`#436359`][e];u(x-10-t,S,t,C,n),u(x+b+10,S,t,C,n)}if(m){for(let e of[S-9,S+C+2]){n(x-11,e,b+22,9,`#42251b`),n(x-11,e,b+22,1,`#bd825d`);for(let t=x-8;t<x+b+9;t+=8)n(t,e+2,4,5,`#925537`)}for(let e of[x-8,x+b]){n(e,S,8,C,`#502d20`),n(e+1,S,1,C,`#bc7a4d`);for(let t of[S,S+C-12])n(e-2,t,12,10,`#854b2e`)}}t.restore()}function f(e,n,r,i,a){t.fillStyle=a,t.beginPath(),t.ellipse(e,n,r,i,0,0,Math.PI*2),t.fill()}function p(e,t){n(e,89,73,126,`#773d27`);for(let t=0;t<73;t+=6)n(e+t,89,1,126,`#28130d6b`);if(c(e,88,73,38,`#ffe1a763`),n(e,151,73,3,`#d59a5a`),n(e,154,73,5,`#311911`),c(e,159,73,27,`#2c160e99`),n(e+34,82,2,24,o),f(e+35,107,9,5,`#ffc476`),f(e+35,109,7,2,`#fff5c0`),e>120&&t!==3){n(e+5,115,62,34,`#c4985c`),n(e+7,117,58,30,`#1b3231`);for(let t=0;t<4;t++)n(e+11,121+t*6,17+i()*17,2,`#eee6d4c5`),n(e+50,121+t*6,9,2,`#efd17bbf`)}else if(t===4){for(let t=0;t<4;t++)n(e+9,145-t*7,38,6,`#a09c96`),n(e+15,145-t*7,5,6,`#e3dacc`);f(e+28,122,19,4,`#c6c2ba`),n(e+25,115,6,4,o),n(e+51,133,9,18,`#bb3425`)}else if(t===3)for(let t of[132,151]){n(e,t-2,73,2,`#eed894`);for(let r=0;r<4;r++){let i=e+10+r*17;f(i,t-6,7,5,`#de8c3c`),n(i-3,t-10,6,2,`#ffc17f`)}}else if(t===7)for(let t=0;t<3;t++){let r=e+12+24*t;f(r,141,10,8,`#b0a398`),n(r-10,135,20,7,`#e5d8bd`),f(r,135,10,3,[`#a4411b`,`#bb8629`,`#5c6e34`][t])}else{n(e+9,128,30,23,`#252521`),n(e+9,128,30,6,`#c99962`);for(let t=0;t<3;t++)n(e+43+t*9,142,7,9,`#ffebbf`),n(e+43+t*9,141,7,2,`#d3924e`)}}function m(e,t){let r=t===1?[`#ebe9db`,`#c1d2e4`,`#acd6ce`,`#cde1eb`,`#d3c7a7`]:[`#cc9748`,`#af3b26`,`#78544c`,`#3a7a71`,`#eed7a6`],a=t===2?6:t===1?11:14;for(let o=115;o<=215;o+=25){n(e,o,73,4,`#997350`),n(e,o,73,1,`#ebce8c`),c(e,o+4,73,9,`#25150f94`);for(let s=e+1;s+a<e+73;s+=a){let e=t===1?14:10+i()*11,c=r[Math.floor(i()*r.length)];t===6&&o<165?(n(s+1,o-e,a-4,e,c),n(s+3,o-e-4,a-8,5,c),n(s+3,o-e-5,a-8,2,`#e2dfcb`)):n(s,o-e,a-1,e,c);let l=t===1?`#327c98`:`#ebdfbbab`;n(s+1,o-e+3,a-3,t===2?1:4,l),n(s+a-3,o-e,2,e,`#1e130d42`)}}}for(let e=0;e<8;e++){if(r(48+e),n(-8,-8,256,256,`#977f67`),n(8,62,224,168,`#211d1b`),e===5){for(let e=0;e<19;e++){let t=13+e*11.3;n(t,119,10,93+i()*13,[`#ab3f38`,`#b9a375`,`#326c72`,`#912b41`,`#3e6184`][e%5]),n(t+1,123,3,87,`#ffefd333`),n(t+7,122,3,88,`#1510124d`);let r=193+e%4*4;n(t,r,10,3,`#f4c987`),n(t,r+6,10,1,`#e8c386`);for(let e=0;e<3;e++)n(t+e*3,r+8,1,4+i()*9,`#e6d3ad8f`)}for(let e=0;e<10;e++)n(10,65+e*7,220,6,`#637b88`),n(10,65+e*7,220,2,`#a9bcc2`),n(10,70+e*7,220,1,`#343f49`),n(10,67+e*7,220,2,`#81959f`);for(let e of[12,217])n(e,63,11,77,`#1c191970`);n(10,134,220,6,`#303b43`),n(106,131,26,4,`#d3d0bc`),n(109,132,20,2,`#342922`),c(10,140,220,25,`#191210cc`)}else{let r=e===1||e===2;n(12,72,216,23,r?`#bbced0`:`#dba25f`),n(90,95,61,128,r?`#49585d`:`#493128`),n(103,110,34,76,r?`#232f3a`:`#221818`),c(90,95,61,93,r?`#d8eceb95`:`#ffbb6d78`),n(103,101,35,3,`#fffade`);for(let e=0;e<4;e++)n(90,185+e*e*3,61,1+e*.34,`#edd6b444`);for(let e=0;e<3;e++)n(22+e*75,80,43,6,`#fff8e3`);for(let t of[14,153])e===0||e===3||e===4||e===7?p(t,e):m(t,e);e===1&&(n(110,123,18,52,`#3fba6e`),n(93,140,52,18,`#3fba6e`));let i=t.createLinearGradient(0,75,0,222);i.addColorStop(0,`#bde1ff45`),i.addColorStop(.5,`#83b0c22b`),i.addColorStop(1,`#161b2708`),t.fillStyle=i,t.fillRect(11,68,218,158);for(let e of[28,153])t.fillStyle=`#c0e5ff17`,t.beginPath(),t.moveTo(e,207),t.lineTo(e+38,89),t.lineTo(e+57,89),t.lineTo(e+19,207),t.fill();for(let e of[13,156])n(e,178,70,2,`#d0b089`),n(e+1,179,70,4,`#1e151477`);for(let e of[10,87,150,226])n(e,64,4,165,`#ccc9b9`);for(let e of[14,91,154,222])n(e,65,3,163,`#17182070`);n(140,139,4,35,`#efc477`),n(140,139,1,35,`#f9eccc`),n(11,218,218,7,`#564637`)}c(8,62,224,55,`#0f0804b5`);for(let e of[8,229])n(e,62,4,169,`#251c1a99`);n(-8,230,256,18,`#ae9c84`),n(-8,230,256,3,s)}r(56),t.clearRect(0,0,240,240);for(let e=0;e<88;e++){let e=i()**.59*97,n=i()*Math.PI*2,r=120+e*Math.cos(n),a=120+e*Math.sin(n);for(let e=0;e<21;e++){let e=i()*25,n=i()*Math.PI*2,o=Math.floor(135+i()*120);t.fillStyle=`rgb(`+[o,o,o].join(`,`)+`)`,t.beginPath(),t.ellipse(r+Math.cos(n)*e,a+Math.sin(n)*e,3+i()*5,1.5+i()*2.8,n,0,Math.PI*2),t.fill()}}for(let e=57;e<64;e++)if(r(e),n(-8,-8,256,256,[`#bcb2a4`,`#afa59b`,`#99533a`,`#365f80`,`#374956`,`#f8ebe0`,`#a44e39`][e-57]),e<59){for(let e=0;e<600;e++)n(i()*240,i()*240,i()*20,i()*14,i()>.5?`#4c443610`:`#fff8e314`);for(let e=38;e<240;e+=60)n(0,e,240,1,`#4436264a`);for(let e=0;e<4;e++)c(0,0,240,18,`#3e332784`),t.translate(240,0),t.rotate(Math.PI/2)}else if(e===63){let e=t.createLinearGradient(0,0,240,0),r=[`#655f59`,`#585758`,`#4e4d4f`,`#5b5959`,`#4e4d4f`,`#585758`,`#655f59`];for(let[t,n]of[0,.15,.29,.5,.71,.85,1].entries())e.addColorStop(n,r[t]);t.fillStyle=e,t.fillRect(-8,-8,256,256);for(let e=0;e<3900;e++)n(i()*240,i()*240,1+i()*2,1+i()*2,i()<.5?`#211b163b`:`#fff0d321`)}else if(e===59)for(let e=0;e<240;e+=15)for(let t=0;t<240;t+=9)n(t,e,8,14,i()>.5?`#68302c48`:`#f98d612d`),n(t,e,2,15,`#61221488`),n(t+3,e,2,14,`#ffa78069`),n(t,e,9,2,`#43271f90`);else if(e===60)for(let e=0;e<240;e+=5)n(e,0,2,240,`#84b2cd`),n(e+2,0,2,240,`#254763`);else if(e===61)for(let e=0;e<240;e+=12){let t=e%60?`#547797`:`#bacad0`;n(e,0,1,240,t),n(0,e,240,1,t)}else for(let e=0;e<240;e+=24)n(e,0,12,240,`#a9412f`);for(let e of Object.values(Pi)){r(e);let a=e===Pi.brick,o=e===Pi.block,s=a?[`#b2755b`,`#ad7056`,`#b67f65`,`#be8568`,`#a76e58`]:o?[`#aa9483`,`#bca28e`,`#b29781`,`#957f72`,`#b49683`]:[`#97938b`,`#8b8985`,`#9f9a93`,`#909089`,`#a7a196`],c=a?24:o?30:48,l=a?12:o?20:30;n(-8,-8,256,256,a?`#6f4c3c`:`#67655f`),t.save(),t.beginPath(),t.rect(-8,-8,256,256),t.clip();for(let e=-1;e<=240/l;e++){let r=l*e;for(let a=-1;a<=240/c;a++){let u=a*c+(e%2?c/2:0),d=s[Math.floor(i()*s.length)];t.beginPath(),t.roundRect(u+.5,r+.5,c-1,l-1,o?3:1),t.fillStyle=d,t.fill(),n(u+2,r+1,c-4,1,`#fff4dc56`),n(u+1,r+2,1,l-4,`#fff4dc36`),n(u+2,r+l-2,c-4,1,`#402d263c`);for(let e=0;e<7;e++)n(u+1+i()*(c-4),r+1+i()*(l-3),i()*2.1,1,i()<.5?`#1b191533`:`#fff9df36`)}}t.restore()}function h(e){let i=e?[`मःम`,`फलफूल`,`चिया घर`]:[`MOMO`,`FRUIT`,`CHIYA`];for(let e=0;e<3;e++)r(43+e),n(-8,-8,256,256,[`#992e26`,`#11554a`,`#265173`][e]),n(1,10,238,218,`#f6d7a2`),n(4,18,232,202,[`#992e26`,`#11554a`,`#265173`][e]),t.textAlign=`center`,t.save(),t.scale(1,3),t.font=`bold 48px "Noto Sans Devanagari Variable", sans-serif`,t.fillStyle=`#fff3d8`,t.fillText(i[e],120,57,206),t.restore();for(let i=0;i<8;i++){r(48+i),n(-8,-8,256,70,Ii[i]);let a=i===1||i===2,o=[`#f8bf65`,`#3cba7c`,`#9ddbe6`,`#ffe5ab`,`#ffb03a`,`#d3ad6b`,`#f0b545`,`#f7d59e`][i];a&&n(4,3,232,54,`#f9edd4`),n(0,0,240,2,o),n(0,56,240,4,o);for(let e of[8,226])n(e,12,5,35,o),n(e,6,5,3,o);c(0,0,240,10,`#240f0e5c`),t.textAlign=`center`,t.fillStyle=a?Ii[i]:`#fff5de`,e?(t.font=`bold 32px "Noto Sans Devanagari Variable", sans-serif`,t.fillText(Li[i],120,36,199),t.fillStyle=a?Ii[i]:o,t.font=`bold 13px sans-serif`,t.fillText(Ri[i],120,51,177)):(t.font=`bold 30px sans-serif`,t.fillText(Ri[i],120,40,200))}}h(!1);let g=new Pe(e);return g.colorSpace=Ve,g.anisotropy=4,document.fonts&&document.fonts.load(`bold 32px "Noto Sans Devanagari Variable"`,`नेपाली`).then(e=>{e.length&&(h(!0),g.needsUpdate=!0)}).catch(()=>{}),g}var Bi=-1.65;function Vi(e){let t=[];for(let n of e)if(n.kind===`river`)for(let e=1;e<n.ring.length;e++){let r=n.ring[e-1],i=n.ring[e];Ti([0,0],r,i)<480&&t.push({a:r,c:i})}return t}function Hi(e){let t=new Map;for(let n of Vi(e)){let{a:e,c:r}=n,i=(e,t)=>Math.max(1,Math.floor((Math.min(e,t)+489)/10)),a=(e,t)=>Math.min(100,Math.ceil((Math.max(e,t)+521)/10));for(let o=i(e[0],r[0]);o<=a(e[0],r[0]);o++)for(let s=i(e[1],r[1]);s<=a(e[1],r[1]);s++){if(Ti([o*10-505,s*10-505],e,r)>18)continue;let i=101*o+s,a=t.get(i);a?a.push(n):t.set(i,[n])}}return t}function Ui(e,t,n,r,i){let a=e.positions.length/3;for(let o=0;o<=4;o++)for(let s=0;s<=4;s++){let c=[n-10+o*2.5,r-10+s*2.5],l=10.5;for(let e of i)l=Math.min(l,Ti(c,e.a,e.c));let u=Math.min(1,(10.5-l)/3);e.vertex([c[0],-.1-2.1*u,c[1]],l<8.5?`#756955`:t(...c).color);let d=a+o*5+s;o&&s&&e.indices.push(d-6,d-5,d,d,d-1,d-6)}}function Wi(e,t){let n=Vi(e),r=[];if(!n.length)return r;function i(e,t,i,a){let o=t[0]-e[0],s=t[1]-e[1],c=Math.hypot(o,s);if(!(c<.1||Ti([0,0],e,t)>268))for(let{a:l,c:u}of n){if(Math.max(e[0],t[0])<Math.min(l[0],u[0])||Math.min(e[0],t[0])>Math.max(l[0],u[0])||Math.max(e[1],t[1])<Math.min(l[1],u[1])||Math.min(e[1],t[1])>Math.max(l[1],u[1]))continue;let n=u[0]-l[0],d=u[1]-l[1],f=o*d-s*n,p=Math.abs(f)/(c*Math.hypot(n,d));if(!Number.isFinite(p)||p<.43)continue;let m=((l[0]-e[0])*d-(l[1]-e[1])*n)/f,h=((l[0]-e[0])*s-(l[1]-e[1])*o)/f;if(m<0||m>1||h<0||h>1)continue;let g=e[0]+o*m,_=e[1]+s*m;if(Math.hypot(g,_)>268||r.some(e=>Math.hypot(e.x-g,e.z-_)<e.edge+i/2+1.1))continue;let v=i/2+(a?.15:i>=5?1.83:.29);r.push({x:g,z:_,angle:Math.atan2(s,o),half:Math.min(21,9.7/p),edge:v,foot:a})}}for(let e of t)for(let{a:t,b:n}of e.segments)i(t,n,e.width,!1);for(let t of e)if(t.kind===`lane`||t.kind===`local`)for(let e=1;e<t.ring.length;e++)i(t.ring[e-1],t.ring[e],t.width??(t.kind===`lane`?2:4.5),!0);return r}function Gi(e,{x:t,z:n,angle:r,half:i,edge:a,foot:o},s){let c=Math.cos(r),l=Math.sin(r),u=(e,r,i)=>[t+e*c-i*l,r,n+e*l+i*c],d=(t,n,i,a,o,s,c)=>e.box(...u(t,n,i),a,o,s,c,r),f=i*2,p=Math.ceil(f/(s?2.6:3.1)),m=f/p,h=s?`#993627`:`#c5c2ad`,g=s?`#91806b`:`#8a8981`,_=o?.007:.061,v=s?6.5:7.6;for(let t of[-1,1]){d(t*v,-.96,0,1.35,1.95,a*2+.33,g),d(t*v,-.31,0,1.69,.31,a*2+.51,`#635d56`);for(let e=0;e<p;e++){let n=-i+(e+.5)*m;if(t===1&&d(n,_-.144,0,m+.015,.28,a*2+.25,g),d(n,_-.19,t*a,m+.01,.12,.39,`#524e48`),s)d(n,.49,t*a,m+.01,.96,.31,`#eee0c2`),d(n,1,t*a,m+.02,.13,.41,h),d(n,.23,t*a,m+.01,.08,.34,`#ba5d40`);else{d(n,.185,t*a,m,.33,.29,g);for(let e of[.53,.81,1.1])d(n,e,t*a,m+.02,.086,.09,e===1.1?`#c8b995`:`#585e5a`)}}for(let e=0;e<=p;e++){let n=-i+e*m;d(n,.52,t*a,.23,1.22,.27,s?`#d6c2a6`:e%2?`#eee2cc`:`#393b3c`),d(n,1.17,t*a,.29,.1,.34,h)}if(s)for(let n=0;n<16;n++){let r=(e,n)=>{let r=e*Math.PI/16;return u(-5.96*Math.cos(r),-1.64+1.13*Math.sin(r)+n,t*a)};e.quad(r(n,0),r(n+1,0),u(-5.96*Math.cos((n+1)*Math.PI/16),-.22,t*a),u(-5.96*Math.cos(n*Math.PI/16),-.22,t*a),g),e.quad(r(n,-.03),r(n+1,-.03),r(n+1,-.2),r(n,-.2),n%2?`#615449`:`#796856`)}else d(0,-.82,t*(a-.28),.85,1.54,1.19,`#736e64`),d(0,-.42,t*(a-.28),1.4,.28,1.38,`#655e56`)}}function Ki(e,t){let[n,r]=e[t];function i(t,i){let a=e[t];if(!a)return[0,0];let o=a[0]-n,s=a[1]-r,c=i/Math.max(.001,Math.hypot(o,s));return[-s*c,o*c]}let[a,o]=i(t-1,-1),[s,c]=i(t+1,1),l=Math.max(.92,1+a*s+o*c);return[(a+s)/l,(o+c)/l]}function qi(e,t,n){for(let r=1;r<t.length;r++){let i=t[r-1],a=t[r];if(Ti([0,0],i,a)>472)continue;let o=a[0]-i[0],s=a[1]-i[1],c=Math.hypot(o,s);if(c<.1)continue;let l=Math.ceil(c/4.6),u=Ki(t,r-1),d=Ki(t,r),f=(e,t,n)=>[i[0]+o*e+(u[0]+(d[0]-u[0])*e)*t,n,i[1]+s*e+(u[1]+(d[1]-u[1])*e)*t];for(let t=0;t<l;t++){let r=t/l,i=(t+1)/l,[a,,o]=f((t+.5)/l,0,0),s=Math.hypot(a,o);if(s>450)continue;let c=q(Math.imul(Math.round((a-n[0])*10),45927)^Math.round((o-n[1])*10)),u=Math.hypot(a-n[0],o-n[1])<122,d=s<158,p=(t,n,a,o,s)=>e.quad(f(r,t,n),f(r,a,o),f(i,a,o),f(i,t,n),s);for(let t of[-1,1])if(p(t*4.6,Bi,t*6.1,Bi,u?`#737257`:`#6e7764`),d&&Oi(e,4),u&&s<255){for(let e=0;e<8;e++){let n=5.86+e*.41,r=-1.52+e*.205;p(t*n,r-.235,t*n,r,`#5d5447`),p(t*n,r,t*(n+.41),r,e%2?`#afa38e`:`#908977`),d&&p(t*n,r+.005,t*(n+.056),r+.005,`#c4b59c`)}p(t*9.14,-.1,t*9.14,.092,`#8f7161`),p(t*9.14,.092,t*10.68,.092,`#b39881`)}else if(p(t*5.86,-1.76,t*6.84,-1.26,`#837863`),p(t*6.84,-1.26,t*8.51,-.26,c()>.5?`#978b74`:`#8f836e`),p(t*8.51,-.26,t*10.9,-.054,`#9e9278`),s<235&&(p(t*6.84,-1.23,t*6.97,-1.19,`#655948`),p(t*8.51,-.27,t*8.67,-.02,`#897867`),p(t*8.67,-.02,t*9.3,-.02,`#bfaf95`)),d){let[n,,i]=f(r+c()/l,t*(6.36+c()*.4),0);e.drum(n,-1.52,i,.34,.22,.18+c()*.17,`#8e8977`,5)}if(p(-4.6,Bi,4.6,Bi,u?`#556049`:`#446563`),d&&Oi(e,4),s<216)for(let t=0;t<(d?7:2);t++){let t=r+c()*.72/l,n=(c()-.5)*11,i=.012+c()*.039,a=-1.6239999999999999,o=t+(.045+c()*.21)/l;e.quad(f(t,n,a),f(t,n+i,a),f(o,n+i+.03,a),f(o,n+.03,a),c()>.34?`#94a68a`:`#344941`)}}}}function Ji(e,t,n,r){let i=U([85.3486653,27.7104646],r);for(let n of t)n.kind===`river`&&qi(e,n.ring,i);for(let r of Wi(t,n))Gi(e,r,r.foot&&Math.hypot(r.x-i[0],r.z-i[1])<100)}function Yi(e,t,n,r,i,a){let o=n()*6.28,s=[];for(let e=0;e<23;e++){let t=e*Math.PI*2/23,r=.81+.15*Math.sin(t*3+o)+.09*Math.sin(t*5-o)+n()*.18;s.push([Math.cos(t)*r*a,Math.sin(t)*r*i])}e.polygon(s.map(([e,n])=>t(e*1.12,n*1.17)),r+.009,`#444242`),e.polygon(s.map(([e,n])=>t(e,n)),r+.016,`#475050`),Oi(e,s.length);for(let o of[-1,1]){let s=a*(1.11+n()*.15)*o,c=i*(.12+n()*.15);e.strip(t(s-c,0),t(s+c,0),c,r+.014,`#62696b`)}}function Xi(e,t,n,r){let i=.42+n()*.74,a=.19+n()*.31,o=[];for(let e of[-1,1])for(let t=0;t<=5;t++)o.push([e*i*(1-t*.4),e*(a+n()*.045)]);e.polygon(o.map(([e,n])=>t(e*1.04,n*1.12)),r+.007,`#403d3b`),e.polygon(o.map(([e,n])=>t(e,n)),r+.012,n()>.34?`#4a4847`:`#696561`);for(let o=0;o<7;o++){let s=(n()-.5)*i*2,c=(n()-.5)*a*2;e.strip(t(s,c),t(s+.03+n()*.065,c),.018+n()*.03,r+.014,o%2?`#575454`:`#716a62`)}}function Zi(e,t,n,r){let i=.65+n()*.8,a=0,o=t(-i,0);for(let s=1;s<=11;s++){let c=i*(2*s/11-1);a+=(n()-.48)*.27;let l=t(c,a);if(e.strip(o,l,.012+n()*.025,r+.011,`#383637`),s===4||s===7){let i=t(c+.08,a-.14);e.strip(l,i,.018,r+.011,`#434040`),e.strip(i,t(c+.27,a-.21-n()*.16),.012,r+.011,`#484444`)}o=l}}function Qi(e,t,n){let[r,i]=t(0,0);e.drum(r,n,i,.37,.37,.011,`#716860`,12),e.drum(r,n+.011,i,.32,.32,.005,`#363737`,12),e.drum(r,n+.016,i,.29,.29,.005,`#575553`,12);for(let r=-3;r<=3;r++){let i=Math.sqrt(.067-r*r*.0049);e.strip(t(-i,r*.07),t(i,r*.07),.023,n+.024,`#343432`)}}function $i(e,t){let{road:n,width:r,length:i}=t,a=[...n.id].reduce((e,t)=>Math.imul(e,31)+t.charCodeAt(0),91),o=r<5,s=r/2;for(let r=5;r<i-3;r+=o?10:7.5){let i=q(a^Math.imul(Math.round(r*10),36691)),c=t.at(r+i()*1.6);if(Math.hypot(c.x,c.z)>102)continue;let l=i()>.5?1:-1,u=Math.cos(c.angle),d=Math.sin(c.angle),f=e=>(t,n)=>[c.x+t*u-d*(e+n),c.z+t*d+u*(e+n)],p=i(),m=o?.091:.09,h=l*(s*(.34+i()*.32));if(p<.27?Yi(e,f(l*(s-(o?.73:1.08))),i,m,o?.36:.45+i()*.32,.82+i()*1.33):p<.36?Qi(e,f(h),m):n.highway!==`residential`&&n.highway!==`living_street`&&(p<.64?Xi(e,f(h),i,m):Zi(e,f(h),i,m)),o)continue;let g=f(l*(s-.26));for(let t=0;t<9;t++){let n=(i()-.5)*3.7,r=-l*i()*.36;e.strip(g(n,r),g(n+i()*.16+.045,r),.014+i()*.042,m+.017,t%3?`#7e7465`:`#514a43`)}}}function ea(e,t,n,r){let i=t.width/2;for(let a=1;a<t.segments.length;a++){let{a:[o,s],angle:c}=t.segments[a],l=t.segments[a-1].angle,u=Math.atan2(Math.sin(c-l),Math.cos(c-l));if(Math.abs(u)<.008||Math.hypot(o,s)>210)continue;let d=u<0?1:-1,f=(e,t,n)=>[o-Math.sin(l+u*e)*t*d,n,s+Math.cos(l+u*e)*t*d],[p,,m]=f(.5,i+1,0);if(!n&&r([p,m]))continue;let h=Math.ceil(Math.abs(u)*i/.56);for(let t=0;t<h;t++){let r=t/h,a=(t+1)/h,o=(t,n,i,o)=>e.quad(f(r,t,i),f(a,t,i),f(a,n,i),f(r,n,i),o);o(0,i,.091,n?`#908479`:`#585758`),n?o(i-.12,i,.099,`#706963`):(o(i-.42,i-.32,.12,`#c8a958`),o(i-.31,i,.104,`#787368`),o(i+.21,i+1.98,.205,`#a79887`),o(i-.015,i+.23,.23,`#d3c8b3`),e.quad(f(r,i-.015,.075),f(r,i-.015,.23),f(a,i-.015,.23),f(a,i-.015,.075),`#aaa08d`))}}}function ta(e,t,n,r,i,a,o,s){if(r<2.3)return;let c=q(Math.imul(s,103123)),l=c()>.5?1:-1,u=Math.cos(i),d=Math.sin(i),f=r*(.35+c()*.3),p=l*(a*.5-.52),m=(e,n)=>[t[0]+(f+e)*u-(p+n)*d,t[1]+(f+e)*d+(p+n)*u],h=c();if(h<.16)Yi(e,m,c,o,.16+.11*c(),Math.min(r*.28,.4+c()*.76));else if(h<.23)Qi(e,m,o);else if(h<.46){let t=.36*l;e.strip(m(-.32,t),m(.32,t),.235,.043,`#383431`);for(let n=-3;n<=3;n++)e.strip(m(n*.084-.02,t),m(n*.084+.02,t),.23,.048,`#756f68`)}else h<.6&&e.strip(t,n,.031,o+.006,`#635446`,p)}var na=[[`#263e31`,`#415b36`,`#657b39`,`#93a555`],[`#253c36`,`#33513f`,`#496a49`,`#819554`],[`#42462a`,`#59602f`,`#758444`,`#a0a954`],[`#343c32`,`#555444`,`#9776a5`,`#c299ce`]];function ra(e,t,n,r,i,a,o,s){let c=e.positions.length/3,l=s()*6.28;t*t+r*r<26244&&Ai(e,c),e.vertex([t,n-a,r],o[0]),e.vertex([t,n+a,r],o[3]);for(let u=0;u<10;u++){let d=l+u*Math.PI/5,f=i*(.62+s()*.5),p=u%2?1:-1;e.vertex([t+Math.cos(d)*f,n+a*(p*.4+(s()-.5)*.45),r+Math.sin(d)*f],o[s()<.3?2+p:p>0?2:1]);let m=c+2+(u+1)%10,h=c+2+(u+2)%10,g=c+2+u;u%2?e.indices.push(c+1,h,g,g,h,m):e.indices.push(c,g,h,g,m,h)}}function ia(e,t,n,r,i){let a=na[i()>.5?0:2];if(ra(e,t,r*.35,n,r*.7,r*.56,a,i),!(t*t+n*n>7744))for(let o=0;o<3;o++){let s=o*2.095+t+n,c=t+r*.36*Math.cos(s),l=n+r*.36*Math.sin(s);ra(e,c,r*.49,l,r*.44,r*.44,a,i)}}function aa(e,t,n,r,i,a,o,s){let c=(e,c)=>[t+(i-t)*c+Math.cos(e*2*Math.PI/3)*s*(1-.58*c),n+(a-n)*c,r+(o-r)*c+Math.sin(e*2*Math.PI/3)*s*(1-.58*c)];for(let t=0;t<3;t++)e.quad(c(t,0),c(t,1),c(t+1,1),c(t+1,0),`#5c4c3f`)}function oa([e,t],n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function sa(e,t,n,r){let i=new Map,a=e=>Math.floor(e/20);function o(e,t,n){let r=330,o=-330,s=330,c=-330;for(let[t,n]of e)r=Math.min(t,r),o=Math.max(t,o),s=Math.min(n,s),c=Math.max(n,c);let l=i=>{if(i[0]<r-t||i[0]>o+t||i[1]<s-t||i[1]>c+t)return!1;if(n&&oa(i,e))return!0;for(let n=1;n<e.length;n++)if(Ti(i,e[n-1],e[n])<t)return!0;return!1};for(let e=a(Math.max(-330,r-t));e<=a(Math.min(330,o+t));e++)for(let n=a(Math.max(-330,s-t));n<=a(Math.min(330,c+t));n++){let t=e*100+n,r=i.get(t);r?r.push(l):i.set(t,[l])}}for(let{kind:e,ring:n}of t)e!==`garden`&&o(n,e===`river`?6:e===`local`?2.1:e===`lane`?.85:1.65,e===`building`||e===`water`);for(let e of n)for(let{a:t,b:n}of e.segments)o([t,n],e.width/2+.14,!1);let[s,c]=U([85.3168186,27.7075063],r),l=(e,t)=>Math.hypot(e-s,t-c)<9||i.get(a(e)*100+a(t))?.some(n=>n([e,t])),u=[];function d(t,n,i,a=!1){let o=Math.hypot(t,n);if(o>320||u.length>=465||l(t,n)||u.some(([e,r])=>(t-e)**2+(n-r)**2<14))return;u.push([t,n]);let s=Math.round(r[0]*98625+t)*673+Math.round(r[1]*110810-n),c=q(s),d=na[a?3:Math.floor(c()*3)],f=(a?.345:.22+c()*.16)*i,p=c()*Math.PI*2,m=o<85?19:o<160?10:5,h=c()<.5?`#685748`:`#53483e`;e.drum(t,-.32,n,i*.034,i*.013,i*.66+.32,h,o<95?7:4);let g=o<145;ra(e,t,i*.71,n,f*(g?.57:.83),i*.26,d,c);for(let r=0;r<m;r++){let a=p+r*2.4,s=f*(.46+c()*.5),l=t+Math.cos(a)*s,u=n+Math.sin(a)*s,m=i*(.81+c()*.17-.31*s/f);r<(o<85?7:4)&&o<160&&aa(e,t,i*(.27+c()*.15),n,l,m,u,i*.017);let h=f*(.34+c()*.31)*(r>=10?.65:1),_=h*(g?.8:1);if(ra(e,l,m,u,_,_*(.74+c()*.43),d,c),g)for(let t=0;t<(o<62?4:2);t++){let n=a+t*1.57,r=Math.cos(n)*h,i=Math.sin(n)*h,o=l+r*.71,s=u+i*.71,f=m+(c()-.5)*h;e.quad([o-i*.91,f,s+r*.91],[o,f+h*.97,s],[o+i*.91,f,s-r*.91],[o+r*.18,f-h*.84,s+i*.18],d[c()<.46?2:3]),ki(e,56)}}return!0}function f(t){let n=r[0]*98625%12,i=-r[1]*110810%12,a=t.map(e=>e[0]),o=t.map(e=>e[1]),s=Math.max(-320,Math.min(...a)),c=Math.min(320,Math.max(...a)),u=Math.max(-320,Math.min(...o)),f=Math.min(320,Math.max(...o));for(let a=Math.floor((s+n)/12);a<=(c+n)/12;a++)for(let o=Math.floor((u+i)/12);o<=(f+i)/12;o++){let s=a*12-n,c=o*12-i,u=q(Math.round(r[0]*98625+s)*2947+Math.round(r[1]*110810-c)*37),f=s+u()*12,p=c+u()*12;if(oa([f,p],t)){if(u()<.59)d(f,p,5+u()*8,u()<.08);else if(Math.hypot(f,p)<145&&!l(f,p))for(let t=0;t<4;t++)ia(e,f+u()*2,p+u(),.55+u()*.8,u)}}}return{tree:d,garden:f,occupied:l,reserve:o}}function ca(e,t,n=[]){let r=Hi(n),i=e.positions.length/3;for(let n=0;n<=100;n++)for(let a=0;a<=100;a++){let o=i+n*101+a,s=n*10-500,c=a*10-500;e.vertex([s,-.1,c],t(s,c).color),n>0&&a>0&&Math.hypot(s,c)<455&&!r.has(o-i)&&e.indices.push(o-102,o-101,o,o,o-1,o-102)}for(let[n,i]of r){let r=Math.floor(n/101)*10-500,a=n%101*10-500;Math.hypot(r,a)<455&&Ui(e,t,r,a,i)}}function la(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n]}function ua(e,t,n){let r=me.triangulateShape(t.map(e=>new Ae(...e)),[]),i=n?[`#4a7972`,`#547e72`,`#517d79`,`#457374`]:[`#929b56`,`#839455`,`#9c9d63`,`#929956`],a=q(15);function o([t,r]){let o=e.positions.length/3;return e.vertex([t,n?.016:-.036,r],i[Math.floor(a()*4)]),o}function s(t,n,r,i,a,c){if(Math.min(t[0],n[0],r[0])>475||Math.max(t[0],n[0],r[0])<-475||Math.min(t[1],n[1],r[1])>475||Math.max(t[1],n[1],r[1])<-475)return;let l=(t[0]-n[0])**2+(t[1]-n[1])**2,u=(n[0]-r[0])**2+(n[1]-r[1])**2,d=(r[0]-t[0])**2+(r[1]-t[1])**2;if(Math.max(l,u,d)<225){e.indices.push(c,a,i);return}if(u>l&&u>=d){s(n,r,t,a,c,i);return}if(d>l){s(r,t,n,c,i,a);return}let f=la(t,n,.5),p=o(f);s(t,f,r,i,p,c),s(f,n,r,p,a,c)}let c=t.map(o);for(let[e,n,i]of r)s(t[e],t[n],t[i],c[e],c[n],c[i])}function da(e,t,n,r){let i=t[0]-e[0],a=t[1]-e[1],o=Math.hypot(i,a);if(o<.01)return;let s=Math.ceil(o/n),c=Math.atan2(a,i),l=e;for(let n=1;n<=s;n++){let i=la(e,t,n/s);Math.abs(l[0])<500&&Math.abs(l[1])<500&&r(l,i,o/s,c),l=i}}function fa(e,t,n,r,i,a,o=0){let s=Math.hypot(n[0]-t[0],n[1]-t[1]);if(s<.02)return;let c=Math.max(1,Math.round(s/2.55)),l=Math.max(1,Math.round(r/2.5));for(let s=0;s<c;s++){let u=la(t,n,s/c),d=la(t,n,(s+1)/c);for(let t=0;t<l;t++)e.strip(u,d,r/l,i,`white`,o+(t+.5)*r/l-r/2),ki(e,a)}}function pa(e,t,n,r,i){Ji(e,t,r,i);let a=q(99);for(let{kind:i,ring:o,width:s}of t){if(i===`building`||i===`river`)continue;let t=i===`water`;if(!((t||i===`garden`)&&(ua(e,o,t),!t))){for(let a=1;a<o.length;a++)da(o[a-1],o[a],t?4:10,(a,o,c,l)=>{let[u,d]=la(a,o,.5),f=Math.hypot(u,d)<265;if(t){let t=u-n[0],i=d-n[1];if(Math.abs(t)<76&&Math.abs(i)<12||f&&r.some(({segments:e,width:t})=>e.some(({a:e,b:n})=>Ti([u,d],e,n)<t/2+2.3)))return;e.strip(a,o,2.5,.119,`#c6ac8c`),f&&(e.box(u,.23,d,c+.03,.48,1.05,`#996248`,l),e.box(u,.51,d,c+.04,.15,1.1,`#d5be9d`,l))}else{let t=i===`lane`,r=s??(t?2:4.5);e.strip(a,o,r+.42,-.014,`#b09e85`);let p=u-n[0],m=d-n[1],h=Math.hypot((p+710)*1.4,m+805)<465||Math.hypot((p+610)*.95,m-250)<525||Math.hypot(p-1e3,m-3840)<520,g=h&&(t||Math.sin((p+m)*.005)>.1),_=t||h;if(_&&f?fa(e,a,o,r,t?.026:.018,g?Pi.brick:h?Pi.stone:Pi.block):e.strip(a,o,r,.014,g?`#b37d65`:t?`#b09f87`:`#847e74`),Math.hypot(u,d)<85){let n=Math.imul(Math.round(p*10),4517)+Math.round(m*10);ta(e,a,o,c,l,r,_?t?.026:.018:.014,n)}if(Math.hypot(u,d)<165&&c>1)for(let t of[-1,1]){let n=t*(r/2-.14);e.strip(a,o,.23,.032,h?`#89786b`:`#726a60`,n),e.strip(a,o,.032,.039,`#494441`,n)}}});if(t&&Math.hypot(...n)<400&&oa([n[0]+19,n[1]],o))for(let t=0;t<525;t++){let t=n[0]+(a()-.5)*151,r=n[1]+(a()-.5)*116;Math.abs(r-n[1])<11&&t<n[0]+12||e.strip([t,r],[t+.5+a()*3,r-.15],.04+a()*.12,.049,a()<.4?`#8faea3`:`#3d6867`)}}}}function ma(e,[t,n]){if(Math.hypot(t,n)>470)return;let r=.028,i=(e,i,a)=>[t+e-a*r,i,n-.98+e*r+a];for(let t=0;t<16;t++){let n=-79+t*4.5;e.box(...i(n+2.25,1.21,0),4.51,.36,3.74,`#ae7858`,r),e.box(...i(n+2.25,1.43,0),4.51,.13,3.88,`#d8c3a4`,r),e.box(...i(n,.45,0),.86,1.32,3.65,`#965436`,r);for(let t of[-1,1]){e.box(...i(n,1.89,t*1.74),.38,.93,.38,`#ece0c7`,r),e.box(...i(n+2.25,2.23,t*1.74),4.5,.14,.17,`#734031`,r),e.box(...i(n+2.25,1.75,t*1.74),4.5,.51,.22,`#a15d3f`,r);for(let r=0;r<6;r++){let a=e=>i(n+2.25-1.85*Math.cos(e*Math.PI/6),.24+.79*Math.sin(e*Math.PI/6),t*1.82),o=e=>i(n+2.25-1.85*Math.cos(e*Math.PI/6),1.11,t*1.82);e.quad(a(r),a(r+1),o(r+1),o(r),`#99583b`)}}}e.box(t+2,.6,n-.1,17.8,1.7,18.55,`#b07654`,r),e.box(t+2,1.43,n-.1,18.2,.15,18.8,`#d8c3a4`,r);for(let t=0;t<5;t++)e.box(...i(-79.45-t*.52,.59-t*.14,0),.57,1.24-t*.28,3.7,`#c9b697`,r)}var ha=[85.3486653,27.7104646],ga=Math.atan2(.6,.8),_a=`#bf792d`,va=`#f4c764`,ya=`#f5ead3`,ba=`#281817`,xa=`#96462f`,Sa=`#543021`,Ca=Math.PI;function wa(e,t,n){let r=Math.cos(n),i=Math.sin(n);return(n,a,o)=>[e+r*n-i*o,a,t+i*n+r*o]}function Ta(e,t,n,r,i,a,o,s,c){let l=s?c?16:6:3;for(let u=0;u<4;u++){let d=wa(t,n,ga+u*Ca/2),f=(e,t,n=0)=>{let s=r+(o-r)*t;return d(e*s,i+a*t*(.75+.25*t)+r*.055*e*e*(1-t)+n,s)};for(let t=0;t<l;t++){let n=t*2/l-1,a=(t+1)*2/l-1;e.quad(f(n,0,-.24),f(a,0,-.24),f(a,0),f(n,0),c?_a:`#632723`),e.quad(f(n,0,-.23),f(a,0,-.23),d(a*r*.51,i-.45,r*.51),d(n*r*.51,i-.45,r*.51),ba);for(let r of[0,.5]){let i=t%3==1?`#637170`:`#777c76`,o=[`#d6a042`,`#dfad4f`,`#d6a54f`,`#e7b04f`][t%4];if(e.quad(f(n,r),f(a,r),f(a,r+.5),f(n,r+.5),c?o:i),s){let i=t===0?.046:.012;e.quad(f(n,r,.035),f(n+i,r,.035),f(n+i,r+.5,.035),f(n,r+.5,.035),c?va:`#989993`)}}if(s&&c){e.quad(f(n,0,.04),f(a,0,.04),f(a,.025,.04),f(n,.025,.04),`#fddf89`);let[t,r,i]=f((n+a)/2,0,-.31);e.drum(t,r-.22,i,.11,.043,.22,`#936026`,5)}}}}function Ea(e,t,n,r,i){e.drum(t,r,n,i,i*.5,i*.56,_a,8),e.drum(t,r+i*.56,n,i*.5,i*.72,i*.48,va,8),e.drum(t,r+i*1.04,n,i*.72,i*.31,i*.53,_a,8),e.drum(t,r+i*1.57,n,i*.34,i*.04,i*1.83,va,8)}function Da(e,t,n,r){let i=e.positions.length,a=(r,i,a,o)=>e.box(t,r,n,i,a,i,o,ga);for(let e=0;e<5;e++)a(.15+e*.245,16.4-e*.64,.34,e%2?`#978378`:`#b4a295`);for(let[i,o,s,c]of[[1.3,8.6,5.88,9.72],[12,15.26,3.66,7.26]])if(a((o+i)/2,s*2,o-i,Sa),a(o-.74,2*s+.88,.62,ba),a(o-.35,s*2.54,.32,_a),a(i+.24,s*2+.32,.48,ba),r)for(let r=0;r<4;r++){let a=ga+r*Ca/2,l=wa(t,n,a),u=(t,n,r,i,o,s,c)=>e.box(...l(t,n,r),i,o,s,c,a),d=i<2,f=o-i,p=(t,n,r,i,a,o)=>e.quad(l(t-r/2,n,s+a),l(t+r/2,n,s+a),l(t+r/2,n+i,s+a),l(t-r/2,n+i,s+a),o);for(let t=-3;t<=3;t++){let n=t*s/3.6,r=d&&Math.abs(t)<=1;if(p(n,i+.48,s*.244,f*.65,.03,r?`#b6b0a2`:ba),r)for(let e=0;e<4;e++)p(n,i+.66+e*1.13,1.18,.99,.05,`#797363`),p(n,i+.75+e*1.13,1.02,.81,.07,`#d3cdbc`),p(n,i+1.09+e*1.13,.15,.15,.09,_a);else for(let e=-1;e<=1;e++)p(n+e*s*.065,i+.48,.05,f*.65,.05,`#815234`);p(n,i+f*.715,s*.27,.18,.06,va);let a=n*1.18;u(a,i+f*.47,s+.89,.21,f*.94,.24,Sa);for(let e of[i+.5,o-1.45])u(a,e,s+.89,.31,.2,.32,_a);for(let t of[-.09,.09])e.quad(l(a-.13,o-1.95,s+1+t),l(a+.13,o-1.95,s+1+t),l(a+.13,o-.16,c-.53+t),l(a-.13,o-.16,c-.53+t),t>0?Sa:_a)}if(u(0,o-.83,s+.9,s*2.18,.32,.32,ba),u(0,o-.69,s+.91,s*2.26,.09,.37,va),d)for(let t=0;t<12;t++){let n=(e,t)=>l(Math.cos(Ca*e/12)*t,i+5.28+Math.sin(Ca*e/12)*.44*t,s+.17);e.quad(n(t,2.22),n(t+1,2.22),n(t+1,1.89),n(t,1.89),va)}}if(Ta(e,t,n,9.72,8.6,3.61,3.64,r,!0),Ta(e,t,n,7.26,15.26,4.6,.73,r,!0),Ea(e,t,n,19.83,1.09),r)for(let r of[-1,1])for(let i of[-1,1]){let[a,,o]=wa(t,n,ga)(r*6.88,0,i*6.88);Ea(e,a,o,15.66,.38)}e.levelFrom(i,t,n)}var Oa=[[-19.6,-21.95,30.6,8.7,8.5],[-31.5,-11.55,5.8,11.4,6.9],[-27.6,7.4,7.6,12.1,7.5],[-14.5,20.3,21.6,7.5,7.6],[26.6,-20.5,10.5,21.5,7.35],[23.1,19.4,16.7,10.8,5.4],[20.3,-17.1,5.1,22.3,6.7],[20.4,-28.4,8.5,7.1,7.2]];function ka(e,t,n,r,i,a,o){let s=e.positions.length;e.box(t,a*.5-.25,n,r,a+.5,i,ya,ga);for(let[o,s]of[[.45,xa],[a-.14,`#d3c5aa`],[a*.5,`#ddceae`]])e.box(t,o,n,r+.22,.26,i+.22,s,ga);if(e.box(t,a+.06,n,r+.52,.18,i+.52,`#a65138`,ga),o)for(let o=0;o<4;o++){let s=ga+o*Ca/2,c=o%2?i:r,l=(o%2?r:i)/2,u=wa(t,n,s),d=Math.floor(c/2.1);for(let t=0;t<d;t++){let n=c*((t+.5)/d-.5);for(let t of[a*.12,a*.59]){let r=(t,r,i,a)=>e.quad(u(n-.51,t,l+i),u(n+.51,t,l+i),u(n+.51,t+r,l+i),u(n-.51,t+r,l+i),a);r(t,a*.248,.022,ba),r(t-.09,.11,.034,xa),r(t+a*.248,.14,.034,Sa),e.quad(u(n-.034,t,l+.043),u(n+.034,t,l+.043),u(n+.034,t+a*.248,l+.043),u(n-.034,t+a*.248,l+.043),`#a16042`)}}}e.levelFrom(s,t,n)}function Aa(e,t,n,r,i){let a=e.positions.length;e.box(t,.15,n,9.3,.69,9.3,`#84644f`,ga),e.box(t,.53,n,9,.16,9,`#c59e79`,ga),i&&e.box(t,2.7,n,6.45,4.28,6.45,xa,ga);for(let i=0;i<4;i++){let a=ga+i*Ca/2,o=wa(t,n,a);e.box(...o(0,4.66,3.98),8.28,.55,.31,Sa,a);for(let t=-2;t<2;t++){let n=t*2;e.box(...o(n,2.56,4),.31,4.12,.31,ba,a),r&&(e.box(...o(n,4.17,4),1.14,.28,.34,Sa,a),e.box(...o(n,.81,4),.44,.46,.44,`#a47149`,a),e.box(...o(n,4.46,4),1.78,.11,.36,_a,a))}}Ta(e,t,n,5.14,4.95,2.58,.42,r,!1),Ea(e,t,n,7.52,.42),e.levelFrom(a,t,n)}function ja(e,t,n,r,i){let a=ga-Ca/2,o=wa(t,n,a),s=(t,n,r,i,s,c,l)=>e.box(...o(t,n,r),i,s,c,l,a),c=e.positions.length;for(let t of[-1,1]){let n=t*2.18;if(s(n,2.54,0,1.04,5.74,1.4,ya),s(n,.45,0,1.23,1,1.56,`#978472`),s(n,5.44,0,1.49,.28,1.64,ya),r){s(n,5.7,0,1.26,.26,1.56,xa);let[t,,r]=o(n,0,0);Ea(e,t,r,5.8,.36);for(let e of[-1,1])s(n,2.93,e*.71,.13,4.22,.15,`#c7b69d`)}}if(s(0,5.1,0,4.21,1.34,1.37,ya),s(0,5.78,0,5.83,.19,1.72,`#d2c3a9`),s(0,5.91,0,5.61,.12,1.69,xa),e.drum(t,5.97,n,1.48,.56,1.15,i?va:`#695548`,4,a+Ca/4),Ea(e,t,n,7.12,.43),r)for(let t of[-1,1]){s(0,4.66,t*.72,3.24,.45,.085,`#32566b`);for(let n=0;n<12;n++){let r=(e,n)=>o(Math.cos(Ca*e/12)*n,4.41+.61*Math.sin(Ca*e/12)*n,t*.78);e.quad(r(n,1.72),r(n+1,1.72),r(n+1,1.38),r(n,1.38),va),e.quad(r(n,1.38),r(n+1,1.38),r(n+1,0),r(n,0),`#407381`)}for(let e=-3;e<=3;e++)s(e*.39,4.68,t*.789,.053,.23,.023,va)}e.levelFrom(c,t,n)}var Ma=[[7.1,-17.6],[15.5,-21.1],[1.59,-21.27],[10.1,-29],[6.2,-28.4],[1.8,-28]];function Na(e,t,n,r){let i=wa(t,n,ga),a=(e,t)=>{let[n,,r]=i(e,0,t);return[n,r]};if(Math.hypot(t,n)<290){fa(e,a(-33,-.25),a(32,-.25),53,.086,Pi.stone);for(let t of[-1,1])fa(e,a(-33,t*10.3),a(32,t*10.3),2.2,.096,Pi.brick);fa(e,a(-33,0),a(32,0),3.2,.098,Pi.block)}Da(e,t,n,r);for(let[t,n,i,o,s]of Oa)ka(e,...a(t,n),i,o,s,r);Aa(e,...a(23.25,6.65),r,!1),Aa(e,...a(4.7,17.54),r,!0),ja(e,...a(29.4,-2.02),r,!0),ja(e,...a(-36.9,2.6),r,!1);for(let t of[-1,1]){let n=t===1?5.92:4.2,a=-2.02+t*(2.64+n/2);for(let[t,r,o]of[[2.17,.84,ya],[.15,1.97,xa]])e.box(...i(29.4,r,a),.49,t,n,o,ga);if(r)for(let t=0;t<n;t+=1.02)e.box(...i(29.4,2.19,a+t-n/2+.4),.51,.38,.49,ya,ga)}if(r)for(let[t,n]of Ma){let[r,i]=a(t,n);e.box(r,1.25,i,3.15,2.8,3.15,`#968879`,ga),e.box(r,2.68,i,3.42,.21,3.42,`#716454`,ga),e.drum(r,2.78,i,2.2,.62,1.84,`#c4b9a4`,4,ga+Ca/4),Ea(e,r,i,4.62,.28)}if(r){let t=e.positions.length;e.box(...i(-15,.46,0),4.54,1.17,2.91,`#635545`,ga),e.box(...i(-15,1.16,0),4.76,.21,3.15,`#968771`,ga);let n=(t,n,r,a,o,s,c)=>{let[l,,u]=i(t,n,r);e.drum(l,n,u,a,o,s,c,8)};for(let t of[-1,1])n(-15.1+t*.66,1.24,0,.86,.91,.85,_a),n(-15.1+t*.66,2.08,0,.91,.37,.53,va),e.box(...i(-14.93,1.45,t*.72),2.85,.33,.35,va,ga),n(-13.42,3.56,t*.33,.17,.024,.52,va),e.box(...i(-13.5,3.38,t*.51),.29,.13,.43,va,ga),n(-13.22,3.31,t*.4,.084,.06,.09,ba);n(-14.18,2.26,0,.79,.31,.96,va),n(-13.52,2.16,0,.58,.45,1.43,_a),n(-13.38,3,0,.59,.43,.64,va),e.box(...i(-12.98,3.05,0),.57,.34,.58,_a,ga),e.levelFrom(t,...a(-15,0))}}var Pa=[[44.51,51.8],[47.46,45.7],[50.36,39.71],[53.29,33.63],[56.77,26.45],[59.87,20.02],[63.12,13.3],[66.2,6.94],[69.29,.54],[72.41,-5.89],[75.41,-12.1]],Fa=.451;function Ia(e,t,n,r){let i=e.positions.length,a=`#80756a`,o=(r,i,a,o)=>e.box(t,i,n,r,a,r,o,Fa);if(o(4.72,.24,1.02,a),o(4.44,.81,.2,`#50473e`),o(3.45,2.13,2.52,a),o(4.3,3.52,.34,`#dfd3ba`),o(4.72,3.76,.16,ya),r)for(let r=0;r<4;r++){let i=Fa+r*Ca/2,a=wa(t,n,i);e.box(...a(0,1.75,1.764),1.22,1.87,.08,ba,i);for(let t of[-1,1])e.box(...a(t*1.49,2.06,1.83),.27,2.49,.29,`#a19482`,i),e.box(...a(t*.69,1.8,1.84),.14,2,.14,`#aba08c`,i),e.box(...a(t*1.49,3.22,1.83),.5,.18,.49,`#b0a38c`,i);for(let t=0;t<6;t++){let n=(e,t)=>a(Math.cos(e*Ca/6)*t,2.65+Math.sin(e*Ca/6)*t*.71,1.83);e.quad(n(t,.78),n(t+1,.78),n(t+1,.6),n(t,.6),`#c8bca4`),e.quad(n(t,.6),n(t+1,.6),n(t+1,0),n(t,0),ba)}}let s=(r,i,a,o,s)=>e.drum(t,r,n,i,a,o,s,4,Fa+Ca/4);s(3.84,3.13,2.03,.71,ya),s(4.54,2.2,1.55,.44,`#e1dac7`),s(4.98,1.65,.67,.71,ya),r&&Ea(e,t,n,5.69,.32),e.levelFrom(i,t,n)}var La=Pa.map(([e,t])=>({center:[ha[0]+e/98625,ha[1]-t/110810],model:Ia,radius:3.22}));function Ra(e,t,n){let[r,i]=U(ha,n),a=e-r,o=t-i;if(Math.abs(a)>81||Math.abs(o)>58)return!1;let s=.8*a+.6*o,c=.8*o-.6*a;if(Math.max(Math.abs(s),Math.abs(c))<6.96||Math.abs(s+15)<2.38&&Math.abs(c)<1.6||Math.abs(s-4.7)<4.55&&Math.abs(c-17.54)<4.55||Oa.some(([e,t,n,r])=>Math.abs(s-e)<n/2+.14&&Math.abs(c-t)<r/2+.14)||Math.abs(s-29.4)<.55&&Math.abs(c+2.02)>1.59&&c>-8.9&&c<6.6||Math.abs(s+36.9)<.9&&Math.abs(Math.abs(c-2.6)-2.18)<.69||c<-15&&Ma.some(([e,t])=>Math.abs(s-e)<1.64&&Math.abs(c-t)<1.64))return!0;let l=Math.cos(Fa),u=Math.sin(Fa);return Pa.some(([e,t])=>Math.abs((a-e)*l+(o-t)*u)<2.33&&Math.abs((o-t)*l-(a-e)*u)<2.33)}function za(e,t,n,r){let i=Math.cos(r),a=Math.sin(r),o=(e,r,o)=>[t+e*i-o*a,r,n+e*a+o*i],s=(t,n,i,a,s,c,l)=>e.box(...o(t,n,i),a,s,c,l,r),c=(t,n,i,a,s,c,l,u=8)=>e.drum(...o(t,n,i),a,s,c,l,u,r);function l(t,n,r,i,a,s,c){let l=(e,i,a)=>o(t+i*Math.cos(e*Math.PI/8),n+i*Math.sin(e*Math.PI/8),r+a);for(let u=0;u<8;u++)e.quad(o(t,n,r),l(u,i+.01,0),l(u+1,i+.01,0),o(t,n,r),c),e.quad(l(u,i+a,.03),l(u+1,i+a,.03),l(u+1,i,.03),l(u,i,.03),s)}return{p:o,box:s,round:c,arch:l}}var Ba=`#fff8e9`,Va=`#e6ded2`,Ha=`#394141`,Ua=`#44241b`,Wa=`#d69439`;function Ga(e,t,n,r){let i=.193,{box:a,round:o,arch:s,p:c}=za(e,t,n,i+Math.PI/2);a(-2.85,7.65,12.54,35.9,15.6,6.65,Va),a(7.53,7.6,-9.55,15.06,15.5,37.7,Va);for(let e of[1.25,5.32,10.35,15.36,16.55])a(-2.85,e,12.54,36.44,.33,7.24,Ba),a(7.53,e,-9.55,15.67,.33,38.3,Ba);a(6.3,1.04,16.56,17.48,2.25,2,Ba);for(let e of[-1.48,14.08])a(e,8.15,16.4,1.74,16.4,1.3,Ba),a(e,16.71,16.48,2.02,1.1,1.78,Va);for(let e of[14.5,15.02,16.8])a(6.3,e,16.12,18.18,.31,3.49,Ba);for(let e of[-1.9,-.92,.78,4.46,8.14,11.82,13.52,14.5])if(o(e,2.03,17.11,.46,.35,12.41,Ba,r?10:6),r)for(let t of[2.51,3.26,13.58,14.09])a(e,t,17.11,1.07,.3,1.08,Ba),o(e,t+.13,17.11,.56,.44,.16,Va);for(let e of[2.62,6.3,9.98])if(a(e,5.06,15.91,2,4.26,.15,Ha),a(e,9.39,15.93,2.92,3.05,.15,Ha),s(e,10.9,16.03,1.46,.26,Ba,Ha),r){for(let t of[-1,0,1])a(e+t*.77,9.51,16.055,.095,3.23,.1,Va);for(let t of[3.03,7.42,10.93])a(e,t,16.18,3.1,.22,.59,Ba);for(let t of[-1,0,1])a(e+t*.98,5.1,16.055,.13,4.3,.14,Ba)}for(let e of[2.22,3.18])a(6.3,e,17.67,17.47,.23,.26,Ba);if(r)for(let t=0;t<16;t++){let n=6.3+(t-7.5)*1.07;a(n-.51,2.7,17.64,.13,.85,.18,Ba);for(let t of[-1,1])e.quad(c(n-t*.5,2.2,17.7),c(n-t*.5+.14,2.2,17.7),c(n+t*.5+.14,3.12,17.7),c(n+t*.5,3.12,17.7),Ba)}let l=za(e,t,n,i);for(let e of[!1,!0]){let t=e?l:{box:a},n=e?15.1:15.9,i=e?13:5;for(let a=0;a<i;a++){let i=e?-13.76+a*3.29:-18.69+a*3.36;for(let e of[3.1,8.05,13.01])t.box(i,e,n,1.68,3.29,.18,Ha),r&&(t.box(i,e,n+.14,.13,3.33,.12,Ba),t.box(i,e+.58,n+.14,1.77,.12,.12,Ba),t.box(i,e-1.72,n+.14,2.13,.25,.48,Ba))}}}function Ka(e,t,n,r){let{p:i,box:a,round:o,arch:s}=za(e,t,n,.341);for(let e=0;e<3;e++)a(0,.39+e*.79,0,15.84-e*1.58,.83,10.88-e*1.37,`#a95c43`),a(0,.79+e*.79,0,16-e*1.58,.12,11.05-e*1.37,`#daa480`);for(let e=0;e<12;e++)a(0,.095+e*.2,6.31-e*.228,2.43,.21,.25,`#b59c80`);a(0,4.64,0,11.5,4.58,6.26,`#b76645`),a(0,7.77,0,11.82,2.14,6.82,Ua);for(let[e,t]of[[2.59,11.9],[6.61,12.03],[6.88,12.5],[8.8,13.63]])a(0,e,0,t,.2,t-4.95,`#623323`);for(let e=-2;e<=2;e++){let t=e*1.96,n=e===0?`#211912`:Ua;if(a(t,3.95,3.16,1.57,2.75,.15,n),s(t,5.31,3.26,.78,.15,Ua,n),r){for(let e of[-1,1])a(t+e*.84,4.06,3.28,.14,3,.23,`#713e29`),a(t+e*.84,5.27,3.38,.29,.16,.21,`#a66442`);if(e!==0)for(let e of[2.91,4.37,5.17])a(t,e,3.29,1.51,.085,.1,`#8a4d34`)}}for(let e of[-6.59,6.59])for(let t of[-4,4])o(e,9.67,t,.086,.02,.5,Wa);let c=(e,t)=>{let n=e===0||e===3?-1:1,r=e<2?-1:1;return i(n*(t?2.65:7.16),t?11.12:9.53,t?0:r*4.57)};for(let t=0;t<4;t++){let n=(t+1)%4;e.quad(c(n,!1),c(t,!1),c(t,!0),c(n,!0),`#995539`)}a(0,11.15,0,5.62,.2,.34,`#c27c42`),a(0,9.31,0,14.35,.45,9.17,`#6b321f`),a(0,9.37,0,14.42,.17,9.23,`#a93b2c`);for(let e of[-.87,0,.87])o(e,11.2,0,.28,.16,.49,Wa),o(e,11.69,0,.14,.018,.48,`#ffcf53`);if(r){for(let t=-10;t<=10;t++){let n=t*.56;a(n,7.92,3.45,.08,1.86,.1,`#7c4833`),e.quad(i(n-.07,6.99,3.42),i(n+.07,6.99,3.42),i(n+.07,9.16,4.49),i(n-.07,9.16,4.49),`#61301c`)}a(0,7.81,3.69,1.74,1.42,.19,`#1f1713`),s(0,8.27,3.83,.68,.18,`#995b2d`,`#1f1713`);for(let e of[-1,1]){o(.29*e,7.19,3.88,.26,.19,.47,e===1?`#9d4b29`:`#c1bfaa`),o(.29*e,7.66,3.9,.17,.17,.28,`#e5c389`),o(.29*e,7.94,3.89,.22,.06,.31,Wa);let t=1.85*e;a(t,.35,6,1.12,.73,1.55,`#857468`),a(t,.85,6,1.27,.23,1.68,`#b9a18b`),a(t,1.59,5.95,.82,.82,1.08,`#5e5653`),o(t,1.92,6.28,.51,.4,.67,`#665c55`),a(t,2.1,6.76,.52,.28,.35,`#958675`);for(let e of[-1,1])o(t+e*.31,.96,6.35,.14,.16,.74,`#76685e`)}a(0,7.12,3.73,2.04,.17,.74,`#874823`)}}function qa(e,t,n,r){let{box:i,round:a}=za(e,t,n,.377);for(let e of[0,1,2])i(0,.18+.32*e,0,7.37-.56*e,.35,6.86-.57*e,`#a65b42`);for(let e of[-1,1]){let t=e*2.2;i(t,3.46,0,1.39,5,2.2,`#9d4b35`),i(t,5.83,0,1.76,.41,2.54,`#d3996f`),i(t,6.21,0,1.35,.36,2.37,Ua),a(t,6.4,0,.21,.03,.57,Wa)}if(i(0,5.4,0,5.58,.44,.47,Ua),a(0,4.48,0,.16,.15,.81,`#493c2c`),a(0,2.31,0,1.24,.89,.64,`#554737`,14),a(0,2.95,0,.89,.7,1.24,`#594c38`,14),a(0,4.19,0,.7,.26,.38,`#5c4d34`,14),r)for(let[e,t]of[[2.33,1.26],[2.8,1],[3.72,.8],[4.1,.75]])a(0,e,0,t,t,.086,`#8a714a`,14)}var Ja=JSON.parse(`[[85.3508487,27.7100262,"shrine",10,"w111956443"],[85.3102176,27.7066737,"buddhist",10,"w111984917"],[85.3062815,27.704451,"shrine",10,"w111984927"],[85.3458765,27.7158751,"buddhist",10,"w112144558"],[85.3153279,27.707803,"shrine",10,"w112448570"],[85.3526768,27.7091062,"shrine",10,"w112664373"],[85.2907377,27.7151597,"buddhist",10,"w115376616"],[85.3094271,27.7060033,"shrine",10,"w136526480"],[85.3495844,27.6834597,"shrine",10,"w163347486"],[85.30722,27.7046466,"shrine",10,"w169429518"],[85.3064918,27.7044129,"shrine",10,"w185882281"],[85.344646,27.6994076,"shrine",10,"w192307565"],[85.3379123,27.7231739,"shrine",10,"w198726418"],[85.3083851,27.7051247,"shrine",10,"w199296908"],[85.3124894,27.7155654,"buddhist",10,"w201527639"],[85.3029638,27.7065216,"stupa",10,"w202983112"],[85.3592639,27.7232779,"buddhist",10,"w207562614"],[85.3622358,27.7260499,"buddhist",10,"w207562675"],[85.3428745,27.7251602,"shrine",10,"w208172021"],[85.3405881,27.7066928,"shrine",10,"w209492493"],[85.3584149,27.7216982,"buddhist",10,"w209530164"],[85.3408539,27.6803779,"shrine",10,"w222756533"],[85.2839186,27.7163148,"stupa",10,"w244356909"],[85.3495516,27.713038,"shrine",10,"w255634474"],[85.2904118,27.715647,"buddhist",10,"w257736697"],[85.3382893,27.711301,"buddhist",10,"w303137352"],[85.3421302,27.7148357,"shrine",10,"w309869905"],[85.3127941,27.71028,"shrine",10,"w325147614"],[85.2912704,27.6977897,"buddhist",10,"w501305151"],[85.3439822,27.7103268,"shrine",10,"w503538554"],[85.3620682,27.7227112,"buddhist",10,"w517153255"],[85.3097557,27.7095404,"shrine",10,"w732171321"],[85.3049229,27.7004762,"shrine",10,"w903765128"],[85.3285502,27.7156185,"shrine",10,"w1214977134"],[85.3062745,27.7039584,"shrine",10,"w1414593331"],[85.3614004,27.7222105,"buddhist",10,"w1418542893"],[85.3074257,27.7049812,"shrine",9.6,"w169429525"],[85.3611155,27.7214821,"buddhist",9.6,"w209530023"],[85.3100046,27.7091266,"shrine",9.4,"w209325746"],[85.3094685,27.7038181,"shrine",9.4,"w305746842"],[85.3024828,27.7064044,"buddhist",9.2,"w201786155"],[85.3129393,27.7021827,"buddhist",9.2,"w344321939"],[85.3098114,27.7068936,"shrine",9.2,"w1027358114"],[85.3125903,27.7119304,"shrine",9.1,"w232610446"],[85.3478786,27.6941112,"shrine",9.1,"w249688074"],[85.3128687,27.7155243,"shrine",9.1,"w304751336"],[85.2824738,27.6991303,"shrine",9.0,"w520753216"],[85.3579314,27.7252759,"statue",9.0,"w1093143119"],[85.3073069,27.7047896,"shrine",8.9,"w169429514"],[85.3179535,27.7051491,"buddhist",8.9,"w200890638"],[85.34298,27.725099,"shrine",8.9,"w1033952710"],[85.341543,27.6817046,"shrine",8.8,"w188322226"],[85.3119379,27.7020435,"shrine",8.6,"w136525992"],[85.335492,27.7168516,"shrine",8.4,"w199010451"],[85.2885452,27.7164406,"buddhist",8.4,"w906534476"],[85.3065038,27.7066259,"buddhist",8.3,"w211850393"],[85.3122865,27.7057969,"buddhist",8.3,"w302529197"],[85.353299,27.7112131,"shrine",8.2,"w112664308"],[85.3286331,27.6846963,"shrine",8.2,"w305101483"],[85.3119223,27.6934058,"shrine",8.2,"w341776926"],[85.3221191,27.7185477,"shrine",8.2,"w908905241"],[85.3009784,27.7225866,"shrine",7.8,"w226693205"],[85.3188006,27.7136811,"shrine",7.8,"w497352009"],[85.2877187,27.7159405,"buddhist",7.6,"w256276407"],[85.2860519,27.7151261,"shrine",7.6,"w649805186"],[85.3452853,27.6999343,"shrine",7.5,"w206254272"],[85.3116744,27.7151593,"shrine",7.5,"w304689735"],[85.3024554,27.7058755,"buddhist",7.5,"w501336263"],[85.362491,27.7218984,"buddhist",7.3,"w209312611"],[85.2907072,27.688946,"shrine",7.2,"w206074168"],[85.3192092,27.7078096,"shrine",7.1,"w495365591"],[85.2914382,27.6892738,"shrine",7.1,"w500910136"],[85.2861865,27.71507,"shrine",7.0,"w904330696"],[85.3234256,27.7079708,"shrine",6.9,"w238430768"],[85.2861214,27.7150964,"shrine",6.8,"w904330695"],[85.3057089,27.7040972,"shrine",6.7,"w196809462"],[85.319085,27.7077717,"shrine",6.7,"w351223347"],[85.305779,27.6938374,"shrine",6.6,"w185943145"],[85.3204222,27.7036364,"buddhist",6.6,"w221035578"],[85.3124676,27.7149047,"shrine",6.6,"w304690533"],[85.3076285,27.705328,"shrine",6.6,"w907048006"],[85.2905984,27.6890409,"shrine",6.5,"w206074216"],[85.2841926,27.7160587,"statue",6.4,"w619948099"],[85.3018096,27.700269,"shrine",6.3,"w221602061"],[85.2904846,27.7147584,"buddhist",6.3,"w255752871"],[85.3191664,27.7138981,"shrine",6.3,"w909138359"],[85.2964118,27.6800378,"shrine",6.2,"w649430191"],[85.3100854,27.7066346,"shrine",6.0,"w501427078"],[85.2905803,27.7149855,"buddhist",5.7,"w115376623"],[85.3055938,27.7038342,"shrine",5.7,"w196809346"],[85.2904335,27.7147011,"buddhist",5.7,"w257590741"],[85.343114,27.6844525,"shrine",5.7,"w501368631"],[85.3471007,27.7113137,"shrine",5.7,"w503537129"],[85.3445868,27.7166973,"shrine",5.7,"w1342473495"],[85.2902097,27.7150452,"shrine",5.6,"w257581957"],[85.3491062,27.7246837,"shrine",5.5,"w245747100"],[85.3446258,27.7117385,"shrine",5.5,"w329423411"],[85.3123954,27.7152314,"shrine",5.1,"w304684945"],[85.304382,27.7000482,"shrine",5.1,"w389514649"],[85.3001096,27.7044523,"shrine",5.1,"w643342993"],[85.3425881,27.7205067,"shrine",5.1,"w1381641615"],[85.3058771,27.7134415,"shrine",5.0,"w1416502084"],[85.3514642,27.7105296,"shrine",4.9,"w112664329"],[85.3070925,27.7047246,"shrine",4.9,"w196261745"],[85.3085049,27.7044144,"shrine",4.9,"w199296907"],[85.3353729,27.6898399,"shrine",4.9,"w206839622"],[85.3446863,27.7165972,"shrine",4.8,"w647623900"],[85.342864,27.7110496,"shrine",4.7,"w329427022"],[85.3454612,27.6971933,"shrine",4.7,"w1180114495"],[85.3081825,27.7056399,"shrine",4.6,"w519923662"],[85.2884904,27.7141376,"buddhist",4.6,"w1180014424"],[85.284175,27.7159722,"statue",4.4,"w619948098"],[85.284199,27.7161402,"statue",4.4,"w619948100"],[85.3073256,27.6988227,"shrine",4.3,"w112449570"],[85.3094178,27.7037439,"shrine",4.3,"w305746843"],[85.2905126,27.689085,"shrine",4.1,"w206073093"],[85.3086742,27.7056937,"shrine",4.1,"w519934305"],[85.3283405,27.68969,"shrine",3.9,"w184109155"],[85.2896132,27.7157882,"stupa",3.9,"w619948053"],[85.2844056,27.7158571,"stupa",3.9,"w619948085"],[85.2895246,27.7157229,"stupa",3.9,"w619948087"],[85.2896118,27.7156197,"stupa",3.9,"w619948088"],[85.288948,27.7160471,"stupa",3.9,"w619948089"],[85.3097992,27.7062324,"shrine",3.9,"w1352865374"],[85.3023727,27.7007597,"shrine",3.8,"w547407675"],[85.308026,27.7052637,"shrine",3.7,"w519923651"],[85.308078,27.7052951,"shrine",3.5,"w519923654"],[85.2842451,27.6889367,"shrine",3.4,"w369491078"],[85.3128447,27.7020827,"shrine",3.4,"w1252760259"],[85.3036267,27.6986836,"shrine",3.1,"w501323352"],[85.3042053,27.6988189,"shrine",3.1,"w904022015"],[85.30771,27.7052806,"shrine",3.1,"w907048005"],[85.2901715,27.7147511,"buddhist",3.0,"w257747924"],[85.3127518,27.7162368,"shrine",3.0,"w304750886"],[85.3025191,27.7057347,"shrine",2.8,"w501335467"],[85.2901703,27.7152356,"buddhist",2.8,"w1179997380"],[85.2932006,27.7141853,"statue",2.8,"w1180013332"],[85.329002,27.7048778,"shrine",2.5,"w500914007"],[85.2892175,27.7158423,"buddhist",2.4,"n279376643"],[85.3046155,27.6999229,"buddhist",2.4,"n564137121"],[85.3157522,27.7120545,"shrine",2.4,"n724369852"],[85.3146751,27.7071698,"shrine",2.4,"n764925206"],[85.310888,27.7104283,"buddhist",2.4,"n947910112"],[85.307694,27.705133,"buddhist",2.4,"n947955738"],[85.3072942,27.7077724,"buddhist",2.4,"n949307727"],[85.3078378,27.7053263,"shrine",2.4,"n992595493"],[85.3310708,27.7195904,"shrine",2.4,"n1144695418"],[85.3046342,27.7004708,"shrine",2.4,"n1496676801"],[85.3074345,27.7016677,"shrine",2.4,"n1496687882"],[85.3060612,27.7030165,"shrine",2.4,"n1496687887"],[85.3046825,27.7014444,"buddhist",2.4,"n1496687922"],[85.3041965,27.7024928,"shrine",2.4,"n1496690034"],[85.3096834,27.710551,"shrine",2.4,"n1497162604"],[85.3026094,27.7138935,"shrine",2.4,"n1497167623"],[85.2850611,27.694177,"shrine",2.4,"n1497177774"],[85.3074066,27.6992022,"buddhist",2.4,"n1498844458"],[85.3026904,27.7071542,"shrine",2.4,"n1518024116"],[85.3275196,27.6933054,"shrine",2.4,"n1832898441"],[85.3196187,27.7138635,"shrine",2.4,"n1836232862"],[85.3268259,27.7137139,"shrine",2.4,"n1837870771"],[85.330954,27.7248346,"shrine",2.4,"n1886640827"],[85.3241641,27.6869896,"shrine",2.4,"n1892835042"],[85.3181079,27.6911498,"shrine",2.4,"n1894356841"],[85.3276152,27.7217795,"shrine",2.4,"n1898492938"],[85.3304429,27.7170783,"shrine",2.4,"n1898593312"],[85.3408328,27.7061326,"shrine",2.4,"n1905248817"],[85.3252225,27.7055683,"shrine",2.4,"n1905390351"],[85.3020351,27.6922328,"shrine",2.4,"n1906500181"],[85.3025813,27.6920213,"shrine",2.4,"n1906502973"],[85.3051386,27.6943699,"shrine",2.4,"n1906506573"],[85.3039838,27.6982219,"shrine",2.4,"n1906507517"],[85.3354908,27.7217658,"shrine",2.4,"n1907893659"],[85.3252919,27.703302,"shrine",2.4,"n1910625700"],[85.3377928,27.735373,"shrine",2.4,"n1918582152"],[85.3449446,27.716288,"buddhist",2.4,"n1920127740"],[85.34132,27.6741059,"shrine",2.4,"n1927587723"],[85.3343784,27.6821284,"shrine",2.4,"n1933467831"],[85.3342428,27.6836422,"shrine",2.4,"n1936281019"],[85.3009584,27.7149682,"shrine",2.4,"n1940065064"],[85.3238513,27.6909723,"shrine",2.4,"n1945544795"],[85.3242237,27.6892631,"shrine",2.4,"n1945608796"],[85.3284008,27.6897149,"shrine",2.4,"n1945608811"],[85.3370706,27.7199725,"shrine",2.4,"n1947211137"],[85.3448571,27.702577,"shrine",2.4,"n1950488470"],[85.342465,27.7341189,"shrine",2.4,"n1950630081"],[85.3423814,27.7341508,"shrine",2.4,"n1950630085"],[85.3104679,27.7189146,"shrine",2.4,"n1956163053"],[85.3330497,27.7245002,"shrine",2.4,"n1962218763"],[85.3363155,27.7178247,"shrine",2.4,"n1962290905"],[85.3327242,27.7138827,"shrine",2.4,"n1962367506"],[85.3348676,27.7184757,"shrine",2.4,"n1962367533"],[85.3337231,27.7162149,"shrine",2.4,"n1962367554"],[85.3350335,27.7155314,"shrine",2.4,"n1962367571"],[85.3357173,27.7162054,"shrine",2.4,"n1962367577"],[85.3365802,27.7158611,"shrine",2.4,"n1962367578"],[85.3329603,27.7173258,"shrine",2.4,"n1962367579"],[85.3347742,27.7182431,"shrine",2.4,"n1962367594"],[85.3159465,27.719705,"shrine",2.4,"n1963998984"],[85.2997078,27.6865636,"shrine",2.4,"n1964888719"],[85.3154333,27.7204963,"shrine",2.4,"n1967824840"],[85.315751,27.7233995,"shrine",2.4,"n1967824852"],[85.3121179,27.7185934,"shrine",2.4,"n1977485230"],[85.3100344,27.7183927,"shrine",2.4,"n1977485273"],[85.3123405,27.7324186,"shrine",2.4,"n1982425176"],[85.3118491,27.7293773,"shrine",2.4,"n1982425189"],[85.3182922,27.72665,"shrine",2.4,"n1983912862"],[85.3174737,27.725922,"shrine",2.4,"n1983912863"],[85.3482155,27.6806123,"shrine",2.4,"n1989508720"],[85.3461021,27.6826884,"shrine",2.4,"n1989508797"],[85.3446994,27.6860841,"shrine",2.4,"n1989508835"],[85.3334445,27.7101115,"shrine",2.4,"n1996650878"],[85.3259275,27.7201001,"shrine",2.4,"n2003952917"],[85.3267744,27.7131832,"shrine",2.4,"n2006419477"],[85.3480267,27.6895325,"shrine",2.4,"n2024244698"],[85.349231,27.6918624,"shrine",2.4,"n2024244700"],[85.33252,27.6915013,"shrine",2.4,"n2027847563"],[85.3291229,27.6926771,"shrine",2.4,"n2027887755"],[85.3419918,27.6887066,"shrine",2.4,"n2028363753"],[85.3428596,27.6902257,"shrine",2.4,"n2028415804"],[85.3194217,27.7231476,"shrine",2.4,"n2029462274"],[85.3423298,27.70269,"shrine",2.4,"n2030361086"],[85.3192748,27.7120292,"shrine",2.4,"n2059476821"],[85.3122453,27.7181967,"shrine",2.4,"n2064586659"],[85.3257849,27.7373257,"shrine",2.4,"n2077234128"],[85.3201917,27.7351995,"shrine",2.4,"n2077279072"],[85.3391918,27.7196842,"shrine",2.4,"n2082987759"],[85.3059924,27.7037582,"shrine",2.4,"n2083743548"],[85.3068977,27.7047444,"shrine",2.4,"n2083743575"],[85.3067754,27.7046378,"shrine",2.4,"n2083751556"],[85.3062336,27.7040151,"shrine",2.4,"n2084347899"],[85.3059703,27.7041903,"shrine",2.4,"n2084347901"],[85.3216035,27.6984614,"statue",2.4,"n2088245265"],[85.3122513,27.7075298,"shrine",2.4,"n2088657256"],[85.3248935,27.7212103,"shrine",2.4,"n2089553003"],[85.3340406,27.7158644,"shrine",2.4,"n2090735387"],[85.3255316,27.7240585,"shrine",2.4,"n2090824709"],[85.3272527,27.7286709,"shrine",2.4,"n2090824734"],[85.3318406,27.706499,"shrine",2.4,"n2094670361"],[85.3368156,27.7312601,"shrine",2.4,"n2097794157"],[85.2995848,27.6899693,"shrine",2.4,"n2102489423"],[85.331486,27.7081525,"shrine",2.4,"n2106824008"],[85.3262072,27.7099169,"shrine",2.4,"n2106855875"],[85.3276152,27.7091649,"shrine",2.4,"n2108676802"],[85.3268987,27.7055019,"shrine",2.4,"n2111864389"],[85.3114332,27.7181286,"shrine",2.4,"n2127168044"],[85.308717,27.7169487,"shrine",2.4,"n2127180605"],[85.3309546,27.6880113,"shrine",2.4,"n2131315032"],[85.3451526,27.7039743,"shrine",2.4,"n2153188267"],[85.3455048,27.7000843,"shrine",2.4,"n2160826531"],[85.3445793,27.6995691,"shrine",2.4,"n2161030145"],[85.3086773,27.6966881,"shrine",2.4,"n2165424705"],[85.3548968,27.7270135,"shrine",2.4,"n2168874678"],[85.2869954,27.6965321,"buddhist",2.4,"n2214585948"],[85.3385535,27.6928172,"shrine",2.4,"n2236944118"],[85.3265188,27.7032618,"shrine",2.4,"n2249066995"],[85.2965198,27.73539,"shrine",2.4,"n2302338833"],[85.3498299,27.7125621,"shrine",2.4,"n2322977673"],[85.3485083,27.7102307,"shrine",2.4,"n2322979162"],[85.3012969,27.7228559,"shrine",2.4,"n2354572329"],[85.325639,27.707505,"shrine",2.4,"n2396118076"],[85.3340498,27.7311412,"shrine",2.4,"n2509326776"],[85.3364993,27.7314892,"shrine",2.4,"n2509326882"],[85.3426897,27.7366893,"shrine",2.4,"n2515022672"],[85.3103379,27.7082973,"shrine",2.4,"n2538142860"],[85.3069883,27.7087653,"shrine",2.4,"n2538150645"],[85.3076823,27.7087001,"shrine",2.4,"n2538151608"],[85.3386707,27.7438616,"shrine",2.4,"n2585365253"],[85.2972739,27.7037216,"shrine",2.4,"n2591256896"],[85.3068501,27.6976863,"shrine",2.4,"n2591277843"],[85.3071793,27.6984556,"shrine",2.4,"n2591277844"],[85.3041905,27.7022543,"shrine",2.4,"n2599218224"],[85.3401084,27.7015199,"shrine",2.4,"n2607616454"],[85.348373,27.7097584,"shrine",2.4,"n2620944363"],[85.3065239,27.7037702,"shrine",2.4,"n2659104413"],[85.3463102,27.7105311,"shrine",2.4,"n2671152253"],[85.3457126,27.7101631,"shrine",2.4,"n2671331583"],[85.3470006,27.711358,"shrine",2.4,"n2671331585"],[85.3462217,27.7112607,"shrine",2.4,"n2671331586"],[85.3427058,27.7284089,"shrine",2.4,"n2699873400"],[85.3085101,27.7149096,"shrine",2.4,"n2796681069"],[85.3478263,27.6940531,"shrine",2.4,"n3071249788"],[85.344737,27.6954328,"shrine",2.4,"n3071249789"],[85.3261337,27.6874872,"shrine",2.4,"n3072759751"],[85.3321943,27.7233173,"shrine",2.4,"n3072768288"],[85.3458375,27.716973,"shrine",2.4,"n3074564886"],[85.349376,27.7166076,"shrine",2.4,"n3074569076"],[85.339716,27.7094976,"shrine",2.4,"n3074569311"],[85.3390972,27.7092052,"shrine",2.4,"n3074569321"],[85.3463729,27.7160991,"shrine",2.4,"n3074575816"],[85.3446599,27.7114496,"shrine",2.4,"n3074581507"],[85.3435379,27.7109095,"shrine",2.4,"n3074596867"],[85.342175,27.6861455,"shrine",2.4,"n3079590588"],[85.31283,27.7174842,"shrine",2.4,"n3092577042"],[85.3125554,27.7156386,"buddhist",2.4,"n3095071781"],[85.3421518,27.7117788,"shrine",2.4,"n3166114447"],[85.3412188,27.7273121,"shrine",2.4,"n3393705294"],[85.3047097,27.7099056,"shrine",2.4,"n3393817990"],[85.3121723,27.7104481,"shrine",2.4,"n3478158726"],[85.3699001,27.7239063,"buddhist",2.4,"n3479586475"],[85.3665756,27.7236472,"shrine",2.4,"n3479591027"],[85.3626479,27.7254687,"buddhist",2.4,"n3480338714"],[85.367803,27.7243757,"buddhist",2.4,"n3480351238"],[85.3701237,27.7275192,"buddhist",2.4,"n3481359219"],[85.3054251,27.7013142,"shrine",2.4,"n3483704945"],[85.3021106,27.7234803,"buddhist",2.4,"n3486745927"],[85.3338068,27.716269,"shrine",2.4,"n3487340406"],[85.3063461,27.7041617,"shrine",2.4,"n3499843086"],[85.3099873,27.7098176,"buddhist",2.4,"n3508175150"],[85.3108932,27.7105153,"shrine",2.4,"n3508175171"],[85.312224,27.7073663,"shrine",2.4,"n3569849497"],[85.3112324,27.7077857,"shrine",2.4,"n3569857003"],[85.3354095,27.6900537,"shrine",2.4,"n3763288863"],[85.3305794,27.7393574,"shrine",2.4,"n3766701677"],[85.3094104,27.73887,"shrine",2.4,"n4104810307"],[85.3093687,27.7389404,"shrine",2.4,"n4104811496"],[85.3239149,27.7134812,"shrine",2.4,"n4109727625"],[85.3280515,27.7053331,"shrine",2.4,"n4210719297"],[85.3097322,27.7387899,"shrine",2.4,"n4219642800"],[85.3527595,27.7080117,"shrine",2.4,"n4221781891"],[85.3311776,27.6984576,"shrine",2.4,"n4264083856"],[85.294667,27.7372462,"shrine",2.4,"n4264091427"],[85.3423037,27.7140273,"buddhist",2.4,"n4272592389"],[85.3666189,27.7232114,"buddhist",2.4,"n4362956116"],[85.3544237,27.6942155,"shrine",2.4,"n4428735608"],[85.2852672,27.7143933,"buddhist",2.4,"n4476654489"],[85.2912588,27.7391838,"shrine",2.4,"n4488410949"],[85.3056949,27.704662,"shrine",2.4,"n4525104030"],[85.3554309,27.7172018,"shrine",2.4,"n4540412298"],[85.3044486,27.7025012,"shrine",2.4,"n4541058310"],[85.3053672,27.7115757,"shrine",2.4,"n4565205591"],[85.3211009,27.7313018,"shrine",2.4,"n4577832591"],[85.3097448,27.7096905,"shrine",2.4,"n4582884189"],[85.3055528,27.7137202,"shrine",2.4,"n4611455491"],[85.3542122,27.7233782,"shrine",2.4,"n4644276790"],[85.2997546,27.7209486,"shrine",2.4,"n4689735089"],[85.3639737,27.6901593,"shrine",2.4,"n4696591138"],[85.317103,27.6937774,"shrine",2.4,"n4713210890"],[85.3145514,27.6926175,"shrine",2.4,"n4713210990"],[85.312171,27.707519,"shrine",2.4,"n4719599589"],[85.3604393,27.6891455,"shrine",2.4,"n4730046289"],[85.311911,27.7128291,"buddhist",2.4,"n4735499028"],[85.2933049,27.7103546,"buddhist",2.4,"n4739116423"],[85.3122083,27.7053643,"shrine",2.4,"n4763981721"],[85.3132458,27.7072985,"shrine",2.4,"n4772081521"],[85.365121,27.7205533,"buddhist",2.4,"n4908895021"],[85.3033509,27.6957391,"shrine",2.4,"n4921600414"],[85.2951985,27.6863364,"shrine",2.4,"n4921888063"],[85.2876645,27.6974749,"shrine",2.4,"n4923908198"],[85.3583024,27.7254374,"shrine",2.4,"n4924701487"],[85.3260309,27.7201425,"shrine",2.4,"n4925809505"],[85.3257787,27.7134293,"shrine",2.4,"n4926158273"],[85.3288398,27.7125816,"shrine",2.4,"n4926234667"],[85.3432874,27.7062568,"shrine",2.4,"n4926473922"],[85.3224448,27.7083397,"shrine",2.4,"n4926527100"],[85.3241051,27.7065183,"shrine",2.4,"n4926527103"],[85.3243344,27.7067653,"shrine",2.4,"n4926527104"],[85.3082299,27.7051762,"shrine",2.4,"n4928107986"],[85.311344,27.7069324,"shrine",2.4,"n4928167142"],[85.3325292,27.6849872,"shrine",2.4,"n4928295406"],[85.3293555,27.6887948,"shrine",2.4,"n4928295408"],[85.3282317,27.6863627,"shrine",2.4,"n4928295413"],[85.3519749,27.6706931,"shrine",2.4,"n4928620973"],[85.344404,27.7104307,"shrine",2.4,"n4938245611"],[85.3315296,27.6985998,"shrine",2.4,"n4943524128"],[85.3403583,27.6898147,"shrine",2.4,"n4968182776"],[85.3325325,27.7279104,"shrine",2.4,"n4973727028"],[85.3281941,27.7017756,"shrine",2.4,"n5025667419"],[85.3620811,27.7220534,"shrine",2.4,"n5075026795"],[85.3362259,27.7030022,"shrine",2.4,"n5075370828"],[85.3488943,27.7100237,"shrine",2.4,"n5141971023"],[85.3108303,27.7111239,"shrine",2.4,"n5196126122"],[85.3385052,27.715947,"buddhist",2.4,"n5358760921"],[85.3177523,27.6906149,"shrine",2.4,"n5398947470"],[85.3453718,27.6999163,"shrine",2.4,"n5479588213"],[85.3453539,27.7056157,"shrine",2.4,"n5518348837"],[85.362115,27.7220235,"buddhist",2.4,"n5566335222"],[85.2876757,27.7138318,"buddhist",2.4,"n5566335621"],[85.2933832,27.7143573,"buddhist",2.4,"n5575742821"],[85.3561497,27.7229996,"shrine",2.4,"n5587298321"],[85.3029111,27.7136074,"buddhist",2.4,"n5600331476"],[85.2882641,27.7160761,"buddhist",2.4,"n5669406025"],[85.3438136,27.7006474,"shrine",2.4,"n5819599554"],[85.3333458,27.7100271,"shrine",2.4,"n5884038909"],[85.3276623,27.7090862,"shrine",2.4,"n5909455368"],[85.3514122,27.699066,"shrine",2.4,"n5921925037"],[85.331252,27.7087712,"shrine",2.4,"n5921949703"],[85.3643972,27.729786,"buddhist",2.4,"n5981623811"],[85.3338583,27.7060949,"shrine",2.4,"n6046114554"],[85.3280091,27.7095548,"shrine",2.4,"n6052523328"],[85.2845764,27.6995926,"shrine",2.4,"n6053557888"],[85.3092989,27.7383554,"buddhist",2.4,"n6069491885"],[85.3446977,27.7291004,"shrine",2.4,"n6092195498"],[85.3012607,27.7022374,"shrine",2.4,"n6113361512"],[85.3465749,27.7133005,"shrine",2.4,"n6129867290"],[85.2878698,27.7102742,"buddhist",2.4,"n6176821128"],[85.3133722,27.7093989,"shrine",2.4,"n6278264166"],[85.3614547,27.7223984,"buddhist",2.4,"n6370326877"],[85.295946,27.6984205,"shrine",2.4,"n6385093525"],[85.2934017,27.693743,"shrine",2.4,"n6546988299"],[85.2989209,27.7300868,"shrine",2.4,"n6547016478"],[85.3078568,27.7211272,"shrine",2.4,"n6699738185"],[85.3053592,27.7021737,"shrine",2.4,"n6715251785"],[85.2949953,27.6893793,"shrine",2.4,"n6760978985"],[85.3448882,27.7157805,"shrine",2.4,"n7010502419"],[85.336349,27.7001419,"shrine",2.4,"n7056593386"],[85.2998401,27.7014895,"shrine",2.4,"n7114400586"],[85.3294455,27.7093771,"shrine",2.4,"n7658115549"],[85.3423067,27.727183,"shrine",2.4,"n7735719985"],[85.3041326,27.7021318,"shrine",2.4,"n7765273341"],[85.3455801,27.6952525,"shrine",2.4,"n8187573014"],[85.3109944,27.7078424,"shrine",2.4,"n8220252945"],[85.329013,27.6958539,"shrine",2.4,"n8231317115"],[85.3453519,27.7482375,"shrine",2.4,"n8383066717"],[85.3099111,27.7097097,"buddhist",2.4,"n8417015938"],[85.3142938,27.7302478,"shrine",2.4,"n8426007041"],[85.3153523,27.7309624,"shrine",2.4,"n8429364457"],[85.3153791,27.7308181,"shrine",2.4,"n8429364458"],[85.315365,27.7307807,"shrine",2.4,"n8429364459"],[85.3517671,27.7153311,"shrine",2.4,"n8575744917"],[85.3508487,27.717556,"shrine",2.4,"n9401668334"],[85.3116435,27.7087643,"buddhist",2.4,"n9494794657"],[85.3403813,27.7244671,"shrine",2.4,"n9523303867"],[85.3402834,27.7244416,"shrine",2.4,"n9523303868"],[85.312882,27.7033459,"shrine",2.4,"n9529639386"],[85.3664821,27.7278288,"buddhist",2.4,"n9717696317"],[85.3701286,27.7341868,"shrine",2.4,"n9722113220"],[85.3715969,27.7336531,"shrine",2.4,"n9722113420"],[85.3177972,27.7081395,"shrine",2.4,"n9926053085"],[85.3547226,27.7139741,"shrine",2.4,"n9927079918"],[85.3510172,27.6711336,"shrine",2.4,"n9993397553"],[85.3576756,27.724985,"shrine",2.4,"n10011338682"],[85.2904662,27.7148428,"buddhist",2.4,"n10959587873"],[85.2902624,27.7149301,"buddhist",2.4,"n10959599249"],[85.2905159,27.7149085,"buddhist",2.4,"n10959612608"],[85.2904018,27.7150456,"buddhist",2.4,"n10959612609"],[85.2903659,27.714819,"buddhist",2.4,"n10959612610"],[85.2902999,27.7148544,"buddhist",2.4,"n10959612611"],[85.2902999,27.7150095,"buddhist",2.4,"n10959612612"],[85.2904898,27.7149958,"buddhist",2.4,"n10959612613"],[85.2905167,27.7149482,"buddhist",2.4,"n10959618751"],[85.2915416,27.7147162,"statue",2.4,"n10959703544"],[85.3090471,27.707929,"shrine",2.4,"n11043384653"],[85.3077977,27.7077569,"shrine",2.4,"n11043384682"],[85.3084689,27.7081125,"shrine",2.4,"n11043430714"],[85.3089613,27.7076154,"shrine",2.4,"n11043430731"],[85.3081378,27.7072389,"shrine",2.4,"n11052092387"],[85.3072064,27.7071424,"shrine",2.4,"n11052105624"],[85.31132,27.707163,"shrine",2.4,"n11052130892"],[85.3115788,27.7126088,"buddhist",2.4,"n11260169813"],[85.310563,27.7114517,"shrine",2.4,"n11373030865"],[85.3015573,27.7343705,"shrine",2.4,"n11505220268"],[85.3585835,27.7199767,"buddhist",2.4,"n12301047401"],[85.2846784,27.7120079,"shrine",2.4,"n12309281301"],[85.3118255,27.708393,"shrine",2.4,"n12409826769"],[85.3630848,27.7218183,"buddhist",2.4,"n12959355617"],[85.2996952,27.7077969,"shrine",2.4,"n13008988097"],[85.3047826,27.7056161,"shrine",2.4,"n13011477282"],[85.3212776,27.7231449,"shrine",2.4,"n13154752394"],[85.3205791,27.7221476,"shrine",2.4,"n13164298383"],[85.3217039,27.7261115,"shrine",2.4,"n13164317456"],[85.3104125,27.7094722,"shrine",2.4,"n13164317458"],[85.318434,27.7195877,"shrine",2.4,"n13164320623"],[85.3189351,27.7201454,"shrine",2.4,"n13164329534"],[85.3116108,27.7160172,"shrine",2.4,"n13164330292"],[85.3115811,27.715121,"shrine",2.4,"n13164331513"],[85.3195962,27.7208367,"shrine",2.4,"n13164339584"],[85.3065101,27.7045749,"shrine",2.4,"n13164639885"],[85.311126,27.7113724,"shrine",2.4,"n13172567519"],[85.3173594,27.6993087,"statue",2.4,"n13240105816"],[85.3100943,27.7167182,"shrine",2.4,"n13311127701"],[85.2974277,27.7306611,"shrine",2.4,"n14165288801"],[85.3258955,27.7301287,"shrine",2.4,"w196967552"],[85.3234282,27.7078667,"shrine",2.4,"w501328687"],[85.3138818,27.7167712,"buddhist",2.4,"w732171322"],[85.2948308,27.6917996,"shrine",2.4,"w903321815"],[85.3573655,27.7247384,"statue",2.4,"w1093143125"],[85.2902637,27.7151145,"buddhist",2.4,"w1179992315"],[85.3066611,27.706707,"shrine",2.4,"w1415377501"]]`),Ya=`#fff9e9`,Xa=`#edb845`,Za=`#a86521`,Qa=`#40261d`,$a=2*Math.PI,eo=[`#216ebe`,`#fff7e8`,`#dc3f2d`,`#149467`,`#ffcc32`];function to(e,t,n){let r=Math.cos(n),i=Math.sin(n);return(n,a,o)=>[e+r*n-i*o,a,t+i*n+r*o]}function no(e,t,n,r,i){for(let a=0;a<4;a++){let o=to(t,n,a*$a/4),s=(e,t,n)=>o(e*i,r+t*i,(.502+n)*i);for(let t of[-1,1]){let n=(n,r,i,a,o,c,l,u)=>e.quad(s(t*n,i,l),s(t*r,a,l),s(t*r,a+c,l),s(t*n,i+o,l),u);n(.035,.235,.01,-.057,.024,.134,.002,`#812f1d`),n(.235,.445,-.057,.04,.134,.002,.002,`#812f1d`),n(.055,.235,.01,-.041,.007,.098,.006,Ya),n(.235,.418,-.041,.04,.098,.003,.006,Ya),n(.182,.281,-.035,-.035,.097,.097,.009,`#215d82`),n(.205,.258,-.008,-.008,.07,.07,.012,`#132138`),n(.03,.115,.06,.112,.026,.02,.002,`#252132`),n(.115,.425,.112,.076,.02,.005,.002,`#252132`)}e.quad(s(-.033,-.02,.003),s(0,.02,.003),s(.033,-.02,.003),s(0,-.072,.003),`#953823`),e.quad(s(-.009,-.04,.003),s(.009,-.04,.003),s(.006,-.153,.003),s(-.015,-.117,.003),`#953823`)}}function ro(e,t,n,r,i,a,o){for(let s=0;s<o;s++){let c=to(t,n,s*$a/o+.18),l=Math.round(i*.95),u=(e,t)=>c(.65+(i-.65)*e,r+(a-r)*e-6*e*(1-e)-t,.15*Math.sin(13*e+s)*Math.sin(Math.PI*e)),[d,,f]=c(i,0,0);e.drum(d,0,f,.085,.06,a+.16,Qa,5);for(let t=0;t<l;t++){let n=t/l,r=(t+.89)/l;e.quad(u(n,0),u(r,0),u(r,.58),u(n,.62),eo[(t+s)%5])}}}function io(e,t,n,r){let i=r?16:20,a=r?45.55:13.88;for(let o=0;o<i;o++){if(!r&&o%5==0)continue;let s=o*$a/i+(r?Math.PI/i-.13:0),c=to(t,n,s),l=r?Ya:`#34424a`,u=r?`#d3b993`:`#202d37`,d=(t,n,r,i,o,l)=>e.box(...c(0,t,a+n),r,i,o,l,s);d(.76,0,3.25,1.69,.56,l),d(.54,.29,3.27,.12,.29,u),d(1.56,.04,3.42,.14,.88,u);let f=(e,t,n)=>c(e,t,a+n);e.quad(f(-1.5,.6,.29),f(1.5,.6,.29),f(1.5,1.49,.29),f(-1.5,1.49,.29),`#2d1e19`);for(let t=-2;t<=2;t++){let n=t*.56,r=(t,r,i,a,o,s,c)=>e.quad(f(n+t,i,o),f(n+r,i,s),f(n+r,a,s),f(n+t,a,o),c);r(-.022,.022,.6,1.49,.315,.315,Za),r(-.18,-.1,.77,1.32,.32,.45,`#8a542f`),r(-.1,.1,.77,1.32,.45,.45,`#bf8650`),r(.1,.18,.77,1.32,.45,.32,`#764329`);for(let e of[.77,1.03,1.29])r(-.18,.18,e,e+.033,.455,.455,`#e4b873`)}}}function ao(e,t,n,r,i,a,o,s){function c(e,c){let l=Math.PI/4+e*$a/o,u=1.38/s,d=Math.floor(Math.asin(c/a)/u)*u,f=(c/a-Math.sin(d))/(Math.sin(d+u)-Math.sin(d)),p=i*((1-f)*Math.cos(d)+f*Math.cos(d+u))+.044;return[t+Math.cos(l)*p,r+c,n+Math.sin(l)*p]}for(let t=0;t<o;t++){let n=e=>.24+2.3*Math.sin(e%6*Math.PI/6),r=n(t),i=n(t+1);e.quad(c(t,r),c(t+1,i),c(t+1,i+.39),c(t,r+.39),`#d9a755`)}}function oo(e){return(t,n,r,i)=>{let a=i?36:18,o=e?6.7:1.05,s=e?18:12.6,c=o+(e?1.7:1.1),l=e?11.2:9.9,u=(e,i,o,s,c,l=a)=>t.drum(n,e,r,i,o,s,c,l,Math.PI/4);if(e){u(-.16,49.5,49.5,.32,`#c89e7b`);for(let e=0;e<3;e++){let i=36-e*6.3;for(let a=0;a<3;a++){let o=i*(2-a*.36),s=i*(1.28+a*.36),c=e*2.05+a*.012;t.box(n,c+1.05,r,o,2.1,s,Ya,-.13),t.box(n,c+2.02,r,o+.35,.22,s+.35,`#e0d2b8`,-.13)}}for(let e=0;e<16;e++){let[i,,a]=to(n,r,e*$a/16-.13)(47,.1,0);t.drum(i,.12,a,1.02,.63,1.15,Ya,8),t.drum(i,1.27,a,.59,.08,1.22,Xa,8)}}u(e?6:-.15,s+1.05,s+1.05,e?.7:1.2,Ya),u(o,s+.54,s,.3,e?`#d9c6a4`:`#3f5360`),u(o+.3,s,s,c-o-.3,Ya);let d=i?9:5;for(let e=0;e<d;e++){let t=1.38*e/d,n=1.38*(e+1)/d;u(c+l*Math.sin(t),s*Math.cos(t),s*Math.cos(n),l*(Math.sin(n)-Math.sin(t)),Ya)}if(i){io(t,n,r,e),ao(t,n,r,c,s,l,a,d);for(let e=0;e<4;e++){let i=e*$a/4,a=to(n,r,i),[c,,l]=a(0,0,s+.08);t.box(c,o+1.2,l,2.1,2.45,1.27,Za,i),t.box(c,o+2.5,l,2.37,.25,1.6,Xa,i),t.drum(c,o+2.6,l,1.24,.2,1.36,Xa,4,Math.PI/4),t.drum(c,o+3.96,l,.19,.01,.64,Za,6);let u=(e,t)=>a(e,o+t,s+.73);t.quad(u(-.67,.19),u(.67,.19),u(.67,2.04),u(-.67,2.04),`#4e3023`)}}let f=c+l*.97,p=e?7.25:5.6;t.box(n,f+.16,r,p+.5,.55,p+.5,Za),t.box(n,f+p*.23,r,p,p*.46,p,e?Ya:Xa),i&&no(t,n,r,f+p*.24,p),t.box(n,f+p*.46,r,p+.43,.35,p+.43,`#a02d1b`),t.box(n,f+p*.46+.27,r,p+.62,.21,p+.62,Xa);let m=f+p*.46+.36,h=e?10.5:8.4,g=i?13:7;for(let t=0;t<g;t++){let n=(1-t/g)*p*.5+.55,r=n-p*.5/g,i=h/g,a=m+t*i,o=e?4:14;u(a,n+.16,n+.13,.14,e?Za:`#41382d`,o),u(a+.14,n,r,i-.14,Xa,o)}let _=m+h;u(_,.67,.72,.76,`#972e23`,14),u(_+.76,1.62,.72,.79,Xa,14),u(_+1.55,.6,.02,1.58,Xa,12),i&&ro(t,n,r,_+.68,e?43:15.8,e?3.6:3.1,e?14:12)}}function so(e,t,n,r){if(e.drum(t,-.15,n,4.1,4,1.25,`#a18876`,12),e.drum(t,1.1,n,3.68,3.63,3.9,Ya,12),e.drum(t,5,n,3.9,3.8,.4,`#c3af8b`,12),e.drum(t,5.4,n,3.7,1.18,8.74,Ya,12),r)for(let r=0;r<12;r++){let i=to(t,n,$a*r/12);e.quad(i(3.9,5.4,-.22),i(1.2,14.14,-.1),i(1.2,14.14,.1),i(3.9,5.4,.22),`#d2b893`)}e.drum(t,14.14,n,1.44,.97,.62,Za,12),e.drum(t,14.76,n,.82,.02,2.24,Xa,10)}function co(e,t,n,r,i,a=!1){return(o,s,c,l)=>{let u=r*.34,d=r>t*1.2?r:t,f=0;for(let n=0;n<i;n++){let r=d-(d-t*.77)*n/i,a=u/i;o.box(s,f+a*.5-.08,c,r,a+.16,r,n%2?`#a4583f`:`#b76442`,e),f+=a,l&&o.box(s,f,c,r+.09,.105,r+.09,`#d39267`,e)}if(l&&i>=8){let n=(d-t*.77)/i/2,r=u/i;for(let a=0;a<4;a++){let l=e+a*$a/4,f=to(s,c,l),p=i===9;if(p)for(let e of[-1,1]){let r=e*t*.102,a=d/2+n,s=a-n*i,c=u+.56;o.quad(f(r-.18,.56,a),f(r+.18,.56,a),f(r+.18,c,s),f(r-.18,c,s),`#eadfcf`);for(let e of[r-.18,r+.18])o.quad(f(e,.56,a),f(e,c,s),f(e,u-.38,s),f(e,-.38,a),`#c1bbae`)}for(let e=0;e<i*3;e++){let[i,,a]=f(0,0,d/2+n*(.84-e/3));o.box(i,(e+.5)*r/3,a,t*.21,r/3+.02,n*.36,p?`#998674`:`#c7825d`,l)}}}for(let r=0;r<n;r++){let i=t*.5*.72**r,u=f+i*(r===0?a?.74:.54:.49),d=u+i*(r===n-1?.65:.39),p=i*.59;o.box(s,(f+u)/2,c,p*2,u-f,p*2,r===0?`#8d462d`:Qa,e),o.box(s,u-.18,c,1.47*i,.4,1.47*i,`#321c17`,e);for(let t=0;t<4;t++){let m=e+t*$a/4,h=to(s,c,m),g=(e,t,a=0)=>{let o=i*(1-(r===n-1?.95:.67)*t),s=e*e*.076*i*(1-t);return h(e*o,u+s+(d-u)*(.65*t+.35*t*t)+a,o)},_=l?6:2;for(let e=0;e<_;e++){let t=2*e/_-1,n=2*(e+1)/_-1;o.quad(g(t,0,-.19),g(n,0,-.19),g(n,0),g(t,0),a?Za:`#6d3423`),o.quad(g(t,0),g(n,0),g(n,.48),g(t,.48),a?`#edae41`:`#7c5643`),o.quad(g(t,.48),g(n,.48),g(n,1),g(t,1),a?`#d78d29`:`#533e36`),l&&o.quad(g(t,0,.025),g(n,0,.025),g(n,.045,.025),g(t,.045,.025),a?Xa:`#c48861`)}if(!l)continue;for(let e of[0,.48]){let t=e===0?.48:1;o.quad(g(.945,e,.045),g(1,e,.045),g(1,t,.045),g(.945,t,.045),a?`#ffd678`:`#b68361`)}let v=r===0?5:3;for(let e=0;e<v;e++){let t=p*((2*e+1)/v-1),n=t-p*.71/v,s=t+p*.71/v,c=f+(u-f)*(r===0?.07:.19),l=u-(u-f)*.2;o.quad(h(n,c,p+.02),h(s,c,p+.02),h(s,l,p+.02),h(n,l,p+.02),`#231916`);let[d,,g]=h(t,l,p+.06);o.box(d,l,g,p*1.68/v,.14,.16,a?Xa:`#b06031`,m);let[_,,y]=h(t,0,p*1.19);o.box(_,(f+u)*.5,y,.19,u-f,.19,Qa,m),o.quad(h(t-.1,l,p*1.19),h(t+.1,l,p*1.19),h(t+.1,u,i*.92),h(t-.1,u,i*.92),Qa)}}f=d-.035}let p=t*.042;o.drum(s,f,c,p,p*.56,p,Xa,8),o.drum(s,f+p,c,p*.54,.02,p*2.4,Xa,8)}}function lo(e,t,n,r){let i=r?32:16,a=(r,a,o,s,c)=>e.drum(t,r,n,a,o,s,c,i);a(-.2,12,12,.65,`#c0ab96`),a(.45,10,9.8,.75,Ya),a(1.2,7.8,7.8,3.8,`#e8dece`),a(5,8.2,7.9,.73,Ya),a(5.73,6.1,4.82,50.27,`#fcf7ed`);for(let i=0;i<8;i++){let o=6.1+i*6.21,s=6.1-(o-5.73)*1.28/50.27;if(a(o,s+.19,s+.25,.21,`#ac9e87`),a(o+.21,s+.25,s+.15,.19,Ya),r)for(let r=0;r<6;r++){let a=to(t,n,$a*(r+i%2*.5)/6);e.quad(a(-.2,o+2.35,s),a(.2,o+2.35,s),a(.2,o+3.12,s),a(-.2,o+3.12,s),`#39414a`)}}a(55.5,5,7.52,1.54,`#dbcdba`),a(57.04,7.62,7.62,.52,Ya),a(57.56,4.56,4.56,4.1,`#434d56`),a(58.58,7.62,7.62,.15,`#805932`);for(let a=0;a<i;a++){let o=$a*a/i,s=to(t,n,o);if(a%(r?2:1)==0){let[t,,n]=s(0,0,4.55);e.box(t,59.61,n,.48,4.1,.55,Ya,o)}let[c,,l]=s(0,0,7.48);e.box(c,58.12,l,.095,1.11,.095,`#806145`,o)}a(61.66,5.28,5.28,.48,Ya),a(62.14,4.56,4.56,.65,`#c9b69c`),a(62.79,4.7,4.41,1.35,Ya),a(64.14,4.41,3.62,1.5,Ya),a(65.64,3.62,1.4,1.7,Ya),a(67.34,1.4,.62,.42,Za),a(67.76,.48,0,4.24,Xa)}function uo(e,t,n,r){let i=.21,a=to(t,n,i),o=(t,n,r,o,s,c,l)=>e.box(...a(t,n,r),o,s,c,l,i),s=`#f6e8d3`,c=`#fff8eb`,l=`#433937`;o(0,7,0,37,14,29,s);for(let e of[1,7.5,13.9,14.5,15.6])o(0,e,0,38.4,.38,30.4,c);for(let e of[-1,1])for(let t=-4;t<=4;t++){for(let n of[4,10.4])o(e*18.55,n,t*3,.18,4.1,1.72,l),o(e*18.7,n,t*3,.17,4.3,.13,c),o(e*18.7,n-2.14,t*3,.35,.3,2.35,c);o(t*4,9.4,e*14.6,1.6,4,.23,l)}for(let e=0;e<9;e++)o(-22-e*.42,1-e*.12,0,1,.24,18,s);for(let t=-3;t<=3;t++){let[n,,r]=a(-21.6,0,t*2.65);e.drum(n,1,r,.52,.4,12.6,c,12);for(let e of[1.1,1.7,12.9,13.4])o(-21.6,e,t*2.65,1.36,.38,1.36,s)}for(let e of[13.8,14.3,16])o(-20.35,e,0,5.3,.48,19.7,c);if(r)for(let e=-18;e<=18;e++)o(-22.7,15,e*.5,.24,1.8,.24,s)}function fo(e,t){return(n,r,i)=>{let a=t*.46;if(n.box(r,.22,i,t,.5,t,`#ad6850`),e===`statue`)n.box(r,1.2,i,1,2,1,`#67564d`),n.drum(r,2.2,i,.42,.28,1.2,`#344339`,8),n.drum(r,3.4,i,.23,.2,.4,`#485c49`,8);else if(e===`stupa`||e===`buddhist`)n.drum(r,.48,i,a,a*.84,a*.55,Ya,12),n.drum(r,.48+a*.55,i,a*.84,a*.32,a*.45,Ya,12),n.box(r,.48+a*1.16,i,a*.53,a*.35,a*.53,Za),n.drum(r,.48+a*1.33,i,a*.33,.035,a*1.06,Xa,8);else{n.box(r,.48+a*.55,i,a*1.03,a*1.1,a*1.03,`#a44c30`),n.box(r,.48+a*.43,i+a*.53,a*.49,a*.87,.1,Qa);for(let e=0;e<2;e++){let t=a*(1.47-.52*e),o=.48+a*(1.1+.52*e);n.drum(r,o,i,t,t*.31,a*.55,`#99422a`,4,Math.PI/4),n.drum(r,o-.09,i,t,t,.11,Qa,4,Math.PI/4)}n.drum(r,.48+a*2.1,i,a*.18,.015,a*.48,Xa,8)}}}var po=(e,t,n,r)=>{let i=.106,a=to(t,n,i),o=(t,n,r,o,s,c,l)=>e.box(...a(t,n,r),o,s,c,l,i),s=`#f1c9b5`,c=`#bf6343`,l=`#52625e`,u=`#293539`,d=(t,n,i,s,c,u)=>{o(t,i-.18,n,s,.38,c,`#503c30`);let d=(e,r)=>{let o=1-.61*r;return a(t+e*s*o/2,i+u*r,n+c*o/2)};for(let r of[-1,1])e.quad(d(-1,0),d(1,0),d(1,1),d(-1,1),l),e.quad(d(r,0),d(r,1),a(t+r*s*.195,i+u,n-c*.195),a(t+r*s*.5,i,n-c*.5),`#4a534e`);if(e.quad(a(t-s/2,i,n-c/2),a(t+s/2,i,n-c/2),a(t+s*.195,i+u,n-c*.195),a(t-s*.195,i+u,n-c*.195),l),o(t,i+u,n,s*.4,.17,c*.4,`#384544`),r)for(let e=-s/2+1;e<s/2;e+=1.2)o(t+e,i-.42,n+c/2-.98,.22,.41,1.94,Qa)};o(0,4.8,0,94,9.6,12,c);for(let e of[-1,1]){for(let[t,n,i,a]of[[15,14,16,1],[29,14,12,0],[43,14,9,-2]]){o(t*e,i/2,a,n,i,18,c),d(t*e,a,i,n+1.8,20,1.55);for(let c=3;c<i;c+=4){o(t*e,c,a+9.04,n-.6,1.85,.17,u),o(t*e,c-1,a+9.24,n,.21,.6,s);for(let n=-6;n<7;n+=r?1.55:3)o(t*e+n,c,a+9.15,.19,2,.24,s)}}for(let t=0;t<3;t++)o(e*(2.5-t*1.15),3.5,12.88,.085,6.95,.18,Za);o(7.2*e,13,8,3.6,26,12,s),o(4.5*e,4,14,.74,8,2.4,s)}o(0,12.5,3,17.4,25,19,s),o(0,7.9,13,16,.75,5.2,c);for(let e of[-1,1])o(5.6*e,5.1,14,.48,5.5,.48,s),o(0,5.1+e*1.9,12.94,7.9,.12,.21,Za);o(0,4,12.61,8,7.9,.3,u);for(let e=-6;e<=6;e++){let t=e/6,n=22-2.6*t*t;o(e*.51,(8+n)/2,12.84,.53,n-8,.16,u),o(e*.51,(8+n)/2,12.96,.058,n-8,.1,`#b9afa5`)}for(let e=9;e<=21;e+=1.7)o(0,e,13,e>20?5:6.65,.09,.11,`#a4927b`);d(0,6,25.4,23,22,2.85),o(0,29,6,8.3,1.65,8.3,u),d(0,6,30,11,11,1.5),e.drum(...a(0,31.5,6),.56,.03,2.5,Za),e.drum(...a(24,0,6),4.4,2.6,19,s,8),e.drum(...a(24,19,6),2.6,2,17,s,8),e.drum(...a(24,36,6),2,.24,2.4,`#938678`,8),e.drum(...a(24,38,6),.28,.04,1.7,Za);for(let e=0;e<8;e++){let t=e*$a/8;o(24+1.92*Math.sin(t),34.6,6+1.92*Math.cos(t),.52,2,.52,u)}for(let e=0;e<7;e++)o(0,.15+e*.21,20-e*.68,10,.3,.75,`#b89d88`)},mo=(e,t,n,r)=>{let i=-.055,a=to(t,n,i);for(let t of[-1,1]){e.box(...a(25*t,.62,0),40,1.25,.86,`#9e5440`,i),e.box(...a(25*t,1.4,-1),40,2.8,1.5,`#315028`,i);for(let n=5;n<=45;n+=r?1:4){let r=n%10==5;e.box(...a(n*t,r?2:1.94,0),r?.72:.06,r?4:2,r?.72:.06,r?`#dbb391`:Qa,i),r&&e.drum(...a(n*t,4,0),.55,.05,.7,`#626d65`,4),n%4==1&&e.drum(...a(n*t,.05,-3),.084,.056,7.6,`#cecbc1`,6)}}},ho=(e,t,n,r)=>{let i=.19,a=to(t,n,i),o=(t,n,r,o,s,c,l)=>e.box(...a(t,n,r),o,s,c,l,i);o(0,5.4,0,12,10.8,45,`#ae5737`);for(let e of[.55,3.8,7.2,10.6])o(-.15,e,0,12.8,.28,45.5,Qa);for(let e=-6;e<=6;e++){for(let t of[2,5.5,8.9]){let n=!e&&t===2;if(o(-6.1,t,e*3.25,.4,n?3.5:2,2.6,n?Xa:Qa),o(-6.36,t,e*3.25,.2,n?3.1:1.65,2.14,`#211513`),r)for(let r of[-1,0,1])o(-6.5,t,e*3.25+r*.88,.17,1.8,.12,n?Za:`#7e492d`)}r&&o(-7.05,10.4,e*3.25,2.65,.24,.24,`#43261a`)}for(let t of[-1,1])e.quad(a(8.6*t,10.8,-24),a(8.6*t,10.8,24),a(0,14,20),a(0,14,-20),`#8d4329`),e.quad(a(-8.6,10.8,24*t),a(8.6,10.8,24*t),a(0,14,20*t),a(0,14,20*t),`#ab5734`);o(0,14,0,.47,.44,41,`#d48152`);for(let t of[-1,1])e.drum(...a(0,14,19*t),.37,.08,1.43,Xa)},go=(e,t,n,r)=>{let i=.26,a=`#847664`,o=`#b6a58c`,s=`#463d36`;for(let r=0;r<6;r++)e.box(t,.24+r*.42,n,14.4-.57*r,.48,14.4-.57*r,r%2?a:o,i);for(let[c,l,u,d]of[[2.55,5.5,3.6,7],[6.6,4.45,3.2,5],[10.25,2.75,2.9,3]]){e.box(t,c+u/2,n,l*1.18,u,l*1.18,s,i);for(let s=0;s<4;s++){let f=i+s*$a/4,p=to(t,n,f);for(let t=0;t<d;t++){let n=l*(t*2/d-1),i=2*l/d;if(e.box(...p(n,c+u/2,l),.36,u,.36,a,f),e.box(...p(n,c+u-.49,l),.65,.46,.65,o,f),r){let t=(e,t=!1)=>p(n+e*i,c+u-(t?0:.2+.68*(2*e-1)**2),l+.09);for(let n=0;n<6;n++)e.quad(t(n/6),t((n+1)/6),t((n+1)/6,!0),t(n/6,!0),a)}}}e.box(t,c+u+.2,n,2*l+1.1,.45,2*l+1.1,o,i),e.box(t,c+u+.09,n,2*l+1.25,.14,2*l+1.25,a,i)}for(let[r,s,c]of[[12,5.3,6.6],[8,4,10.25]])for(let l=0;l<r;l++){let[u,,d]=to(t,n,i+Math.floor(l*4/r)*$a/4)(s*(8*(l%(r/4))/r-1),0,s);e.drum(u,c,d,.88,.83,.45,a,4,i+Math.PI/4),e.drum(u,c+.45,d,1,.33,.84,o,4,i+Math.PI/4),e.drum(u,c+1.29,d,.25,.02,.72,Xa)}if(e.drum(t,13.55,n,3.15,2.34,4.85,a,16),e.drum(t,18.4,n,2.34,1.17,2.72,o,16),r)for(let r=0;r<16;r++){let a=to(t,n,i+$a*r/16);e.quad(a(-.12,13.56,3.25),a(.12,13.56,3.25),a(.1,18.4,2.4),a(-.1,18.4,2.4),o)}e.drum(t,21.12,n,1.45,1.28,.66,s,16),e.drum(t,21.78,n,.84,.075,2.45,Xa,12)},_o=(e,t,n,r)=>{let i=to(t,n,.07),a=`#b29d78`,o=`#897c63`,s=(t,n,s,c,l)=>{for(let u of[-1,1]){let d=(e,r,a)=>i(t+u*e*n,s+c*(1-e**1.89)*(.98+.02*Math.cos(e*5))+r,a),f=r?18:7;for(let t=0;t<f;t++){let n=t/f,r=(t+1)/f;for(let i of[-.72,.72])e.quad(d(n,0,i),d(r,0,i),d(r,l,i),d(n,l,i),t%3?a:`#bea986`);for(let t of[0,l])e.quad(d(n,t,-.72),d(r,t,-.72),d(r,t,.72),d(n,t,.72),o)}}};s(0,6.8,1.5,6.7,1.44),s(0,2.15,9.52,3.15,.59);for(let t of[-1,1]){e.box(...i(t*2.06,10.96,0),.58,4.05,1.5,a,.07),e.box(...i(t*9.9,.86,0),5.8,1.73,1.45,a,.07),e.box(...i(t*9.9,1.64,0),5.95,.21,1.7,o,.07);for(let n of[7.14,12.69])e.box(...i(t*n,3.5,0),.67,3.64,1.52,a,.07);s(t*9.9,2.9,1.47,3.05,.83),e.box(...i(t*10,5.38,0),6.3,.36,1.89,o,.07);for(let n of[6.8,12.8])e.box(...i(t*n,1,0),1.32,2.1,1.68,a,.07)}e.box(t,13.22,n,6.1,.44,2,o,.07);for(let[t,n]of[[0,13.4],[10,5.51],[-10,5.51]])for(let r of[-1,1])for(let o of[-1,1]){let s=(e,a)=>i(t+r*e*3.1,n+(a===0?0:a+(1-e)**3*1.42),o);for(let t=0;t<6;t++)e.quad(s(t/6,0),s((t+1)/6,0),s((t+1)/6,.34),s(t/6,.34),a)}let c=(t,n)=>{e.box(...i(t,n+.22,0),1,.44,1,`#564b39`),e.drum(...i(t,n+.44,0),.32,.48,.66,`#39332d`),e.drum(...i(t,n+1.1,0),.19,.24,.4,`#483629`),e.drum(...i(t,n+1.5,0),.25,.05,.26,Za)};c(0,9.55);for(let e of[-10.65,-9.15,9.15,10.65])c(e,1.7)},vo=(e,t,n,r)=>{for(let r=0;r<3;r++)e.drum(t,r*.37,n,7-r*.6,7-r*.6,.39,Ya,24);for(let r=0;r<9;r++){let i=e=>5.5*Math.cos(e*.146),a=e=>1.15+5.6*Math.sin(e*.146);e.drum(t,a(r),n,i(r),i(r+1),a(r+1)-a(r),Ya,24)}e.box(t,7.73,n,3.1,2.46,3.1,`#d5a953`),no(e,t,n,7.8,3.1);for(let r=0;r<13;r++)e.drum(t,8.96+r*.42,n,1.65-r*.1,1.44-r*.1,.42,Za,12);e.drum(t,14.42,n,1,.05,1.4,Xa),r&&ro(e,t,n,14.36,9,2,10)};function yo(e){return(t,n,r)=>{if(t.box(n,.38,r,1.72,.82,1.72,`#776651`),t.drum(n,.78,r,.53,.41,5.9,`#aba188`,8),t.drum(n,6.68,r,.43,.96,.47,`#3f3935`),t.drum(n,7.15,r,.68,.38,.86,Xa),t.drum(n,8.01,r,.29,.24,.48,Za),t.drum(n,8.49,r,.34,.03,.55,Xa),e)for(let e of[-1,1])t.quad([n,7.4,r],[n+.27,7.85,r+e*.85],[n+.73,8.67,r+e*1.02],[n+.17,7.97,r],Za);else t.drum(n-.32,7.66,r,.15,.24,1.52,Za),t.drum(n-.22,9.18,r,.65,.43,.26,Za),t.drum(n-.22,9.44,r,.12,.03,.26,Xa)}}var bo=[{center:[85.3180179,27.7149086],radius:51,model:po},{center:[85.317849,27.7133161],radius:0,model:mo},{center:[85.3149734,27.69958],radius:2,model:_o},{center:[85.3097563,27.7095419],radius:6.3,model:vo},{center:[85.312224,27.7073663],radius:3.5,model:co(.25,7.2,3,2.1,2,!0)},{center:[85.3249641,27.6736225],radius:7.7,model:go},{center:[85.3253354,27.6734438],radius:15,model:ho},{center:[85.325062,27.6735977],radius:1,model:yo(!0)},{center:[85.3250167,27.6732932],radius:1,model:yo(!1)},{center:[85.3251827,27.6738729],radius:7.1,model:co(.22,14,3,4.5,4)},{center:[85.3251336,27.6737111],radius:7,model:co(.27,13.4,2,4.8,4,!0)},{center:[85.3249561,27.6732096],radius:6.2,model:co(.24,12,3,4.5,5)},{center:[85.3246111,27.6731453],radius:9.5,model:co(.14,14,3,18,8)},{center:[85.3252229,27.6732017],radius:8.5,model:co(.2,15.5,3,5,4,!0)},{center:[85.3260464,27.6765808],radius:10,model:co(.18,17,5,4,4)},{center:[85.324622,27.6752375],radius:6,model:co(.2,11,3,2,2,!0)},{center:[85.30633,27.704257],radius:3.5,model:fo(`shrine`,4)},{center:[85.3066962,27.704578],radius:4.5,model:(e,t,n)=>{for(let r of[-1,1])e.box(t+r*1.95,2.5,n,.56,5,.56,Qa);e.box(t,5,n,5.3,.54,.76,Qa),e.drum(t,1.9,n,1.39,1.03,.46,Za,16),e.drum(t,2.36,n,1.03,.76,1.65,`#685338`,16),e.drum(t,4,n,.38,.14,.8,Za,12)}},{center:[85.3067955,27.7040503],radius:21,model:uo},{center:[85.3064918,27.7044129],radius:8,model:co(.21,14,2,10,5)},{center:[85.3074257,27.7049812],radius:6,model:co(.23,10,2,7,4)},{center:[85.3055938,27.7038342],radius:4,model:co(.2,6,1,4,3)},{center:[85.3057089,27.7040972],radius:5,model:co(.2,8,2,4,3)},{center:[85.3619719,27.7214802],radius:46,model:oo(!0)},{center:[85.290391,27.7149311],radius:13,model:oo(!1)},{center:[85.2905803,27.7149855],radius:4,model:so},{center:[85.2904846,27.7147584],radius:4.3,model:so},{center:[85.2902097,27.7150452],radius:3.8,model:co(.224,7,2,2,2,!0)},{center:[85.3486653,27.7104646],radius:41,model:Na},...La,{center:[85.3121692,27.700545],radius:10,model:lo},{center:[85.3067571,27.7040431],radius:6,model:Ga},{center:[85.3064918,27.7044128],radius:7.82,model:Ka},{center:[85.3066961,27.7045708],radius:3.9,model:qa},{center:[85.3063467,27.7041616],radius:3.9,model:so},{center:[85.3061733,27.7042636],radius:11,model:co(.293,13.5,3,22.2,9)},{center:[85.3057787,27.7039337],radius:10.7,model:co(.201,21.4,3,2.7,2)},{center:[85.3079574,27.7049025],radius:22,model:co(.22,22,3,45.2,12)},{center:[85.30722,27.7046466],radius:7,model:co(.192,14.5,2,6,3)},{center:[85.3073069,27.7047896],radius:5,model:co(.218,10.2,2,5,3)},{center:[85.3062815,27.704451],radius:6.4,model:co(.37,12.5,2,5,3)},{center:[85.3062745,27.7039584],radius:5,model:co(.26,12,3,5,3)}],xo=new WeakMap;function So(e){let t=xo.get(e);if(t)return t;let n=bo.filter(t=>Math.hypot(...U(t.center,e))<780);for(let[t,r,i,a]of Ja){let o=[t,r];Math.hypot(...U(o,e))>720||n.some(e=>Math.hypot(...U(o,e.center))<e.radius+a/2)||Math.hypot(...U(o,[85.31531,27.70781]))<15||n.push({center:o,radius:a*.57,model:fo(i,a)})}return xo.set(e,n),n}function Co(e,t,n,r=!1){for(let{center:i,radius:a,model:o}of So(n)){if(r&&(o===Na||o===Ia))continue;let s=(i[0]-n[0])*98625-e;if(Math.abs(s)>a)continue;let c=(n[1]-i[1])*110810-t;if(o===Na){let e=.8*s+.6*c,t=.8*c-.6*s;if(Math.abs(e)<34&&Math.abs(t)<31||Math.abs(e-36.9)<2.6&&Math.abs(t+2.6)<5)return!0}else if(o===po||o===ho){let e=o===po?.106:.19,t=s*Math.cos(e)+c*Math.sin(e),n=c*Math.cos(e)-s*Math.sin(e);if(o===po?Math.abs(n)<14:Math.abs(t)<7.4&&Math.abs(n)<23)return!0}else if(s*s+c*c<a*a)return!0}return r&&Ra(e,t,n)}function wo(e,t){let[n,r]=U([85.32504,27.67334],t);if(Math.hypot(n,r)<285){let t=[n-11.75,r+55],i=[n+11.75,r-55];fa(e,t,i,33,.048,Pi.brick);for(let n of[-1,1])fa(e,t,i,1.5,.05,Pi.stone,n*17.25)}let[i,a]=U([85.30643,27.70423],t);if(Math.hypot(i,a)<280){function t(t,n,r,o,s,c){let l=o*Math.cos(r)/2,u=o*Math.sin(r)/2,d=[i+t-l,a+n-u],f=[i+t+l,a+n+u];fa(e,d,f,s,c,Pi.brick);for(let t of[-1,1])fa(e,d,f,.84,c+.004,Pi.stone,t*(s/2-.42))}t(-24,3,.244,81,64,.052),t(49,38,.193,100,14,.064),t(47,-29,-.901,72,14,.058)}for(let{center:n,model:r}of So(t)){let[i,a]=U(n,t);Math.abs(i)>490||Math.abs(a)>490||r(e,i,a,Math.hypot(i,a)<185)}}var To=e=>e===`wall`||e===`fence`||e===`hedge`,Eo=({kind:e})=>!ze(e)||To(e);function Do(e,t,n,r,i){let a=[],o=e.filter(e=>e.kind===`gate`),s=sa(new Te,t.filter(e=>e.kind===`local`||e.kind===`lane`),n,r),[c,l]=U(r,[85.32,27.71]);for(let{curb:[e,t],road:[n,r],depth:a}of i){let i=a/Math.max(.01,Math.hypot(e-n,t-r)),o=[n-c,r-l],u=[e-c+(e-n)*i,t-l+(t-r)*i];Ti([0,0],o,u)<315&&s.reserve([o,u],3,!1)}for(let t of e)if(!To(t.kind))a.push(t);else for(let e=1;e<t.ring.length;e++)da(t.ring[e-1],t.ring[e],2.4,(e,n,i)=>{let[c,l]=la(e,n,.5);i<.15||Math.hypot(c,l)>285||Co(c,l,r)||s.occupied(c,l)||s.occupied(...e)||s.occupied(...n)||o.some(t=>Ti(t.ring[0],e,n)<1.5)||a.push({...t,ring:[e,n]})});return a}function Oo([e,t]){let n=Math.atan2(t[1]-e[1],t[0]-e[0]),r=.15*Math.sin(n),i=.15*Math.cos(n);return[[e[0]+r,e[1]-i],[t[0]+r,t[1]-i],[t[0]-r,t[1]+i],[e[0]-r,e[1]+i]]}function ko(e,{kind:t,ring:[n,r],h:i,paint:a}){let[o,s]=la(n,r,.5),c=Math.hypot(o,s)<125,l=Math.hypot(r[0]-n[0],r[1]-n[1]),u=Math.atan2(r[1]-n[1],r[0]-n[0]),d=Math.min(i||(t===`wall`?1.74:1.34),3.5),f=`#384542`,p=[`#996049`,`#b78366`,`#94533e`,`#c6ae8e`,`#d7c6a8`,`#b06c50`][a%6],m=(t,n,r,i)=>e.box(o,t,s,l+.02,n,r,i,u);if(t===`hedge`){if(m(d*.4,d,.54,`#42502f`),c){let t=q(a);for(let i=0;i<l;i+=.72){let[a,o]=la(n,r,i/l);ia(e,a,o,d*(.97+.22*t()),t)}}return}let h=t===`fence`,g=h?Math.min(.45,d*.33):d;if(m((g-.18)/2,g+.18,.24,p),m(g+.03,.09,.34,`#ccbc9f`),c&&(m(.115,.25,.32,`#746052`),m(g-.075,.06,.278,`#7c5745`),e.box(n[0],d*.5,n[1],.37,d+.18,.37,p,u),e.box(n[0],d+.115,n[1],.47,.108,.47,`#ad9d84`,u)),h){for(let e of[g+.2,d])m(e,.07,.075,f);for(let t=0;t<l;t+=c?.165:.48){let[i,a]=la(n,r,t/l),o=.021*Math.cos(u),s=.021*Math.sin(u);e.quad([i-o,g,a-s],[i+o,g,a+s],[i+o,d+.095,a+s],[i-o,d+.095,a-s],f)}}}function Ao(e,t){for(let n=1;n<t.length;n++)da(t[n-1],t[n],2.5,(t,n,r,i)=>{let[a,o]=la(t,n,.5);if(Math.hypot(a,o)>196)return;let s=Math.max(1,Math.round(r/.37));for(let a=0;a<s;a++){let o=la(t,n,a/s),c=la(t,n,(a+1)/s),[l,u]=la(o,c,.5),d=e.positions.length;e.box(l,-.023,u,r/s,.23,1.85,a%2?`#9d9488`:`#aea294`,i),e.strip(o,la(o,c,.12),1.85,.097,`#655e52`),e.levelFrom(d,l,u)}for(let r of[-1,1])e.strip(t,n,.12,.117,`#847461`,r*.94)})}function jo(e,t,n,r,i){let a=`#445353`;for(let o of t){let{kind:t,ring:s,h:c,paint:l}=o;if(To(t)){ko(e,o);continue}if(t===`steps`){Ao(e,s);continue}let[u,d]=s[0];if(Math.hypot(u,d)>245||Co(u,d,i))continue;if(t===`tree`){r.tree(u,d,Math.min(19,c||6+l%7));continue}if(![`gate`,`bench`,`lamp`,`tap`,`bollard`].includes(t))continue;let f=0,p=1/0;for(let e of n)for(let t of e.segments){let n=Ti([u,d],t.a,t.b)-e.width/2;n<p&&(p=n,f=t.angle,(u-t.a[0])*Math.sin(f)-(d-t.a[1])*Math.cos(f)<0&&(f+=Math.PI))}if(p<.48)continue;let m=Math.cos(f),h=Math.sin(f),g=(t,n,r,i,a,o,s)=>e.box(u+m*t-h*r,n,d+h*t+m*r,i,a,o,s,f);if(t===`gate`)for(let e of[-1,1]){let t=e*1.7;r.occupied(u+t*m,d+t*h)||(g(t,1,0,.46,2.22,.46,`#a16347`),g(t,.19,0,.58,.45,.58,`#746656`),g(t,2.14,0,.6,.14,.6,`#dbb994`),g(t,2.27,0,.4,.145,.4,`#8c4a36`))}else if(!r.occupied(u,d)){if(t===`bench`){for(let e of[-1,1])g(e*.7,.36,0,.085,.62,.42,a),g(e*.7,.84,-.22,.065,.65,.065,a);for(let e=0;e<4;e++)g(0,.68,.143*e-.21,1.84,.065,.12,`#ae724b`);for(let e=0;e<3;e++)g(0,.83+.14*e,-.22,1.84,.116,.054,`#915336`)}else if(t===`lamp`){let t=Math.max(3,Math.min(c||5.3,9));e.drum(u,-.18,d,.094,.055,t+.18,a,6),e.drum(u,.02,d,.18,.12,.7,`#697268`,7),g(0,t,.42,.086,.095,.92,a),g(0,t-.024,.93,.32,.14,.62,`#61665e`),g(0,t-.113,.93,.25,.048,.49,`#fff0cd`)}else t===`tap`?(g(0,.19,0,1.15,.38,.93,`#888077`),g(0,.83,-.28,.54,1.04,.29,`#998a78`),g(0,1.37,-.28,.64,.1,.37,`#c4b395`),g(0,1.1,-.09,.095,.1,.38,`#ac8344`),g(0,1.04,.102,.084,.13,.082,`#b99852`),g(0,.39,.095,.76,.024,.5,`#555c55`)):(e.drum(u,0,d,.1,.075,1,`#484749`,6),e.drum(u,.75,d,.086,.086,.15,`#ecc565`,6))}}}function Mo(e,t,n,r=sa(new Te,e,t,n).occupied){let i=[],a=(n[0]-85.32)*98625,o=(27.71-n[1])*110810,s=ct.filter(({curb:e})=>Math.hypot(e[0]-a,e[1]-o)<185);function c(e,t,c,l){if(e*e+t*t>25600||i.some(n=>(e-n.x)**2+(t-n.z)**2<225)||r(e,t)||Co(e,t,n)||s.some(({road:n,curb:r})=>Ti([e+a,t+o],n,r)<2.25))return;let u=Math.cos(c),d=Math.sin(c),f=(n,r)=>[e+n*u-r*d,t+n*d+r*u],p=[f(-.85,-.72),f(.85,-.72),f(.85,.72),f(-.85,.72)];if(p.some(([e,t])=>r(e,t)))return;p.push(p[0]);let m=Math.round(n[0]*98625+e)*311+Math.round(n[1]*110810-t);i.push({x:e,z:t,angle:c,base:l,kind:Math.floor(q(m)()*3),ring:p})}for(let e of t){let t=q((e.road.osmWayId??123)*31);for(let n=10+t()*14;n<e.length-6;n+=35){let r=t()<.5?-1:1;for(let t of[r,-r]){let{x:r,z:i,angle:a}=e.at(n,t*(e.width/2+1.83));c(r,i,a+(t===1?Math.PI:0),.205)}}}for(let{kind:t,ring:n}of e)if(t===`local`||t===`lane`)for(let e=1;e<n.length;e++){let[r,i]=n[e-1],[a,o]=n[e],s=Math.hypot(a-r,o-i);if(s<10)continue;let l=Math.atan2(o-i,a-r);for(let e=6;e<s-3;e+=32)for(let n of[1,-1]){let u=n*(t===`lane`?2.1:3.2);c(r+((a-r)*e-(o-i)*u)/s,i+((o-i)*e+(a-r)*u)/s,l+(n===1?Math.PI:0),.04)}}return i.sort((e,t)=>e.x*e.x+e.z*e.z-t.x*t.x-t.z*t.z).slice(0,24)}function No(e,{x:t,z:n,angle:r,base:i,kind:a}){let o=Math.cos(r),s=Math.sin(r),c=(e,r,a)=>[t+e*o-a*s,i+r,n+e*s+a*o],l=(t,n,i,a,o,s,l)=>e.box(...c(t,n,i),a,o,s,l,r),u=(t,n,r,i,a,o,s,l=7)=>e.drum(...c(t,n,r),i,a,o,s,l),d=[`#a33128`,`#186460`,`#2b5480`][a],f=`#323131`,p=`#d5d2c8`,m=`#ffe5ab`,h=Math.hypot(t,n)<95;l(0,.63,.25,1.62,.52,.75,d),l(0,.92,.25,1.77,.07,.81,p),l(0,.41,.25,1.67,.075,.78,f);for(let t of[-1,1]){l(.76*t,1.52,.01,.045,1.46,.045,p);for(let n of[-.04,.55]){let r=(e,r)=>c(.62*t+r*Math.cos(e*Math.PI/5),.228+r*Math.sin(e*Math.PI/5),n);for(let t=0;t<5;t++)e.quad(r(t,.226),r(t+1,.226),r(9-t,.226),r(10-t,.226),f);h&&l(.62*t,.23,n,.134,.134,.07,p)}}l(0,2.22,.12,2.03,.07,1.72,d);for(let e=-5;e<=5;e++)l(e*.184,2.1,.94,.181,.2,.03,e%2?m:d);e.quad(c(-.76,.435,.631),c(.76,.435,.631),c(.76,.844,.631),c(-.76,.844,.631),`white`),ki(e,43+a);let g=[`#537278`,`#c74b39`,`#92733b`][a],_=[`#b77551`,`#c48962`,`#a86b46`][a];for(let e of[-1,1])l(e*.107,.43,-.35,.17,.86,.2,`#34373e`),l(e*.245,1.2,-.31,.12,.36,.16,g),l(e*.245,1.08,-.095,.1,.115,.4,_);if(u(0,.78,-.35,.23,.248,.63,g),l(0,1.06,-.149,.32,.58,.074,m),u(0,1.36,-.35,.08,.09,.12,_),u(0,1.45,-.33,.12,.174,.29,_,9),u(0,1.67,-.35,.181,.138,.12,f,9),h){if(a===0)u(0,1.69,-.35,.188,.174,.112,m,10),l(0,1.704,-.17,.27,.024,.178,m);else if(a===1){u(.02,1.72,-.46,.098,.12,.17,f,8),u(0,1.365,-.34,.166,.165,.064,`#d99c47`);for(let e of[-1,1])u(.166*e,1.501,-.328,.026,.015,.081,`#f2c67a`,5)}else u(0,1.73,-.34,.186,.16,.138,`#a84641`,8),u(0,1.787,-.34,.185,.184,.028,m,8),l(0,1.548,-.19,.123,.026,.021,f);for(let e of[-1,1])l(e*.06,1.596,-.192,.029,.02,.02,f);l(0,1.533,-.196,.072,.013,.014,`#73362b`)}if(a===0){u(-.37,.956,.3,.235,.235,.37,p,12);for(let e of[1,1.14,1.29])u(-.37,e,.3,.246,.246,.023,`#858985`,12);u(-.37,1.326,.3,.24,.066,.098,`#f2f1df`,12),u(-.37,1.424,.3,.05,.05,.034,f);for(let e of[.23,.46])u(e,.96,.34,.081,.095,.19,e<.3?`#ae351e`:`#b98136`)}else if(a===1)for(let e=-1;e<=1;e++)if(l(e*.52,1,.32,.48,.105,.5,`#bd8a52`),h)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)u(e*.52+t*.145,1.05,.32+n*.14,.076,.05,.119,[`#e7a427`,`#b72c1c`,`#88a245`][e+1],5);else l(e*.52,1.07,.32,.43,.11,.4,[`#e7a427`,`#b72c1c`,`#88a245`][e+1]);else{u(.44,.96,.3,.17,.18,.41,p),u(.44,1.36,.3,.19,.09,.06,f);for(let e=0;e<5;e++)u(e*.155-.62,.96,.43,.049,.063,.14,m,6)}}function Po(e){return Math.atan2(Math.sin(e),Math.cos(e))}function Fo(e,t,n){return e+Math.sign(t-e)*Math.min(n,Math.abs(t-e))}function Io(e=0){return{speed:0,yaw:e,steering:0,lean:0,braking:!1}}function Lo(e,t,n,r,i,a){if(t<=0)return;let o=Math.ceil(t*90),s=t/o;r=Math.max(-1,Math.min(1,r)),n=Math.max(-1,Math.min(1,n)),n*=.6+.4*Math.abs(n);for(let t=0;t<o;t++){e.steering=Fo(e.steering,n,s*(n===0?13:5.8));let t=e.speed*r<0;e.braking=i||t;let o=i?0:r>0?Math.min(20*r,20-8*e.steering**2):r*4.4,c=i?17.5:t?11:r===0?4.7:r<0?4.5:7.4;e.speed=Fo(e.speed,o,s*c);let l=Math.abs(e.speed),u=(1.96-Math.min(1,l/20)*1.02)*(e.speed<0?-1:1),d=-e.steering*u;e.yaw=Po(e.yaw+d*s);let f=Math.atan(d*e.speed*.065)*.54;if(e.lean+=(f-e.lean)*(1-Math.exp(-s*9)),e.speed!==0&&!a(-Math.sin(e.yaw)*e.speed*s,-Math.cos(e.yaw)*e.speed*s)){e.speed=0,e.braking=!0;break}}}function Ro(e,t){let n=new Map,r=(e,t)=>Math.floor(e/12)*1e4+Math.floor(t/12);for(let t of e){if(t.length<3)continue;let e=1/0,r=-1/0,i=1/0,a=-1/0;for(let[n,o]of t)e=Math.min(e,n),r=Math.max(r,n),i=Math.min(i,o),a=Math.max(a,o);let o={ring:t,west:e,east:r,north:i,south:a};for(let t=Math.max(-26,Math.floor(e/12));t<=Math.min(26,Math.floor(r/12));t++)for(let e=Math.max(-26,Math.floor(i/12));e<=Math.min(26,Math.floor(a/12));e++){let r=t*1e4+e,i=n.get(r);i?i.push(o):n.set(r,[o])}}function i(e,t){return!!n.get(r(e,t))?.some(n=>e>=n.west&&e<=n.east&&t>=n.north&&t<=n.south&&oa([e,t],n.ring))}function a(e,n){return!!t?.(e,n)||i(e,n)||i(e+.4,n)||i(e-.4,n)||i(e,n+.4)||i(e,n-.4)}function o(e,t,n,r){let i=Math.sin(n),o=Math.cos(n);for(let n=.35;n<r+.5;n+=.35)if(a(e+n*i,t+n*o))return Math.max(.12,n-.56);return r}return{blocked:a,footBlocked:a,cameraRange:o}}function zo(e,t,n){let r=[],i=[],a=[],o=[];for(let{kind:t,ring:s,width:c}of e){if(t===`water`&&i.push(s),To(t)&&s.length===2&&r.push(Oo(s)),t===`river`||t===`local`||t===`lane`)for(let e=1;e<s.length;e++){let n=s[e-1],r=s[e];Ti([0,0],n,r)>285||(t===`river`?a.push([n,r]):o.push([n,r,(c??(t===`local`?4.5:2))/2]))}if(t!==`building`||s.length<4)continue;let e=s.length-1,l=0,u=0,d=0;for(let t=0;t<e;t++)l+=s[t][0]/e,u+=s[t][1]/e,d+=s[t][0]*s[t+1][1]-s[t+1][0]*s[t][1];Math.abs(d)>=19&&Math.hypot(l,u)<280&&!Co(l,u,n)&&r.push(s)}let s=Ro(r),c=Ro([],(e,t)=>Co(e,t,n,!0)),l=Ro(i),u=Ro(Mo(e.filter(Eo),t,n).map(e=>e.ring)),d=(e,t)=>l.blocked(e,t)||a.some(([n,r])=>Ti([e,t],n,r)<8.5),f=(e,t)=>s.blocked(e,t)||u.blocked(e,t),p=(e,t)=>f(e,t)||c.blocked(e,t)||d(e,t);function m(e,n){if(f(e,n))return!0;let r=d(e,n);if(!r&&!c.blocked(e,n))return!1;let i=[e,n];return t.some(e=>e.segments.some(({a:t,b:n})=>Ti(i,t,n)<e.width*.5))?!1:!r||!o.some(([e,t,n])=>Ti(i,e,t)<n)}function h(e,t,n,r){return c.cameraRange(e,t,n,s.cameraRange(e,t,n,r))}return{blocked:m,footBlocked:p,cameraRange:h}}function Bo(e,t,n,r,i,a,o){if(t<=0)return;let s=Math.min(1,Math.hypot(n,r));if(!s){e.speed=0;return}let c=i+Math.atan2(-n,-r),l=s*(a?5.3:2.15),u=Math.ceil(t*90),d=t/u,f=-Math.sin(c),p=-Math.cos(c);e.yaw=Po(e.yaw+Po(c-e.yaw)*(1-Math.exp(-t*16)));for(let t=0;t<u;t++)if(e.speed+=Math.max(-22*d,Math.min(16*d,l-e.speed)),!o(f*e.speed*d,p*e.speed*d)){e.speed=0;break}}var Vo=class{phase=0;advance(e,t){let n=Math.floor(this.phase/Math.PI);return this.phase+=e*(t?2.26:3.67),Math.floor(this.phase/Math.PI)!==n}};function Ho(e,t){let n=new Map,r=e=>Math.max(-16,Math.min(16,Math.floor(e/20)));for(let i of e){let{ring:e}=i;if(i.kind!==`building`||e.length<4)continue;let a=1/0,o=-1/0,s=1/0,c=-1/0,l=0,u=0,d=0,f=e.length-1;for(let t=0;t<f;t++){let[n,r]=e[t];a=Math.min(a,n),o=Math.max(o,n),s=Math.min(s,r),c=Math.max(c,r),l+=n,u+=r,d+=n*e[t+1][1]-r*e[t+1][0]}if(!(Math.abs(d)<19||Math.abs(l/f)>330||Math.abs(u/f)>330||Co(l/f,u/f,t)))for(let e=r(a);e<=r(o);e++)for(let t=r(s);t<=r(c);t++){let r=e*100+t,a=n.get(r);a?a.push(i):n.set(r,[i])}}return(e,t,i)=>{let a=new Set,o=Math.min(e[0],t[0])-i,s=Math.max(e[0],t[0])+i,c=Math.min(e[1],t[1])-i,l=Math.max(e[1],t[1])+i;if(o>308||s<-308||c>308||l<-308)return a;for(let e=r(o);e<=r(s);e++)for(let t=r(c);t<=r(l);t++){let r=n.get(e*100+t);if(r)for(let e of r)a.add(e)}return a}}function Uo(e,t,n,r){let i=[];if(!e.length)return i;let a=(e[0][t]-n)*r;for(let o=1;o<e.length;o++){let s=e[o-1],c=e[o],l=(c[t]-n)*r;if(a>=0&&i.push(s),a*l<0){let e=a/(a-l);i.push([s[0]+(c[0]-s[0])*e,s[1]+(c[1]-s[1])*e])}a=l}return i.length&&i.push(i[0]),i}function Wo(e,t,n,r,i,a){let o=t[0]-e[0],s=t[1]-e[1],c=Math.hypot(o,s);if(c<.01)return;let l=o/c,u=s/c,d=(t,n)=>[e[0]+l*t-u*n,e[1]+u*t+l*n],f=[],p=[0,c];for(let a of r(e,t,n+.2)){let t=a.ring.length-1;if(t<3)continue;let r=1/0,o=-1/0,s=1/0,m=-1/0;for(let n=0;n<t;n++){let t=a.ring[n][0]-e[0],i=a.ring[n][1]-e[1],c=t*l+i*u,d=i*l-t*u;r=Math.min(r,c),o=Math.max(o,c),s=Math.min(s,d),m=Math.max(m,d)}if(r>=c||o<=0||s>=n-.001||m<=-n+.001)continue;let h=a.ring.map(([t,n])=>[(t-e[0])*l+(n-e[1])*u,(n-e[1])*l-(t-e[0])*u]),g=Uo(Uo(h,1,-n,1),1,n,-1);if(r<0&&(g=Uo(g,0,0,1)),o>c&&(g=Uo(g,0,c,-1)),!(g.length<4)){if(i){let e=m>-s?1:-1,t=o-c>-r?1:-1,i=(Math.max(m,-s)-n)/Math.max(.01,m-s);a.ring=((Math.max(o-c,-r)-.55)/Math.max(.01,o-r)>i?Uo(h,0,t>0?c+.55:-.55,t):Uo(h,1,e*n,e)).map(([e,t])=>d(e,t))}else{r=1/0,o=-1/0,s=1/0,m=-1/0;for(let[e,t]of g)r=Math.min(r,e),o=Math.max(o,e),s=Math.min(s,t),m=Math.max(m,t);o-r<.01||(f.push({from:r,to:o,left:s,right:m}),p.push(r,o))}}}if(a){if(!f.length)a(e,t,n*2);else{p.sort((e,t)=>e-t);for(let e=1;e<p.length;e++){let t=p[e-1],r=p[e];if(r-t<.01)continue;let i=(t+r)/2,o=-n,s=n;for(let e of f)if(!(i<e.from||i>e.to)){if(e.left<=0&&e.right>=0){s=o;break}e.left>0?s=Math.min(s,e.left-.1):o=Math.max(o,e.right+.1)}if(s-o<1.02)continue;let c=(s+o)*.5;a(d(t,c),d(r,c),s-o)}}}}function Go(e,t,n,r=[]){let i=Ho(e,n);for(let e of t){let t=e.width<5?1.05:Math.min(3.8,e.width/2);for(let{a:n,b:r}of e.segments)Wo(n,r,t,i,!0)}let[a,o]=U(n,[85.32,27.71]);for(let{curb:e,road:t}of r){let n=[e[0]-a,e[1]-o];Math.abs(n[0])>300||Math.abs(n[1])>300||Wo([t[0]-a,t[1]-o],n,.85,i,!0)}let s=[];for(let t of e){if(t.kind!==`lane`&&t.kind!==`local`){(t.kind!==`building`||t.ring.length>=4)&&s.push(t);continue}let e=t.kind===`lane`?2:4.5,n,r=(r,i,a)=>{let o=n?.ring.at(-1);n&&o&&Math.abs((n.width??e)-a)<.01&&Math.hypot(r[0]-o[0],r[1]-o[1])<.01?n.ring.push(i):(n={...t,ring:[r,i],width:a},s.push(n))};for(let n=1;n<t.ring.length;n++)Wo(t.ring[n-1],t.ring[n],e/2,i,!1,r)}return s}function Ko(e,t){let n;return(r,i)=>{n??=Ho(e,t);for(let{a:e,b:t}of r.segments)Wo(e,t,r.width/2,n,!1,i)}}var qo=new Set([0x7ee32a7,4825671,81351128,279771090,279771091,0x6b6fc2f]),Jo=e=>e.direction===`one-way`&&qo.has(e.osmWayId??-1),Yo=[`#3e7095`,`#f4e9cd`,`#cf4733`,`#45836b`,`#e6b52c`],Xo=[`#a93633`,`#e3a341`,`#347b87`,`#c56656`,`#564284`,`#cfbf9a`],Zo=`#403d39`;function Qo(e){let t=new Map,n=e=>Math.floor(e/24);for(let{kind:r,ring:i,h:a}of e){if(r!==`building`||i.length<4)continue;let e=[0,0],o=i.length-1,s=0;for(let t=0;t<o;t++)e[0]+=i[t][0]/o,e[1]+=i[t][1]/o,s+=i[t][0]*i[t+1][1]-i[t][1]*i[t+1][0];if(!(Math.abs(s)<19||Math.hypot(...e)>240))for(let r=0;r<o;r++){let o=i[r],s=i[r+1],c={a:o,b:s,h:a,center:e},l=n(Math.min(o[0],s[0])-13),u=n(Math.max(o[0],s[0])+13),d=n(Math.min(o[1],s[1])-13),f=n(Math.max(o[1],s[1])+13);for(let e=l;e<=u;e++)for(let n=d;n<=f;n++){let r=e*1024+n,i=t.get(r);i||t.set(r,i=[]),i.push(c)}}}return(e,r,i,a)=>{let o=t.get(n(e)*1024+n(r)),s=[void 0,void 0];if(!o)return s;for(let t of o){let{a:n,b:o}=t,c=(n[0]-e)*i+(n[1]-r)*a,l=(o[0]-e)*i+(o[1]-r)*a;if(c*l>0||Math.abs(l-c)<.001)continue;let u=c/(c-l),d=la(n,o,u),f=i*(d[1]-r)-a*(d[0]-e),p=f<0?0:1,m=Math.abs(f);m>=Math.min(13,s[p]?.depth??1/0)||(s[p]={wall:t,at:d,inset:Math.min(u,1-u)*Math.hypot(o[0]-n[0],o[1]-n[1]),depth:m})}return s}}function $o(e,t,n,r,i){let a=t.depth+n.depth,o=Math.min((i?5.92:6.45)+r()*.77,t.wall.h-.18,n.wall.h-.18);if(o<5.65||a<4.6||a>19)return;let s=(n.at[0]-t.at[0])/a,c=(n.at[1]-t.at[1])/a,l=.37+a*.024,u=(e,n,r)=>[t.at[0]+s*a*e-c*n,o-4*e*(1-e)*l+r,t.at[1]+c*a*e+s*n],d=Math.ceil(a/(i?.52:.95)),f=Math.floor(r()*5);for(let t=0;t<d;t++){let n=t/d,a=(t+1)/d;if(e.quad(u(n,0,0),u(a,0,0),u(a,0,.025),u(n,0,.025),Zo),i){let i=.1+r()*.19,o=.33+r()*.16,s=Yo[(t+f)%5],c=u((t+.47)/d,0,0),l=u((t+.48)/d,i+.091,-o*1.07);e.quad(u(n,0,0),c,l,u(n+.045/d,i+.05,-o*1.08),s),e.quad(c,u(a-.04/d,0,0),u(a,i,-o),l,s)}else{let[n,r,i]=u((t+.5)/d,0,0);e.quad(u((t+.47)/d,0,0),u((t+.53)/d,0,0),u((t+.53)/d,0,-.09),u((t+.47)/d,0,-.09),Zo),e.box(n,r-.12,i,.105,.11,.105,`#ffe1a0`)}}}var es=[[5,5,7,5,5],[7,5,5,5,7],[7,2,2,2,2],[7,4,7,4,7],[4,4,4,4,7]];function ts(e,t,n,r,i){let{wall:{a,b:o,center:s,h:c},at:[l,u],depth:d,inset:f}=t,p=Math.hypot(o[0]-a[0],o[1]-a[1]);if(f<.35||c<4.9||d<2.2)return;let m=Math.atan2(o[1]-a[1],o[0]-a[0]),h=Math.cos(m),g=Math.sin(m),_=(s[0]-l)*g-(s[1]-u)*h>0?1:-1,v=(e,t,n)=>[l+e*h-_*n*g,t,u+e*g+_*n*h],y=e.positions.length,b=c>7.1&&r&&(n()<.29||Math.hypot(l-i[0],u-i[1])<2.2),x=b?2.56:.69,S=b?.64:1.68,C=Math.min(3.89+n()*1.36,c-x-.14),w=b?1.68:1.89,T=b?`#efa82f`:Zo;e.box(...v(0,C+x/2,w-S/2),.118,x,S,T,m);for(let t of[C,C+x+.005])e.quad(v(-.07,t,0),v(.07,t,0),v(.07,t,w+.05),v(-.07,t,w+.05),Zo);let E=[48,50,51,52,53,55][Math.floor(n()*6)];for(let t of[-1,1]){let n=(n,r,i,a,o)=>{let s=(e,n)=>v(t*.065,C+n,w-S+e);e.quad(s(n,i),s(r,i),s(r,a),s(n,a),o)};if(b)for(let e=0;e<es.length;e++)for(let r=0;r<5;r++){let i=es[e][r],a=x-.195-e*.476-r*.073;for(let e=0;e<3;e++){if(!(i&4>>e))continue;let r=e;for(;e<2&&i&4>>e+1;)e++;let o=t===_?2-e:r,s=t===_?2-r:e;n(.119+o*.134,.253+s*.134,a-.073,a,`#8d2b20`)}}else n(.036,S-.036,.042,x-.042,`white`),ji(e,E,0,0,240,61,t===_)}if(r&&p>3.8&&n()<.57){let t=Math.hypot(l-a[0],u-a[1])<p/2?.51-f:f-.51;for(let n of[t-.46,t+.46])e.box(...v(n,2.16,.12),.048,.048,.28,Zo,m);e.box(...v(t,2.16,.25),1.08,.045,.055,Zo,m);for(let r=0;r<5;r++){let i=t+(r-2)*.201,a=.51+n()*.27,o=Xo[Math.floor(n()*Xo.length)],s=(t,n,r,a)=>e.quad(v(i-.1,t,r),v(i+.1,t,r),v(i+.1,n,r),v(i-.1,n,r),a);s(a,2.15,.258,o),s(a+.104,a+.16,.265,`#ecca90`),s(a+.21,a+.239,.265,`#ecca90`)}}e.levelFrom(y,...s)}function ns(e,t,n,r){let[i,a]=U([85.3112,27.7149],r);if(Math.abs(i)>478||Math.abs(a)>558)return;let o=U([85.31138,27.71425],r),s=Qo(t),c=new Set,l=[];function u(t,n,r,u=!1){let d=Math.hypot(n[0]-t[0],n[1]-t[1]);if(d<3.5)return;let f=(n[0]-t[0])/d,p=(n[1]-t[1])/d,m=Math.max(1,Math.round(d/8));for(let d=0;d<m;d++){let[h,g]=la(t,n,(d+.5)/m),_=Math.hypot(h,g);if(_>178||Math.abs(h-i)>251||g-a<-372||g-a>293)continue;let v=q(Math.imul(Math.round((h-i)*2),735239)^Math.imul(Math.round((g-a)*2),3212717)),y=s(h,g,f,p);for(let t of y)t&&!c.has(t.wall)&&(c.add(t.wall),v()<.69&&ts(e,t,v,_<94,o));let[b,x]=y;if(!b||!x||b.depth<2||x.depth<2||_>143||l.some(([e,t])=>Math.hypot(e-h,t-g)<12))continue;l.push([h,g]);let S=!r&&g-a>-287&&b.depth+x.depth<13&&(u||v()<.65);if($o(e,b,x,v,S),S)for(let t of[-2,2]){let[n,r]=s(h+f*t,g+p*t,f,p);n&&r&&n.depth>2&&r.depth>2&&$o(e,n,r,v,!0)}}}for(let e of n)for(let{a:t,b:n}of e.segments)u(t,n,e.road.highway===`primary`||e.road.highway===`secondary`,e.road.osmWayId===4825671);for(let{kind:e,ring:n}of t)if(e===`local`||e===`lane`)for(let e=1;e<n.length;e++)u(n[e-1],n[e],!1)}function rs(e,t){let n=t.filter(e=>Jo(e.road)).flatMap(e=>e.segments.map(t=>({...t,length:t.end-t.start,co:Math.cos(t.angle),si:Math.sin(t.angle),clearance:e.width/2+.48})));if(n.length)for(let t of e){if(t.kind!==`building`||t.ring.length<4)continue;let[e,r]=t.ring[0];if(!(Math.abs(e)>340||Math.abs(r)>340))for(let{a:i,b:a,length:o,co:s,si:c,clearance:l}of n){if(e<Math.min(i[0],a[0])-45||e>Math.max(i[0],a[0])+45||r<Math.min(i[1],a[1])-45||r>Math.max(i[1],a[1])+45)continue;let n=t.ring,u=([e,t])=>(t-i[1])*s-(e-i[0])*c;if(!n.some(e=>{let t=(e[0]-i[0])*s+(e[1]-i[1])*c;return t>=-.35&&t<=o+.35&&Math.abs(u(e))<l-.001}))continue;let d=Math.sign(n.slice(1).reduce((e,t)=>e+u(t),0)),f=[],p=d*u(n[0])-l;for(let e=1;e<n.length;e++){let t=d*u(n[e])-l;p>=0&&f.push(n[e-1]),(p>0&&t<0||p<0&&t>0)&&f.push(la(n[e-1],n[e],p/(p-t))),p=t}f.length>=3&&(t.ring=[...f,f[0]])}}}var is=new r;function as(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;is.copy(t),is[r]=0,is.normalize();let l=.5*o/(o+s),u=1-is.angleTo(e)/c;return Math.sign(is[n])===1?u*l:s/(o+s)+l+l*(1-u)}var os=class e extends We{constructor(e=1,t=1,n=1,i=2,a=.1){let o=i*2+1;if(a=Math.min(e/2,t/2,n/2,a),super(1,1,1,o,o,o),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:i,radius:a},o===1)return;let s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;let c=new r,l=new r,u=new r(e,t,n).divideScalar(2).subScalar(a),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=d.length/6,h=new r,g=.5/o;for(let r=0,i=0;r<d.length;r+=3,i+=2)switch(c.fromArray(d,r),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[r+0]=u.x*Math.sign(c.x)+l.x*a,d[r+1]=u.y*Math.sign(c.y)+l.y*a,d[r+2]=u.z*Math.sign(c.z)+l.z*a,f[r+0]=l.x,f[r+1]=l.y,f[r+2]=l.z,Math.floor(r/m)){case 0:h.set(1,0,0),p[i+0]=as(h,l,`z`,`y`,a,n),p[i+1]=1-as(h,l,`y`,`z`,a,t);break;case 1:h.set(-1,0,0),p[i+0]=1-as(h,l,`z`,`y`,a,n),p[i+1]=1-as(h,l,`y`,`z`,a,t);break;case 2:h.set(0,1,0),p[i+0]=1-as(h,l,`x`,`z`,a,e),p[i+1]=as(h,l,`z`,`x`,a,n);break;case 3:h.set(0,-1,0),p[i+0]=1-as(h,l,`x`,`z`,a,e),p[i+1]=1-as(h,l,`z`,`x`,a,n);break;case 4:h.set(0,0,1),p[i+0]=1-as(h,l,`x`,`y`,a,e),p[i+1]=1-as(h,l,`y`,`x`,a,t);break;case 5:h.set(0,0,-1),p[i+0]=as(h,l,`x`,`y`,a,e),p[i+1]=1-as(h,l,`y`,`x`,a,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},ss=`#171a22`,cs=`#2b333d`,ls=`#a8b3bc`,us=`#085455`,ds=`#e44224`,fs=`#ff621b`,ps=`#fff4ce`,ms=`#293847`,hs=new r(0,1,0),gs=Math.PI*2,_s=class{positions=[];normals=[];colors=[];indices=[];add(e,t,[n,r,i]){let a=this.positions.length/3,o=new H(t),{position:s,normal:c}=e.attributes;for(let e=0;e<s.count;e++)this.positions.push(n+s.getX(e),r+s.getY(e),i+s.getZ(e)),this.normals.push(c.getX(e),c.getY(e),c.getZ(e)),this.colors.push(o.r,o.g,o.b);if(e.index)for(let t=0;t<e.index.count;t++)this.indices.push(a+e.index.getX(t));else for(let e=0;e<s.count;e++)this.indices.push(a+e);e.dispose()}box(e,t,n,r=0,i=0){let a=r?new os(...n,1,r):new We(...n);this.add(a.rotateX(i),e,t)}oval(e,t,n,r=0){this.add(new Fe(.5,14,10).scale(...n).rotateX(r),e,t)}rod(e,t,n,i,a=i){let o=new r(...n).sub(new r(...t)),s=new F(a,i,o.length(),10);s.applyQuaternion(new Re().setFromUnitVectors(hs,o.normalize())),this.add(s,e,[(t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2])}mesh(){let e=new ve;return e.setAttribute(`position`,new D(this.positions,3)),e.setAttribute(`normal`,new D(this.normals,3)),e.setAttribute(`color`,new D(this.colors,3)),e.setIndex(this.indices),new M(e,new Be({vertexColors:!0,specular:`#292b2d`,shininess:24}))}};function vs(){let e=new _s;for(let[t,n,r]of[[.246,.069,ss],[.186,.018,cs],[.118,.012,ls]])e.add(new se(t,n,10,32).rotateY(Math.PI/2),r,[0,0,0]);e.rod(ls,[-.075,0,0],[.075,0,0],.054);for(let t=0;t<8;t++){let n=t*gs/8;e.rod(cs,[0,0,0],[0,.19*Math.sin(n),.19*Math.cos(n)],.017,.012)}for(let t of[-1,1]){e.add(new se(.208,.006,5,32).rotateY(Math.PI/2),ds,[t*.057,0,0]);for(let n=0;n<20;n++){let r=n*gs/20,i=new We(.066,.005,.013).rotateY(t*.42).rotateX(r);e.add(i,`#292c31`,[t*.028,.31*Math.cos(r),.31*Math.sin(r)])}}return e.mesh()}function ys(e){e.box(cs,[0,.44,.02],[.33,.29,.47],.076);for(let t=0;t<5;t++)e.box(`#65747e`,[0,.395+t*.033,-.08],[.37,.016,.25]);e.oval(ds,[0,.755,-.285],[.434,.392,.574],.22),e.oval(`#9d1f17`,[0,.625,.34],[.416,.29,.95],-.115),e.box(ss,[0,.757,.252],[.41,.144,.886],.067,-.065),e.box(cs,[0,.832,.534],[.534,.045,.46],.02),e.box(ss,[0,.572,.935],[.194,.35,.055],.016,-.52),e.box(cs,[0,.715,.84],[.36,.13,.132],.042),e.box(`#a12323`,[0,.51,1.023],[.237,.097,.018],.009,-.24),e.rod(ps,[-.06,.495,1.04],[-.017,.532,1.034],.006),e.rod(ps,[-.017,.532,1.034],[.02,.495,1.04],.006),e.rod(ps,[.008,.507,1.038],[.031,.524,1.035],.006),e.rod(ps,[.031,.524,1.035],[.062,.495,1.04],.006);for(let t of[-1,1])e.box(ps,[t*.087,.52,1.034],[.016,.014,.006]),e.rod(ls,[t*.132,.328,.65],[t*.129,.704,.356],.025),e.rod(cs,[t*.114,.316,.67],[t*.128,.344,0],.045),e.rod(ls,[t*.118,.315,-.69],[t*.121,.995,-.484],.027),e.rod(cs,[t*.119,.32,-.69],[t*.119,.58,-.61],.041),e.rod(ss,[t*.12,.67,.77],[t*.23,.67,.814],.019),e.oval(`#ffa024`,[t*.225,.675,.822],[.081,.063,.074]),e.rod(cs,[t*.107,.57,-.284],[t*.107,.372,.406],.032),e.rod(ss,[t*.15,.282,.054],[t*.316,.282,.054],.023),e.rod(cs,[0,1.015,-.495],[t*.343,1.089,-.475],.022),e.rod(ss,[t*.254,1.089,-.475],[t*.404,1.089,-.475],.026),e.rod(cs,[t*.261,1.092,-.487],[t*.417,1.365,-.536],.013),e.oval(ss,[t*.435,1.375,-.54],[.18,.114,.075]),e.oval(`#a4c9cf`,[t*.435,1.375,-.52],[.148,.086,.043]);e.rod(cs,[.204,.334,.008],[.23,.398,.815],.063,.081),e.rod(ls,[.227,.362,.36],[.231,.39,.73],.085),e.rod(`#0c111a`,[.23,.398,.813],[.23,.401,.829],.05),e.oval(ds,[0,.631,-.682],[.183,.121,.505]),e.oval(cs,[0,.933,-.558],[.358,.355,.267]),e.oval(`#ffefaa`,[0,.926,-.611],[.292,.275,.21]),e.oval(`#516b7b`,[0,1.063,-.55],[.32,.201,.148],.31)}function bs(e){e.box(ss,[0,1.078,.528],[.566,.461,.438],.033),e.box(fs,[0,1.077,.528],[.58,.406,.458],.031),e.box(`#932b14`,[0,1.231,.528],[.59,.043,.47],.02),e.box(fs,[0,1.273,.528],[.601,.078,.486],.028),e.box(ps,[0,.916,.528],[.585,.027,.462],.012);for(let t of[-1,1])e.box(cs,[t*.235,1.09,.528],[.036,.46,.495],.014),e.box(ss,[t*.235,1.195,.765],[.073,.064,.034],.007),e.box(ls,[t*.235,1.194,.785],[.043,.026,.01]),e.box(ps,[t*.292,1.086,.51],[.01,.038,.252]);e.box(cs,[0,1.313,.521],[.181,.026,.056],.012);let t=(t,n,r,i)=>e.rod(ps,[t,1.069+n,.762],[r,1.069+i,.762],.0115);for(let e of[-1,1])t(0,.112,e*.103,.06),t(e*.103,.063,e*.103,-.052),t(e*.106,-.05,0,-.108),t(e*.103,.061,0,.007);t(0,.007,0,-.109),t(-.05,.086,.054,.035)}function xs(e){let t=new _s;t.oval(ms,[0,.87,.028],[.419,.227,.307]);let n=-.034*e,r=-.096*e;t.rod(us,[0,.912,.021],[0,1.301+n,-.081+r],.18,.222),t.oval(us,[0,1.315+n,-.087+r],[.529,.245,.35]),t.rod(`#102d31`,[0,1.342+n,-.087+r],[0,1.47+n,-.119+r],.139,.119),t.oval(ps,[0,1.281+n,-.067+r],[.534,.051,.465]);for(let i of[-1,1]){let a=[.229*i,1.311+n,-.08+r],o=[(.336+.043*e)*i,1.096+n,-.202+r*.17],s=[.337*i,1.096,-.473];t.oval(ds,a,[.164,.18,.19]),t.rod(ds,a,o,.084,.071),t.rod(ps,[(.271+.017*e)*i,1.225+n,-.128+r*.67],[(.289+.024*e)*i,1.19+n,-.151+r*.54],.083),t.oval(us,o,[.154,.147,.15]),t.rod(us,o,s,.072,.051),t.oval(ss,s,[.119,.127,.145])}return t}function Ss(){let e=new _s;e.oval(`#15242e`,[0,0,0],[.375,.403,.434]);for(let t of[-1,1]){let n=new Fe(.5,24,5,0,gs,Math.PI/2+t*.166-.09,.18);e.add(n.rotateZ(Math.PI/2).scale(.381,.409,.44),ds,[0,0,0])}e.oval(`#354f62`,[0,.017,-.103],[.362,.201,.31]),e.oval(`#7396a8`,[0,.066,-.131],[.309,.037,.204]),e.oval(ss,[0,-.119,-.046],[.336,.112,.363]),e.box(ps,[0,-.038,.212],[.106,.026,.014],.005);for(let t of[-1,1])e.rod(`#344554`,[t*.163,0,-.068],[t*.191,0,-.068],.046),e.rod(ls,[t*.19,0,-.068],[t*.196,0,-.068],.023);return e.mesh()}function Cs(){let t=document.createElement(`canvas`);t.width=128,t.height=256;let n=t.getContext(`2d`);n.scale(64,128);function r(e,t,r,i){n.save(),n.translate(e,t),n.scale(r,i);let a=n.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,`rgba(15, 18, 28, .85)`),a.addColorStop(1,`rgba(15, 18, 28, 0)`),n.fillStyle=a,n.fillRect(-1,-1,2,2),n.restore()}r(1,1,1,1),r(1,.455,.28,.22),r(1,1.545,.28,.22);let i=new M(new ye(1.76,2.5),new e({map:new Pe(t),transparent:!0,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.025,i}function ws(){function e(e){let t=new _s;for(let n of[-1,1]){let r=e&&n<0,i=r?[-.308,.476,-.123]:[n*.258,.623,-.248],a=r?[-.386,.096,.046]:[n*.239,.375,.046],[o,s]=a;t.rod(ms,[n*.139,.873,.04],i,.115,.097),t.oval(ms,i,[.198,.195,.198]),t.rod(ms,i,a,.098,.072),t.oval(ss,[o,s-.015,-.014],[.161,.164,.294]),t.box(`#ded5bd`,[o,s-.077,-.014],[.15,.036,.285],.016)}return t}return Ts(e(!1),e(!0))}function Ts(e,t){let n=e.mesh();return n.geometry.morphAttributes.position=[new D(t.positions,3)],n.geometry.morphAttributes.normal=[new D(t.normals,3)],n.updateMorphTargets(),n}function Es(){let t=new tt,n=new tt,r=new _s;ys(r),bs(r);let i=vs(),a=vs(),o=Ts(xs(0),xs(1)),s=Ss(),c=ws();i.position.set(0,.315,-.69),a.position.set(0,.315,.669);let l=new M(new os(.285,.071,.044,1,.021),new e({color:`#f63420`}));l.position.set(0,.731,.902);let u=new tt,d=new tt,f=Cs();u.add(o,s,c),u.position.y=-.87,d.add(u);let p=new tt;p.add(r.mesh(),l),n.add(p,i,a);let m=Cs();m.scale.set(.68,1,.95),t.add(f,m,n,d);let h=0,g=1,_=0,v=0,y=0,b=0;return{root:t,update(e,t,r,u){h=(h-t*e/.315)%gs,a.rotation.x=i.rotation.x=h;let x=Math.max(0,1-Math.abs(t)/1.7),S=Math.abs(t)/20,C=e>0?Math.max(-16,Math.min(9,(t-_)/e)):0;_=t,g+=(x-g)*(1-Math.exp(-e*14));let w=u?.lean??0,T=u?.spill,E=T?lt(T.age):0,D=T?.side??1,O=T?.age!==void 0&&T.age<.65?Math.sin(Math.PI*T.age/.65)*.26:0,k=T?Math.min(1,T.age/.84)*(1-Math.max(0,T.age-2.3)):0,ee=T?0:C*.0032,A=Math.ceil(e*90);for(let t=0;t<A;t++){let t=e/A;y+=((ee-v)*178-y*19)*t,v+=y*t}let j=w*(1-E),M=(Math.sin(h)*.004+Math.sin(h*2)*.002)*S-Math.abs(v)*.22;p.rotation.x=v,p.position.y=M,n.rotation.z=j+D*E*1.37,n.position.y=E*.29;let N=.87*Math.cos(v)+M;d.position.set(-Math.sin(j)*N+D*E*1.08,Math.cos(j)*N-.52*E+O,Math.sin(v)*.87-k*Math.min(1.75,(T?.speed??0)*.125)),d.rotation.set(v-E*1.49,-D*E*.32,j-D*.12*E,`ZXY`),m.visible=E>.035,m.position.set(d.position.x,.038,d.position.z),m.rotation.z=-D*E*.32,m.material.opacity=E,f.position.x=-E*D*.18,f.scale.x=1+E*.45,c.morphTargetInfluences[0]=g*(1-E);let P=u?.steering??0;i.rotation.set(h,-P*(.36-.28*S)+D*E*.35,0,`YXZ`),b+=(Math.min(1,S*.78+Math.max(0,v)*8+Math.abs(j)*.26)-b)*(1-Math.exp(-e*7)),o.morphTargetInfluences[0]=b;let F=.005*Math.sin(r*2.3);s.position.set(0,1.597+F-b*.034-M*.4,-.135-b*.096),s.rotation.set(F*3-v*.55,j*.38-P*.21+D*E*.52,-j*.54),l.material.color.setHex(u?.brake?0xff9774:0xe82216)}}}var Ds=`#1d3049`,Os=`#81bfec`,ks=`#161f2d`,As=`#d6ef34`,js=`#fffef2`,Ms=`#e5f3fc`,Ns=`#b7744f`,Ps=`#ffc754`;function Fs(){let e=new _s;e.box(Ds,[0,0,0],[.411,.19,.296],.074),e.box(Os,[0,.298,0],[.473,.493,.303],.093),e.box(ks,[0,.088,0],[.432,.073,.32],.03),e.box(Ps,[0,.088,.167],[.088,.053,.013],.005),e.box(Ds,[-.225,.066,0],[.066,.141,.114],.02),e.box(ks,[.216,.07,0],[.064,.13,.163],.017),e.rod(Ns,[0,.484,0],[0,.609,0],.088),e.box(Ds,[0,.385,.154],[.052,.259,.018]);for(let t of[-1,1]){e.rod(`#d3e6fa`,[.094*t,.523,.058],[.033*t,.434,.159],.036,.013),e.box(Ds,[.186*t,.537,0],[.116,.026,.125],.008),e.box(Ps,[.21*t,.554,0],[.012,.006,.111]),e.box(As,[.14*t,.299,.142],[.192,.334,.067],.016),e.rod(As,[.157*t,.403,.155],[.157*t,.511,.058],.072,.043),e.box(Ms,[.142*t,.374,.177],[.044,.174,.012]);for(let n of[.175,.258])e.box(Ms,[.14*t,n,.177],[.193,.039,.014])}e.box(ks,[-.156,.362,.2],[.091,.134,.043],.012),e.rod(ks,[-.184,.41,.202],[-.2,.533,.18],.008);for(let t=0;t<3;t++)e.box(`#697687`,[-.156,.35+t*.019,.225],[.061,.008,.007]);return e.box(`#9d2125`,[-.155,.314,.224],[.024,.012,.006]),e.box(Ds,[.137,.334,.184],[.141,.055,.013],.003),e.box(js,[.137,.334,.193],[.108,.012,.003]),e.oval(Ps,[.093,.405,.191],[.049,.057,.015]),e.mesh()}function Is(){let e=new _s;e.oval(Ns,[0,0,0],[.315,.381,.322]),e.oval(`#24232a`,[0,.048,-.055],[.329,.332,.273]);for(let t of[-1,1])e.oval(Ns,[t*.154,0,0],[.052,.085,.068]),e.oval(`#281d19`,[t*.062,.01,.146],[.029,.027,.019]),e.rod(`#35251f`,[t*.032,.039,.151],[t*.094,.051,.126],.011,.007),e.rod(`#2a2022`,[t*.004,-.057,.152],[t*.066,-.074,.127],.018,.013);return e.oval(`#c58460`,[0,-.028,.151],[.052,.055,.046]),e.rod(`#743d36`,[-.032,-.094,.133],[.032,-.094,.133],.006),e.rod(Ds,[0,.082,0],[0,.15,0],.17,.181),e.oval(ks,[0,.093,.126],[.344,.032,.25],.14),e.rod(js,[0,.137,0],[0,.209,.022],.18,.219),e.oval(js,[0,.208,.022],[.438,.079,.438]),e.oval(Ds,[0,.153,.204],[.09,.098,.031]),e.oval(Ps,[0,.157,.218],[.064,.076,.02]),e.oval(`#b42539`,[0,.157,.23],[.029,.038,.008]),e.mesh()}function Ls(e){let t=new _s;if(e){t.box(js,[0,.053,0],[.127,.129,.064],.03);for(let e=0;e<4;e++){let n=e-1.5;t.rod(js,[.031*n,.09,0],[.039*n,.222-.022*Math.abs(n),0],.017,.014)}t.rod(js,[.038,.031,0],[.108,.117,.011],.026,.018)}else t.oval(js,[0,.046,0],[.137,.119,.132]),t.box(`#283447`,[0,.139,.041],[.123,.235,.083],.02),t.box(`#83e6ff`,[0,.187,.087],[.086,.064,.009]),t.oval(`#e14833`,[0,.124,.089],[.035,.035,.01]),t.rod(js,[0,.233,.043],[0,.294,.043],.024),t.rod(js,[-.117,.294,.1],[.071,.294,.019],.016),t.rod(js,[-.061,.058,.027],[-.023,.094,.08],.022);return t.mesh()}function Rs(e){let t=new _s,n=new _s,r=new _s,i=new _s,a=new _s;t.rod(Ds,[0,0,0],[0,-.416,0],.111,.087),n.oval(Ds,[0,0,0],[.178,.18,.183]),n.rod(Ds,[0,0,0],[0,-.416,0],.091,.076),r.box(ks,[0,-.03,.047],[.162,.104,.298],.045),r.box(`#292932`,[0,-.077,.047],[.17,.03,.303],.012),i.oval(Os,[0,0,0],[.176,.177,.179]),i.rod(Os,[0,0,0],[0,-.303,0],.084,.066),i.rod(Ds,[0,-.101,0],[0,-.176,0],.084,.082),i.box(`#df3b45`,[0,-.136,.082],[.055,.045,.009]),a.oval(Os,[0,0,0],[.137,.142,.136]),a.rod(Os,[0,0,0],[0,-.193,0],.067,.06),a.rod(js,[0,-.179,0],[0,-.274,0],.069,.05);let o=i.mesh(),s=a.mesh(),c=Ls(e<0);o.position.set(e*.261,.464,0),s.position.y=-.303,c.position.y=-.274,o.add(s),s.add(c);let l=t.mesh(),u=n.mesh(),d=r.mesh();return l.position.x=e*.115,u.position.y=d.position.y=-.416,l.add(u),u.add(d),{side:e,upper:o,lower:s,wrist:c,hip:l,knee:u,boot:d}}function zs(){let t=new Uint8Array(4096);for(let e=0;e<1024;e++){let n=Math.hypot(e%32-15.5,Math.floor(e/32)-15.5)/16;t[4*e+3]=Math.round(133*Math.max(0,1-n*n)**2)}let n=new I(t,32,32);n.magFilter=m,n.needsUpdate=!0;let r=new M(new ye(1.04,1.44),new e({map:n,transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=.069,r}function Bs(e){let t=Math.min(1,Math.max(e,0));return t*t*(3-2*t)}function Vs(e,t=1){let n=new tt,r=Fs(),i=Is(),a=zs(),o=[Rs(-1),Rs(1)];i.position.y=.715,r.add(i),n.add(r,a);for(let e of o)n.add(e.hip),r.add(e.upper);function s(n,r,i){for(let a of[.16,-.16,.56,-.56,.97,-.97,1.34,-1.34,1.72,-1.72]){let o=i+a*t,s=Math.sin(o),c=Math.cos(o),l=2.46;for(;l<7.9&&!e?.(n-s*l,r-c*l);)l+=.3;if(l>=7.9)return o}return i+t*1.36}let c;return{group:n,update(e,t,a,l,u){c??=s(e,t,a);let d=Math.max(0,u-.19),f=Bs((d-2.1)/.78),p=Math.min(.78,Math.max(0,d-2.1))/.78,m=2.12*(Math.min(2.1,d)+.78*(p-p**3+.5*p**4)),h=7.7388-m,g=e-Math.sin(c)*h,_=t-Math.cos(c)*h;n.visible=u>=.19,n.position.set(g,l(g,_)+.137,_),n.rotation.y=c;let v=1-f,y=m/1.32,b=Math.sin(y*2*Math.PI)*v,x=.911-.068*Math.cos(2*Math.PI*y)**2*v,S=Bs((u-1.5)/.68),C=Bs((u-2.64)/.68);r.position.set(0,x,0),r.rotation.set(.05*v,.083*b,-.032*b),i.rotation.set(.1+.13*f+.065*Math.sin(u*6)*C,-.085*b+.139*C,0);for(let{side:e,hip:t,knee:n,boot:r,upper:i,lower:a,wrist:s}of o){let o=(y+(e>0?.5:0))%1,c=Math.max(0,2*o-1),l=(.33-1.32*o+1.32*Bs(c))*v+e*.043*f,u=.112*Math.sin(Math.PI*c)*v,d=x-.092-u,p=Math.acos(Math.min(1,Math.hypot(d,l)/.832));t.position.y=x,t.rotation.x=-Math.atan2(l,d)-p,n.rotation.x=2*p,r.rotation.x=-t.rotation.x-n.rotation.x+.087*u;let m=e<0,h=m?S:C;i.rotation.x=(.89*l-.085)*(1-h)-(m?1.3:.57)*h,i.rotation.z=e*(.132+.31*h),a.rotation.x=-.37-(m?1.18:1.28)*h,s.rotation.x=-Math.PI-i.rotation.x-a.rotation.x+(m?3.14:3.28)*h}},dispose(){n.removeFromParent(),a.material.map?.dispose(),n.traverse(e=>{e instanceof M&&(e.geometry.dispose(),e.material.dispose())})}}}var Hs=`#e1a24b`,Us=`#2c3034`,Ws=`#573227`,Gs=`#c6ccc9`,Ks=`#ffedbf`,qs=`#a64932`,Js=`#30221f`;function Ys(e,t){e.box(0,-.105,-.98,3.87,.5,1.9,`#a79e8e`),e.box(0,1.35,-1.79,3.78,2.6,.34,`#7b4227`),e.box(0,1.43,-1.6,3.41,1.9,.08,`#cf803e`),e.box(0,2.25,-1.54,3.44,.48,.14,`#9f522b`);for(let n of[-1,1])e.box(n*1.82,1.34,-1.12,.18,2.6,1.55,t),e.box(n*1.81,1.45,-.34,.08,2.2,.05,Hs),e.box(n*1.81,.33,-.34,.23,.54,.14,Us),e.drum(n*.95,2.31,-.84,.015,.015,.24,Us),e.drum(n*.95,2.18,-.84,.2,.055,.16,`#8b4528`),e.drum(n*.95,2.14,-.84,.15,.17,.05,`#fff6cd`);for(let t of[1.17,1.64]){e.box(0,t,-1.4,3.4,.07,.3,Ws);for(let n=-5;n<=5;n++){let r=n*.288,i=n%2==0?`#d64b28`:`#e9ba57`;if(n<1)e.drum(r,t+.04,-1.38,.086,.086,.23,i,7),e.drum(r,t+.27,-1.38,.09,.085,.05,Ks,7);else for(let n=0;n<3;n++)e.drum(r,t+.04+n*.04,-1.38,.089,.13,.053,Gs,7)}}e.box(-.37,.58,-.79,2.7,.88,.62,t),e.box(-.37,1.05,-.79,2.81,.09,.76,Gs);for(let t of[.25,.92])e.box(-.37,t,-.48,2.69,.04,.03,Hs);for(let t=-4;t<6;t++)e.box(-.5+t*.26,.59,-.479,.036,.63,.05,Ws);for(let t=0;t<3;t++)e.drum(-1.17,1.09+t*.169,-.8,.26,.26,.166,Gs,14),e.drum(-1.17,1.23+t*.169,-.8,.27,.27,.029,`#757c81`,14),e.box(-1.17,1.21+t*.169,-.8,.68,.039,.064,Us);e.drum(-1.17,1.6,-.8,.264,.072,.095,Gs,14),e.drum(-1.17,1.695,-.8,.059,.041,.043,Us),e.drum(-.32,1.09,-.7,.23,.27,.05,`#f8eee0`,12);for(let t=0;t<7;t++){let n=t*2*Math.PI/7;e.drum(-.32+.177*Math.sin(n),1.14,-.7+.177*Math.cos(n),.073,.025,.09,Ks,6)}e.drum(-.32,1.14,-.7,.074,.083,.063,`#cf4622`),e.box(.57,1.32,-.8,.41,.45,.26,`#d9af72`),e.box(.57,1.47,-.8,.42,.05,.28,`#b9834d`),e.box(.57,1.32,-.668,.13,.15,.01,t),e.box(0,2.97,-1.11,3.85,.84,1.53,Ws);for(let n=0;n<16;n++){let r=(n-8)*.24,i=n%2==0?t:Ks;e.quad([r,2.62,-.63],[r,2.4,-.02],[r+.24,2.4,-.02],[r+.24,2.62,-.63],i),e.box(r+.12,2.33,-.02,.24,.14,.035,i)}}function Xs(e,t,n){e.drum(t,.12,n,.135,.22,.33,`#b95736`),e.drum(t,.42,n,.236,.236,.056,`#d67b52`),e.drum(t,.47,n,.2,.19,.014,Js);for(let r=0;r<8;r++){let i=r*Math.PI/4,a=(e,r)=>[t+Math.sin(i+e)*.205,r,n+Math.cos(i+e)*.205];e.quad([t,.47,n],a(-.29,.66),a(0,.8),a(.29,.66),r%2?`#497444`:`#2e5534`),e.drum(t+.13*Math.sin(i),.48,n+.13*Math.cos(i),.034,.06,.31+r%3*.07,`#42653b`,5),e.drum(t+.13*Math.sin(i),.78+r%3*.07,n+.13*Math.cos(i),.085,.051,.094,r%3?Hs:`#e96024`,6)}}function Zs(e,t,n){let r=[`#f4d69a`,`#c2cfc5`,`#e2a370`,`#f0e2c1`][n],i=`#be8a4b`;e.box(0,-.14,-.97,3.88,.52,1.93,`#918477`),e.box(0,.175,-1.06,2.3,.14,1.57,`#b9a697`),e.box(0,.3,-1.22,2.3,.14,1.25,`#d4c4ad`),e.box(0,1.52,-1.6,3.85,2.9,.71,r),e.box(0,1.53,-1.18,2.26,2.46,.18,Ws);for(let n of[-1,1]){e.box(1.53*n,1.44,-1.03,.8,2.79,.85,qs);for(let t=0;t<16;t++){let r=.28+t*.148;e.box(1.53*n,r,-.602,.8,.014,.01,`#d39977`),e.box((1.41+t%2*.22)*n,r+.074,-.601,.015,.145,.01,`#d39977`)}e.box(1.53*n,.21,-1.04,.83,.25,1,Ws),e.box(1.53*n,2.6,-1.04,.83,.21,1,Ws),e.box(.533*n,1.435,-1.055,1.05,2.18,.135,t);for(let t=0;t<6;t++){let r=(.103+t*.17)*n;e.box(r,1.46,-.98,.027,2.08,.045,Us),e.drum(r,2.53,-1.03,.024,.024,.205,i,5)}for(let t of[.43,1.41,2.43])e.box(n*.537,t,-.946,1.045,.084,.049,i);e.box(.124*n,1.26,-.895,.04,.29,.055,Hs);for(let r of[.94,1.92])e.quad([n*.53,r+.31,-.931],[n*.84,r,-.931],[n*.53,r-.31,-.931],[n*.22,r,-.931],i),e.box(n*.53,r,-.927,.21,.21,.03,t);e.box(1.53*n,2.14,-.5,.055,.14,.26,Us),e.drum(1.53*n,1.94,-.36,.098,.145,.29,`#fff1a5`,6),e.drum(1.53*n,2.23,-.36,.18,.025,.13,Us,6),e.drum(1.53*n,1.89,-.36,.045,.122,.056,Us,6),Xs(e,n*1.51,-.287)}e.box(0,2.772,-1.07,3.9,.13,1.75,Ws);for(let t=0;t<32;t++){let n=(t-16)*.12;e.quad([n,3.24,-1.83],[n,2.83,-.124],[n+.12,2.83,-.124],[n+.12,3.24,-1.83],t%3?qs:`#b85c42`),e.box(n+.06,2.804,-.15,.079,.07,.083,qs)}for(let t of[-1,1]){let n=t*1.919;e.quad([n,2.83,-1.83],[n,3.24,-1.83],[n,2.83,-.124],[n,2.83,-.124],Ws)}e.box(0,2.46,-1.074,.16,.088,.18,Hs),e.box(-1.52,1.37,-.6,.61,.34,.089,Us),e.box(1.52,1.3,-.5,.12,.18,.11,Ws),e.box(1.52,1.31,-.437,.058,.065,.03,Ks)}function Qs(t,n,r,i){let a=new tt,o=t===`pickup`,s=Math.abs(Math.trunc(i))%4,c=(o?[`#a82320`,`#115957`,`#8b3531`,`#1a4974`]:[`#274941`,`#354659`,`#743928`,`#483838`])[s],l=new Te;o?Ys(l,c):Zs(l,c,s);let u=Math.max(.8,n-1.65),d=Math.floor((u-.68)/.55);for(let e=0;e<d;e++)for(let t of[-1,1])l.box(t*.43,-.144,.55*e+.255,.845,.36,.535,(e+ +(t>0))%2?`#ab9c84`:`#b8ad96`);let f=l.geometry(),p=new Ie({vertexColors:!0,side:2}),m=new M(f,p),h=document.createElement(`canvas`);h.width=o?1024:256,h.height=o?208:128;let g=h.getContext(`2d`);g.fillStyle=o?c:`#193a65`,g.fillRect(0,0,h.width,h.height),g.strokeStyle=o?Hs:`#fff8e6`,g.lineWidth=5,g.strokeRect(8,8,h.width-16,h.height-16),g.textAlign=`center`,g.textBaseline=`middle`,g.font=o?`bold 123px sans-serif`:`bold 61px sans-serif`,g.fillStyle=`#fff8e6`,g.fillText(o?r.toUpperCase():r,h.width/2,h.height*.54,h.width-54);let _=new Pe(h);_.colorSpace=Ve,_.anisotropy=4;let v=new Te;if(o){v.quad([-1.9,2.596,-.334],[1.9,2.596,-.334],[1.9,3.356,-.334],[-1.9,3.356,-.334],`white`);for(let e of[-1,1]){let t=e*1.934,n=-1.11+e*.74,r=-1.11-e*.74;v.quad([t,2.767,n],[t,2.767,r],[t,3.185,r],[t,3.185,n],`white`)}}else v.quad([-1.81,1.225,-.545],[-1.23,1.225,-.545],[-1.23,1.515,-.545],[-1.81,1.515,-.545],`white`);let y=v.geometry(),b=[0,0,1,0,1,1,0,1];y.setAttribute(`uv`,new D(o?[...b,...b,...b]:b,2));let x=new M(y,new e({map:_}));return m.position.z=x.position.z=-u,a.add(m,x),{group:a,dispose(){a.removeFromParent(),f.dispose(),p.dispose(),x.geometry.dispose(),x.material.dispose(),_.dispose()}}}function $s(e){let t=Object.keys(at).map((e,t)=>({kind:`pickup`,variant:t,site:rt[e][0],label:at[e][0]})),n=new Map;function r(r,i,a,o,s){let c=e=>Math.hypot(e.curb[0]-a[0]-r,e.curb[1]-a[1]-i);function l({kind:t,site:r,variant:i,label:a}){if(n.has(r)||c(r)>130)return;let o=Qs(t,r.depth,a,i);n.set(r,o),o.group.rotation.y=Math.atan2(r.road[0]-r.curb[0],r.road[1]-r.curb[1]),e.add(o.group)}for(let e of t)l(e);s?.kind===`drop`&&l(s);for(let[e,t]of n){if(c(e)>160){t.dispose(),n.delete(e);continue}let r=e.curb[0]-a[0],i=e.curb[1]-a[1];t.group.position.set(r,o(r,i)+.15,i)}}function i(e,t){for(let[r,{group:i}]of n){let n=e-i.position.x,a=t-i.position.z;if(Math.abs(n)>14||Math.abs(a)>14)continue;let o=i.rotation.y,s=Math.cos(o),c=Math.sin(o),l=-(n*c+a*s)-Math.max(.8,r.depth-1.65);if(Math.abs(n*s-a*c)<2.18&&l>=-.2&&l<2.15)return!0}return!1}return{update:r,blocked:i,dispose(){for(let e of n.values())e.dispose();n.clear()}}}function ec(e,t,n){let r=new Map,i=e.index.array,a=e.attributes.position.array;if(n)for(let e=0;e<i.length;e+=3){let t=i[e]*3,n=Math.floor(a[t]/56)*1e4+Math.floor(a[t+2]/56),o=r.get(n);o||(o={bounds:new je,indices:[]},r.set(n,o));let{min:s,max:c}=o.bounds;for(let t=e;t<e+3;t++){let e=i[t]*3;o.indices.push(i[t]),s.x=Math.min(s.x,a[e]),s.y=Math.min(s.y,a[e+1]),s.z=Math.min(s.z,a[e+2]),c.x=Math.max(c.x,a[e]),c.y=Math.max(c.y,a[e+1]),c.z=Math.max(c.z,a[e+2])}}return(n?Array.from(r.values(),({indices:t,bounds:n})=>{let r=new ve;return r.attributes=e.attributes,r.setIndex(t),r.boundingSphere=n.getBoundingSphere(new J),r}):[e]).map(e=>{let n=new M(e,t);return n.receiveShadow=n.castShadow=!0,n})}var tc=`#201e24`,nc=`#b7714f`,rc=`#fff2d9`;function Q(e,t,n,r,i,a,o,s,c=`box`){let l=new M(c===`box`?new We:c===`round`?new Fe(.5,12,10):new F(.5,.5,1,16),new Ie({color:t}));return l.position.set(n,r,i),l.scale.set(a,o,s),e.add(l),l}function ic(e,t,n,r){let i=new _s,a=new _s;if(e){i.box(`#344040`,[0,1.053,-.159],[.382,.57,.032],.008),i.box(`#506060`,[0,.911,-.182],[.22,.143,.012]),i.box(rc,[0,1.186,-.18],[.139,.063,.011]);for(let e of[-1,1])i.rod(`#344040`,[.119*e,1.31,-.158],[.108*e,1.433,-.057],.022),a.rod(`#97531f`,[.082*e,-.112,0],[.04*e,-.034,0],.011);let e=new _s;e.oval(`#f4ebd8`,[0,.139,.015],[.394,.258,.407]),e.oval(`#ae3f24`,[0,.101,-.165],[.351,.039,.249]),n.add(e.mesh()),a.rod(`#97531f`,[-.041,-.034,0],[.041,-.034,0],.013),a.box(`#e0a356`,[0,-.255,0],[.31,.297,.197],.009),a.box(`#b76e34`,[0,-.129,0],[.321,.042,.209]),a.oval(`#b73321`,[0,-.243,-.098],[.118,.118,.016]),a.box(rc,[0,-.238,-.109],[.081,.019,.008])}else i.box(`#e4d7b0`,[0,1.112,-.159],[.014,.528,.014]),i.oval(`#373443`,[0,1.395,.067],[.45,.152,.308]),a.box(tc,[.024,.053,-.023],[.107,.192,.023],.01),a.box(`#9cdcff`,[.024,.06,-.01],[.095,.165,.004]),a.oval(`#647988`,[-.006,.121,-.036],[.026,.026,.005]);t.add(i.mesh()),r.add(a.mesh())}function ac(t,n,r){let i=new tt,a=new tt;i.add(a);let o=[`#22606a`,`#216272`,`#7e2336`,n][t],s=t===1?`#284261`:`#373443`,c=[],l=[],u=[],d=new tt,f=new tt;d.position.y=1.63,a.add(d);let p=[Q(a,o,0,1.09,0,.48,.63,.31,`tube`),Q(a,o,0,1.34,0,.5,.24,.32,`round`)];Q(a,nc,0,1.45,0,.16,.21,.17,`tube`),Q(d,nc,0,0,0,.34,.42,.35,`round`),Q(d,t===2?`#c2bbb1`:tc,0,.09,.036,.37,.3,.36,`round`);for(let e of[-1,1]){Q(d,tc,e*.071,.01,-.16,.035,.034,.024,`round`);let n=new tt,i=new tt;c.push(n),l.push(i),a.add(n,i),n.position.set(e*.263,1.34,0),i.position.set(e*.117,.85,0);let f=new tt;u.push(f),f.position.y=-.286,n.add(f);let m=t===2?rc:o;p.push(Q(n,m,0,-.127,0,.147,.346,.157,`tube`),Q(f,r===`seller`?nc:m,0,-.098,0,.126,.257,.136,`tube`)),Q(f,nc,0,-.259,0,.106,.148,.103,`round`),Q(i,s,0,-.185,0,.21,.44,.24,`tube`);let h=new tt;h.position.y=-.39,i.add(h),Q(h,s,0,-.19,0,.18,.4,.193,`tube`),Q(h,t===1?rc:tc,0,-.39,-.042,.195,.14,.32,`round`)}if(t===0){Q(a,`#183e49`,0,1.425,.06,.41,.105,.31,`round`),Q(a,`#cf793d`,0,1.14,.18,.365,.47,.205,`tube`),Q(a,`#de914f`,0,1.345,.18,.36,.15,.205,`round`),Q(a,`#a4502e`,0,1.016,.27,.284,.17,.085),Q(a,`#693d2c`,0,1.1,.314,.283,.02,.014),Q(a,`#f4cf95`,0,1.234,.285,.075,.067,.015).rotation.z=.785,Q(a,`#9ab3ad`,0,1.106,-.158,.014,.566,.012),Q(d,tc,-.034,.167,-.105,.327,.165,.199,`round`).rotation.z=.18,Q(d,`#a85e40`,0,-.055,-.167,.05,.064,.052,`round`),Q(d,`#6e3932`,0,-.112,-.147,.075,.012,.012);for(let[e,t]of[-1,1].entries())Q(d,nc,t*.168,-.02,0,.055,.09,.071,`round`),Q(d,tc,t*.073,.052,-.153,.074,.015,.018),Q(a,`#583e34`,t*.15,1.245,-.12,.048,.388,.043).rotation.z=-t*.16,Q(a,`#583e34`,t*.178,1.416,0,.05,.055,.247),Q(u[e],`#154456`,0,-.21,0,.132,.056,.146,`tube`),Q(l[e].children[1],`#e7e0ce`,0,-.438,-.042,.194,.045,.313,`round`)}if(r&&(f.position.y=-.259,u[0].add(f),ic(r===`seller`,a,d,f),Q(d,`#744733`,0,-.069,-.151,.064,.015,.019)),t===1)Q(a,tc,0,1.58,.16,.31,.48,.19,`round`),Q(a,tc,0,1.33,.224,.21,.54,.15,`round`),Q(a,rc,-.2,1.18,.17,.055,.52,.06),Q(a,rc,-.235,.89,.23,.32,.42,.14),Q(a,`#d44a23`,-.235,.93,.306,.12,.12,.016,`round`);else if(t===2){Q(a,`#c6463b`,0,1.84,0,.37,.225,.38,`tube`).rotation.z=.13;for(let e=0;e<12;e++){let t=e*Math.PI/6;Q(a,e%2?rc:tc,.185*Math.cos(t),1.83,.19*Math.sin(t),.065,.072,.06).rotation.z=.78}Q(a,rc,0,1.54,-.155,.18,.05,.04);for(let e of[.83,.87,1.35])Q(a,`#af4b4d`,0,e,0,.49,.018,.32,`tube`)}let m=new M(new F(.42,.42,.01,20),new e({color:1709857,transparent:!0,opacity:.35})),h=r===`recipient`?Q(d,tc,0,.173,.155,.228,.217,.24,`round`):void 0,g=0,_=-1;return m.scale.z=.72,i.add(m),{root:i,body:a,shadow:m,dress(e){if(!h||_===e)return;_=e;let t=[`#215e77`,`#b04453`,`#bd722a`,`#3d7463`,`#77467e`,`#38415b`];for(let n of p)n.material.color.set(t[e%t.length]);h.visible=e%2==1,a.scale.y=.94+e%7*.017},pose:(e,n,i=!1,o=0,s=0,p=0)=>{let m=Math.min(1,Math.max(0,(p-2.2)/3)),h=n?Math.sin(e)*(.62+m*.19):0;if(a.position.y=Math.abs(h)*.065,l.forEach((t,r)=>{t.rotation.x=r?h:-h,t.children[1].rotation.x=n?Math.min(0,Math.cos(e)*(r?1:-1))*.55:0,c[r].rotation.x=-t.rotation.x*.77,c[r].rotation.z=i&&r?2.45+.23*Math.sin(e):0}),t===0&&(a.rotation.x=-m*.128,a.rotation.y=h*.108,a.position.y+=m*.057*Math.abs(h),d.rotation.y=-a.rotation.y,d.rotation.x=m*.08,u.forEach((e,t)=>{c[t].rotation.x-=.1+m*.52,e.rotation.x=.26+m*.94,l[t].children[1].rotation.x*=1+m})),!r)return;let _=r===`seller`;g+=(Number(i)-g)*(1-Math.exp(-o*6));let v=g*(1-s),y=Math.sin(e*.42);d.rotation.x=(_?-.05:-.49)*(1-v)+y*.038,d.rotation.y=(1-v)*(_?.25*Math.sin(e*.27):.34),c[1].rotation.set(.12+.25*v,0,.09+1.33*v+.48*s),u[1].rotation.set(.19,0,(1.21+.35*Math.sin(e*1.65))*v);let b=_?.25+v*.58:.42-v*.32,x=_?1.33+v*.61:2.25-v*1.04;c[0].rotation.set(b,_?0:-.24,0),u[0].rotation.x=x-b,f.rotation.x=(_?.066*Math.sin(e):-.42)-x,f.visible=s<.2}}}function oc(t){let n=new tt,r={"Snowman Café":`#813034`,"Himalayan Java":`#302520`,"French Bakery":`#284f66`,"Roadhouse Café":`#8a4a28`,"Kar.ma Coffee":`#416152`}[t]||tc;Q(n,r,0,1.68,0,6,3.4,.3);for(let e=-2;e<=2;e++)if(Q(n,`#284044`,e*1.14,1.37,.17,1.04,2.48,.1),Q(n,`#f6be5c`,e*1.14,2.27,.25,.32,.25,.21,`round`),e!==0){if(Q(n,`#9b6940`,e*1.14,1,.3,1.04,.09,.33),t===`Roadhouse Café`)for(let t=0;t<3;t++)for(let r=0;r<5;r++)Q(n,[`#ceb787`,`#46817f`,`#935332`,`#295f75`][(t+r+Math.abs(e))%4],e*1.14+(r-2)*.209,.25+.21*t,.233,.198,.2,.024);else if(t===`Snowman Café`||t===`French Bakery`)for(let r of[-.23,.23])Q(n,rc,e*1.14+r,1.06,.37,.39,.035,.29,`tube`),t===`French Bakery`?Q(n,`#daa355`,e*1.14+r,1.14,.37,.35,.15,.2,`round`):(Q(n,`#522e25`,e*1.14+r,1.14,.37,.26,.15,.24,`tube`),Q(n,`#fff0c3`,e*1.14+r,1.22,.37,.27,.024,.25,`tube`));else for(let t=-2;t<=2;t++)Q(n,t%2?`#d29b52`:`#faf0c2`,e*1.14+t*.18,1.2,.3,.15,.32,.14)}else Q(n,`#ccad78`,.37,1.24,.27,.04,.58,.07),Q(n,`#a99986`,0,.08,.3,1.16,.15,.64);Q(n,r,0,2.76,.54,6.13,.14,1.6).rotation.x=.14;for(let e=-9;e<=9;e++)Q(n,e%2||t!==`French Bakery`?r:rc,e*.32,2.58,1.32,.32,.26,.05);let i=document.createElement(`canvas`);i.width=1024,i.height=128;let a=i.getContext(`2d`);a.fillStyle=r,a.fillRect(0,0,1024,128),a.fillStyle=rc,a.textAlign=`center`,a.font=`bold 79px Georgia`,a.fillText(t,512,93,970);let o=new Pe(i);o.colorSpace=Ve;let s=new M(new ye(5.9,.72),new e({map:o}));n.add(s),s.position.set(0,3.16,.38);let c=s.clone();c.material=s.material.clone(),c.material.side=2,c.scale.set(.29,.62,1),c.rotation.y=Math.PI/2,c.position.set(2.7,3.35,1.14),n.add(c);for(let e of[-1,1])Q(n,`#b25531`,e*2.54,.24,.76,.47,.48,.47,`tube`),Q(n,`#417338`,e*2.54,.72,.76,.68,.83,.61,`round`);return n}function sc(e,t){let n=e===0?Es():ac(e,tc),r=ac(3,[`#39728c`,`#ae4a32`,`#ac6933`,`#226a56`][t.person.length%4],e===0?`recipient`:void 0),i=e===0?ac(3,`#dc6330`,`seller`):void 0,a=new tt;i&&a.add(i.root),a.add(n.root,r.root);let o=e===0?ac(0,tc):void 0;o&&a.add(o.root);let s=e===1?oc(t.name):void 0;s&&a.add(s);let c=0;return{group:a,update(e,a,l,u,d,f,p,m,h,g,_,v=!1,y=0){if(o&&i&&(n.root.visible=!v,o.root.visible=v,v)){r.root.visible=i.root.visible=!1,o.root.position.set(e,f(e,a)+.12,a),o.root.rotation.y=l,o.pose(y,m>.01,!1,p,0,m);return}let b=f(e,a)+(`update`in n?.11:.18);if(n.root.position.set(e,b,a),n.root.rotation.y=l,`update`in n){let t=Math.sin(l)*.68,r=Math.cos(l)*.68,i=Math.atan2(f(e-t,a-r)-f(e+t,a+r),1.36);n.root.rotation.set(i,l,0,`YXZ`),n.update(p,m,h,_)}else c+=p*m*2.7,n.pose(c,m>.01);if(_&&i){let t=!!_.hasGoal&&Math.hypot(e-u,a-d)<110;if(i.root.visible=t&&!g,r.root.visible=t&&g,t){let t=g?r:i;g&&r.dress(_.variant??Math.round(Math.abs(u+d*7)));let n=_.struckGoal&&_.spill?lt(_.spill.age):0;if(t.root.position.set(u,f(u,d)+.15,d),t.body.rotation.x=n*1.5,t.shadow.position.z=.78*n,t.shadow.scale.z=.72+1.85*n,!n){let n=Math.atan2(u-e,d-a)-t.root.rotation.y;t.root.rotation.y+=Math.atan2(Math.sin(n),Math.cos(n))*(1-Math.exp(-p*8))}t.pose(h*5,!1,n===0&&Math.hypot(e-u,a-d)<16,p,n),t.body.position.y=.15*n}return}if(i){let n=(t.distance-15)*Math.sin(t.yaw),r=(t.distance-15)*Math.cos(t.yaw);g||(u-=n,d-=r),i.root.position.set(u+n,f(u+n,d+r)+.18,d+r),i.root.rotation.y=Math.atan2(u+n-e,d+r-a),i.pose(h*5,!1,!g&&Math.hypot(e-u-n,a-d-r)<8,p),i.root.visible=!g||Math.hypot(e-u-n,a-d-r)>6}let x=Math.hypot(e-u,a-d);if(r.root.position.set(u,f(u,d)+.18,d),r.root.rotation.y=Math.atan2(u-e,d-a),r.pose(h*6,!1,x<8,p),s){let e=t.target[0]*Math.cos(t.yaw)-t.target[1]*Math.sin(t.yaw)>0?-1:1;s.rotation.y=t.yaw-e*Math.PI/2,s.position.set(u+e*2.45*Math.cos(t.yaw),f(u,d),d-e*2.45*Math.sin(t.yaw))}},dispose(){a.traverse(e=>{e instanceof M&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())})}}}function cc(){let t=new ve,n=new D(new Float32Array(1980),3);t.setAttribute(`position`,n);let r=new e({color:`#ffd253`,transparent:!0,opacity:.86,side:2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3}),i=new M(t,r);i.frustumCulled=!1;let a,o,s,c,l=0;function u(e,t){n.setXYZ(l++,e,c(e,t)+.205,t)}function d(e,r,d,f){if(a===e&&s===d&&r===o)return;a=e,s=d,c=f,o=r,l=0;let[p,m]=d;if(r&&Math.hypot(r[0]-p,r[1]-m)<320){let e=r[0]-p,t=r[1]-m,n=(n,r)=>u(e+Math.cos(n)*r,t+Math.sin(n)*r);for(let e=0;e<48;e++){let t=Math.PI*e/24,r=Math.PI*(e+1)/24;n(t,2.6),n(t,2.82),n(r,2.6),n(r,2.6),n(t,2.82),n(r,2.82)}}if(e&&r){let t=3;for(let n=1;n<e.length&&l<620;n++){let[i,a]=e[n-1],o=e[n][0]-i,s=e[n][1]-a,c=Math.hypot(o,s);if(c<.001)continue;let d=o/c,f=s/c;for(;t<c&&l<620;t+=6.8){let e=i-p+d*t,n=a-m+f*t;if(Math.hypot(e+p-r[0],n+m-r[1])<3)continue;let o=(t,r)=>u(e+d*t-f*r,n+f*t+d*r);for(let e of[-.54,.54])o(.38,0),o(-.08,e),o(-.36,e),o(-.36,e),o(.1,0),o(.38,0)}t-=c}}t.setDrawRange(0,l),n.needsUpdate=!0,i.visible=l>0}return{mesh:i,update:d,dispose(){t.dispose(),r.dispose()}}}function lc(e,t){let n={position:new G(e.position,3),normal:new G(e.normal,3),color:new G(e.color,3,!0),uv:new G(e.uv,2,!0)};return e.parts.map(({index:e,sphere:i})=>{let a=new ve;a.attributes=n,a.setIndex(new G(e,1)),a.boundingSphere=new J(new r().fromArray(i),i[3]);let o=new M(a,t);return o.castShadow=o.receiveShadow=!0,o})}function uc(e){let t,n=!1,r;function i(){t?.terminate(),t=void 0,r?.()}function a(){n=!0,i()}async function o(o,s,c,l,u){if(!n&&globalThis.Worker){r&&i();try{let n=t??=new Worker(new URL(new URL(`rideDistrict.worker-C2fhhtNd.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),a=new Uint8Array(10201);for(let e=-50;e<=50;e++)for(let t=-50;t<=50;t++)a[t+50+(e+50)*101]=u(t*10,e*10).index??14;let d=new Float32Array(16641);for(let e=0;e<129;e++)for(let t=0;t<129;t++)d[t+129*e]=l((t-64)*12,(e-64)*12);let f={features:o,origin:s,roads:c.map(e=>e.road),cover:a,heights:d},p=await new Promise(e=>{let o=()=>{n===t&&i()},s=setTimeout(o,12e3),c=t=>{clearTimeout(s),n.onmessage=n.onerror=n.onmessageerror=null,r=void 0,e(t)};r=c,n.onmessage=({data:e})=>c(e),n.onmessageerror=o,n.onerror=o;try{n.postMessage(f,[d.buffer,a.buffer])}catch{o()}});if(p)return lc(p,e)}catch{a()}}}return{build:o,stop:a}}var dc={source:`city`,"source-layer":`city`,minzoom:15};({...dc}),{...dc},{...dc},{...dc},{...dc};function fc(e){let t=e.coordinates,n=t.slice(1).map(([e,n],r)=>Math.hypot((e-t[r][0])*.885,n-t[r][1])),r=n.reduce((e,t)=>e+t,0)/2;for(let e=0;e<n.length;e++){if(r<=n[e]&&n[e]>0){let i=r/n[e],[a,o]=t[e];return[a+(t[e+1][0]-a)*i,o+(t[e+1][1]-o)*i]}r-=n[e]}return t[0]}var pc=`#28292a`,mc=`#485050`,hc=`#b4beb2`;function gc(e,t,n){return[e.x-Math.sin(e.angle)*t,n,e.z+Math.cos(e.angle)*t]}function _c(e,t,n){let r=Math.hypot(t.x-n.x,t.z-n.z);if(r<5||r>39||Math.cos(t.angle-n.angle)<.76)return;let i=t.near||n.near,a=i?8:5;function o(i,o,s,c,l=0){let[u,,d]=gc(t,i,o),[f,,p]=gc(n,i,o),m=Math.min(1,r/25)*s;function h(e,t){let n=4*e*(1-e);return[u+(f-u)*e+(d-p)/r*l*n,o-m*n+t,d+(p-d)*e+(f-u)/r*l*n]}let g=h(0,0),_=h(0,c);for(let t=1;t<=a;t++){let n=h(t/a,0),r=h(t/a,c);e.quad(g,n,r,_,pc),g=n,_=r}}for(let e of[-.73,0,.73])o(e,8.29,.42,.033);o(-.14,6.67,1.07,.083,.04),o(.13,6.8,1.36,.046,-.25),i&&(o(.12,7.21,.68,.03),o(-.15,6.66,1.58,.046,.19),o(.13,6.58,.77,.035,.08))}function vc(e,t,n,r,i){let{x:a,z:o,angle:s,side:c,near:l}=t,u=n?`#46565b`:`#a99c8c`,d=(n,r,i,a,o,c)=>e.box(...gc(t,n,r),i,a,o,c,s),f=e.positions.length;if(e.drum(a,-.15,o,.15,.078,n?7.85:8.53,u,l?7:5),e.drum(a,.1,o,.175,.168,.78,`#505355`,6),r||n){let e=n?1.95:1.44,t=n?7.62:6.02;d(-c*e*.5,t,.097,.112,e+.1,mc),d(-c*e,t-.04,.36,.14,.86,`#627177`),d(-c*e,t-.13,.32,.058,.76,`#fbefcc`)}if(!n){if(d(0,8.06,.116,.105,1.81,mc),d(0,6.7,.22,.26,.41,`#47484a`),l){for(let e of[-.73,0,.73]){d(e,8.2,.081,.23,.087,mc);for(let t of[8.17,8.255])d(e,t,.143,.048,.14,hc)}for(let e of[.92,1.24])d(0,e,.279,.125,.279,`#cb9233`);if(i){d(c*.193,4.62,.353,.56,.252,mc),d(c*.193,4.49,.369,.07,.27,`#958976`);let t=(e,t)=>{let n=e*Math.PI/6,r=.4+t*Math.cos(n);return[a+Math.cos(s)*r,5.21+1.16*t*Math.sin(n),o+Math.sin(s)*r]};for(let n=0;n<12;n++)e.quad(t(n,.36),t(n,.299),t(n+1,.299),t(n+1,.36),pc)}}else for(let e of[-.73,0,.73])d(e,8.19,.089,.235,.107,mc)}e.levelFrom(f,a,o)}function yc(e,t,n,r,i){let a=[],o=n.filter(e=>[`lamp`,`bench`,`gate`,`tap`].includes(e.kind)).map(e=>e.ring[0]);function s(e,t,n,s,c){let l=e*e+t*t;if(!(l>c*c||r.occupied(e,t)||i&&Co(e,t,i))&&!(o.some(([n,r])=>(e-n)**2+(t-r)**2<2.25)||a.some(n=>(e-n.x)**2+(t-n.z)**2<40)))return{x:e,z:t,angle:n,side:s,near:l<12100}}function c(t,n,i,o){a.push(t);let s=[t.x,t.z];r.reserve([s,s],.8,!1),vc(e,t,i,o%2==0,o%3!=1),n&&!i&&_c(e,n,t)}for(let e of t){let t=e.road.name===`Durbar Marg`,n=e.width<5?20:t?27:23,r=t||(e.road.osmWayId??0)%2==0?1:-1,i;for(let a=n*.46,o=0;a<e.length-5;a+=n,o++){let n;for(let t of[0,2.5,-2.5,5,-5]){let{x:i,z:o,angle:c}=e.at(a+t,r*(e.width*.5+.41));if(n=s(i,o,c,r,218))break}n&&c(n,i,t,o),i=n}}for(let{kind:e,ring:t,paint:r}of n){if(e!==`local`&&e!==`lane`)continue;if(a.length>=128)break;let n=r%2==0?1:-1,i=n*(e===`lane`?1.24:2.51),o,l=5+r%8;for(let e=1;e<t.length;e++){let a=t[e-1],u=t[e],d=u[0]-a[0],f=u[1]-a[1],p=Math.hypot(d,f);if(!(p<.02)){for(;l<p;l+=19.5){let t=s(a[0]+(d*l-f*i)/p,a[1]+(f*l+d*i)/p,Math.atan2(f,d),n,116);t&&c(t,o,!1,r+e),o=t}l-=p}}}return a}var bc=[0,1.7,3.4,5.1,6.8],xc=e=>[`trunk`,`primary`,`secondary`].includes(e.road.highway);function Sc(e,t,n,r){let i=new Map,a=[];for(let e of t)if(!(e.width<5||e.length<1))for(let t of[!0,!1]){let n=t?e.segments[0].a:e.segments[e.segments.length-1].b;if(Math.hypot(...n)>270)continue;let r=n.join(`,`),a=i.get(r)??{arms:[],center:n},o=e.at(t?0:e.length).angle+(t?Math.PI:0);a.arms.push({path:e,reverse:t,angle:o}),i.set(r,a)}function o(e,i,o,s){if(!(i&&e.road.direction===`one-way`))for(let c of bc){let l=o+(i?c:-c);if(l<2||l>e.length-2)continue;let{x:u,z:d,angle:f}=e.at(l,(i?1:-1)*(e.width/2+.47));if(!(Math.hypot(u,d)>270||r?.(u,d)||a.some(e=>(u-e.x)**2+(d-e.z)**2<30))&&!n.some(t=>t.path===e&&Math.abs(t.along-l)<1.5)&&!t.some(t=>t!==e&&t.segments.some(e=>Ti([u,d],e.a,e.b)<t.width/2+.36))){a.push({x:u,z:d,angle:f+(i?Math.PI:0),path:e,reverse:i,along:l,offset:s});return}}}let s=e.filter(e=>e.kind===`signal`&&e.ring[0]);for(let{arms:e,center:t}of i.values()){if(e.length<2||e.some(({path:e})=>[`roundabout`,`circular`].includes(e.road.osmTags?.junction??``)))continue;let r=s.some(e=>Math.hypot(t[0]-e.ring[0][0],t[1]-e.ring[0][1])<18);if(!r&&(e.length<3||!e.some(e=>xc(e.path))||e.some(e=>e.path.road.highway.endsWith(`_link`))))continue;let i=e.reduce((e,t)=>t.path.width>e.path.width?t:e);if(!r&&!e.some(e=>Math.abs(Math.sin(e.angle-i.angle))>.55))continue;let a=[...i.path.road.id].reduce((e,t)=>(e*31+t.charCodeAt(0))%24,0);for(let{path:t,reverse:r,angle:s}of e){if(t.length<22)continue;let e=Math.abs(Math.cos(s-i.angle))>.7?0:12,c=Math.max(9,i.path.width/2+1.6),l=n.filter(e=>e.path===t).map(e=>r?e.along:t.length-e.along).find(e=>e<15),u=Math.max(c,l===void 0?0:l+1.95);o(t,r,r?u:t.length-u,e+a)}}for(let{ring:[e]}of s){if(Math.hypot(...e)>260||a.some(t=>Math.hypot(t.x-e[0],t.z-e[1])<24))continue;let n,r=13;for(let i of t)if(!(i.width<5||i.road.osmTags?.junction))for(let{a:t,b:a,angle:o,start:s,end:c}of i.segments){let l=Ti(e,t,a);if(l>=r)continue;let u=s+(e[0]-t[0])*Math.cos(o)+(e[1]-t[1])*Math.sin(o);n={path:i,along:Math.max(s,Math.min(c,u))},r=l}if(n)for(let e of[!0,!1])o(n.path,e,n.along+(e?3:-3),0)}return a}function Cc(e,t){let n=(e+t)%24;return n<9?2:+(n<11)}function wc([e,t],n,r){let i,a=1/0;for(let o of n)if(!(o.width<5))for(let{a:n,b:s,start:c,end:l}of o.segments){let u=l-c;if(u<.01)continue;let d=(s[0]-n[0])/u,f=(s[1]-n[1])/u,p=e-n[0],m=t-n[1],h=Math.max(0,Math.min(u,p*d+m*f)),g=Math.hypot(p-h*d,m-h*f);g>o.width/2+r||g>=a||(a=g,i={path:o,along:c+h,offset:m*d-p*f})}return i}function Tc(e,t){let n=[];function r(e,t,r){let{x:i,z:a,angle:o}=e.at(t);Math.hypot(i,a)>345||n.some(({x:e,z:t})=>(i-e)**2+(a-t)**2<r*r)||n.push({path:e,along:t,x:i,z:a,angle:o})}for(let{kind:n,ring:i}of e){if(n!==`crossing`||!i[0]||Math.hypot(...i[0])>275)continue;let e=wc(i[0],t,1.2);e&&r(e.path,e.along,5.4)}for(let e of t)if(!(e.width<5||e.length<=35))for(let t of[7.17,e.length-6.83])r(e,t,12);return n}function Ec(e,{path:t,x:n,z:r,angle:i}){let a=Math.cos(i)*1.19,o=Math.sin(i)*1.19,s=Math.max(4,Math.floor((t.width-.7)/.86));for(let t=0;t<s;t++)e.strip([n-a,r-o],[n+a,r+o],.42,.136,t%3?`#e4ddc9`:`#d4cfc3`,(t-(s-1)/2)*.86)}function Dc(e,t,n,r){let i=Math.cos(r),a=Math.sin(r),o=(e,r,o)=>[t+i*e-a*o,r,n+a*e+i*o];return{box:(t,n,i,a,s,c,l)=>e.box(...o(t,n,i),a,s,c,l,r),at:o}}var Oc=`#485359`,kc=`#232c32`,Ac=`#f1eddb`,jc=`#20538c`;function Mc({box:e},t){if(e(0,1.48,0,.084,3.12,.084,Oc),e(0,.345,0,.22,.39,.22,`#a09c8b`),e(0,2.64,0,.77,.93,.097,Ac),e(0,2.64,.015,.71,.86,.086,jc),t){e(0,2.68,.06,.46,.49,.018,Ac),e(0,2.735,.072,.389,.19,.014,kc),e(0,2.87,.072,.217,.04,.014,jc);for(let t of[-1,1])e(t*.155,2.507,.073,.077,.055,.015,kc),e(t*.152,2.402,.062,.074,.085,.022,Ac)}else e(-.13,2.64,.067,.092,.553,.024,Ac),e(.03,2.72,.067,.31,.38,.024,Ac),e(.013,2.717,.084,.178,.202,.02,jc)}function Nc({box:e}){for(let t of[-1.18,1.18])e(t,1.38,-.3,.086,2.82,.1,Oc),e(t,2.64,.19,.09,.09,1.38,Oc),e(t,.287,.05,.072,.86,.49,Oc);e(0,2.763,.17,2.95,.147,1.47,`#4f7f89`),e(0,2.704,.91,3,.18,.066,jc),e(0,2.623,.91,3,.036,.075,Ac);for(let t=0;t<5;t++)e(0,.76+t*.134,-.273,2.34,.094,.054,`#8aa2a1`);for(let t of[-.12,.033,.186])e(0,.716,t,2.59,.073,.134,`#965f3b`)}function Pc({box:e}){for(let t=-1;t<=1;t++){let n=t*.8;for(let t of[-.36,.36])e(n,.48,t,.068,1.23,.068,Oc),e(n,.92,t,.072,.11,.072,`#e6ad34`);e(n,1.09,0,.071,.061,.78,Oc)}}function Fc(e,t,n,r,i){let a=Tc(t,n);for(let t of a)Ec(e,t);for(let{path:e,along:t}of a)for(let n of[-1,1]){let{x:i,z:a}=e.at(t,n*(e.width/2+.68));r.reserve([[i,a],[i,a]],1.37,!1)}for(let{path:e,reverse:i,along:o}of Sc(t,n,a)){let t=i?1:-1,n=bc.map(n=>{let r=Math.max(2,Math.min(e.length-2,o+t*n)),{x:i,z:a}=e.at(r,t*(e.width/2+.47));return[i,a]});r.reserve(n,1.45,!1)}let o=new Set,s=[];for(let{kind:i,ring:a}of t){if(i!==`busStop`&&i!==`bikeParking`||!a[0]||Math.hypot(...a[0])>275)continue;let t=i+`:`+a[0].join(`,`);if(o.has(t))continue;o.add(t);let c=i===`bikeParking`,l=wc(a[0],n,c?15:7);if(!l)continue;let{path:u,along:d,offset:f}=l,p=f<=.1?-1:1,m=c?Math.max(1.65,Math.abs(f)-u.width/2):1.68;for(let t of[0,2.6,-2.6,5,-5]){let n=d+p*t;if(n<0||n>u.length)continue;let{x:i,z:a,angle:o}=u.at(n,p*(u.width/2+m));if(r.occupied(i,a)||s.some(([e,t])=>(i-e)**2+(a-t)**2<12))continue;let l=Dc(e,i,a,o+(p>0?Math.PI:0)),f=(e,t)=>{let[n,,i]=l.at(e,0,t);return!r.occupied(n,i)};if(!f(-.4,0)||!f(.4,0))continue;s.push([i,a]);let h=e.positions.length;Mc(l,!c);let[g,,_]=l.at(-1.95,0,0),v=c?.92:1.46;if([-v,0,v].every(e=>f(e-1.95,-.46)&&f(e-1.95,.52))){let t=Dc(e,g,_,o+(p>0?Math.PI:0));c?Pc(t):Nc(t),r.reserve([[i,a],[g,_]],1.32,!1)}e.levelFrom(h,i,a),r.reserve([[i,a],[i,a]],.6,!1);break}}yc(e,n,t,r,i)}var Ic=[`#757063`,`#857966`,`#94856f`,`#9c8d79`,`#afa08c`,`#b6a692`,`#c1b39f`,`#405335`,`#566739`,`#6d793c`,`#82904c`,`#93974e`,`#99955a`,`#a7a465`,`#baab96`].map((e,t)=>({color:e,green:t>=7&&t<14,index:t})),Lc=()=>Ic[14],Rc=1536,zc;async function Bc(){let e=await ot(`./terrain/centre-s2.webp`);if(!e.ok)throw Error(`Land cover unavailable`);let t=URL.createObjectURL(await e.blob()),n=new Image,r=document.createElement(`canvas`);try{n.src=t,await n.decode(),r.width=r.height=Rc;let e=r.getContext(`2d`);e.drawImage(n,0,0);let i=e.getImageData(0,0,Rc,Rc).data,a=new Uint8Array(Rc*Rc);for(let e=0,t=0;e<a.length;e++,t+=4){let n=i[t],r=i[t+1],o=i[t+2],s=r>n+1&&r>o+4;a[e]=(s?7:0)+Math.min(6,Math.floor((n+r+o)/58))}return a}finally{r.width=r.height=0,URL.revokeObjectURL(t)}}async function Vc(){zc??=Bc().catch(e=>{throw zc=void 0,e});let e=await zc;return([t,n])=>(r,i)=>{let a=Math.floor((t+r/98625-85.242)*Rc/.16),o=Math.floor((27.773-n+i/110810)*Rc/.14);return Ic[a<0||o<0||a>=Rc||o>=Rc?14:e[a+o*Rc]]}}var Hc=[`#fffaf4`,`#e6dbcc`,`#ebedef`,`#eed3ba`,`#f2eddb`,`#d6ccc5`],Uc=[0,1,3,4],Wc=[`#b5a79a`,`#bbb3a9`,`#bfada1`,`#aab5b1`,`#889eac`,`#c49782`],Gc=[85.3168186,27.7075063],Kc=[85.31531,27.70781];function qc(e,t){let n=new Map;function r([e,t],[r,i],a){if(Math.min(e,r)>240||Math.max(e,r)<-240||Math.min(t,i)>240||Math.max(t,i)<-240)return;let o=Math.ceil(Math.hypot(r-e,i-t)/4);for(let s=0;s<o;s++){let c=e+(r-e)*s/o,l=t+(i-t)*s/o,u=Math.floor(c/24)*1e3+Math.floor(l/24),d=n.get(u);d||n.set(u,d=[]),d.push([c,a,l])}}for(let{kind:t,ring:n}of e)if(t===`local`||t===`lane`)for(let e=1;e<n.length;e++)r(n[e-1],n[e],2);for(let e of t)for(let t of e.segments)r(t.a,t.b,e.width/2);return(e,t,r,i)=>{let a=Math.floor(e/24)*1e3+Math.floor(t/24);for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=n.get(a+o*1e3+s);if(c)for(let[n,a,o]of c){let s=(n-e)*r+(o-t)*i;if(s>0&&s<a+7&&Math.abs((o-t)*r-(n-e)*i)<Math.max(2.6,s*.62))return!0}}return!1}}function Jc(e){let t=new Map,n=e=>Math.floor(e/14);for(let r of e){if(r.kind!==`building`)continue;let e=225,i=225,a=-225,o=-225;for(let[t,n]of r.ring)e=Math.min(e,t),a=Math.max(a,t),i=Math.min(i,n),o=Math.max(o,n);if(!(e>=225||a<=-225||i>=225||o<=-225))for(let s=n(e);s<=n(a);s++)for(let e=n(i);e<=n(o);e++){let n=s*1e3+e,i=t.get(n);i?i.push(r):t.set(n,[r])}}return(e,r)=>{let i=t.get(n(e[0])*1e3+n(e[1]));if(i){for(let t of i)if(t.ring!==r&&oa(e,t.ring))return!0}return!1}}function Yc(e,t,n,r,i,a,o,s,c,l,u,d,f,p=`white`){let m=(e,o,s=0)=>t(n+r*e/240,i+a*(1-o/240),s),h=(t,n,r,i,a=0)=>{e.quad(m(t,i,a),m(r,i,a),m(r,n,a),m(t,n,a),p),ji(e,o,t,n,r,i,s)},g=240-c;h(0,0,c,240),h(g,0,240,240),h(c,0,g,l),h(c,u,g,240),h(c,l,g,u,d);for(let t of[c,g])e.quad(m(t,u),m(t,u,d),m(t,l,d),m(t,l),f);for(let t of[l,u])e.quad(m(c,t),m(g,t),m(g,t,d),m(c,t,d),f)}function Xc(e,t,n,r,i,a){let o=r+.44;for(let s of[-1,1]){let c=n+s*.041;e.quad(t(c,r,.14),t(c,r,1.44),t(c,o,1.44),t(c,o,.14),`white`),ji(e,i,0,0,240,61,s!==a)}for(let i of[.14,1.44])e.quad(t(n-.041,r,i),t(n+.041,r,i),t(n+.041,o,i),t(n-.041,o,i),`#6b5d53`);for(let i of[r,o])e.quad(t(n-.041,i,0),t(n+.041,i,0),t(n+.041,i,1.44),t(n-.041,i,1.44),`#584e46`)}function Zc(e,t,n,r,i,a,o,s){let c=`#383c40`,l=Math.min(8,n-.48),u=(n-l)*.5,d=u+l;e.box(...t(n/2,i,.51),l,.18,1.08,a,r),e.quad(t(u,i-.09,0),t(d,i-.09,0),t(d,i-.09,1.05),t(u,i-.09,1.05),`#968477`);for(let n of[.48,.92])e.quad(t(u,i+n,1),t(d,i+n,1),t(d,i+n+.06,1),t(u,i+n+.06,1),c);for(let n=0,r=Math.ceil(l/(o?.54:1.5));n<=r;n++){let a=u+n*l/r;e.quad(t(a-.025,i,1),t(a+.025,i,1),t(a+.025,i+.95,1),t(a-.025,i+.95,1),c)}for(let n of[u,d])e.quad(t(n,i+.92,0),t(n,i+.92,1),t(n,i+.98,1),t(n,i+.98,0),c);if(!o)return;let f=q(s);if(f()<.54){let n=f()<.5?u+.67:d-.67;e.box(...t(n,i+.26,.74),1.02,.34,.36,`#a35637`,r),e.box(...t(n,i+.417,.74),1.1,.083,.41,`#bf724c`,r);for(let r=0;r<7;r++){let a=n+(f()-.5)*.94,o=i+.59+f()*.35,s=.68+f()*.14,c=a+(f()-.5)*.45;e.quad(t(a-.052,i+.45,s),t(a+.052,i+.45,s),t(c+.087,o-.09,s+.14),t(c,o,s+.12),r%2?`#46613b`:`#739151`)}}else if(f()<.55){let n=[`#a0493d`,`#d0b692`,`#546c86`,`#de995c`],r=u+(l-1.18)*f(),a=n[Math.floor(f()*n.length)],o=(n,a,o)=>{let s=(e,n)=>t(e,i+.985-n,1.012+n*.13);e.quad(s(r,n),s(r+.99,n),s(r+.99,a),s(r,a),o)};o(0,.56,a),o(.56,.601,`#efe0bf`),o(.601,.66,a)}}function Qc(e,t,n,r){let i=`#a9aba7`;e.quad(t(-3.4,.16,1.28),t(-1.98,.16,1.28),t(-1.98,1.15,-1.02),t(-3.4,1.15,-1.02),`white`),ki(e,61);for(let n of[-3.31,-2.07])e.quad(t(n-.04,0,-1.04),t(n+.04,0,-1.04),t(n+.04,1.15,-1.04),t(n-.04,1.15,-1.04),`#55554f`),e.quad(t(n,0,-1.04),t(n,0,-.96),t(n,1.15,-.96),t(n,1.15,-1.04),`#55554f`);if(e.box(...t(-2.69,.11,1.28),1.48,.22,.1,i,n),!r){e.box(...t(-2.69,1.27,-1.08),1.58,.36,.38,i,n);return}let a=(e,n)=>t(e,1.29+.235*Math.cos(n*Math.PI/4),-1.09+.235*Math.sin(n*Math.PI/4));for(let n=0;n<8;n++){e.quad(a(-3.48,n),a(-1.9,n),a(-1.9,n+1),a(-3.48,n+1),i);for(let r of[-3.48,-1.9]){let i=t(r,1.29,-1.09);e.quad(i,a(r,n),a(r,n+1),i,`#384558`)}}}function $c(e,t,n,r,i,a,o,s,c,l){let u=q(c),d=Math.cos(r),f=Math.sin(r),p=s>2.45&&u()<.71,m=p?2.52:0,h=Math.min(1.35,s-(p?2.45:1.22))*((c>>>16)/65535),g=t+d*h,_=n+f*h,v=(e,t,n)=>[g+e*d-n*f,i+t,_+e*f+n*d],y=(e,t,n)=>v(e-h,t,n);if(p&&(e.box(...v(0,1.18,0),3.32,2.36,2.88,o,r),e.box(...v(0,2.44,0),3.61,.16,3.18,a,r),e.quad(v(-.4,.03,1.45),v(.46,.03,1.45),v(.46,2.02,1.45),v(-.4,2.02,1.45),`#4a413a`),l))for(let t of[-1,1]){let n=(n,r,i,a,o,s)=>e.quad(v(t*o,i,n),v(t*o,i,r),v(t*o,a,r),v(t*o,a,n),s);n(-.89,.89,.94,1.97,1.67,a),n(-.8,.8,1.02,1.89,1.69,`#344754`);for(let e of[-.4,0,.4])n(e-.024,e+.024,1.02,1.89,1.701,a)}let b=u()<.84?`#2d3235`:`#4783a0`;if(!l)e.drum(g,i+m,_,.72,.69,1.34,b,7);else{e.box(...v(.79,m+.735,0),.058,1.47,.058,`#657477`,r),e.box(...v(.56,m+1.44,0),.52,.065,.07,`#819194`,r);let t=(e,t,n=.72)=>[g+n*Math.cos(2*Math.PI*e/8),i+m+t,_+n*Math.sin(2*Math.PI*e/8)];for(let n=0;n<8;n++){e.quad(t(n,0),t(n,1.19),t(n+1,1.19),t(n+1,0),b),e.quad(t(n,1.19),t(n,1.38,.4),t(n+1,1.38,.4),t(n+1,1.19),b);for(let r of[.16,.6,1.03])e.quad(t(n,r,.74),t(n,r+.06,.74),t(n+1,r+.06,.74),t(n+1,r,.74),`#444847`)}e.drum(g,i+m+1.38,_,.4,.4,.1,`#1c2225`,9)}if(s>4.05&&u()<.57&&Qc(e,y,r,l),l&&s>3.5&&u()<.5){for(let t of[-1.7,1.7])e.box(...y(t,.84,2.56),.06,1.68,.06,`#54453d`,r);e.box(...y(0,1.64,2.56),3.4,.03,.03,`#393936`,r);let t=[`#a73832`,`#e8dac5`,`#eeab52`,`#61818e`,`#ebd7bf`];for(let n=0;n<5;n++){let r=n*.62-1.51,i=.6+u()*.49;e.quad(y(r,i,2.68),y(r+.54,i,2.68),y(r+.54,1.64,2.56),y(r,1.64,2.56),t[n])}}}function el(e,t,n,r,i,a,o,s){let c=Math.cos(i),l=Math.sin(i),u=(e,i,a)=>[t+e*c-a*l,r+i,n+e*l+a*c],d=a/2+.55,f=o/2+.5,p=Math.max(.12,d-f*.7),m=Math.min(2.9,f*.57);for(let t of[-1,1]){let n=u(-d,0,f*t),r=u(d,0,f*t),a=u(p*t,m,0);e.quad(n,r,u(p,m,0),u(-p,m,0),`white`),ki(e,s),e.quad(u(d*t,0,-f),u(d*t,0,f),a,a,`white`),ki(e,s),e.box(...u(0,-.07,f*t),2*d,.2,.15,`#573326`,i),e.box(...u(d*t,-.07,0),.15,.2,2*f,`#573326`,i)}e.box(...u(0,m,0),p*2+.38,.19,.21,`#743429`,i)}function tl(e,t,n,r=[]){let[i,a]=U(Gc,n),[o,s]=U(Kc,n),[c,l]=U([85.3078,27.7056],n),[u,d]=U([85.3172,27.7114],n),[f,p]=U([85.3112,27.7149],n),[m,h]=U([85.325,27.6735],n),g=n[0]*32768/360*1083.5,_=-Math.asinh(Math.tan(n[1]*Math.PI/180))/Math.PI*16384*1077.4,v=qc(t,r),y=Jc(t);for(let{kind:r,ring:b,h:x,paint:S}of t){if(r!==`building`||b.length<4)continue;let t=b.length-1,C=0,w=0,T=0,E=0,D=0;for(let e=0;e<t;e++){C+=b[e][0]/t,w+=b[e][1]/t,T+=b[e][0]*b[e+1][1]-b[e+1][0]*b[e][1];let n=b[e+1][0]-b[e][0],r=b[e+1][1]-b[e][1],i=Math.hypot(n,r);i>E+1e-5&&(E=i,D=Math.atan2(r,n))}if(Math.abs(T)<19||Math.hypot(C-i,w-a)<6||Math.hypot(C-o,w-s)<9||Co(C,w,n))continue;let O=e.positions.length,k=Math.imul(Math.round((g+C)*10),73856093)^Math.imul(Math.round((_+w)*10),19349663)^S,ee=q(k),A=Math.hypot(C,w),j=Math.hypot(C-i-19,w-a)<22,M=Math.hypot((C-c)*.8,w-l)<486||Math.hypot(C-m,w-h)<470,N=Math.hypot((C-u)*3,w-d)<368,P=M||N||Math.hypot(C-f,w-p)<385,F=j?11:x,I=!j&&ee()<(M?.69:P?.28:.19),te=!I&&F>=9&&ee()<(N?.63:P?.21:.084),L=j?5:I?0:te?4:1+Math.floor(ee()*3),ne=Fi[L],R=I?`#593428`:te?`#6c797c`:`#f1e3ca`,re=j?`white`:Hc[(k>>>8)%Hc.length],ie=Math.max(1,Math.round(F/3.25)),z=F/ie,ae=!I&&!te&&!j&&ee()<.73,oe=!j&&F>5&&ee()<(P?.71:.43),B=Math.floor(ee()*6),V=T>0?1:-1,H=Math.abs(T)/(2*E),se=A<225&&t===4&&F<=16&&E<25&&H>3&&ee()<(I?.62:.08)&&b.every(([e,t])=>Math.abs(Math.abs((e-C)*Math.cos(D)+(t-w)*Math.sin(D))-E/2)<.35&&Math.abs(Math.abs((t-w)*Math.cos(D)-(e-C)*Math.sin(D))-H/2)<.35),U=Math.floor(ee()*Wc.length),ce=-.35;e.polygon(b,F,A<190?`white`:Wc[U]),A<190&&Mi(e,b.length,U===4&&!se?60:57+U%2,D),se&&el(e,C,w,F,D,E,H,59);let W=1/0;for(let n=0;n<t;n++){let[t,r]=b[n],[i,a]=b[n+1],o=Math.hypot(i-t,a-r);if(o<.1)continue;let s=(i-t)/o,c=(a-r)/o;W=Math.min(W,V*((t-C)*c-(r-w)*s));let l=(e,n,i)=>[t+s*e+V*c*i,n,r+c*e-V*s*i];function u(t,n,r,i,a,o){e.quad(l(t,r,a),l(n,r,a),l(n,i,a),l(t,i,a),o)}!se&&A<178&&(u(0,o,F,F+.46,0,R),A<100&&e.strip(b[n],b[n+1],.24,F+.46,R));let d=V*(t*c-r*s)>142,f=(t+i)*.5,p=(r+a)*.5,m=V*c,h=-V*s;if(A>213||o<1.6||d||y([f+m*.8,p+h*.8],b)){u(0,o,ce,F,0,ne);continue}u(0,o,ce,0,0,I?`#764e42`:`#898172`);let g=v(f,p,m,h),_=g&&oe&&o>2.1,x=Math.max(1,Math.round(o/(te?4.1:3.3))),S=o/x,T=Math.atan2(c,s),E=A<85,D=q(k+n*14761),O=A<140&&ae&&g&&o>4;if(E&&!se&&!te&&o>3.6&&(k+n)%3==0){let t=I?`#604634`:`#827d75`;u(.051,.159,.24,F+.35,.12,t);for(let n of[.051,.159])e.quad(l(n,.24,0),l(n,.24,.12),l(n,F+.35,.12),l(n,F+.35,0),t);for(let e=1.1;e<F;e+=z)u(.021,.189,e,e+.098,.132,`#494542`)}let ee=-1;for(let t=0;t<ie;t++){let r=t*z;for(let i=0;i<x;i++){let a=i*S,o=a+S,s=!g&&D()<.24,c=t===0&&g&&i===Math.floor(x/2),d=O&&t>0&&i===Math.floor((x-1)/2),f=_&&t===0&&(x<3||!c),p=B===2||B===5?B:Uc[Math.floor(D()*Uc.length)],m=f?48+Math.floor(D()*8):L*8+(c||d?7:s?6:p);if(f&&(ee===m&&(m=48+(m-48+3)%8),ee=m),E&&(c||f)){if(Yc(e,l,a,S,r,z,m,V>0,f?8:67,f?62:te?10:j?26:43,230,f?-.38:-.23,I?`#513025`:f?`#82725f`:`#bdaa93`,f?`white`:re),f&&i===0&&P&&(k+n)%3!=0){let t=Math.max(2.68,z-.41);Xc(e,l,a+.21,t,m,V)}if(f&&m!==53)for(let e of[89,152]){let t=a+(V>0?240-e:e)*S/240;u(t-.027,t+.027,.23,z*.73,-.24,`#baa995`)}}else if(E&&g&&I&&t===1&&S>2.3){let t=m===2?63:m===5?19:37;Yc(e,l,a,S,r,z,m,V>0,t,33,193,.285,`#563123`,re);let n=S*t/240,i=r+z*47/240,s=a+n,c=o-n;u(s,c,i-.11,i,.35,`#4a281c`),e.quad(l(s,i-.11,0),l(s,i-.11,.35),l(c,i-.11,.35),l(c,i-.11,0),`#41271f`);for(let t of[s,c])e.quad(l(t,i-.11,0),l(t,i-.11,.35),l(t,i,.35),l(t,i,0),`#503125`);for(let t of[a+n+.09,o-n-.09])e.quad(l(t,i-.46,0),l(t,i-.34,0),l(t,i,.33),l(t,i,.19),`#5e3423`)}else g&&!j&&!I&&t>0&&A<55&&S>2.3?Yc(e,l,a,S,r,z,m,V>0,d?67:te?6:p===2?72:p===5?29:47,te?10:43,d?232:te?222:181,-.13,te?`#4a5054`:`#a99b88`,re):(u(a,o,r,r+z,0,f?`white`:re),ki(e,j&&m<46?46:m,V>0));if(E&&(c||f)){let t=(a+o)*.5,n=f?S-.11:Math.min(S,1.55);if(e.box(...l(t,.089,.25),n,.19,.5,`#887c71`,T),e.box(...l(t,.19,-.03),n-.06,.188,.73,`#b3a598`,T),I&&!f){for(let r of[-1,1])e.box(...l(t+r*n*.47,z*.45,.046),.094,z*.9,.144,`#462a21`,T);e.box(...l(t,z*.897,.1),n+.19,.14,.29,`#5b3528`,T)}}if(f&&m!==53&&D()<.67&&A<142){let t=z*.73;if(e.quad(l(a,t,0),l(o,t,0),l(o,t-.23,.92),l(a,t-.23,.92),m===51||m===48?`white`:Ii[m-48]),(m===51||m===48)&&ki(e,62),E&&(m===54||m===55||m===48)){let t=a+.45;e.box(...l(t,.395,.35),.58,.29,.45,`#996239`,T),e.box(...l(t,.545,.35),.54,.069,.42,`#68823d`,T);for(let n=0;n<4;n++)e.box(...l(t-.19+n*.124,.62,.45),.103,.116,.15,n%2?`#db842b`:`#bd5035`,T)}u(a,o,t-.36,t-.23,.92,Ii[m-48])}if(E&&g&&t>0&&!s&&!te){let t=Math.min(S*.405,1.425),n=a+S*.5,i=I?.58:.34,o=r+z*.85;e.quad(l(n-t,o,0),l(n+t,o,0),l(n+t,o,i),l(n-t,o,i),R),u(n-t,n+t,o-.12,o,i,R)}}O&&t>0&&Zc(e,l,o,T,r,R,E,k+Math.imul(t,79291)+n*3853),j&&g&&e.box(...l(0,r+z/2,.19),.47,z,.39,`#fff9e4`,T)}}!se&&!j&&A<174&&F>5&&W>1.22&&ee()<.79&&$c(e,C,w,D,F,R,ne,W,k,A<76),e.levelFrom(O,C,w)}Math.hypot(i,a)<440&&nl(e,i,a),Math.hypot(o,s)<440&&rl(e,o,s)}function nl(e,t,n){let r=`#fff4da`,i=`#ddac53`,a=`#4e4442`,o=.25,s=(r,i,a,s)=>e.box(t,r,n,i,a,i,s,o);s(13,8.1,26,r),s(1.2,9.6,2.4,`#ba8a62`);for(let e of[5,18.6,19.3,25.3,26,29.3,29.8])s(e,e===29.8?11:e>24?9.8:8.7,.38,e===18.6||e===25.3?i:r);for(let s=0;s<4;s++){let c=o+s*Math.PI/2,l=(e,r,i)=>[t+Math.cos(c)*e-Math.sin(c)*i,r,n+Math.sin(c)*e+Math.cos(c)*i];for(let t of[-1,0,1])e.box(...l(t*1.75,11.8,4.09),.52,12,.18,i,c),e.box(...l(t*1.75,12,4.22),.62,2.6,.1,a,c);for(let t of[-1.5,-.5,.5,1.5])e.box(...l(t*2.35,27.74,3.5),.58,3.3,.58,r,c);for(let[t,n,a]of[[2.55,4.12,i],[2.1,4.16,`#2b456d`],[1.78,4.2,r]]){let r=e=>l(Math.cos(e*Math.PI/12)*t,22.35+Math.sin(e*Math.PI/12)*t,n);for(let t=0;t<12;t++)e.quad(r(t),r(t+1),r(23-t),r(24-t),a)}for(let t=0;t<12;t++)e.box(...l(Math.cos(t*Math.PI/6)*1.51,22.35+Math.sin(t*Math.PI/6)*1.51,4.25),.22,.22,.08,a,c);e.box(...l(0,22.97,4.28),.2,1.35,.1,a,c),e.box(...l(.47,22.35,4.28),1.1,.21,.1,a,c)}e.drum(t,30,n,4.35,4.1,1.5,r,12),e.drum(t,31.5,n,4.1,3.4,1.45,`#e6decb`,12),e.drum(t,32.95,n,3.4,1.8,1.36,`#d1c3b1`,12),e.drum(t,34.31,n,1.8,.5,.5,r,12),e.drum(t,34.8,n,.56,.03,2.8,i)}function rl(e,t,n){for(let r=0;r<3;r++)e.box(t,1+r*.5,n,15-r*2,1,15-r*2,`#dbcec0`);e.box(t,5,n,8,5,8,`#fcefdc`);for(let r=0;r<3;r++)e.drum(t,7.5+r*2.3,n,8-r*1.9,4-r*1.1,2.3,`#986343`,4,Math.PI/4),e.drum(t,7.45+r*2.3,n,8.1-r*1.9,8.1-r*1.9,.21,`#e1b760`,4,Math.PI/4);e.drum(t,14,n,1,.08,3,`#dfa337`)}function il(e,t){return e.map(e=>{let n=e.coordinates.map(e=>U(e,t)),r=0,i=n.slice(1).map((e,t)=>{let i=n[t],a=r,o=e[0]-i[0],s=e[1]-i[1];return r+=Math.hypot(o,s),{a:i,b:e,start:a,end:r,angle:Math.atan2(s,o)}}),a=e.highway===`residential`||e.highway===`living_street`,o=Jo(e),s=a||o?1:Math.max(e.direction===`two-way`?2:1,e.lanes),c=o?4.25:e.osmWayId===0x7ee32a1?5.4:a?e.highway===`living_street`?3:3.6:Math.max(5,s*3.8)+(e.name===`Durbar Marg`?2:0);return{road:e,segments:i,length:r,width:c,at:(e,t=0)=>{let{a:n,start:r,angle:a}=i.find(t=>t.end>=e)??i[i.length-1],o=Math.cos(a),s=Math.sin(a);return{x:n[0]+o*(e-r)-s*t,z:n[1]+s*(e-r)+o*t,angle:a}},laneCount:s}}).filter(e=>e.segments.some(({a:e,b:t})=>Ti([0,0],e,t)<440))}function al(e,t,n,r,i){let{segments:a,width:o,length:s,road:c,laneCount:l,at:u}=t;if($i(e,t),c.highway===`residential`||c.highway===`living_street`){ea(e,t,!0,()=>!1);let n=c.highway===`living_street`;i(t,(t,r,i)=>{da(t,r,6,(t,r)=>{Math.hypot(...t)<220?fa(e,t,r,i,.091,n?Pi.brick:Pi.stone):e.strip(t,r,i,.091,n?`#b37d65`:`#92918c`);for(let n of[-1,1])e.strip(t,r,.118,.097,`#706963`,n*(i/2-.06))})});return}let d=o<5,f=c.name===`Durbar Marg`,p=q([...c.id].reduce((e,t)=>Math.imul(e,31)+t.charCodeAt(0),3)),m=(e,t)=>{let{x:n,z:r}=u(e,t);return[n,r]},h=e=>n.some(n=>n!==t&&n.segments.some(({a:t,b:r})=>Ti(e,t,r)<n.width/2+1.35));ea(e,t,d,h);let g=q(Math.round(s*100));for(let t=15;t<s-10;t+=24){let n=(g()<.5?-1:1)*(o/2-.16),[r,i]=m(t,n);if(!(Math.hypot(r,i)>85||h([r,i]))){e.strip(m(t-.38,n),m(t+.38,n),.29,.115,`#393a38`);for(let r=-3;r<=3;r++){let i=t+r*.093;e.strip(m(i-.019,n),m(i+.019,n),.28,.124,`#66665f`)}}}for(let{a:t,b:n,angle:r}of a)da(t,n,6,(t,n,i)=>{let[a,s]=la(t,n,.5),u=Math.hypot(a,s)<128;if(u){let r=o/l;for(let i=0;i<l;i++)e.strip(t,n,r,.09,`white`,(i+.5)*r-o/2),ki(e,63)}else e.strip(t,n,o,.09,`#585758`);for(let l of[-1,1]){let p=l*(o/2+.98),m=a-Math.sin(r)*p,g=s+Math.cos(r)*p;if(h([m,g]))continue;if(e.strip(t,n,.31,.104,`#787368`,l*(o/2-.155)),e.strip(t,n,d?.065:.1,.12,`#d7b864`,l*(o/2-.37)),d){fa(e,t,n,1.45,.113,Pi.stone,l*(o/2+.72)),e.strip(t,n,.098,.13,`#4e4942`,l*(o/2-.035));continue}Math.hypot(a,s)<185?fa(e,t,n,2,.205,c.name===`New Road`||f?Pi.block:Pi.stone,p):e.strip(t,n,2,.205,f?`#bfaa98`:`#baa892`,p);let _=l*(o/2+.105),v=a-Math.sin(r)*_,y=s+Math.cos(r)*_;if(u){e.box(v,.1,y,i+.02,.26,.245,`#d3c8b3`,r);let a=Math.ceil(i/1.4);for(let t=0;t<a;t++)f&&t%2==0&&e.box(v+Math.cos(r)*i*((t+.5)/a-.5),.113,y+Math.sin(r)*i*((t+.5)/a-.5),i/a,.25,.254,`#55534e`,r);f&&e.strip(t,n,.21,.214,`#d7b363`,p+l*.26)}else e.strip(t,n,.26,.23,`#cfc2a9`,_)}}),Math.hypot(...t)<460&&e.drum(t[0],.04,t[1],o/2,o/2,.04,`#585758`,10);for(let t=1;o>=6&&t<l;t++){let n=t*o/l-o/2;for(let r=10;r<s-11;r+=5){let i=m(r,n);Math.hypot(...i)<455&&e.strip(i,m(r+2.68,n),.13,.126,c.direction===`two-way`&&t===l/2?`#d7b864`:`#e7dfc7`)}}for(let t=11;t<s-7;t+=f?12:21)for(let n of[-1,1]){let{x:i,z:a}=u(t,n*(o/2+(f?3.28:1.73)));if(!f&&p()>=.38)continue;let s=(f?7:5)+p()*4,c=f&&p()<.42;if(r.tree(i,a,s,c)&&c&&Math.hypot(i,a)<78){let r=q(Math.round(t*123));for(let i=0;i<46;i++){let i=t+(r()-.5)*7,a=r()<.78,s=n*(o/2+(a?.28+r()*1.56:-.08-r()*.24));e.strip(m(i,s),m(i+.04+r()*.09,s+.037),.035+r()*.06,a?.226:.129,r()<.5?`#926496`:`#b984c9`)}}}if(f)for(let t=6;t<s-9;t+=3){let{x:n,z:i,angle:a}=u(t+1.5,o/2+2.05);if(Math.hypot(n,i)>215)continue;if(!h([n,i])&&!r.occupied(n,i)){e.box(n,.23,i,3.04,.46,.32,`#b3997c`,a);for(let t of[.55,1.18])e.box(n,t,i,3.04,.07,.073,`#3c4547`,a);let r=u(t,o/2+2.05);if(e.box(r.x,.7,r.z,.23,1.36,.23,`#ded7c0`,a),Math.hypot(n,i)<115)for(let n=1;n<12;n++){let r=u(t+.25*n,o/2+2.05),i=Math.cos(a)*.019,s=Math.sin(a)*.019;e.quad([r.x-i,.44,r.z-s],[r.x-i,1.18,r.z-s],[r.x+i,1.18,r.z+s],[r.x+i,.44,r.z+s],`#45504f`)}}let s=u(t+1.5,-o/2-2.5);if(!r.occupied(s.x,s.z)){e.box(s.x,.13,s.z,3.05,.5,.92,`#9e7157`,s.angle);for(let n=0;n<4;n++){let r=u(t+n*.8,-o/2-2.5);ia(e,r.x,r.z,.92+p()*.37,p)}}}}function ol(e,t,n,r=Lc,i=[]){let a=new Te,o=U([85.3153,27.7078],t);ca(a,r,e);let s=e.filter(e=>ze(e.kind));pa(a,e.filter(e=>!ze(e.kind)),o,n,t),ma(a,o);let c=sa(a,e.filter(Eo),n,t);for(let r of Mo(e,n,t,c.occupied))No(a,r),c.reserve(r.ring,.2,!0);let l=(t[0]-85.32)*98625,u=(27.71-t[1])*110810;for(let{curb:[e,t],road:[n,r],depth:a}of i){let i=e-l,o=t-u;if(Math.abs(i)>330||Math.abs(o)>330)continue;let s=a/Math.hypot(e-n,t-r);c.reserve([[i,o],[i+(e-n)*s,o+(t-r)*s]],2.9,!1)}Fc(a,e,n,c,t),jo(a,s,n,c,t);let d=Ko(e,t);for(let e of n)al(a,e,n,c,d);if(Math.hypot(...o)<425){let e=q(984);for(let t of[-1,1])for(let n=0;n<16;n++){let n=o[0]+(e()-.5)*150,r=o[1]+t*(69+e()*4);c.tree(n,r,5+e()*6,e()<.16)}for(let t=0;t<14;t++)c.tree(o[0]+94+e()*6,o[1]+(t-7)*10,5+e()*5,e()<.33);for(let t=0;t<17;t++)c.tree(o[0]+115+e()*22,o[1]+142+e()*19,6+e()*6,e()<.24)}for(let{kind:t,ring:n}of e)t===`garden`&&c.garden(n);let f=q(476);for(let e=1;e<40;e++)for(let n=0;n<6*e;n++){let i=(n+f())*Math.PI/(3*e),a=(e+f())*8.5,o=Math.sin(i)*a,s=Math.cos(i)*a;r(o,s).green&&!Co(o,s,t)&&c.tree(o,s,6+f()*9)}return tl(a,e,t,n),ns(a,e,n,t),wo(a,t),Ni(a,a.geometry())}var sl=[`#f3b069`,`#e5c98e`,`#ce8347`,`#806858`,`#faf1dc`,`#67483b`],cl=`#272328`,ll=`#f5eadd`;function ul(e,t=[],n){let r=[];for(let t of new Set(e.map(e=>e.track))){if(t.crossing)continue;let{points:e,length:n}=t,i=0;for(let a=1;a<n-5;a+=12){let o=Math.min(a+9,n-1),s=(o+a)*.5;for(;e[i].d<s;)i++;let c=e[i],l=Math.hypot(c.x,c.z);if(l>220||l<5)continue;let u=q(Math.round(t.length*210)+Math.imul(Math.round(s*37),8377));r.push({track:t,dx:0,dz:0,start:a,end:o,x:c.x,z:c.z,distance:l,phase:u()*19,size:.92+u()*.21,coat:new H(sl[Math.floor(u()*sl.length)])})}}r.sort((e,t)=>e.distance-t.distance);let i=t.flatMap(e=>{if(e.width<5&&e.road.direction!==`one-way`)return[];let t=e.width<5?1.02:e.width/2+.6,n=t+8;return e.segments.map(({a:e,b:r})=>({a:e,b:r,clearance:t,minX:Math.min(e[0],r[0])-n,maxX:Math.max(e[0],r[0])+n,minZ:Math.min(e[1],r[1])-n,maxZ:Math.max(e[1],r[1])+n}))}),a=[];for(let e of r){if(a.some(t=>(t.x-e.x)**2+(t.z-e.z)**2<(e.distance<21?15:34)**2))continue;let t=e.track.points.filter(t=>t.d>=e.start-1&&t.d<=e.end+1),r=t[0],o=t[t.length-1],s=Math.atan2(o.z-r.z,o.x-r.x),c=i.filter(t=>e.x>=t.minX&&e.x<=t.maxX&&e.z>=t.minZ&&e.z<=t.maxZ);for(let r of[.45,-.45]){let i=-Math.sin(s)*r,a=Math.cos(s)*r;if(!t.some(({x:e,z:t})=>n?.(e+i,t+a)||c.some(({a:n,b:r,clearance:o})=>Ti([e+i,t+a],n,r)<o))){e.dx=i,e.dz=a;break}}if((e.dx||e.dz)&&(a.push(e),a.length===24))break}return a}function dl(e,t,n){let r=([e,t,n,r],i)=>[e,t+n*Math.sin(i*Math.PI/4),r*Math.cos(i*Math.PI/4)];for(let i=1;i<t.length;i++)for(let a=0;a<8;a++)e.quad(r(t[i-1],a),r(t[i],a),r(t[i],a+1),r(t[i-1],a+1),n)}function fl(){let e=new Te,t=new Te,n=new Te,r=new Te,i=new Te;dl(e,[[-.33,.47,0,0],[-.27,.45,.125,.099],[-.17,.474,.131,.113],[0,.453,.123,.096],[.167,.425,.184,.137],[.29,.441,.133,.119],[.337,.474,0,0]],ll),e.drum(.252,.407,0,.114,.081,.209,ll,8),e.drum(.267,.543,0,.104,.1,.037,`#9b3d31`,8),e.drum(.36,.508,0,.018,.016,.042,`#eed594`,6),dl(t,[[-.092,0,0,0],[-.047,.03,.11,.091],[.056,.025,.114,.105],[.123,.008,.073,.071],[.15,.005,0,0]],ll),dl(t,[[.066,-.03,.065,.078],[.175,-.027,.041,.051],[.222,-.017,.035,.041]],`#b89c82`),t.box(.223,-.006,0,.036,.049,.076,cl),t.box(.17,-.051,0,.086,.011,.099,cl);for(let e of[-1,1]){let n=[.037,.088,.026*e],r=[.012,.028,.102*e],i=[-.059,.211,.117*e],a=[-.071,.058,.053*e];t.quad(n,r,i,i,`#a56b4e`),t.quad(r,a,i,i,`#cfa986`),t.quad(a,n,i,i,ll),t.box(.098,.047,.075*e,.034,.027,.02,cl),t.box(.04,.056,.094*e,.036,.014,.018,cl)}let a=[[-.01,0,.028],[-.109,.078,.031],[-.151,.191,.028],[-.124,.262,.024],[-.051,.289,.021],[.007,.242,.014],[.016,.202,.006]];function o(e,t){let n=a[Math.max(0,e-1)],r=a[Math.min(a.length-1,e+1)],i=Math.atan2(r[1]-n[1],r[0]-n[0]),[o,s,c]=a[e],l=c*Math.cos(t*Math.PI/3);return[o-l*Math.sin(i),s+l*Math.cos(i),c*Math.sin(t*Math.PI/3)]}for(let e=1;e<a.length;e++)for(let t=0;t<6;t++)n.quad(o(e-1,t),o(e,t),o(e,t+1),o(e-1,t+1),e<4?ll:`#fffefd`);return r.drum(0,-1.04,0,.62,1,1.08,ll,6),dl(i,[[-.036,0,0,0],[-.02,.006,.034,.029],[.033,-.002,.028,.034],[.064,-.01,.019,.026],[.077,-.013,0,0]],`#fff8ef`),[e,t,n,r,i]}function pl(e,t,n=[],r){let i=ul(e,n,r),a=fl().map((e,n)=>new g(e.geometry(),t,24*[1,1,1,8,4][n])),[o,s,c,l,u]=a,d=new pe;function f(e,t,n,r,f){for(let a of i){if((a.x-t)**2+(a.z-n)**2>6084)continue;let{track:i,size:p,coat:m,start:h,end:g,phase:_}=a,v=g-h,y=v/.92+3.4,b=(e+_)%(y*2),x=b>=y,S=b%y,C=Math.min(1,S/(y-3.4)),w=v*C*C*(3-2*C),T=x?g-w:h+w,E=Math.sin(Math.PI*C),D=i.points.findIndex(e=>e.d>T),O=i.points[D-1],k=i.points[D],ee=(T-O.d)/(k.d-O.d),A=a.dx+O.x+(k.x-O.x)*ee,j=a.dz+O.z+(k.z-O.z)*ee,M=Math.min(1,Math.max(0,S-y+1)),N=-Math.atan2(k.z-O.z,k.x-O.x)+(x?Math.PI:0)+M*M*(3-2*M)*Math.PI,P=Math.sin(Math.PI*Math.min(1,Math.max(0,(S-y+3.4)/2.4))),F=w*2*Math.PI/.655,I=Math.cos(N),te=Math.sin(N),L=r(A,j)+i.height,ne=.45+.016*E*Math.sin(F*2);f(A,L+.016,j,N);function R(e,t,n,r,i=0,a=0,o=1,s=1){d.position.set(A+(t*I+r*te)*p,L+n*p,j+(r*I-t*te)*p),d.rotation.set(0,N+a,i,`YXZ`),d.scale.set(o*p,s*p,o*p),d.updateMatrix(),e.setColorAt(e.count,m),e.setMatrixAt(e.count++,d.matrix)}R(o,0,ne-.45,0,-.15*P);let re=(A-t)**2+(j-n)**2<36,ie=Math.atan2(j-n,t-A)-N,z=re?Math.max(-.72,Math.min(.72,Math.atan2(Math.sin(ie),Math.cos(ie)))):.12*Math.sin(S*2);R(s,.302,ne+.157-.128*P,0,.047*Math.sin(F)*E-.93*P,z),R(c,-.257,ne+.055,0,.095*Math.sin(S*2),Math.sin(_+e*8)*(re?.79:.35));for(let e of[-1,1])for(let t of[-1,1]){let n=F+(e===t?0:Math.PI),r=.151*E*Math.cos(n),i=.032+.09*E*Math.max(0,Math.sin(n)),a=e*.194,o=t*.081,s=e*-.054+r*.47,c=ne*.49+i*.51,d=Math.hypot(s,ne-c),f=Math.hypot(r-s,c-i);R(l,a,ne,o,Math.atan2(s,ne-c),0,e>0?.051:.068,d),R(l,a+s,c,o,Math.atan2(r-s,c-i),0,.034,f),R(u,a+r,i,o)}}for(let e of a)e.instanceColor&&e.count&&(e.instanceColor.needsUpdate=!0)}return{meshes:a,update:f}}function ml(t,n,r,i,a=!1,o){let s=new tt,c=i?(i[0]-85.32)*98625:0,l=i?(27.71-i[1])*110810:0,u=Sc(t,n,Tc(t,n),(e,t)=>!!o?.(e,t)||a&&ct.some(n=>Ti([e+c,t+l],n.road,n.curb)<3)),d=new Map,f=`#414b4e`,p=`#1b2226`,m=new Te,h=new g(new Se(.154,12),new e({side:2}),u.length),_=[`#ff3b18`,`#ffac13`,`#22ff98`].map(e=>new H(e)),v=new B,y=u.map(e=>{let{x:t,z:n,angle:i,path:a}=e,o=d.get(a)??[];o.push(e),d.set(a,o);let s=Math.cos(i),c=Math.sin(i),l=r(t,n),u=(e,r,a,o,u,d,f)=>m.box(t+s*e-c*a,l+r,n+c*e+s*a,o,u,d,f,i),h=a.width>=10,g=h?Math.min(4.8,a.width*.24+.62):1.34,_=h?6.95:5.6;m.drum(t,l-.12,n,.122,.077,_+.2,f,6),u(0,.34,0,.36,.5,.36,`#988f82`);for(let e=0;e<3;e++)m.drum(t,l+.65+e*.42,n,.124-e*.004,.121-e*.004,.19,`#eeb338`,6);u(0,_,g*.5,.153,.152,g+.36,f),u(0,_-.81,g,.255,1.49,.583,p),u(-.131,_-.81,g,.023,1.45,.54,`#f3d594`),u(-.15,_-.81,g,.024,1.397,.48,p),h&&(u(0,_-.22,0,.21,.46,.21,`#75818b`),u(0,_-.09,g*.43,.08,.075,g*.87,`#788386`));for(let e=0;e<3;e++){let t=_-.38-.43*e;u(-.268,t+.178,g,.21,.034,.38,f),u(-.168,t,g,.015,.314,.316,[`#6e302b`,`#6c5025`,`#185649`][e])}return{x:t-.184*s-c*g,y:l+_-.38,z:n-.184*c+s*g,angle:-i-Math.PI/2,offset:e.offset,last:-1}}),b=new M(m.geometry(),new Ie({vertexColors:!0,side:2}));u.length&&s.add(b,h),h.frustumCulled=!1;function x(e){let t=!1;y.forEach((n,r)=>{let i=Cc(e,n.offset);i!==n.last&&(n.last=i,t=!0,v.makeRotationY(n.angle).setPosition(n.x,n.y-.43*i,n.z),h.setMatrixAt(r,v),h.setColorAt(r,_[i]))}),t&&(h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0)}return x(0),{group:s,update:x,stopping(e,t,n,r,i,o){let s=d.get(e);if(!s||!a)return!1;for(let e of s){if(e.reverse!==t)continue;let a=(e.along-n)*(t?-1:1)-r;if(a>.04&&a<1.6+.15*i&&Cc(o,e.offset)!==2)return!0}return!1},dispose(){b.geometry.dispose(),b.material.dispose(),h.geometry.dispose(),h.material.dispose(),h.dispose()}}}function hl(e){let t=new Map,n=e=>Math.max(-24,Math.min(24,Math.floor(e/18))),r=new Set;for(let{kind:i,ring:a}of e){if(![`building`,`wall`,`fence`,`hedge`].includes(i)||a.length<2)continue;let e=a[a.length-1],o=i===`building`&&(a[0][0]!==e[0]||a[0][1]!==e[1])?[...a,a[0]]:a;i===`building`&&r.add(o);let s=1/0,c=-1/0,l=1/0,u=-1/0;for(let[e,t]of o)s=Math.min(s,e),c=Math.max(c,e),l=Math.min(l,t),u=Math.max(u,t);for(let e=n(s);e<=n(c);e++)for(let r=n(l);r<=n(u);r++){let n=e*64+r,i=t.get(n);i?i.push(o):t.set(n,[o])}}return(e,i)=>{let a=new Map;function o(a){let o=e.width/e.laneCount,s=e.width<5?e.width*.28-.39:o/2,c=new Set,l=e.segments;for(let u=0;u<l.length;u++){let{a:d,b:f,start:p,end:m,angle:h}=l[u],g=m-p;if(g<.001)continue;let _=Math.cos(h),v=Math.sin(h),y=d[0]-v*i,b=d[1]+_*i,x=e.width/2+a+1,S=n(Math.min(d[0],f[0])-x),C=n(Math.max(d[0],f[0])+x),w=n(Math.min(d[1],f[1])-x),T=n(Math.max(d[1],f[1])+x),E=e=>Math.abs(Math.sin((h-e)/2)),D=a*Math.max(E(l[u-1]?.angle??h),E(l[u+1]?.angle??h));if(s=Math.min(s,o/2-D),s<=0)return 0;c.clear();for(let e=S;e<=C;e++)for(let n=w;n<=T;n++){let i=t.get(e*64+n);if(i)for(let e of i){if(c.has(e))continue;if(c.add(e),r.has(e)&&oa([y,b],e))return 0;let t=e[0][0]-y,n=e[0][1]-b,i=t*_+n*v,o=n*_-t*v;for(let r=1;r<e.length;r++){t=e[r][0]-y,n=e[r][1]-b;let c=t*_+n*v,l=n*_-t*v;if(Math.max(i,c)>=-a&&Math.min(i,c)<=g+a){let e=c===i?0:Math.max(0,Math.min(1,(-a-i)/(c-i))),t=c===i?1:Math.max(0,Math.min(1,(g+a-i)/(c-i))),n=o+(l-o)*e,r=o+(l-o)*t;if(n*r<=0||(s=Math.min(s,Math.min(Math.abs(n),Math.abs(r))-D-.15),s<=0))return 0}i=c,o=l}}}}return s}return t=>{let n=Math.ceil(Math.max(-t.min.x,t.max.x)*2)/2,r=Math.max(-t.min.z,t.max.z);return e.width<5&&(r>.52||e.road.direction!==`one-way`)||e.length<n*2+1?-1:(a.has(n)||a.set(n,o(n)),a.get(n)-r-.18)}}}function gl(e){let t=new Map,n=e=>Math.floor(e/24);for(let r of e){if(r.width<5)continue;let e=r.width/2+1;for(let{a:i,b:a}of r.segments){let o=Math.max(-14,n(Math.min(i[0],a[0])-e)),s=Math.min(14,n(Math.max(i[0],a[0])+e)),c=Math.max(-14,n(Math.min(i[1],a[1])-e)),l=Math.min(14,n(Math.max(i[1],a[1])+e));for(let e=o;e<=s;e++)for(let n=c;n<=l;n++){let o=e*100+n,s=t.get(o);s?s.push({a:i,b:a,path:r}):t.set(o,[{a:i,b:a,path:r}])}}}return(e,r)=>t.get(n(e[0])*100+n(e[1]))?.some(({a:t,b:n,path:i})=>i!==r&&Ti(e,t,n)<i.width/2+.74)}function _l(e,t,n,r,i=!0){let a=gl(e),o=[],s=[];function c(e,t,n){let r=q(n),i=e.crossing?1:Math.floor(e.length/t+r());for(let t=0;t<i;t++){let n=e.loop||r()<.5?1:-1,a=e.crossing?n>0?0:e.length:e.length*(t+r())/i;o.push({track:e,d:a,model:Math.floor(r()*4),speed:n*((e.crossing?1.28:e.loop?.75:.95)+r()*.46),travel:r(),wait:e.crossing?2+r()*11:0,fall:-10,fallYaw:0,heading:NaN,glance:0})}}function l(e,t,n,i,o=!1){let s=[],l=0;function u(){if(l>=7){let e=s[0],r=s[s.length-1],a=o&&Math.hypot(e.x-r.x,e.z-r.z)<.01;c({points:s,length:l,height:t,loop:a},n,i++)}s=[],l=0}for(let t=1;t<e.length;t++){let n=e[t-1],i=e[t];if(Ti([0,0],n,i)>293){u();continue}let o=i[0]-n[0],c=i[1]-n[1],d=Math.hypot(o,c);if(d<.01)continue;let f=Math.ceil(d/.9);for(let e=+!!s.length;e<=f;e++){let t=n[0]+o*e/f,i=n[1]+c*e/f;t*t+i*i>293**2||a([t,i])||r?.(t,i)?s.length&&u():(s.length&&(l+=d/f),s.push({x:t,z:i,d:l}))}}u()}for(let t of e){let e=t.width<5;for(let n of[-1,1]){let r=n*(e?t.width*.28:t.width/2+1.06),a=[];for(let{a:e,b:n,angle:i}of t.segments){let t=-Math.sin(i)*r,o=Math.cos(i)*r;a.push([e[0]+t,e[1]+o],[n[0]+t,n[1]+o])}l(a,e?.094:.205,i?22:32,(t.road.osmWayId??731)*29+n*1379)}}for(let{kind:e,ring:n,paint:r}of t)e!==`lane`||n.length<2||l(n,.035,32,r*293+Math.round(Math.hypot(n[0][0]-n[1][0],n[0][1]-n[1][1])*100));if(n){let[e,t]=U([85.3619719,27.7214802],n);if(Math.hypot(e,t)<250)for(let n of[50.9,52.1,53.3])l(Array.from({length:401},(r,i)=>[e+n*Math.cos(i*Math.PI/200),t+n*Math.sin(i*Math.PI/200)]),.16,11,n*100,!0);let[r,i]=U([85.30639,27.70423],n);if(Math.hypot(r,i)<250)for(let e=0;e<6;e++)l([[r+2+e,i-10],[r+2+e,i+19]],.205,8,903+e)}for(let n of Tc(t,e)){let{path:e,along:t,x:i,z:o}=n;if(Math.hypot(i,o)>275)continue;let l=e.width/2+1.02,u=e.at(t,-l),d=e.at(t,l);if(r?.(u.x,u.z)||r?.(d.x,d.z)||a([u.x,u.z])||a([d.x,d.z]))continue;let f=!0;for(let n=-l;n<l;n+=.75){let r=e.at(t,n);if(a([r.x,r.z],e)){f=!1;break}}if(!f)continue;let p={...n,busy:!1,occupied:!1};s.push(p);let m=l*2;c({points:[{...u,d:0},{...d,d:m}],length:m,height:.136,loop:!1,crossing:p},m,Math.round(t*1e3)+(e.road.osmWayId??82))}return{walkers:o,crossings:s}}function vl(e,t,n){let{points:r,length:i,loop:a,crossing:o,height:s}=e.track,c=n-e.fall>=3.35&&e.wait<=0;if(e.wait>0&&(e.wait-=t),o&&(e.d===0||e.d===i)&&o.busy&&(c=!1),c&&t>0){let n=e.d+e.speed*t;a?e.d=n%i:n<=0||n>=i?(e.d=n<=0?0:i,e.speed*=-1,e.wait=o?12+e.model*3:.5+e.model*.23):e.d=n,e.travel+=Math.abs(e.speed)*t}let l=0,u=r.length-1;for(;u-l>1;){let t=u+l>>1;r[t].d>e.d?u=t:l=t}let d=r[l],f=r[u],p=(e.d-d.d)/(f.d-d.d),m=Math.min(e.d,i-e.d);return o&&m>0&&(o.occupied=!0),{x:d.x+(f.x-d.x)*p,z:d.z+(f.z-d.z)*p,angle:Math.atan2(f.z-d.z,f.x-d.x),moving:c,height:o?s+.069*Math.max(0,Math.min(1,(1.3-m)*2)):s}}var $={private:1,public:2,electric:3,taxi:4,route:5,bus:6,express:7,windshield:8,hatch:9,pane:10,headlight:11,tail:12,grille:13,alloy:14,rear:15},yl=class extends Te{tiles=[];panel(e,t,n,r,i,a=`white`){this.tiles.push(this.positions.length/3,i),this.quad(e,t,n,r,a)}badge(e,t,n,r,i,a,o=`white`,s=Math.sign(e)){let c=s*r/2;this.panel([e,t-i/2,n+c],[e,t-i/2,n-c],[e,t+i/2,n-c],[e,t+i/2,n+c],a,o)}geometry(){let e=super.geometry(),t=new Float32Array(this.positions.length/3*2);for(let n=0;n<t.length;n+=2){let r=n/2*3,i=.5+.5*Math.min(1,this.positions[r+1]/.86);if(i<1){let t=e.getAttribute(`color`);t.setXYZ(n/2,t.getX(n/2)*i,t.getY(n/2)*i,t.getZ(n/2)*i)}t[n]=.125,t[n+1]=.875}for(let e=0;e<this.tiles.length;e+=2){let n=this.tiles[e+1],r=(n%4+.5)/4,i=1-(Math.floor(n/4)+.5)/4,a=.117;t.set([r-a,i-a,r+a,i-a,r+a,i+a,r-a,i+a],this.tiles[e]*2)}return e.setAttribute(`uv`,new D(t,2)),e}};function bl(e){let t=(t,n,r,i,a)=>{e.fillStyle=a,e.fillRect(t,n,r,i)},n=(t,n,r,i=`white`)=>{e.font=`bold `+n+`px "Noto Sans Devanagari Variable","Noto Sans Devanagari",sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=i,e.fillText(t,128,r,216)},r=t=>{let n=e.createLinearGradient(0,0,0,128);return t.forEach((e,r)=>n.addColorStop(r/(t.length-1),e)),n};for(let i=0;i<16;i++){if(e.setTransform(1,0,0,1,i%4*256,Math.floor(i/4)*128),e.save(),e.beginPath(),e.rect(0,0,256,128),e.clip(),t(0,0,256,128,`white`),i>=$.private&&i<=$.electric&&(t(0,0,256,128,`#262a2b`),t(12,9,232,110,[``,`#b1241b`,`#11171b`,`#16774f`][i]),n([``,`बा २ च`,`बा ३ ज`,`बा १ ह`][i],42,43),n([``,`४८२३`,`७२८५`,`३६४१`][i],51,90)),i===$.taxi||i===$.route){let e=i===$.taxi;t(0,0,256,128,e?`#ffc83a`:`#161c1e`),n(e?`TAXI`:`रत्नपार्क`,83,70,e?`#161b1e`:`#ffcc52`)}if((i===$.bus||i===$.express)&&(t(0,0,256,128,i===$.bus?`#22844b`:`#237da0`),e.fillStyle=`#fffff4`,e.beginPath(),e.moveTo(4,108),e.bezierCurveTo(28,-55,85,124,243,64),e.lineTo(256,119),e.lineTo(0,119),e.fill(),e.strokeStyle=i===$.bus?`#89bb50`:`#f49836`,e.lineWidth=5,e.beginPath(),e.moveTo(5,90),e.bezierCurveTo(26,-44,95,126,251,53),e.stroke(),t(5,101,251,8,`#b2b7b0`)),i>=$.windshield&&i<=$.pane){t(0,0,256,128,r([`#687f89`,`#9eb7c6`,`#657d8e`,`#314252`,`#162126`,`#263136`]));for(let n of[59,179])e.fillStyle=`#151e268c`,e.beginPath(),e.roundRect(n-18,71,36,40,9),e.fill(),t(n-29,98,58,30,`#171c25ad`);for(let t of[24,56,196])e.fillStyle=`#b7cfda33`,e.beginPath(),e.moveTo(t,0),e.lineTo(t+20,0),e.lineTo(t-43,125),e.lineTo(t-63,125),e.fill();if(i===$.hatch)for(let e=30;e<104;e+=11)t(0,e,256,1,`#452e2159`);if(i!==$.pane)for(let t of i===$.hatch?[88]:[35,143])e.strokeStyle=`#15181c`,e.lineWidth=3,e.beginPath(),e.moveTo(t,123),e.lineTo(t+68,97),e.moveTo(t+16,104),e.lineTo(t+93,93),e.stroke();e.strokeStyle=`#141e24`,e.lineWidth=19,e.strokeRect(0,0,256,128)}if(i===$.headlight||i===$.tail){let n=i===$.tail;t(0,0,256,128,r(n?[`#5c0807`,`#ff4830`,`#be221b`,`#810d14`]:[`#415463`,`#eaece2`,`#fcf3db`,`#727f83`]));for(let t of[68,160])e.fillStyle=n?`#e33c21`:`#50555b`,e.beginPath(),e.arc(t,68,42,0,Math.PI*2),e.fill(),e.fillStyle=n?`#ff6951`:`#fffbdc`,e.beginPath(),e.arc(t,68,32,0,Math.PI*2),e.fill();t(215,20,34,84,`#fda837`),t(10,94,197,10,n?`#ffcb8a`:`white`)}if(i===$.grille){t(0,0,256,128,`#111516`);for(let e=10;e<121;e+=21)t(0,e,256,4,`#61686a`);t(101,50,54,31,`#c3c6c7`),t(106,55,44,21,`#2a373c`)}if(i===$.alloy){t(0,0,256,128,`#252930`),e.translate(128,64),e.scale(2,1);for(let t of[55,17])e.strokeStyle=`#ced0cd`,e.lineWidth=6,e.beginPath(),e.arc(0,0,t,0,Math.PI*2),e.stroke();for(let n=0;n<6;n++)e.rotate(Math.PI/3),t(-7,12,14,42,`#abb3bc`)}i===$.rear&&(t(0,0,256,128,`#166e40`),n(`नगर यातायात`,68,66)),e.restore()}}function xl(){let e=new Ie({vertexColors:!0,side:2});if(typeof document>`u`)return e;let t=document.createElement(`canvas`);t.width=1024,t.height=512;let n=t.getContext(`2d`);if(!n)return e;bl(n);let r=new Pe(t);r.colorSpace=Ve,e.map=r;let i=document.fonts;return i&&!i.check(`bold 42px "Noto Sans Devanagari Variable"`,`नगर`)&&i.load(`bold 42px "Noto Sans Devanagari Variable"`,`नगर`).then(()=>{bl(n),r.needsUpdate=!0}).catch(()=>{}),e}var Sl=`#242328`,Cl=`#b0b6b4`;function wl(e,t,n,r,i){let a=n+(Math.sign(n)||1)*i*.5,o=2*n-a,s=(e,n,i)=>{let a=(e+.5)*Math.PI*2/10;return[t+r*Math.cos(a)*n,r*(1+Math.sin(a)*n),i]};for(let t=0;t<10;t++){e.quad(s(t,1,a),s(t,1,o),s(t+1,1,o),s(t+1,1,a),Sl);for(let r of n===0?[a,o]:[a])e.quad(s(t,1,r),s(t,.57,r),s(t+1,.57,r),s(t+1,1,r),Sl)}if(n!==0){let t=a-Math.sign(n)*.014;for(let n=-1;n<5;n++)e.quad(s(n,.985,t),s(n,1.098,t),s(n+1,1.098,t),s(n+1,.985,t),`#29282a`)}let c=r*.587;for(let a of n===0?[-1,1]:[Math.sign(n)]){let o=n+a*(i*.5-.012);e.panel([t-c,r-c,o],[t+c,r-c,o],[t+c,r+c,o],[t-c,r+c,o],$.alloy)}}function Tl(e,t,n,r){let i=([e,t,n,r])=>[[t,e,-r],[t,e,r],[n,e,r],[n,e,-r]],a=i(t),o=i(n);for(let t=0;t<4;t++){let n=(t+1)%4;e.quad(a[t],a[n],o[n],o[t],r)}e.quad(o[0],o[1],o[2],o[3],r)}function El(e,t,n,r,i=!1,a=!1){let o=([e,t,n,r])=>[[t,e,-r+.15],[t,e,r-.15],[t+.15,e,r],[n-.15,e,r],[n,e,r-.15],[n,e,-r+.15],[n-.15,e,-r],[t+.15,e,-r]],s=o(t),c=o(n);for(let t=0;t<8;t++){let n=(t+1)%8;if(i&&t%2==0){let r=t===0?$.hatch:t===4?$.windshield:$.pane;e.panel(s[t],s[n],c[n],c[t],r)}else e.quad(s[t],s[n],c[n],c[t],r)}a&&(e.quad(c[0],c[1],c[2],c[7],r),e.quad(c[7],c[2],c[3],c[6],r),e.quad(c[6],c[3],c[4],c[5],r))}function Dl(e,t=!1,n=!1,r=!1){let i=new yl,a=r?1.93:n?1.6:1.43,o=r?-2.1:-1.9,s=-o,c=r?1.01:.9,l=[a,r?-2:n?-1.68:-1.54,r?1.42:n?.59:.43,r?.79:.692],u=r?.856:.831,d=[.24,o+.09,s-.1,u-.045],f=[.44,o,s,u],p=[c-.12,o+.015,s-.025,u],m=[c,o+.06,s-(r?.065:.15),u-.03];El(i,d,f,n||t?Sl:e),El(i,f,p,e),El(i,p,m,e,!1,!0);let h=[c+.004,o+.075,r?1.955:1.105,u-.038];El(i,h,l,e,!0),El(i,l,[a+.074,l[1]+.065,l[2]-.07,l[3]-.042],e,!1,!0);let g=o-.01,_=r||t?$.public:$.private;if(i.box(0,.206,0,s*1.81,.13,u*1.76,Sl),i.box(g,.39,0,.048,.105,1.39,Sl),i.box(g-.009,c-.315,0,.052,.23,.52,`#3f4245`),i.badge(g-.039,c-.315,0,.47,.203,_),i.box(g,c-.172,0,.042,.037,.62,Cl),i.box(g+.03,c-.104,0,.028,.07,.103,Cl),i.box(g,.247,-.52,.085,.063,.089,Cl),i.box(l[1]+.031,a+.021,0,.213,.047,l[3]*1.94,e),i.box(l[1]-.08,a+.02,0,.017,.037,.47,`#cd1919`),i.box(s-.004,.37,0,.07,.09,u*1.83,Sl),i.badge(s+.008,c-.216,0,.8,.182,$.grille),i.badge(s+.037,.424,0,.438,.178,_),t){i.box(1.41,c+.013,0,.65,.022,1.301,`#26242a`),i.box(-.416,a+.154,0,.282,.158,.472,`#ffbd21`);for(let e of[-1,1])i.badge(-.416+e*.144,a+.154,0,.465,.15,$.taxi,`white`,e)}for(let t of[-1,1]){let d=t*(u+.005),f=[[h[1]+.14,l[1]+.14,.135],[-.4,-.43,.093],[h[2]-.245,l[2]-.229,.098]];r&&f.push([.74,.73,.12],[-1.18,-1.21,.06]);for(let[n,r,o]of f){let s=t*(h[3]+.006),u=t*(l[3]+.006);i.quad([n,c,s],[n+o,c,s],[r+o,a,u],[r,a,u],o>.095?e:Sl)}n&&!r&&i.box(-.54,a+.105,t*.505,1.84,.065,.052,Sl),i.box(r?1.75:.9,c+.097,d,.136,.13,.256,e),i.box(r?1.678:.829,c+.095,d+t*.03,.022,.093,.16,`#99acb4`);for(let e of r?[-1.17,.75]:[-.395,.765])i.quad([e,.403,d],[e+.012,.403,d],[e+.014,c-.119,d],[e,c-.119,d],`#49494a`),i.box(e+(r?.126:-.104),c-.179,d,.15,.035,.033,Cl);i.quad([o+.13,.466,d],[s-.13,.466,d],[s-.13,.533,d],[o+.13,.533,d],r?`#258094`:`#3a3c3d`),i.box(s-.033,c-.193,t*.566,.081,.184,.338,`#c1bda8`),i.badge(s+.012,c-.193,t*.566,.345,.17,$.headlight),i.box(s+.012,.37,t*.591,.043,.075,.123,`#eadbb3`),i.box(g+.022,c-.221,t*.589,.084,.211,.317,`#951e24`),i.badge(g-.027,c-.222,t*.589,.312,.183,$.tail),i.box(o+.14,c-.212,t*(u-.033),.15,.189,.057,`#a31d21`);for(let e of[-1,1])wl(i,e*(r?1.34:1.212),t*(u-.05),n?.349:.318,.2)}return i.geometry()}function Ol(e){let t=new yl,n=[2.78,-4.36,4.235,1.199],r=[1.46,-4.416,4.42,1.211];El(t,[.3,-4.38,4.38,1.18],[.61,-4.421,4.431,1.215],Sl),El(t,[.61,-4.421,4.431,1.215],r,e),El(t,r,n,Sl,!0),El(t,n,[2.96,-4.266,4.171,1.12],e,!1,!0),t.box(-.92,3.04,0,2.51,.194,1.51,`#d5d2c9`);for(let e=0;e<6;e++)t.box(-1.9+e*.19,3.14,0,.09,.025,1.25,`#737d83`);t.box(4.296,2.6,0,.052,.256,2.03,Sl),t.badge(4.33,2.6,0,1.21,.246,$.route),t.badge(4.442,.934,0,1.61,.388,$.grille),t.badge(4.44,.602,0,.53,.217,$.public),t.badge(-4.44,.767,0,.53,.217,$.public),t.badge(-4.44,1.224,0,1.544,.308,$.rear),t.box(-4.422,.399,0,.075,.156,2.26,`#3f4446`);for(let n of[-1,1]){let r=n*1.222,i=e===`#22844b`?$.bus:$.express;t.panel([-4.26,.611,r],[4.26,.611,r],[4.26,1.46,r],[-4.26,1.46,r],i);for(let e=0;e<7;e++){let n=-4.201+e*1.18;t.panel([n,1.496,r],[n+1.103,1.496,r],[n+1.103,2.709,r],[n,2.709,r],$.pane)}t.box(0,2.456,r,8.449,.062,.041,Sl),t.box(4.4,2.28,n*1.39,.14,.4,.17,Sl),t.box(4.32,2.51,n*1.31,.31,.065,.27,Sl),t.box(4.319,2.26,n*1.39,.03,.32,.123,`#99acbb`),t.badge(4.451,.802,n*.972,.307,.209,$.headlight),t.box(-4.424,.86,n*.958,.04,.482,.225,`#ac2018`),t.badge(-4.451,.942,n*.958,.217,.22,$.tail),t.box(-4.443,.777,n*.958,.024,.056,.209,`#ffb945`);for(let e of[-2.65,2.68])wl(t,e,n*1.114,.525,.29)}for(let e of[-1.478,3.578]){t.box(e,1.43,-1.246,.91,2.15,.042,Sl);for(let n of[-1,1]){let r=e+.22*n;t.panel([r-.177,.69,-1.269],[r+.177,.69,-1.269],[r+.177,2.367,-1.269],[r-.177,2.367,-1.269],$.pane)}t.box(e,.392,-1.274,.916,.095,.095,Cl)}return t.geometry()}function kl(){let e=new yl,t=`#f4efde`,n=`#22734e`;e.box(-.186,.838,0,2.63,.908,1.46,t),e.box(-.266,.338,0,2.381,.145,1.315,Sl),e.box(-.18,1.061,0,2.66,.132,1.48,n),El(e,[1.29,-1.502,1.135,.73],[2.011,-1.502,.727,.717],t,!0),e.box(-.373,2.073,0,2.33,.126,1.52,t),e.box(-1.529,1.17,0,.038,1.56,.807,Sl),e.box(-1.55,.421,0,.229,.084,.768,`#686968`),e.badge(-1.556,.687,0,.415,.198,$.electric),e.badge(1.152,1.066,0,.401,.165,$.electric),e.box(1.161,.789,0,.11,.145,1.37,`#378359`),e.box(1.241,.687,0,.636,.074,.27,n),e.box(1.149,.537,0,.076,.395,.214,Sl);for(let n of[-1,1]){e.box(1.211,.801,n*.514,.094,.194,.21,Sl),e.badge(1.263,.808,n*.514,.179,.155,$.headlight),e.box(-1.507,.824,n*.566,.067,.17,.192,`#af251e`);for(let r of[-1.406,-.573,.239])e.box(r,1.647,n*.723,.118,.729,.044,t);e.quad([.891,1.29,n*.736],[.998,1.29,n*.736],[.594,2.011,n*.727],[.482,2.011,n*.727],t),e.box(.631,1.478,n*.778,.12,.116,.149,Sl),e.box(-.627,.545,n*.704,1.668,.083,.088,`#707980`),wl(e,-.912,n*.687,.315,.175)}return wl(e,1.221,0,.326,.176),e.geometry()}function Al(e){let t=new yl;for(let e of[-.69,.69])wl(t,e,0,.315,.154);t.box(-.02,.52,0,1.05,.41,.37,`#424346`),t.box(-.34,.76,0,.91,.15,.38,Sl),t.box(.23,.8,0,.41,.25,.42,`#aa3421`),t.box(.65,.68,0,.14,.61,.16,Cl),t.box(.66,1,0,.2,.22,.26,`#fff2c3`),t.box(-.8,.76,0,.08,.1,.22,`#c83226`),t.badge(-.823,.755,0,.175,.087,$.tail),t.badge(-.844,.648,0,.253,.113,$.private),t.box(-.818,.645,0,.045,.132,.265,Sl),t.box(-.359,.326,.211,.627,.116,.109,Cl),t.box(.326,1.079,0,.105,.085,.664,Sl),Tl(t,[.82,-.33,.04,.2],[1.37,-.15,.2,.24],e);for(let n of[-1,1])t.box(.36,1.19,n*.307,.024,.21,.024,Cl),t.box(.36,1.31,n*.324,.049,.076,.133,Sl),t.box(.331,1.31,n*.324,.016,.058,.102,`#8b9caa`),t.box(0,.82,n*.22,.52,.19,.16,Sl),t.box(-.14,.58,n*.22,.17,.44,.16,Sl),t.box(-.081,.37,n*.239,.274,.109,.129,`#53443c`),t.box(.25,1.18,n*.246,.54,.15,.13,e);return t.drum(.11,1.36,0,.16,.205,.24,Sl,8),t.drum(.11,1.6,0,.205,.096,.105,Sl,8),t.box(.289,1.52,0,.06,.13,.26,`#6a7a84`),t.drum(.11,1.58,0,.212,.21,.034,`#d96235`,8),t.geometry()}function jl(){return[Dl(`#f6f3e8`,!0),...[`#ac392e`,`#efeee9`,`#597897`,`#444e59`,`#c6ccce`].map((e,t)=>Dl(e,!1,t===2||t===4,t===4)),Ol(`#22844b`),Ol(`#237da0`),Al(`#354d68`),Al(`#853e3b`),kl()]}function Ml(e,t,n){let r=e();return r<.1&&t>=14&&n===0?e()<.65?6:7:r<.45?e()<.5?8:9:r<.52?10:Math.floor(e()*6)}function Nl(t){let n=new Uint8Array(4096);for(let e=0;e<1024;++e){let t=(e%32+.5)/32*2-1,r=(Math.floor(e/32)+.5)/32*2-1,i=Math.max(0,1-t**4-r**4);n[4*e+3]=148*i**2}let r=new I(n,32,32);r.magFilter=m,r.needsUpdate=!0;let i=new e({map:r,transparent:!0,depthWrite:!1});return new g(new ye(1,1).rotateX(-Math.PI/2),i,t)}function Pl(e,t){let n=new Te,r=`#2d2423`,i=[`#ab7250`,`#955837`,`#c98d61`,`#af6c48`][t];n.drum(0,t%2?.81:.61,0,.208,.182,t%2?.6:.8,e,7),n.drum(0,1.39,0,.078,.08,.14,i,6),n.drum(.025,1.47,0,.098,.132,.186,i,7),n.drum(.01,1.63,0,.144,.096,.09,r,7);for(let e of[-1,1])n.box(.134,1.578,e*.049,.021,.014,.03,r);return n.box(-.078,1.586,0,.099,.16,.196,r),t%2?(n.box(-.18,1.162,0,.172,.392,.28,`#4a3831`),n.box(-.265,1.093,0,.058,.161,.241,`#705546`)):(n.drum(0,1.338,0,.201,.151,.096,`#b2393c`,7),n.box(-.18,1.13,.045,.074,.416,.128,`#b2393c`)),n.geometry()}var Fl=180,Il=240;function Ll(e,t,r,i=()=>0,a,o=!1,s=[],c){let l=new tt,u=ml(s,e,i,a,o,c);l.add(u.group);let d=new Map(t.map(e=>[e.id,e])),f=new Ie({vertexColors:!0,side:2}),p=new pe,m=xl(),h=(o?jl():[]).map(e=>(e.computeBoundingBox(),new g(e,m,Il))),_=[-1,1].map(e=>{let t=new Te;return t.quad([-.27,0,0],[.25,0,0],[.29,.17,.59*e],[-.12,.14,.59*e],`#32303a`),t.quad([-.12,.14,.59*e],[.29,.17,.59*e],[-.29,0,1.08*e],[-.29,0,1.08*e],`#262732`),e<0&&(t.box(0,0,0,.61,.117,.143,`#333338`),t.box(.284,.046,0,.143,.135,.133,`#423e3b`),t.quad([-.22,0,-.055],[-.5,0,-.161],[-.5,0,.161],[-.22,0,.055],`#262732`)),new g(t.geometry(),f,9)});l.add(...h,..._);let{walkers:v,crossings:y}=_l(e,s,a,c,o),b=[`#b9364e`,`#354361`,`#efaf45`,`#487f74`].map((e,t)=>new g(Pl(e,t),f,Fl)),x=Fl*b.length,S=new Te,C=.403;S.drum(0,-.403-.026,0,.072,.087,.453,`#373746`,6);let w=new g(S.geometry(),f,x*4),T=new Te;T.box(.046,-.003,0,.237,.105,.136,`#27252a`),T.box(.046,-.054,0,.24,.022,.142,`#c5bbac`);let E=new g(T.geometry(),f,x*2),D=new Te;D.box(0,-.15,0,.12,.376,.126,`#3c3e48`),D.box(.029,-.41,0,.101,.191,.102,`#b67a52`),D.box(.087,-.555,0,.112,.133,.101,`#b67a52`);let O=new g(D.geometry(),f,x*2),k=pl(o?v:[],f,e,c),ee=Nl(x+h.length*Il+24),A=[...h,...b,w,E,O,ee,...k.meshes];l.add(...b,w,E,O,ee,...k.meshes);for(let e of[...A,..._])e.frustumCulled=!1,e.instanceMatrix.setUsage(n);function j(e,t){p.scale.set(e,1,t),p.updateMatrix(),ee.setMatrixAt(ee.count++,p.matrix),p.scale.setScalar(1)}let M=hl(s),N=[];for(let t of e){if(!h.length||t.road.id===r)continue;let e=y.filter(e=>e.path===t);for(let[n,r]of t.road.flowEdgeIds.entries()){let i=d.get(r);if(!o&&(!i?.travelTimeSeconds||i.closed||i.flowPcuPerHour<1))continue;let a=q((t.road.osmWayId??332)*17+n*8849),s=n===1,c=t.road.direction===`one-way`?t.laneCount:Math.max(1,Math.floor(t.laneCount/2));for(let n=0;n<c;n++){let r=(s?-1:1)*((n+.5)*t.width/t.laneCount-t.width/2),l=o?Math.round(t.length/(62+22*a())):Math.min(Math.floor(t.length/7),Math.max(1,Math.round(i.flowPcuPerHour*i.travelTimeSeconds/3600/c)));if(!l)continue;let u=t.length/l,d=M(t,r),f=[];for(let e=0;e<l;e++){let r=Ml(a,t.width<6?10:u,n),i=d(h[r].geometry.boundingBox),o=a()-.5,s=(e+a()*.22)*u;if(i<0&&(r=o<0?8:9,i=d(h[r].geometry.boundingBox)),i<0)continue;let c=o*i*(i>1.3?.74:.34);f.push({model:r,bias:c,travel:i,wait:0,hold:0,shift:s})}f.length&&N.push({marks:e,s:t,cars:f,offset:r,reverse:s,speed:o?Math.min(t.width<5?3.5:12,t.road.speedKph/3.6)*(.68+a()*.26):t.length/i.travelTimeSeconds*(.92+n*.08),start:a()*t.length})}}}let P=N,F=new st,I,te=0,L=0;function ne(e,t,n,r=0){let a=Math.max(0,Math.min(.16,e-te));te=e,L+=r,u.update(e),F.clear();let s=0,c=0,[l,d]=t??[0,0];for(let e of A)e.count=0;for(let e of y){e.occupied=!1;let n=Math.hypot(e.x-l,e.z-d),r=I&&a>0?(Math.hypot(e.x-I[0],e.z-I[1])-n)/a:0;e.busy=!!t&&n<Math.max(14,4+r*3)}if(t&&!I)for(let t of P){let{s:n,reverse:r,start:i,speed:a,offset:o}=t;t.cars=t.cars.filter(t=>{let s=(e*a+i+t.shift)%n.length,c=n.at(r?n.length-s:s),u=o+t.bias,f=c.x-Math.sin(c.angle)*u-l,p=c.z+Math.cos(c.angle)*u-d;return Math.hypot(f,p)>h[t.model].geometry.boundingBox.max.x+2})}I=t;for(let{marks:t,s:n,cars:r,reverse:i,speed:o,start:s}of P)for(let c=0;c<r.length;c++){let l=r[c],u=((e-l.wait)*o+s+l.shift)%n.length;if(r.length>1){let t=r[(c+1)%r.length];(((e-t.wait)*o+s+t.shift)%n.length-u+n.length)%n.length<h[l.model].geometry.boundingBox.max.x-h[t.model].geometry.boundingBox.min.x+1.5+o*a&&(l.hold=Math.max(L+.2,l.hold))}let d=h[l.model].geometry.boundingBox.max.x+1.5;for(let e of t){let t=(i?n.length-e.along:e.along)-u;t>=-d&&t<d+o*2.4&&(e.busy=!0)}}for(let n of v){let r=L-n.fall,o=vl(n,a,L),{model:s,speed:u}=n,f=b[s];if(f.count>=Fl||(o.x-l)**2+(o.z-d)**2>148**2)continue;let m=Math.hypot(o.x-l,o.z-d),h=lt(r),g=(o.z-d)*Math.cos(o.angle)-(o.x-l)*Math.sin(o.angle),_=!o.moving&&n.track.crossing?Math.sin(e*2.1)*.59:t&&m<5&&r>3.5?Math.sign(g||1)*Math.min(.57,(5-m)*.2):0;n.glance+=(_-n.glance)*Math.min(1,a*3.5),t&&m<12&&(c++,r>3.5&&F.bodies.push({x:o.x,z:o.z,c:1,s:0,half:.29,width:.29,kind:`pedestrian`,hit:()=>{n.fall=L,n.fallYaw=Math.atan2(d-o.z,o.x-l)}}));let v=.46+.107*Math.abs(u),y=o.moving?n.travel/(2*v)%1:.25,x=Math.cos(y*Math.PI*2)*(1-h),S=i(o.x,o.z)+o.height,T=-o.angle+(u<0?Math.PI:0),D=T-n.heading;n.heading=Number.isFinite(D)?n.heading+Math.atan2(Math.sin(D),Math.cos(D))*Math.min(1,a*6):T;let k=n.heading,ee=n.fallYaw-k,A=k+Math.atan2(Math.sin(ee),Math.cos(ee))*h,M=Math.sin(A),N=Math.cos(A);p.position.set(o.x+N*h*.91,S+.015,o.z-M*h*.91),p.rotation.set(0,A,0,`YXZ`),j(1.48+h*1.5,1.04);let P=-h*1.48,I=Math.sin(P),te=Math.cos(P),ne=.858-.063*x**2,R=.023*Math.sin(y*Math.PI*2)*(1-h);function re(e,t,n,r=0){let i=-I*t+h*.2+te*r;p.position.set(o.x+M*(e+R)+N*i,S+t*te+.177*h+I*r,o.z+N*(e+R)-M*i),p.rotation.set(0,A,P+n,`YXZ`)}re(0,ne-.844,-.031*(1-h));let ie=n.glance*Math.sign(u)*(1-h);p.rotation.y+=ie*.63-x*.08,p.updateMatrix(),f.setMatrixAt(f.count++,p.matrix);for(let e of[-1,1]){let t=(y+(e<0?.5:0))%1,n=o.moving?Math.max(0,2*t-1):0,r=v*(t<.5?.5-2*t:n*n*(3-2*n)-.5),i=.065+.129*Math.sin(n*Math.PI)**2,a=o.moving?(1-h)*r:0,s=Math.acos(Math.min(1,Math.hypot(a,ne-i)/(2*C))),c=Math.atan2(a,ne-i)+h*e*.09,l=c+s,u=c-s,d=(.09+.045*h)*e;re(d,ne,l),p.updateMatrix(),w.setMatrixAt(w.count++,p.matrix);let f=ne-C*Math.cos(l),m=C*Math.sin(l);re(d,f,u,m),p.updateMatrix(),w.setMatrixAt(w.count++,p.matrix),re(d,f-C*Math.cos(u),-.26*Math.sin(n*Math.PI*2),m+C*Math.sin(u)),p.updateMatrix(),E.setMatrixAt(E.count++,p.matrix),re((.213+.12*h)*e,ne+.48,-x*e*.324+h*.42+Math.abs(ie)*e*.45,.04),p.updateMatrix(),O.setMatrixAt(O.count++,p.matrix)}}for(let{marks:r,s:c,cars:f,offset:m,reverse:g,speed:_,start:v}of P)for(let y of f){y.hold>L&&(y.wait+=a);let f=((e-y.wait)*_+v+y.shift)%c.length,b=g?c.length-f:f,x=h[y.model];if(x.count>=Il)continue;u.stopping(c,g,b,x.geometry.boundingBox.max.x,_,e)&&(y.hold=Math.max(L+.2,y.hold));for(let e of r){let t=(e.along-b)*(g?-1:1);e.occupied&&t>0&&t<x.geometry.boundingBox.max.x+2.6+_*.15&&(y.hold=Math.max(L+.28,y.hold))}let S=c.at(b+1.6),C=c.at(b-1.6),w=Math.atan2(S.z-C.z,S.x-C.x),T=m+y.bias,E=(S.x+C.x)*.5,D=(S.z+C.z)*.5;if((E-l)**2+(D-d)**2>(o?185:370)**2)continue;if(t){let e=-(l-E)*Math.sin(w)+(d-D)*Math.cos(w),t=(l-E)*Math.cos(w)+(d-D)*Math.sin(w),n=x.geometry.boundingBox.max.z,r=Math.min(1,Math.max(0,(18-Math.abs(t))/12)),i=Math.max(0,n+.68-Math.abs(T-e));Math.abs(T-e)<n+.8&&t*(g?-1:1)>0&&Math.abs(t)<x.geometry.boundingBox.max.x+4&&(y.hold=Math.max(y.hold,L+.25));let a=T>e?1:-1;T=Math.max(m-y.travel,Math.min(m+y.travel,T+i*a*r*r*(3-2*r)))}let O=E-Math.sin(w)*T,k=D+Math.cos(w)*T;if(t&&Math.hypot(O-l,k-d)<14){s++;let e=x.geometry.boundingBox;F.bodies.push({x:O,z:k,c:Math.cos(w),s:Math.sin(w),half:e.max.x,width:e.max.z,kind:`vehicle`,hit:()=>{y.hold=L+3.5}})}if(t&&n){let e=x.geometry.boundingBox,t=(t,n)=>Math.abs((O-t)*Math.cos(w)+(k-n)*Math.sin(w))<e.max.x+.71&&Math.abs(-(O-t)*Math.sin(w)+(k-n)*Math.cos(w))<e.max.z+.47;if(e.max.y>1.8&&(t(...n)||t((n[0]+l)/2,(n[1]+d)/2)))continue}let ee=-w+(g?Math.PI:0),A=Math.cos(ee),M=-Math.sin(ee),N=Math.atan2(i(O+A,k+M)-i(O-A,k-M),2),P=Math.atan2(i(O+M,k-A)-i(O-M,k+A),2);p.position.set(O,i(O,k)+.115,k),p.rotation.set(P,ee,N,`YXZ`),p.updateMatrix(),x.setMatrixAt(x.count++,p.matrix);let I=x.geometry.boundingBox;j((I.max.x-I.min.x)*1.4,(I.max.z-I.min.z)*1.55)}k.update(e,l,d,i,(e,t,n,r)=>{p.position.set(e,t,n),p.rotation.set(0,r,0,`YXZ`),j(1.36,.69)});for(let e of A)e.count&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0);return _.forEach((t,n)=>{for(let r=0;r<t.count;r++){let a=e*(.112+r*.001)+r*.096+1.05,o=55+10*Math.sin(r*9.2);p.position.set(Math.cos(a)*o,i(0,0)+31+Math.sin(a*3+r)*3+r*.57,Math.sin(a)*o-28),p.rotation.set((n===0?-1:1)*(.17+Math.sin(e*12+r*4)*.51),-a-Math.PI/2,.12,`YXZ`),p.updateMatrix(),t.setMatrixAt(r,p.matrix)}t.instanceMatrix.needsUpdate=!0}),{nearbyCars:s,nearbyPeople:c}}return{group:l,contacts:F,update:ne,dispose(){for(let e of[...A,..._])e.geometry.dispose(),e.dispose();ee.material.map?.dispose(),ee.material.dispose(),m.map?.dispose(),m.dispose(),u.dispose(),f.dispose()}}}function Rl(e){let t=new Te;for(let n of[6,e.length-6]){let{x:r,z:i,angle:a}=e.at(n),o=Math.round(e.width/.55);for(let r=0;r<o;r++){let i=e.at(n,(r-(o-1)/2)*.55);t.box(i.x,.91,i.z,.51,1.27,.56,r%2?`#ff4c21`:`#fff8e3`,a)}t.box(r,.27,i,.91,.33,e.width,`#c4361c`,a)}for(let n=0;n<e.length;n+=6){let r=e.at(n),i=e.at(Math.min(n+6,e.length));t.strip([r.x,r.z],[i.x,i.z],e.width-.4,.18,`#a5442e`)}return t.geometry()}function zl(e){return e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)}function Bl(e,t){let n=t(...e),r=[[[85.30685,27.70425],130,102,0],[[85.3153,27.7078],115,120,0],[[85.3619719,27.7214802],39,39,0],[[85.290391,27.7149311],28,28,0],[[85.3486653,27.7104646],24,24,0]].filter(([t])=>Math.hypot(...U(t,e))<1200);function i(r,i){return t(e[0]+r/98625,e[1]-i/110810)-n}for(let t of r)t[0]=U(t[0],e),t[3]=i(...t[0]);let a=new Float32Array(16641);for(let e=0;e<129;e++)for(let t=0;t<129;t++){let n=(e-64)*12,o=(t-64)*12,s=0;for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)s+=i(n+e*30,o+t*30)*(3-Math.abs(e))*(3-Math.abs(t));s/=81;for(let[[e,t],i,a,c]of r){let r=Math.hypot((n-e)/i,(o-t)/a);s=c+(s-c)*zl((r-1)*Math.min(i,a)/95)}a[e+t*129]=s}return{ground:(e,t)=>{let n=e/12+64,r=t/12+64,o=Math.floor(n),s=Math.floor(r);if(o<0||s<0||o>=128||s>=128)return i(e,t);let c=n-o,l=r-s,u=o+s*129,d=a[u]*(1-c)+a[u+1]*c,f=a[u+129]*(1-c)+a[u+129+1]*c,p=d*(1-l)+f*l,m=Math.max(Math.abs(e),Math.abs(t));return m<590?p:p+(i(e,t)-p)*zl((m-590)/160)},reference:n}}function Vl(e,t){let n=e.getAttribute(`position`),r=n.array,i=e.userData.foundations??[],a=0;function o(e){for(;a<e;a+=3)r[a+1]+=t(r[a],r[a+2])}for(let e=0;e<i.length;e+=4){o(i[e]);let n=t(i[e+2],i[e+3]);for(;a<i[e+1];a+=3){let e=r[a+1];r[a+1]=e+(e<0?Math.min(n,t(r[a],r[a+2])):n)}}return o(r.length),n.needsUpdate=!0,e}var Hl=1083.5,Ul=1077.4,Wl=2050,Gl=[`#b98268`,`#e3cdb6`,`#dba598`,`#dfdbcf`,`#a0bcb8`,`#dec8ab`,`#af6a4d`,`#d7c6b5`,`#a8aebd`,`#b88877`].map(e=>new H(e)),Kl=new WeakMap,ql=8,Jl=()=>new Promise(e=>setTimeout(e,0));async function Yl(e,t){let n=Kl.get(e);if(n)return n;let r=new Float32Array(e.length*ql),i=0,a=performance.now(),o=Hl/e.extent,s=Ul/e.extent;for(let n=0;n<e.length;n++){if(n%256==0&&performance.now()-a>4){if(await Jl(),t())return;a=performance.now()}let c=e.feature(n),l=c.properties;if(l.kind!==`building`)continue;let u=c.loadGeometry()[0];if(!u||u.length<4)continue;let d=0,f=0,p=0,m=0,h=0,g=0;for(let e=0;e<u.length;e++){let t=u[e],n=u[e+1];if(d+=t.x,f+=t.y,!n)break;p+=t.x*n.y-n.x*t.y;let r=(n.x-t.x)*o,i=(n.y-t.y)*s;r*r+i*i>m&&(h=r,g=i,m=r*r+i*i)}if(m===0||(d/=u.length,f/=u.length,d<0||f<0||d>=e.extent||f>=e.extent))continue;let _=Number(l.paint),v=Number(l.h);if(p=Math.abs(p)*o*s/2,p<12||!Number.isFinite(v)||v<2||!Gl[_])continue;let y=Math.sqrt(m);h/=y,g/=y;let b=1/0,x=-1/0,S=1/0,C=-1/0;for(let e of u){let t=e.x*o*h+e.y*s*g,n=-e.x*o*g+e.y*s*h;b=Math.min(b,t),x=Math.max(x,t),S=Math.min(S,n),C=Math.max(C,n)}let w=x-b,T=C-S;if(w<1||T<1)continue;let E=w*Math.sqrt(p/(w*T));r[i++]=((b+x)*h-(S+C)*g)/2,r[i++]=((b+x)*g+(S+C)*h)/2,r[i++]=h*E,r[i++]=g*E,r[i++]=T/w,r[i++]=v,r[i++]=_,r[i++]=p}let c=r.subarray(0,i);return Kl.set(e,c),c}function Xl(e,t,n,r,i,a){let o=(r[0]-85.32)*98625,s=(27.71-r[1])*110810;for(let c=0;c<e.length;c+=ql){let l=t+e[c],u=n+e[c+1],d=e[c+2],f=e[c+3],p=e[c+4],m=e[c+5],h=e[c+6],g=e[c+7];if(Math.abs(l)<420+(Math.abs(d)+Math.abs(f*p))*.5&&Math.abs(u)<420+(Math.abs(f)+Math.abs(d*p))*.5)continue;let _=Math.sqrt(l*l+u*u);if(_>Wl-h*25||_<660&&Co(l,u,r))continue;let v=_<820?0:_<1340?1:2,y=(a?15:11)*(v+1),b=v*1e7+Math.floor((l+o)/y)*3e3+Math.floor((u+s)/y),x=g*m*m;(i.get(b)?.score??0)>=x||i.set(b,{x:l,z:u,dx:d,dz:f,depthRatio:p,height:m,paint:h,score:x})}}async function Zl(e,t,n=()=>!1){let r=(e[0]+180)/360*32768,i=(1-Math.asinh(Math.tan(e[1]*Math.PI/180))/Math.PI)*16384,a=[];for(let e=Math.max(24146,Math.floor(r-Wl/Hl));e<=Math.min(24154,r+Wl/Hl);e++)for(let t=Math.max(13753,Math.floor(i-Wl/Ul));t<=Math.min(13761,i+Wl/Ul);t++){let n=(e-r)*Hl,o=(t-i)*Ul,s=Math.hypot(Math.max(0,n,-n-Hl),Math.max(0,o,-o-Ul));if(s>Wl)continue;let c=[13758,13759,13759,13760,13760][e-24148],l=t>=c?[`city`,`patan`]:[`city`];for(let r of l)a.push({x:e,z:t,source:r,west:n,north:o,distance:s})}let o=typeof matchMedia<`u`&&matchMedia(`(pointer: coarse)`).matches,s=new Map;a.sort((e,t)=>e.distance-t.distance);let c=performance.now(),l=0;async function u(){for(;!n()&&l<a.length;){let t=a[l++];try{let r=(await dt(t.x,t.z,t.source)).layers.city;if(n())return;if(!r)continue;let i=await Yl(r,n);if(n()||!i)return;Xl(i,t.west,t.north,e,s,o)}catch{}performance.now()-c>5&&(await Jl(),c=performance.now())}}if(await Promise.all(Array.from({length:o?2:3},u)),!s.size||n())return;let d=new Te;d.box(0,0,0,1,1,1,`#ffffff`);let f=d.geometry(),p=f.getAttribute(`color`),m=f.getAttribute(`normal`),h=f.getAttribute(`position`);for(let e=0;e<p.count;e++)m.getY(e)>0?p.setXYZ(e,.76,.8,.87):h.getY(e)<0&&p.setXYZ(e,.32,.31,.3);let _=new g(f,new Ie({vertexColors:!0}),s.size+Math.ceil(s.size/4));_.boundingSphere=new J,_.boundingSphere.radius=Wl*1.25,_.material.onBeforeCompile=e=>{let t=`varying vec4 facade; varying vec2 roofEdge;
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
    `)};let v=new B,y=0,b=s.size;for(let{x:e,z:r,dx:i,dz:a,height:o,depthRatio:l,paint:u}of s.values()){if(y%512==0&&performance.now()-c>6&&(await Jl(),c=performance.now(),n())){f.dispose(),_.material.dispose(),_.dispose();return}let s=t(e,r);v.set(i,0,-a*l,e,0,o+4,0,s+(o-4)/2,a,0,i*l,r,0,0,0,1),_.setMatrixAt(y,v),_.setColorAt(y++,Gl[u]);let d=Math.sqrt(i*i+a*a);if(e*e+r*r<902500&&u%2==0&&o>=6&&d>6&&d*l>6&&b<_.instanceMatrix.count){let t=u%4?.19:-.19,n=Math.min(4,d*.45)/d,c=Math.min(3.4,d*l*.45)/d;v.set(i*n,0,-a*c,e+i*t-a*l*.18,0,2.55,0,s+o+1.24,a*n,0,i*c,r+a*t+i*l*.18,0,0,0,1),_.setMatrixAt(b,v),_.setColorAt(b++,Gl[u])}}return _.count=b,_}function Ql(){let e=new Uint8Array(65536),n=q(4203);for(let t=0;t<e.length;t++)e[t]=n()*256;let r=new I(e,256,256,t);return r.wrapS=r.wrapT=Ue,r.magFilter=m,r.minFilter=x,r.generateMipmaps=!0,r.needsUpdate=!0,r}var $l=`
uniform sampler2D grain;
uniform vec3 sunDir;
uniform float golden;
float cloud(vec2 p){
  float n=texture2D(grain,p).r*.52;
  n+=texture2D(grain,p*2.11).r*.26;
  n+=texture2D(grain,p*4.32).r*.14;
  n+=texture2D(grain,p*8.15).r*.08;
  return n;
}
`,eu=$l+`
varying vec3 dir;
void main(){
  vec3 d=normalize(dir);
  float h=max(.0,d.y);
  vec3 haze=mix(vec3(.93,.869,.752),vec3(1.,.54,.29),golden);
  vec3 blue=mix(vec3(.34,.635,.89),vec3(.036,.24,.54),smoothstep(.1,.8,h));
  blue=mix(blue,mix(vec3(.34,.42,.66),vec3(.045,.115,.34),smoothstep(.08,.75,h)),golden);
  vec3 sky=mix(haze,blue,1.-exp(-h*5.2));
  float sun=max(0.,dot(d,sunDir));
  sky+=mix(vec3(.76,.55,.26),vec3(.78,.36,.12),golden)*pow(sun,14.);
  sky+=vec3(1.,.85,.55)*pow(sun,490.);
  vec2 p=d.xz/max(.056,h);
  float m=cloud(p*vec2(.006,.015)+.74);
  float w=cloud(p*.036+.39);
  float clouds=smoothstep(.50,.69,m*.75+w*.25)*smoothstep(.05,.25,h);
  vec3 cloudTint=mix(vec3(1.,.961,.911),mix(vec3(.59,.48,.52),vec3(1.,.67,.36),sun),golden);
  sky=mix(sky,cloudTint*(.82+.31*w),clouds*.84);
  sky+=vec3(1.,.94,.8)*smoothstep(.99989,.99996,sun)*(1.-clouds);
  gl_FragColor=vec4(sky,1.);
}`,tu=$l+`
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
  float light=max(0.,dot(n,sunDir));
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
  earth*=mix(vec3(1.),vec3(1.23,.85,.62),golden);
  air=mix(air,vec3(.85,.52,.38),golden);
  vec3 color=mix(earth,air,mist*thin);
  color=mix(color,vec3(.94,.86,.75),.26*smoothstep(19000.,85000.,d)*thin);
  gl_FragColor=vec4(color,1.);
}`;function nu(e,t,n){let r=matchMedia(`(pointer: coarse)`).matches,i=r?480:640,a=r?148:174,o=i*a,s=new Float32Array(o*3),c=new Float32Array(o*2),l=new Float32Array(o),u=new Uint32Array(6*i*(a-1));for(let r=0;r<a;r++){let o=290*420**(r/(a-1));for(let a=0;a<i;a++){let d=a*Math.PI*2/i,f=o*Math.sin(d),p=o*Math.cos(d),m=r*i+a,h=t(f,p),g=1+.18*Math.min(1,Math.max(0,(o-2250)/6200))+1.02*Math.min(1,Math.max(0,(o-22e3)/45e3));if(s.set([f,h*g-1.45,p],m*3),c.set([(e[0]+f/98625-85.035)/.6,(e[1]-p/110810-27.46)/.52],m*2),l[m]=n+h,r){let e=r*i+(a+1)%i;u.set([m-i,m,e,e,e-i,m-i],(m-i)*6)}}}let d=new ve;return d.setAttribute(`position`,new G(s,3)),d.setAttribute(`uv`,new G(c,2)),d.setAttribute(`heightM`,new G(l,1)),d.setIndex(new G(u,1)),d.computeVertexNormals(),d}function ru(e,t,n,i){let a=new Me,o=new Ke,s=a.fog=new f(`#b8c6d4`,52e-5),c=new ke(n.color,n.intensity*.83);c.position.copy(n.position);let l={grain:{value:t},sunDir:{value:new r},golden:{value:0}},u=new M(new Fe(15e4,32,20),new Ge({uniforms:l,side:1,depthWrite:!1,vertexShader:`varying vec3 dir;
    void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:eu}));u.renderOrder=-1;let d=i.clone();a.add(u,c,d);let p={value:0},m=0,h=!1,g=new xe().load(`./terrain/valley-s2.webp`,()=>{p.value=1,h||e()});g.anisotropy=4;let _={value:0},v=new xe().load(`./terrain/centre-s2.webp`,()=>{_.value=1,h||e()});v.anisotropy=4;let y=new M(new ve,new Ge({uniforms:{...l,satellite:{value:g},usePhoto:p,centre:{value:v},useCentre:_},side:2,vertexShader:`varying vec3 world, slope;
    varying vec2 coord;
    varying float altitude;
    attribute float heightM;
    void main(){
      coord=uv;world=position;slope=normal;altitude=heightM;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:tu}));a.add(y);let b,x;function S(e){e&&(a.remove(e),e.geometry.dispose(),e.material.dispose(),e.dispose())}function C(t,n,r){if(y.geometry.dispose(),y.geometry=nu(t,n,r),b&&x){let[e,n]=U(x.origin,t);Math.hypot(e,n)<275?b.position.set(e,x.reference-r,n):(S(b),b=void 0)}let i=++m,o=()=>h||m!==i;Zl(t,n,o).then(n=>{if(o())return S(n);S(b),b=n,n&&(x={origin:t,reference:r},a.add(n)),e()}).catch(()=>{})}return{focus:C,lighting(e){l.sunDir.value.copy(n.position).normalize(),l.golden.value=Number(e),d.copy(i),c.color.copy(n.color),c.position.copy(n.position),c.intensity=n.intensity*.83,s.color.set(e?`#e8c2a6`:`#b8c6d4`)},render(e,t){o.copy(t),s.density=69e-5/(1+Math.max(0,t.position.y)/420),o.near=Math.max(t.near,2),o.far=165e3,o.updateProjectionMatrix(),u.position.copy(o.position),e.render(a,o),t.far<165e3&&e.clearDepth()},dispose(){h=!0,S(b),g.dispose(),v.dispose();for(let e of[y,u])e.geometry.dispose(),e.material.dispose()}}}function iu(e){let t=new Ie({side:2,vertexColors:!0,map:zi(),alphaTest:.36}),n=new r;return t.userData.origin=n,t.onBeforeCompile=t=>{t.uniforms.worldOrigin={value:n},t.uniforms.grain={value:e},t.vertexShader=`uniform vec3 worldOrigin; varying vec3 surface;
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
    `).replace(`#include <opaque_fragment>`,`
      #if NUM_DIR_LIGHTS > 0
      // Paving occupies cells 40–42 in the facade atlas. Match the staggered
      // joints drawn in facades.ts so only the stone faces catch the light.
      vec2 tile=vMapUv*8.;
      if (tile.y>=2. && tile.y<3. && tile.x<3. && vViewPosition.z<45.) {
        vec2 size=tile.x<1.?vec2(24.,12.):tile.x<2.?vec2(48.,30.):vec2(30.,20.);
        vec2 cell=(fract(tile)*256.-8.)/size;
        cell.x+=.5*mod(floor(cell.y),2.);
        vec2 edge=(.5-abs(fract(cell)-.5))*size;
        float face=smoothstep(.45,2.,min(edge.x,edge.y));
        float polish=face*(.3+.7*worn)*(1.-smoothstep(16.,45.,vViewPosition.z));
        vec3 viewDir=normalize(vViewPosition);
        float grazing=pow(1.-clamp(dot(viewDir,normal),0.,1.),3.);
        vec3 ray=reflect(-viewDir,normal);
        float shine=pow(max(0.,dot(ray,directionalLights[0].direction)),mix(12.,64.,worn));
        outgoingLight+=polish*(vec3(.042,.055,.08)*grazing+
          reflectedLight.directDiffuse*shine*(.6+1.8*grazing));
      }
      #endif
      #include <opaque_fragment>
      if (vMapUv.y==0. && vMapUv.x>0. && vMapUv.x<.001) gl_FragColor.a=.08+.12*fine;
    `)},t}function au(e){return new Ge({uniforms:{picture:{value:e.texture},depthMap:{value:e.depthTexture},golden:{value:0},sunDir:{value:new r},up:{value:new r},project:{value:new Ae},planes:{value:new Ae}},vertexShader:`varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 coord;
    uniform sampler2D picture,depthMap;
    uniform vec2 planes,project;
    uniform vec3 up, sunDir;
    uniform float golden;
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
      float alignment=max(0.,dot(bounce,sunDir));
      vec3 reflection=mix(vec3(.43,.58,.74),vec3(.87,.49,.28),golden);
      reflection+=vec3(1.,.76,.42)*(pow(alignment,24.)*.35+pow(alignment,600.)*1.8);
      if (incidence<.86) {
        float travel=.35;
        for(int i=0;i<13;i++){
          vec3 p=ray*z+bounce*travel;
          if(p.z>-.2)break;
          vec2 point=.5-.5*project*p.xy/p.z;
          if(any(lessThan(point,vec2(0.)))||any(greaterThan(point,vec2(1.))))break;
          float sceneZ=linearZ(texture2D(depthMap,point).r);
          if(sceneZ < -p.z && sceneZ > -p.z-travel*.42){
            // Lose confidence gradually at the edge of the captured view.
            vec2 border=min(point,1.-point);
            float weight=smoothstep(.0,.055,min(border.x,border.y));
            reflection=mix(reflection,texture2D(picture,point).rgb,weight);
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
    }`})}function ou(e,t,n,i,a){let o=a?.ride,s=Io(),c,l=0,u,d=0,p=!1;function m(e,t,n){let r=Math.abs(s.speed);if(!o||u||d>0||r<.45)return;let i=it(e,r).hard;d=i?4.25:.5,i&&(n?.(),u={age:0,speed:r,kind:e,side:t<0?-1:1},o.recovering=!0,U=P=0,y=ce=0),o.impact(e,r),o.trafficStop&&u&&(c=Vs((e,t)=>h.blocked(e,t)||!!ee?.blocked(e,t),u.side),D.add(c.group),Ue=1,o.cameraZoom?.(Ue),v=y=ce=0)}let h=Ro([]),g=o?cc():void 0,_=[0,0],v=0,y=0,b=4.8,x=0,S=0,C=0,w=matchMedia(`(prefers-reduced-motion: reduce)`).matches,T=new wi({canvas:e,antialias:!0,alpha:!1,powerPreference:o?`high-performance`:`low-power`});T.shadowMap.enabled=!0,T.shadowMap.type=1,T.shadowMap.autoUpdate=!0,T.autoClear=!1;let E=new Me,D=new Me,ee=o?$s(E):void 0,A=new Vo,j=a?sc(a.id,a.stop):void 0;j&&D.add(j.group),g&&D.add(g.mesh);let N=[],P=0,F=0;function I(){if(o){let e=o.goal??(p?o.handoff?.site.curb:void 0);return e?[e[0]-_[0],e[1]-_[1]]:[B,V]}if(!a)return le;let{target:e,yaw:t,distance:n}=a.stop,r=a.id===0&&!a.picked?n-15:0;return[le[0]+e[0]+r*Math.sin(t),le[1]+e[1]+r*Math.cos(t)]}let te=new Ke(58,1,1,1400),L=new Ke(70,1,.12,900),R=te,re,ie=()=>0,z=ut().catch(()=>()=>1310),ae=Vc().catch(()=>()=>Lc),oe=matchMedia(`(pointer: coarse)`).matches,B=0,V=0,H=!1,se=0,U=0,ce=0,W=[0,0],le=[0,0],ue=!1,de=0,fe,pe=new ne(`#e1ebff`,`#e4c5a3`,1.45),G=new ke(`#ffedcf`,3.03);G.position.set(200,186,128),G.castShadow=!0,G.shadow.autoUpdate=!1,G.shadow.mapSize.setScalar(oe?1536:2048),Object.assign(G.shadow.camera,{left:-195,right:195,top:195,bottom:-195,near:2,far:600}),G.shadow.camera.updateProjectionMatrix(),G.shadow.normalBias=.125,G.shadow.bias=-19e-5,G.shadow.radius=2,E.add(G,pe);let me=new ke(G.color,G.intensity*.88);me.position.copy(G.position);let he=pe.clone();D.add(he,me);let ge=E.fog=D.fog=new f(`#c0d2e0`,66e-5),_e=Ql(),ve=iu(_e),be=o?uc(ve):void 0,xe=new Ie({vertexColors:!0,side:2}),Se=ru(()=>{He=!0,st()},_e,G,pe),Ce=new O(1,1,{samples:oe||a?0:2,depthTexture:new k(1,1)}),we=new Me,Te=new M(new ye(2,2),au(Ce)),Ee;function De(e){Ee!==e&&(Ee=e,e?G.position.set(-245,95,100):G.position.set(200,186,128),G.color.set(e?`#ffbe80`:`#ffedcf`),G.intensity=e?3.55:3.03,G.shadow.needsUpdate=!0,pe.color.set(e?`#c5d7ff`:`#e1ebff`),pe.groundColor.set(e?`#f3ad80`:`#e4c5a3`),pe.intensity=e?1.28:1.45,he.copy(pe),me.position.copy(G.position),me.color.copy(G.color),me.intensity=G.intensity*.88,ge.color.set(e?`#e8c2a6`:`#c0d2e0`),Se.lighting(e),Te.material.uniforms.golden.value=Number(e))}Te.frustumCulled=!1,we.add(Te);let Oe,Ae,je,Ne=[],Pe=[],Fe=1/0,K=1/0,q=0,Le={edges:[],paused:!0},J,Re=0,Y=!1,ze=0,Be=0,Ve=0,He=!0,Ue=1,X=-.63,We=.83,Ge=0,qe=0;function Je(){B=le[0],V=le[1],ce=0,se=U=0,Ue=1;let e=J?.name===`Durbar Marg`;We=re?.pitch??(e?.215:.6);let t=Ne.find(e=>e.road.id===J?.id)?.at((J?.lengthMeters??0)/2).angle??0;if(X=re?.yaw??(e?-.105:Math.PI/2-t-.34),o)H=!0,R=L,Ye(o.position??{x:_[0],z:_[1],yaw:X}),ce=o.initialLook??0;else if(a){H=!0,R=L;let{target:e,yaw:t,distance:n}=a.stop;B+=e[0]+n*Math.sin(t),V+=e[1]+n*Math.cos(t),X=t,F=X,a.id===2&&(ce=.28)}else if(H){if(re&&re.slug!==`valley`){let e=re.slug===`boudhanath`?46:re.slug===`swayambhunath`?22:34;B+=e*Math.sin(X),V+=e*Math.cos(X),ce=Math.min(.7,re.height/e)}else X=-Math.PI/2-t}He=!0,st()}function Ye(e){o&&(A.phase=0,u=void 0,o.recovering=!1,p=!1,d=.35,v=se=U=P=y=ce=S=0,x=F=X=e.yaw,Object.assign(s,Io(X)),B=e.x-_[0],V=e.z-_[1],b=(o.onFoot?3.65:4.8)/Ue,Ve=0,He=!0,st())}function Xe(e,t){if(!d&&o&&!o.onFoot){let n=B+e,r=V+t,i=je?.contacts.probe(n,r,s.yaw,Math.sign(s.speed));if(i)return m(i.kind,(B-i.x)*Math.cos(X)-(V-i.z)*Math.sin(X),i.hit),!1;if(o.handoff){let[i,a]=I();if(Math.hypot(n-i,r-a)<1.04&&(i-B)*e+(a-V)*t>0)return m(`pedestrian`,1,()=>{p=!0}),!1}}let n=(e,t)=>{let n=e+_[0],r=t+_[1];return n<-4231.012499998899||n>5315.887500001276||r<-4532.129000000067||r>4753.748999999944||o?.onFoot&&je?.contacts.walkBlocked(e,t,e-B,t-V)||ee?.blocked(e,t)&&!ee.blocked(B,V)?!1:!h.blocked(e,t)||h.blocked(B,V)};if(n(B+e,V+t))B+=e,V+=t;else if(Math.abs(e)>Math.abs(t)*.45&&n(B+e,V))B+=e;else if(Math.abs(t)>Math.abs(e)*.45&&n(B,V+t))V+=t;else return o?.onFoot||m(`obstacle`,s.steering),!1;return!0}function Ze(e,t){if(!o)return;let n=Math.abs(s.speed),r=Ge<qe;if(o.onFoot&&o.firstPerson){let t=w?0:Math.min(1,n/2),i=Math.sin(A.phase)*.022*t,a=-Math.cos(2*A.phase)*(.018+n*.003)*t;L.near=.08,L.fov=r?82:72,L.position.set(B+i*Math.cos(x),e+1.68+a,V-i*Math.sin(x)),L.rotation.set(ce*2-.08,x,0,`YXZ`)}else Qe(e,t,n,r);o.report({x:B+_[0],z:V+_[1],yaw:o.onFoot?x:F},s.speed*3.6)}function Qe(e,t,n,r){if(!o)return;let i=u?lt(u.age):0,a=c?6.8:((o.onFoot?3.65:4.7)+i*1.2+(w?0:n*.027))/Ue,s=x+y+v+(o.lookBack?Math.PI:0);if(c){let e=c.group.position,t=Po(Math.atan2(B-e.x,V-e.z)-x);s=x+t*Math.min(1,l*1.7)*.88}let d=c?0:6.5*Math.max(0,1/Ue-1/.39),f=Math.min(1,Math.max(0,(d-9)/33)),p=h.cameraRange(B,V,s,Math.min(a,15)),m=p+(a-p)*f*f*(3-2*f);b=Math.min(m,b+(m-b)*(1-Math.exp(-t*6.5)));let g=B+b*Math.sin(s),_=V+b*Math.cos(s),S=Math.max(0,b-5),C=i*.75+Math.max(2.27,(o.onFoot?2.44:2.91)+S*.53+(ie(g,_)-e)*.72),T=e+d+C+Math.max(0,2.6-b)*.59;L.near=.12+Math.min(2,d*.03),L.fov=(r?71:61)-10*f+(w?0:n*.22),L.position.set(g,T,_),L.lookAt(B,e+(o.onFoot?1.63:1.99)-i*1.36+ce*(1.25+b*.24)+S*.052,V)}function $e(e){H=e,R=H?L:te,Je()}function et(e,t,n=0){P=n,se=e,U=t,st()}function tt(e,t){let n=B+e*Math.cos(X)+t*Math.sin(X),r=V+t*Math.cos(X)-e*Math.sin(X),i=(e,t,n,r)=>Math.min(Math.max(n,r),Math.max(Math.min(t,r),e));if(a){let[e,t]=I(),i=Math.hypot(n-e,r-t);if(i<(a.id===0?3.5:2.4)&&i<Math.hypot(B-e,V-t)){se=U=0;return}}a&&N.some(e=>oa([n,r],e)&&!oa([B,V],e))||(B=i(n,(85.2771-W[0])*98625,(85.3739-W[0])*98625,B),V=i(r,(W[1]-27.7509)*110810,(W[1]-27.6671)*110810,V),He=!0),st()}function nt(){if(Ge=e.clientWidth,qe=e.clientHeight,!Ge||!qe)return;let t=oe?64e4:11e5,n=oe?256e4:8294400,r=a?o?.highDetail?n:t:oe?13e5:2073600,i=Math.min(o?.highDetail?3:2,devicePixelRatio,Math.sqrt(r/(Ge*qe)),T.capabilities.maxTextureSize/Math.max(Ge,qe));T.setPixelRatio(i),T.setSize(Ge,qe,!1),Ce.setSize(e.width,e.height),o?.onResize?.(e.width,e.height),He=!0,st()}let rt=new ResizeObserver(nt);rt.observe(e);function at(){return(re?.distance??112)/Ue}function ot(e){if(ze=0,Y||!Ge||!qe||!Oe||document.hidden)return;let n=o?o.paused:Le.paused;if(!He&&!n&&e-Ve<(o&&(se||U||s.speed)?15:32)){st();return}let r=o?Ve&&!n?Math.min(.14,(e-Ve)/1e3):0:Math.min(.2,(e-Ve)/1e3);!n&&!Le.paused&&Ve&&(Be+=Math.min(.15,r));let i=a?.id===0,f=i?12:a?3.8:5;if(o){if(!n){let t=s.speed||s.steering||Math.abs(s.lean)>.001;if(d=Math.max(0,d-r),o.onFoot){X=x=Po(X-P*r*2.3);let e=B,n=V;Bo(s,r,se,U,X,!!o.running,Xe);let i=s.speed>3;A.advance(Math.hypot(B-e,V-n),i)&&o.footfall?.(i),F=s.yaw,(t||se||U||P)&&(He=!0)}else{if(u){if(He=!0,c){let t=l;l+=Ve?Math.min(.6,(e-Ve)/1e3):0,u.age=Math.min(1.8,l),t<1.3&&l>=1.3&&o.officerArrived()}else u.age+=r;!c&&u.age>=3.3&&(u=void 0,o.recovering=!1,p=!1)}else Lo(s,r,se,-U,o.brake,Xe);if(X=F=s.yaw,P&&(y=Po(y-P*r*2.3),C=.35),C=Math.max(0,C-r),!gt.size&&C<=0&&(Math.abs(s.speed)>1||se)&&!P){let e=w?0:Math.exp(-r*4.8);y*=e,ce*=e}let n=Po(X-x);x=Po(x+n*(w?1:1-Math.exp(-r*12))),Math.abs(n)<.001&&(x=X);let i=0;if(o.handoff&&!u&&!o.lookBack&&!U&&!se&&!gt.size&&Math.abs(y)<.02&&!C){let[e,t]=I(),{curb:n,road:r,depth:a}=o.handoff.site,c=n[0]-r[0],l=n[1]-r[1],u=Ge<qe?a*.4/Math.hypot(c,l):0,d=Po(Math.atan2(B-e-c*u,V-t-l*u)-x),f=Math.min(1,Math.max(0,(17-Math.hypot(B-e,V-t))/8)),p=Math.min(1,Math.max(0,(8-Math.abs(s.speed))/6));Math.abs(d)<2.65&&(i=d*f*p*(Ge<qe?1:.69))}Math.abs(i-v)>.001&&(v+=(i-v)*(w?1:1-Math.exp(-r*6)),He=!0),S!==Number(!!o.lookBack)&&(He=!0,S=Number(!!o.lookBack)),(t||se||U||P||Math.abs(n)>1e-4||o.brake)&&(He=!0)}}}else if(H&&(se||U||P)){X-=(P+(i?se:0))*r*1.85;let e=i?0:se,t=r*f/Math.max(1,Math.hypot(e,U));F=X+(i?0:Math.atan2(-e,-U)),!e&&!U&&(F=X),tt(e*t,U*t)}if(Ve=o?.paused?0:e,He){if(!ue&&e>=de&&J&&Math.hypot(B,V)>(o?145:a?195:135)&&(H||gt.size===0||Math.hypot(B,V)>310)){let e=[W[0]+B/98625,W[1]-V/110810];e[0]>85.277&&e[0]<85.374&&e[1]>27.667&&e[1]<27.751&&mt(J,e,re).catch(()=>{ue=!1,de=performance.now()+3e3,Y||(clearTimeout(fe),fe=setTimeout(()=>{de=0,He=!0,st()},3100))})}let n=ie(B,V);if(R.aspect=Ge/qe,o)c?.update(B,V,F,ie,l),Ze(n,r),ee?.update(B,V,_,ie,o.handoff),g?.update(o.route,o.goal,_,ie);else if(a){let e=i?5:3.65;L.fov=Ge<qe?76:65,L.position.set(B+e*Math.sin(X),n+2.65,V+e*Math.cos(X)),L.lookAt(B,n+1.72+ce*2,V);let[t,r]=I();a.report({x:B-le[0],z:V-le[1],yaw:X},Math.hypot(B-t,V-r),Math.atan2(B-t,V-r)-X)}else if(R===L)L.position.set(B,n+1.85,V),L.lookAt(B-Math.sin(X),n+1.85+ce,V-Math.cos(X));else{let e=at()*Math.cos(We);te.fov=Ge<qe?64:Math.max(46,Math.min(58,105/te.aspect)),te.near=Math.max(.45,at()*.006),te.far=at()>360?165e3:at()+1080;let t=n+(re?.height??4);te.position.set(B+e*Math.sin(X),t+at()*Math.sin(We),V+e*Math.cos(X)),te.lookAt(B,t,V)}ge.density=R===L?.00112:58e-5/(1+Math.max(0,R.position.y)/340),R.updateProjectionMatrix(),Te.material.uniforms.planes.value.set(R.near,R.far),T.setRenderTarget(Ce),T.clear(),De(!!o?.goldenHour),Se.render(T,R),T.render(E,R),Te.material.uniforms.sunDir.value.copy(G.position).transformDirection(R.matrixWorldInverse),Te.material.uniforms.up.value.set(0,1,0).transformDirection(R.matrixWorldInverse);let s=R.projectionMatrix.elements;Te.material.uniforms.project.value.set(s[0],s[5]),T.setRenderTarget(null);let u=ht();t.style.left=(1+u.x)*50+`%`,t.style.top=(1-u.y)*50+`%`,t.hidden=!!o&&!o.goal||!a&&(H||!!re)||Math.abs(u.z)>1||Math.abs(u.x)>.9||Math.abs(u.y)>.85,He=!1}j?.update(B,V,F,...I(),ie,r,o?s.speed:Math.hypot(se,U)*f,Be,a?.picked??!1,o?{spill:u,struckGoal:p,lean:s.lean,steering:s.steering,variant:o.handoff?.variant,brake:s.braking,hasGoal:!!o.handoff&&(!c||p)}:void 0,!!o?.onFoot,A.phase),j&&(j.group.visible=!o?.firstPerson);let m=je?.update(Be,o?[B,V]:void 0,o?[L.position.x,L.position.z]:void 0,r);if(o&&m&&!n){if(Math.hypot(B-Fe,V-K)>3){Fe=B,K=V;let e=25;for(let t of Ne)if(!(t.width<5))for(let{a:n,b:r}of t.segments)e=Math.min(e,Ti([B,V],n,r)-t.width/2);q=Math.max(0,(e-3)/22)}o.ambience(m.nearbyCars,m.nearbyPeople,q)}T.clear(),T.render(we,R),T.render(D,R),c&&l>=4&&!n?o?.finishStop():!n&&(!o||!Le.paused||se||U||P||s.speed||s.steering||u||o.brake||o.lookBack||Math.abs(s.lean)>.001)?st():Ve=0}function st(){!ze&&!Y&&(ze=requestAnimationFrame(ot))}function dt(){je&&=(D.remove(je.group),je.dispose(),void 0),Ae&&=(D.remove(Ae),Ae.geometry.dispose(),void 0)}function pt(e,t=!1){if(t||Le.edges!==e.edges||Le.closed!==e.closed){dt(),je=Ll(Ne,e.edges,e.closed,ie,W,!!o,Pe,o?h.footBlocked:void 0),D.add(je.group);let t=Ne.find(t=>t.road.id===e.closed);t&&(Ae=new M(Vl(Rl(t),ie),xe),D.add(Ae))}Le=e,st()}async function mt(e,t,r){clearTimeout(vt),vt=void 0;let i=++Re;ue=!0;let s=o?.position?[85.32+o.position.x/98625,27.71-o.position.z/110810]:r?.location??fc(e),c=t??s,[l,u,d]=await Promise.all([ft(c),z,ae]);if(Y||i!==Re)return;if(l.partial&&!l.features.some(e=>e.kind===`building`))throw Error(`District geometry unavailable`);let f=Bl(c,u),p=il(n,c);rs(l.features,p),l.features=Go(l.features,p,c,o?ct:[]);let m=d(c);l.features.push(...Do(l.details,l.features,p,c,o?ct:[]));let g=await be?.build(l.features,c,p,f.ground,m);if(Y||i!==Re){g?.forEach(e=>e.geometry.dispose());return}let v=g??ec(Vl(ol(l.features,c,p,m,o?ct:[]),f.ground),ve,!!a);if(ue=!1,re=r,ie=f.ground,Se.focus(c,ie,f.reference),t&&(B-=(c[0]-W[0])*98625,V-=(W[1]-c[1])*110810),W=c,_=[(W[0]-85.32)*98625,(27.71-W[1])*110810],ve.userData.origin.set(_[0],f.reference,_[1]),le=[(s[0]-W[0])*98625,(W[1]-s[1])*110810],Oe){E.remove(...Oe);for(let e of Oe)e.geometry.dispose()}return J=e,Ne=p,Pe=l.features,Fe=1/0,o?h=zo(l.features,Ne,W):a&&(N=l.features.filter(e=>e.kind===`building`&&e.ring.some(e=>Math.hypot(...e)<210)).map(e=>e.ring)),Oe=v,E.add(...Oe),G.shadow.needsUpdate=!0,pt(Le,!0),t||(Je(),!o&&a?.position&&(B=a.position.x,V=a.position.z,X=F=a.position.yaw)),Ge&&qe||nt(),He=!0,cancelAnimationFrame(ze),Ve=0,ot(performance.now()),Ve=0,l.partial?`partial`:`ready`}function ht(){let[e,t]=I();return new r(e,ie(e,t)+(a?2.36:0),t).project(R)}function Z(e,t){let n=([e,t])=>{let n=new r(e,ie(e,t)+.1,t).project(R);return Math.abs(n.z)>1?[NaN,NaN]:[(n.x+1)*Ge/2,(1-n.y)*qe/2]},a=24,o;for(let r of Ne)for(let i of r.segments){let s=Ti([e,t],n(i.a),n(i.b));s<a&&(a=s,o=r.road)}o&&i(o)}let gt=new Map,_t=0,vt,yt=[0,0];function bt(){let[e,t]=[...gt.values()];return Math.atan2(t[1]-e[1],t[0]-e[0])}function xt(e,t){let n=2*Math.min(1100,at())*Math.tan(te.fov*Math.PI/360)/qe;tt(-e*n,-t*n/Math.max(.35,Math.sin(We)))}function St(){let[e,t]=[...gt.values()];return Math.hypot(e[0]-t[0],e[1]-t[1])}function Ct(t){e.setPointerCapture(t.pointerId),gt.set(t.pointerId,[t.clientX,t.clientY]),_t=gt.size>1?10:0}function wt(e,t=0){if(!(c||o?.paused||!Number.isFinite(e))){if(o){if(o.firstPerson&&e!==1){if(e>1)return;ce=0}if(Ue*e<.05&&o.overview&&!u){gt.clear(),o.overview();return}Ue=Math.max(.05,Math.min(1.52,Ue*e)),o.cameraZoom?.(Ue),o.onFoot?X=x=Po(X+t):y=Po(y+t),C=.5,b=(o.onFoot?3.65:4.7)/Ue,He=!0,st()}else Ue=Math.min((re?.distance??112)/32,Math.max((re?.distance??112)/4700,Ue*e)),X+=t,He=!0,st()}}function Tt(e){let t=gt.get(e.pointerId);if(!t)return;let n=gt.size===2?bt():0,r=gt.size===2?St():0,i=e.clientX-t[0],a=e.clientY-t[1];gt.set(e.pointerId,[e.clientX,e.clientY]),_t+=Math.abs(i)+Math.abs(a),r>0&&o?wt(St()/r):r>0&&!H?(We=Math.max(.13,Math.min(1.48,We+a*.003)),wt(St()/r,bt()-n)):gt.size===1&&_t>=5&&(H?(ce=o?Math.min(.48,Math.max(-.5,ce+a*.003)):Math.min(.9,Math.max(-.9,ce+a*.004)),wt(1,-i*.006)):xt(i,a))}function Et(e){if(!gt.delete(e.pointerId)||(!gt.size&&Math.hypot(B,V)>(o?145:a?195:135)&&(He=!0,st()),gt.size||H||_t>=7||e.type!==`pointerup`))return;let t=e.offsetX,n=e.offsetY;if(vt&&Math.hypot(t-yt[0],n-yt[1])<38){clearTimeout(vt),vt=void 0;let e=Math.min(1.65,at()/32);xt((Ge/2-t)*(1-1/e),(qe/2-n)*(1-1/e)),wt(e)}else clearTimeout(vt),yt=[t,n],vt=setTimeout(()=>{vt=void 0,Z(t,n)},310)}function Dt(e){e.preventDefault(),wt(Math.exp(-e.deltaY*.001))}let Ot=new AbortController,kt={signal:Ot.signal};return e.addEventListener(`pointerdown`,Ct,kt),e.addEventListener(`pointermove`,Tt,kt),e.addEventListener(`pointerup`,Et,kt),e.addEventListener(`pointercancel`,Et,kt),e.addEventListener(`wheel`,Dt,{...kt,passive:!1}),document.addEventListener(`visibilitychange`,()=>{Ve=0,o&&document.hidden&&(se=U=P=0,Object.assign(s,Io(X)),He=!0),st()},kt),{focus:mt,recover:Ye,resize:nt,centerWalk(){Ue=1,b=3.65,ce=0,o?.cameraZoom?.(Ue),He=!0,st()},aim(){let[e,t]=I();o?(y=0,Ue=1,b=o.onFoot?3.65:4.7,o.onFoot&&(X=F),x=X,o.cameraZoom?.(Ue)):X=F=Math.atan2(B-e,V-t),ce=o?.onFoot?o.initialLook??0:0,He=!0,st()},refresh(){He=!0,st()},walk:$e,drive:et,traffic:pt,adjust:wt,reset:Je,dispose(){clearTimeout(vt),Y=!0,clearTimeout(fe),cancelAnimationFrame(ze),Ot.abort(),rt.disconnect(),dt(),Oe?.forEach(e=>e.geometry.dispose()),be?.stop(),c?.dispose(),ee?.dispose(),g?.dispose(),j?.dispose(),Se.dispose(),_e.dispose(),ve.map?.dispose(),ve.dispose(),xe.dispose(),Ce.dispose(),Te.geometry.dispose(),Te.material.dispose(),G.shadow.dispose(),T.dispose()}}}export{ou as createView};