import{$ as e,$t as t,A as n,An as r,B as i,Bn as a,C as o,D as s,Dn as c,E as l,En as u,F as d,Fn as f,G as p,Gn as m,Hn as h,I as g,In as _,J as v,K as y,Ln as b,M as x,Mn as S,N as C,Nn as w,O as T,On as E,P as D,Pn as O,Q as k,Qt as A,R as j,Rn as M,S as ee,Sn as te,T as ne,Tn as N,U as P,Un as F,V as I,Vn as re,W as L,Wn as R,X as ie,Xt as ae,Y as z,Yt as B,Z as V,Zt as oe,_ as H,_n as se,a as U,at as ce,b as le,bn as ue,c as de,cn as fe,ct as pe,d as W,dt as me,en as he,et as ge,f as _e,fn as ve,ft as ye,g as be,gn as xe,h as Se,hn as Ce,i as we,it as Te,j as Ee,jn as De,k as Oe,kn as G,l as ke,ln as Ae,lt as je,m as Me,mn as Ne,mt as Pe,nt as K,o as Fe,on as Ie,ot as Le,pn as q,q as J,r as Re,rt as Y,sn as X,st as ze,tn as Be,tt as Ve,u as He,un as Ue,ut as We,v as Ge,vn as Ke,vt as qe,w as Je,wn as Ye,x as Xe,y as Ze,yn as Qe,yt as $e,z as et,zn as tt}from"./detailData-CnhNz1ap.js";import{a as nt,c as rt,i as it,o as at,r as ot,s as st,t as ct}from"./index-B47uWaIf.js";import{r as lt,t as ut}from"./district-BgwUINAo.js";function dt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ft(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Q={common:{diffuse:{value:new be(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new E(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new be(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new be(0xffffff)},opacity:{value:1},center:{value:new E(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},pt={basic:{uniforms:h([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:h([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:h([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:h([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:h([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new be(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:h([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:h([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:h([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:h([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:h([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:h([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:h([Q.common,Q.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:h([Q.lights,Q.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};pt.physical={uniforms:h([pt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new E(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new E},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new E},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var mt={r:0,b:0,g:0},ht=new ie,gt=new z;gt.set(-1,0,0,0,1,0,0,0,1);function _t(e,t,n,r,i,o){let s=new be(0),c=i===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),r=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?n.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,o),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=m(n);i&&i.isCubeTexture?(u===void 0&&(u=new V(new He(1,1,1),new Ae({name:`BackgroundCubeMaterial`,uniforms:O(pt.backgroundCube.uniforms),vertexShader:pt.backgroundCube.vertexShader,fragmentShader:pt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ht.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(gt),u.material.toneMapped=H.getTransfer(i.colorSpace)!==X,(d!==i||f!==i.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(l===void 0&&(l=new V(new me(2,2),new Ae({name:`BackgroundMaterial`,uniforms:O(pt.background.uniforms),vertexShader:pt.background.vertexShader,fragmentShader:pt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=H.getTransfer(i.colorSpace)!==X,i.matrixAutoUpdate===!0&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,r){t.getRGB(mt,a(e)),n.buffers.color.setClear(mt.r,mt.g,mt.b,r,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function vt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function yt(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function bt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function xt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new We,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var St=class extends S{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new le(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new He(5,5,5),i=new Ae({name:`CubemapFromEquirect`,uniforms:O(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new V(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=L),new Ge(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ct=256,wt=3,Tt=20,Et=256,Dt=16,Ot=3,kt=new G,At=new be,jt=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ge(1,10,null),this._boxMesh=new V(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=kt}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(At));let h=new Ge(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ct,M(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ct:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Mt(e,!1,!1),n=Math.log2(e)-wt;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mt(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rt()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lt()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Pt(),this._integrationMaterial=Ft());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Dt);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ot)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Et*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=It());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Mt(e,t,n){return new St(e,{minFilter:p,generateMipmaps:t,type:et,colorSpace:J,depthBuffer:n})}function Nt(e,t,n){return new Ae({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Pt(){return Nt(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function zt(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new St(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new jt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new jt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Bt(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&m(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Vt(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ke:se)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ht(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ut(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:b(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Wt(e,t,n){let i=new WeakMap,a=new r;function s(r,s,c){let l=r.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=i.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=s.morphAttributes.position!==void 0,n=s.morphAttributes.normal!==void 0,r=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),r===!0&&(p=3);let m=s.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new o(g,m,h,d);_.type=C,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let i=c[t],o=l[t],s=u[t],d=m*h*4*t;for(let t=0;t<i.count;t++){let c=t*v;e===!0&&(a.fromBufferAttribute(i,t),g[d+c+0]=a.x,g[d+c+1]=a.y,g[d+c+2]=a.z,g[d+c+3]=0),n===!0&&(a.fromBufferAttribute(o,t),g[d+c+4]=a.x,g[d+c+5]=a.y,g[d+c+6]=a.z,g[d+c+7]=0),r===!0&&(a.fromBufferAttribute(s,t),g[d+c+8]=a.x,g[d+c+9]=a.y,g[d+c+10]=a.z,g[d+c+11]=s.itemSize===4?a.w:1)}}f={count:d,texture:_,size:new E(m,h)},i.set(s,f);function y(){_.dispose(),i.delete(s),s.removeEventListener(`dispose`,y)}s.addEventListener(`dispose`,y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,r.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=s.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}return{update:s}}function Gt(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Kt={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function qt(e,t,n,r,i,a){let o=new S(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,u=null,d=null,f=new _e;f.setAttribute(`position`,new x([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new x([0,2,0,0,2,0],2));let p=new oe({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new V(f,p),h=new pe(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,C=[],w=!1;this.setSize=function(e,t){o.setSize(e,t),c!==null&&c.setSize(e,t),u!==null&&u.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){C=e,w=C.length>0&&C[0].isRenderPass===!0;let t=o.width,n=o.height;C.length>0&&c===null&&(c=new S(t,n,{type:et,depthBuffer:!1,stencilBuffer:!1}),u=new S(t,n,{type:et,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&C.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&d===null&&(d=new s(t,n),a===!0&&(d.format=l,d.type=te)),o.dispose(),o.depthTexture=r?d:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<C.length;e++){let i=C[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(d)}},this.begin=function(e,t){if(v||e.toneMapping===0&&C.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e,t){e.toneMapping=y,v=!0;let n=o,r=c;for(let i=0;i<C.length;i++){let a=C[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===c?u:c))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},H.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=Kt[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(m,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),f.dispose(),p.dispose()}}var Jt=new Ne,Yt=new s(1,1),Xt=new Ze(1),Zt=new o,Qt=new ee,$t=new le,en=[],tn=[],nn=new Float32Array(16),rn=new Float32Array(9),an=new Float32Array(4);function on(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=en[i];if(a===void 0&&(a=new Float32Array(i),en[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function sn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function cn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ln(e,t){let n=tn[t];n===void 0&&(n=new Int32Array(t),tn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function un(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function dn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2fv(this.addr,t),cn(n,t)}}function fn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sn(n,t))return;e.uniform3fv(this.addr,t),cn(n,t)}}function pn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4fv(this.addr,t),cn(n,t)}}function mn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cn(n,t)}else{if(sn(n,r))return;an.set(r),e.uniformMatrix2fv(this.addr,!1,an),cn(n,r)}}function hn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cn(n,t)}else{if(sn(n,r))return;rn.set(r),e.uniformMatrix3fv(this.addr,!1,rn),cn(n,r)}}function gn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cn(n,t)}else{if(sn(n,r))return;nn.set(r),e.uniformMatrix4fv(this.addr,!1,nn),cn(n,r)}}function _n(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function vn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2iv(this.addr,t),cn(n,t)}}function yn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3iv(this.addr,t),cn(n,t)}}function bn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4iv(this.addr,t),cn(n,t)}}function xn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Sn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2uiv(this.addr,t),cn(n,t)}}function Cn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3uiv(this.addr,t),cn(n,t)}}function wn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4uiv(this.addr,t),cn(n,t)}}function Tn(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function En(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Tn(Yt):Jt,n.setTexture2D(t||a,i)}function Dn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Qt,i)}function On(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Tn(Xt):$t,n.setTextureCube(t||a,i)}function kn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Zt,i)}function An(e){switch(e){case 5126:return un;case 35664:return dn;case 35665:return fn;case 35666:return pn;case 35674:return mn;case 35675:return hn;case 35676:return gn;case 5124:case 35670:return _n;case 35667:case 35671:return vn;case 35668:case 35672:return yn;case 35669:case 35673:return bn;case 5125:return xn;case 36294:return Sn;case 36295:return Cn;case 36296:return wn;case 35678:case 36198:case 36298:case 36306:case 35682:return En;case 35679:case 36299:case 36307:return Dn;case 35680:case 36300:case 36308:case 36293:return On;case 36289:case 36303:case 36311:case 36292:return kn}}function jn(e,t){e.uniform1fv(this.addr,t)}function Mn(e,t){let n=on(t,this.size,2);e.uniform2fv(this.addr,n)}function Nn(e,t){let n=on(t,this.size,3);e.uniform3fv(this.addr,n)}function Pn(e,t){let n=on(t,this.size,4);e.uniform4fv(this.addr,n)}function Fn(e,t){let n=on(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function In(e,t){let n=on(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ln(e,t){let n=on(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Rn(e,t){e.uniform1iv(this.addr,t)}function zn(e,t){e.uniform2iv(this.addr,t)}function Bn(e,t){e.uniform3iv(this.addr,t)}function Vn(e,t){e.uniform4iv(this.addr,t)}function Hn(e,t){e.uniform1uiv(this.addr,t)}function Un(e,t){e.uniform2uiv(this.addr,t)}function Wn(e,t){e.uniform3uiv(this.addr,t)}function Gn(e,t){e.uniform4uiv(this.addr,t)}function Kn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Tn(Yt):Jt;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function qn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Qt,a[e])}function Jn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Tn(Xt):$t;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Yn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Zt,a[e])}function Xn(e){switch(e){case 5126:return jn;case 35664:return Mn;case 35665:return Nn;case 35666:return Pn;case 35674:return Fn;case 35675:return In;case 35676:return Ln;case 5124:case 35670:return Rn;case 35667:case 35671:return zn;case 35668:case 35672:return Bn;case 35669:case 35673:return Vn;case 5125:return Hn;case 36294:return Un;case 36295:return Wn;case 36296:return Gn;case 35678:case 36198:case 36298:case 36306:case 35682:return Kn;case 35679:case 36299:case 36307:return qn;case 35680:case 36300:case 36308:case 36293:return Jn;case 36289:case 36303:case 36311:case 36292:return Yn}}var Zn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=An(t.type)}},Qn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xn(t.type)}},$n=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},er=/(\w+)(\])?(\[|\.)?/g;function tr(e,t){e.seq.push(t),e.map[t.id]=t}function nr(e,t,n){let r=e.name,i=r.length;for(er.lastIndex=0;;){let a=er.exec(r),o=er.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){tr(n,l===void 0?new Zn(s,e,t):new Qn(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new $n(s),tr(n,e)),n=e}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);nr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ir(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ar=37297,or=0;function sr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var cr=new z;function lr(e){H._getMatrix(cr,H.workingColorSpace,e);let t=`mat3( ${cr.elements.map(e=>e.toFixed(4))} )`;switch(H.getTransfer(e)){case v:return[t,`LinearTransferOETF`];case X:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ur(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+sr(e.getShaderSource(t),r)}return i}function dr(e,t){let n=lr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var fr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function pr(e,t){let n=fr[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var mr=new G;function hr(){return H.getLuminanceCoefficients(mr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mr.x.toFixed(4)}, ${mr.y.toFixed(4)}, ${mr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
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
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(x),i.deleteShader(S),w=new rr(i,m),T=vr(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,ar)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=or++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var Ir=0,Lr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rr(e),t.set(e,n)),n}},Rr=class{constructor(e){this.id=Ir++,this.code=e,this.usedTimes=0}};function zr(e){return e===1030||e===37490||e===36285}function Br(e,t,n,r,i,a){let o=new P,s=new Lr,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=pt[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,N=!!b,P=N&&b.isPMREMTexture===!0,F=!!i.aoMap,I=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,z=!!i.metalnessMap,B=!!i.roughnessMap,V=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,U=i.dispersion>0,ce=i.retroreflectivity>0,le=i.iridescence>0,ue=i.sheen>0,de=i.transmission>0,fe=V&&!!i.anisotropyMap,pe=oe&&!!i.clearcoatMap,W=oe&&!!i.clearcoatNormalMap,me=oe&&!!i.clearcoatRoughnessMap,he=se&&!!i.diffuseRoughnessMap,ge=le&&!!i.iridescenceMap,_e=le&&!!i.iridescenceThicknessMap,ve=ue&&!!i.sheenColorMap,ye=ue&&!!i.sheenRoughnessMap,be=!!i.specularMap,xe=!!i.specularColorMap,Se=!!i.specularIntensityMap,Ce=de&&!!i.transmissionMap,we=de&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,De=i.alphaTest>0,Oe=!!i.alphaHash,G=!!i.extensions,ke=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ke=e.toneMapping);let Ae=P?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,je={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:H.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:P,envMapMaxLod:P?Ae.length-1:null,envMapSize:P?Ae[0].width:null,aoMap:F,lightMap:I,bumpMap:re,normalMap:L,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&zr(i.normalMap.format),metalnessMap:z,roughnessMap:B,anisotropy:V,anisotropyMap:fe,clearcoat:oe,clearcoatMap:pe,clearcoatNormalMap:W,clearcoatRoughnessMap:me,diffuseRoughness:se,diffuseRoughnessMap:he,dispersion:U,retroreflection:ce,iridescence:le,iridescenceMap:ge,iridescenceThicknessMap:_e,sheen:ue,sheenColorMap:ve,sheenRoughnessMap:ye,specularMap:be,specularColorMap:xe,specularIntensityMap:Se,transmission:de,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:De,alphaHash:Oe,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:F&&p(i.aoMap.channel),lightMapUv:I&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:z&&p(i.metalnessMap.channel),roughnessMapUv:B&&p(i.roughnessMap.channel),anisotropyMapUv:fe&&p(i.anisotropyMap.channel),clearcoatMapUv:pe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:W&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ye&&p(i.sheenRoughnessMap.channel),specularMapUv:be&&p(i.specularMap.channel),specularColorMapUv:xe&&p(i.specularColorMap.channel),specularIntensityMapUv:Se&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(L||V),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Ee),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&H.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&H.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:G&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(G&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=pt[t];n=Qe.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Fr(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Vr(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Hr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ur(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Wr(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Hr),r.length>1&&r.sort(t||Ur),i.length>1&&i.sort(t||Ur)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Gr(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Wr,e.set(t,[i])):n>=r.length?(i=new Wr,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Kr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new be};break;case`SpotLight`:n={position:new G,direction:new G,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new be,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new be,groundColor:new be};break;case`RectAreaLight`:n={color:new be,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function qr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new E};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new E,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Jr=0;function Yr(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Xr(e){let t=new Kr,n=qr(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new ie,o=new ie;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Yr);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Jr++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Zr(e){let t=new Xr(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Qr(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Zr(e),t.set(n,[a])):r>=i.length?(a=new Zr(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var $r=`void main() {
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
}`,ti=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],ni=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],ri=new ie,ii=new G,ai=new G;function oi(t,n,i){let a=new d,o=new E,c=new E,l=new r,u=new e,f=new ge,p={},m=i.maxTextureSize,h={0:1,1:0,2:2},g=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new E},radius:{value:4}},vertexShader:$r,fragmentShader:ei}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let v=new _e;v.setAttribute(`position`,new W(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new V(v,g),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(e,n,r){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||e.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let i=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=x!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let i=0,u=e.length;i<u;i++){let u=e[i],d=u.shadow;if(d===void 0){R(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;o.copy(d.mapSize);let h=d.getFrameExtents();o.multiply(h),c.copy(d.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(c.x=Math.floor(m/h.x),o.x=c.x*h.x,d.mapSize.x=c.x),o.y>m&&(c.y=Math.floor(m/h.y),o.y=c.y*h.y,d.mapSize.y=c.y));let g=t.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new S(o.x,o.y,{format:B,type:et,minFilter:L,magFilter:L,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new s(o.x,o.y,C),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=ne,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Te,d.map.depthTexture.magFilter=Te}else u.isPointLight?(d.map=new St(o.x),d.map.depthTexture=new Ze(o.x,Ye)):(d.map=new S(o.x,o.y),d.map.depthTexture=new s(o.x,o.y,Ye)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=ne,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=L,d.map.depthTexture.magFilter=L):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Te,d.map.depthTexture.magFilter=Te);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==o.x||d.map.height!==o.y)&&d.map.setSize(o.x,o.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,r);let v=d.camera.layers.mask&0xfffffffe?d.camera.layers:r.layers;for(let e=0;e<_;e++){let i=d.getCamera(e);if(u.isPointLight){let t=d.camera,n=d.matrix,r=u.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),ii.setFromMatrixPosition(u.matrixWorld),t.position.copy(ii),ai.copy(t.position),ai.add(ti[e]),t.up.copy(ni[e]),t.lookAt(ai),t.updateMatrixWorld(),n.makeTranslation(-ii.x,-ii.y,-ii.z),ri.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ri,t.coordinateSystem,t.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)t.setRenderTarget(d.map,e),t.clear();else{e===0&&(t.setRenderTarget(d.map),t.clear());let n=d.getViewport(e);l.set(c.x*n.x,c.y*n.y,c.x*n.z,c.y*n.w),f.viewport(l)}a=d.getFrustum(e),D(n,r,i,u,v,this.type)}d.isPointLightShadow!==!0&&this.type===3&&w(d,r),d.needsUpdate=!1}x=this.type,b.needsUpdate=!1,t.setRenderTarget(i,u,d)};function w(e,r){let i=n.update(y);g.defines.VSM_SAMPLES!==e.blurSamples&&(g.defines.VSM_SAMPLES=e.blurSamples,_.defines.VSM_SAMPLES=e.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),e.mapPass===null?e.mapPass=new S(o.x,o.y,{format:B,type:et}):(e.mapPass.width!==e.map.width||e.mapPass.height!==e.map.height)&&e.mapPass.setSize(e.map.width,e.map.height),g.uniforms.shadow_pass.value=e.map.depthTexture,g.uniforms.resolution.value.set(e.map.width,e.map.height),g.uniforms.radius.value=e.radius,t.setRenderTarget(e.mapPass),t.clear(),t.renderBufferDirect(r,null,i,g,y,null),_.uniforms.shadow_pass.value=e.mapPass.texture,_.uniforms.resolution.value.set(e.map.width,e.map.height),_.uniforms.radius.value=e.radius,t.setRenderTarget(e.map),t.clear(),t.renderBufferDirect(r,null,i,_,y,null)}function T(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?f:u,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=p[e];r===void 0&&(r={},p[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,O)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?h[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function D(e,r,i,o,s,c){if(e.visible===!1)return;if(e.layers.test(s)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&c===3)&&(!e.frustumCulled||e.intersectsFrustum(a))){e.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,e.matrixWorld);let a=n.update(e),s=e.material;if(Array.isArray(s)){let n=a.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=s[u.materialIndex];if(d&&d.visible){let n=T(e,d,o,c);e.onBeforeShadow(t,e,r,i,a,n,u),t.renderBufferDirect(i,null,a,n,e,u),e.onAfterShadow(t,e,r,i,a,n,u)}}}else if(s.visible){let n=T(e,s,o,c);e.onBeforeShadow(t,e,r,i,a,n,null),t.renderBufferDirect(i,null,a,n,e,null),e.onAfterShadow(t,e,r,i,a,n,null)}}let l=e.children;for(let e=0,t=l.length;e<t;e++)D(l[e],r,i,o,s,c)}function O(e){e.target.removeEventListener(`dispose`,O);for(let t in p){let n=p[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function si(e,t){function n(){let t=!1,n=new r,i=null,a=new r(0,0,0,0);return{setMask:function(n){i!==n&&!t&&(e.colorMask(n,n,n,n),i=n)},setLocked:function(e){t=e},setClear:function(t,r,i,o,s){s===!0&&(t*=o,r*=o,i*=o),n.set(t,r,i,o),a.equals(n)===!1&&(e.clearColor(t,r,i,o),a.copy(n))},reset:function(){t=!1,i=null,a.set(-1,0,0,0)}}}function i(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?B(e.DEPTH_TEST):V(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Be[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function a(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?B(e.STENCIL_TEST):V(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let o=new n,s=new i,c=new a,l={},u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,x=null,S=null,C=null,w=null,T=null,E=new be(0,0,0),D=0,O=!1,k=null,A=null,j=null,M=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),ne=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),ne=N>=1);let F=null,I={},re=e.getParameter(e.SCISSOR_BOX),L=e.getParameter(e.VIEWPORT),R=new r().fromArray(re),ie=new r().fromArray(L);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let z={};z[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),c.setClear(0),B(e.DEPTH_TEST),s.setFunc(3),de(!1),fe(1),B(e.CULL_FACE),le(0);function B(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function V(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function oe(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function H(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function se(t){return g!==t&&(e.useProgram(t),g=t,!0)}let U={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};U[103]=e.MIN,U[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)_===!0&&(V(e.BLEND),_=!1);else if(_===!1&&(B(e.BLEND),_=!0),t!==5){if(t!==v||u!==O){if((y!==100||C!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,C=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:b(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:b(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:b(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:b(`WebGLState: Invalid blending: `,t)}x=null,S=null,w=null,T=null,E.set(0,0,0),D=0,v=t,O=u}}else a||=n,o||=r,s||=i,(n!==y||a!==C)&&(e.blendEquationSeparate(U[n],U[a]),y=n,C=a),(r!==x||i!==S||o!==w||s!==T)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),x=r,S=i,w=o,T=s),(c.equals(E)===!1||l!==D)&&(e.blendColor(c.r,c.g,c.b,l),E.copy(c),D=l),v=t,O=!1}function ue(t,n){t.side===2?V(e.CULL_FACE):B(e.CULL_FACE);let r=t.side===1;n&&(r=!r),de(r),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),s.setFunc(t.depthFunc),s.setTest(t.depthTest),s.setMask(t.depthWrite),o.setMask(t.colorWrite);let i=t.stencilWrite;c.setTest(i),i&&(c.setMask(t.stencilWriteMask),c.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),c.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),W(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?B(e.SAMPLE_ALPHA_TO_COVERAGE):V(e.SAMPLE_ALPHA_TO_COVERAGE)}function de(t){k!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),k=t)}function fe(t){t===0?V(e.CULL_FACE):(B(e.CULL_FACE),t!==A&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),A=t}function pe(t){t!==j&&(ne&&e.lineWidth(t),j=t)}function W(t,n,r){t?(B(e.POLYGON_OFFSET_FILL),(M!==n||ee!==r)&&(M=n,ee=r,s.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):V(e.POLYGON_OFFSET_FILL)}function me(t){t?B(e.SCISSOR_TEST):V(e.SCISSOR_TEST)}function he(t){t===void 0&&(t=e.TEXTURE0+te-1),F!==t&&(e.activeTexture(t),F=t)}function ge(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+te-1:F);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||z[t]),i.type=t,i.texture=n)}function _e(){let t=I[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ve(){try{e.compressedTexImage2D(...arguments)}catch(e){b(`WebGLState:`,e)}}function ye(){try{e.compressedTexImage3D(...arguments)}catch(e){b(`WebGLState:`,e)}}function xe(){try{e.texSubImage2D(...arguments)}catch(e){b(`WebGLState:`,e)}}function Se(){try{e.texSubImage3D(...arguments)}catch(e){b(`WebGLState:`,e)}}function Ce(){try{e.compressedTexSubImage2D(...arguments)}catch(e){b(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage3D(...arguments)}catch(e){b(`WebGLState:`,e)}}function Te(){try{e.texStorage2D(...arguments)}catch(e){b(`WebGLState:`,e)}}function Ee(){try{e.texStorage3D(...arguments)}catch(e){b(`WebGLState:`,e)}}function De(){try{e.texImage2D(...arguments)}catch(e){b(`WebGLState:`,e)}}function Oe(){try{e.texImage3D(...arguments)}catch(e){b(`WebGLState:`,e)}}function G(t){return f[t]===void 0?e.getParameter(t):f[t]}function ke(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function Ae(t){R.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),R.copy(t))}function je(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Me(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ne(t,n,r){let i=u.get(n).get(t);l[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),l[i]=r)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},F=null,I={},p={},l={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,x=null,S=null,C=null,w=null,T=null,E=new be(0,0,0),D=0,O=!1,k=null,A=null,j=null,M=null,ee=null,R.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),c.reset()}return{buffers:{color:o,depth:s,stencil:c},enable:B,disable:V,bindFramebuffer:oe,drawBuffers:H,useProgram:se,setBlending:le,setMaterial:ue,setFlipSided:de,setCullFace:fe,setLineWidth:pe,setPolygonOffset:W,setScissorTest:me,activeTexture:he,bindTexture:ge,unbindTexture:_e,compressedTexImage2D:ve,compressedTexImage3D:ye,texImage2D:De,texImage3D:Oe,pixelStorei:ke,getParameter:G,updateUBOMapping:Me,uniformBlockBinding:Ne,texStorage2D:Te,texStorage3D:Ee,texSubImage2D:xe,texSubImage3D:Se,compressedTexSubImage2D:Ce,compressedTexSubImage3D:we,scissor:Ae,viewport:je,reset:Pe}}function ci(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new E,d=new WeakMap,f=new Set,m,h=new WeakMap,g=new Set,x=new FinalizationRegistry(e=>g.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):_(`canvas`)}function w(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=C(n,a));let o=t?C(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function D(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?v:H.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),x.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),x.unregister(t))}function te(e){N(e.target)}function ne(e){P(e.target)}function N(e){e.removeEventListener(`dispose`,te),ee(e),F(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function P(e){e.removeEventListener(`dispose`,ne),ee(e),re(e)}function F(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&I(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}function I(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],o.memory.textures--}function re(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&N(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ie=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function z(t,i){let a=r.get(t);if(t.isVideoTexture&&xe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function B(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let V={[he]:e.REPEAT,[Se]:e.CLAMP_TO_EDGE,[Y]:e.MIRRORED_REPEAT},oe={[Te]:e.NEAREST,[Le]:e.NEAREST_MIPMAP_NEAREST,[ce]:e.NEAREST_MIPMAP_LINEAR,[L]:e.LINEAR,[y]:e.LINEAR_MIPMAP_NEAREST,[p]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function U(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,V[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,V[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,V[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),M(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let s=ae(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let u=le(t,o),d=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let p=r.get(d);if(d.version!==p.__version||u===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=H.getPrimaries(H.workingColorSpace),r=o.colorSpace===``?null:H.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=w(o.image,!1,i.maxTextureSize);t=Ce(o,t);let r=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=k(o.internalFormat,r,m,o.normalized,o.colorSpace,o.isVideoTexture);U(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=p.__version===void 0||u===!0,b=d.dataReady,x=j(o,t);if(o.isDepthTexture)h=A(o.format===l,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height),b&&de(o,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,_[0].width,_[0].height,t.depth);for(let i=0,a=_.length;i<a;i++)if(g=_[i],o.format!==1023){if(r!==null){if(v){if(b){if(o.layerUpdates.size>0){let t=tt(g.width,g.height,o.format,o.type);for(let a of o.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],o.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data):r===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,t.width,t.height,t.depth),b){if(o.layerUpdates.size>0){let i=tt(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,m,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,m,t.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,h,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,m,t.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<x;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=we(_[0]);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,g):n.texImage2D(e.TEXTURE_2D,t,h,r,m,g);o.generateMipmaps=!1}else if(v){if(y){let r=we(t);n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,m,t);T(o)&&o.mipmapsAutoUpdate===!0&&D(c),p.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),u=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=H.getPrimaries(H.workingColorSpace),r=o.colorSpace===``?null:H.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=w(o.image[e],!0,i.maxCubemapSize):h[e]=m?o.image[e].image:o.image[e],h[e]=Ce(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=k(o.internalFormat,_,v,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,x=d.__version===void 0||c===!0,S=u.dataReady,C=j(o,g);U(e.TEXTURE_CUBE_MAP,o);let E;if(o.isDepthTexture){if(y=A(o.format===l,o.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,g.width,g.height);for(let t=0;t<6;t++){E=h[t].mipmaps;for(let r=0;r<E.length;r++){let i=E[r];o.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(E=o.mipmaps,b&&x){E.length>0&&C++;let t=we(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<E.length;r++){let i=E[r].image[t].image;b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<E.length;r++){let i=E[r];b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}T(o)&&o.mipmapsAutoUpdate===!0&&D(e.TEXTURE_CUBE_MAP),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function W(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=k(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=k(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?B(i.depthTexture,0):z(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(H.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):b(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=ie;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=z,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=B,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&W(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne),M(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),U(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)W(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else W(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?D(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),U(c,a),W(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),T(a)&&D(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),U(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)W(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else W(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?D(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=W,this.useMultisampledRTT=be,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?P(t):N(t))}g.clear(),f.clear()}}function li(e,t){function n(n,r=``){let i,a=H.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ui=`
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

}`,fi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ee(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ae({vertexShader:ui,fragmentShader:di,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pi=class extends n{constructor(e,t){super();let n=this,i=null,a=1,o=null,c=`local-floor`,u=1,d=null,f=null,p=null,m=null,h=null,g=null,_=typeof XRWebGLBinding<`u`,v=new fi,y={},b=t.getContextAttributes(),x=null,C=null,T=[],D=[],O=new E,k=null,A=null,j=new je;j.viewport=new r;let M=new je;M.viewport=new r;let ee=[j,M],N=new de,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=T[e];return t===void 0&&(t=new w,T[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=T[e];return t===void 0&&(t=new w,T[e]=t),t.getGripSpace()},this.getHand=function(e){let t=T[e];return t===void 0&&(t=new w,T[e]=t),t.getHandSpace()};function I(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=T[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){i.removeEventListener(`select`,I),i.removeEventListener(`selectstart`,I),i.removeEventListener(`selectend`,I),i.removeEventListener(`squeeze`,I),i.removeEventListener(`squeezestart`,I),i.removeEventListener(`squeezeend`,I),i.removeEventListener(`end`,re),i.removeEventListener(`inputsourceschange`,L);for(let e=0;e<T.length;e++){let t=D[e];t!==null&&(D[e]=null,T[e].disconnect(t))}P=null,F=null,v.reset();for(let e in y)delete y[e];if(e.setRenderTarget(x),h=null,m=null,p=null,i=null,C=null,V.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(i,t)),p},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(r){if(i=r,i!==null){if(x=e.getRenderTarget(),i.addEventListener(`select`,I),i.addEventListener(`selectstart`,I),i.addEventListener(`selectend`,I),i.addEventListener(`squeeze`,I),i.addEventListener(`squeezestart`,I),i.addEventListener(`squeezeend`,I),i.addEventListener(`end`,re),i.addEventListener(`inputsourceschange`,L),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,r=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?l:ne,r=b.stencil?te:Ye);let c={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:a};p=this.getBinding(),m=p.createProjectionLayer(c),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),C=new S(m.textureWidth,m.textureHeight,{format:qe,type:ue,depthTexture:new s(m.textureWidth,m.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),C=new S(h.framebufferWidth,h.framebufferHeight,{format:qe,type:ue,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(u),d=null,o=await i.requestReferenceSpace(c),V.setContext(i),V.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function L(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,T[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<T.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=T[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),N.near=M.near=j.near=t,N.far=M.far=j.far=n,(P!==N.near||F!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,M.layers.mask=N.layers.mask&-3;let r=e.parent,a=N.cameras;ie(N,r);for(let e=0;e<a.length;e++)ie(a[e],r);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,N,r)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Pe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(m!==null||h!==null)return u},this.setFoveation=function(e){u=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)},this.getCameraTexture=function(e){return y[e]};let z=null;function B(t,a){if(f=a.getViewerPose(d||o),g=a,f!==null){let t=f.views;h!==null&&(e.setRenderTargetFramebuffer(C,h.framebuffer),e.setRenderTarget(C));let a=!1;t.length!==N.cameras.length&&(N.cameras.length=0,a=!0);for(let n=0;n<t.length;n++){let i=t[n],o=null;if(h!==null)o=h.getViewport(i);else{let t=p.getViewSubImage(m,i);o=t.viewport,n===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let s=ee[n];s===void 0&&(s=new je,s.layers.enable(n),s.viewport=new r,ee[n]=s),s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(i.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(o.x,o.y,o.width,o.height),n===0&&(N.matrix.copy(s.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),a===!0&&N.cameras.push(s)}let o=i.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&_){p=n.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,i.renderState)}if(o&&o.includes(`camera-access`)&&_){e.state.unbindTexture(),p=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new Ee,y[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<T.length;e++){let t=D[e],n=T[e];t!==null&&n!==void 0&&n.update(t,a,d||o)}z&&z(t,a),a.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:a}),g=null}let V=new dt;V.setAnimationLoop(B),this.setAnimationLoop=function(e){z=e},this.dispose=function(){}}},mi=new ie,hi=new z;hi.set(-1,0,0,0,1,0,0,0,1);function gi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,a(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?o(e,t):t.isMeshLambertMaterial?(o(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(o(e,t),f(e,t)):t.isMeshPhongMaterial?(o(e,t),d(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(o(e,t),p(e,t),t.isMeshPhysicalMaterial&&m(e,t,i)):t.isMeshMatcapMaterial?(o(e,t),h(e,t)):t.isMeshDepthMaterial?o(e,t):t.isMeshDistanceMaterial?(o(e,t),g(e,t)):t.isMeshNormalMaterial?o(e,t):t.isLineBasicMaterial?(s(e,t),t.isLineDashedMaterial&&c(e,t)):t.isPointsMaterial?l(e,t,n,r):t.isSpriteMaterial?u(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function o(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(mi.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(hi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function s(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function c(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function l(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function d(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function f(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function p(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function m(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function h(e,t){t.matcap&&(e.matcap.value=t.matcap)}function g(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function _i(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var vi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function bi(){return yi===null&&(yi=new Je(vi,16,16,B,et),yi.name=`DFG_LUT`,yi.minFilter=L,yi.magFilter=L,yi.wrapS=Se,yi.wrapT=Se,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var xi=class{constructor(e={}){let{canvas:n=f(),context:i=null,depth:a=!0,stencil:o=!1,alpha:s=!1,antialias:l=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:h=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:y=!1,outputBufferType:x=ue}=e;this.isWebGLRenderer=!0;let C;if(i!==null){if(typeof WebGLRenderingContext<`u`&&i instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);C=i.getContextAttributes().alpha}else C=s;let w=x,T=new Set([$e,ae,t]),E=new Set([ue,Ye,c,te,N,u]),D=new Uint32Array(4),O=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[]},A=null,j=null,M=[],ee=[],ne=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,I=!1,L=null,z=null,B=null,V=null;this._outputColorSpace=Ie;let oe=0,se=0,U=null,ce=-1,le=null,de=new r,fe=new r,pe=null,W=new be(0),me=0,he=n.width,ge=n.height,_e=1,ve=null,ye=null,xe=new r(0,0,he,ge),Se=new r(0,0,he,ge),Ce=!1,we=new d,Te=new g,Ee=!1,Oe=!1,ke=new ie,Ae=new G,je=new r,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return U===null?_e:1}let K=i;function Fe(e,t){return n.getContext(e,t)}let Le,q,J,Re,Y,X,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Xe,Ze,Qe,tt,nt,rt,it;try{let e={alpha:!0,depth:a,stencil:o,antialias:l,premultipliedAlpha:m,preserveDrawingBuffer:h,powerPreference:_,failIfMajorPerformanceCaveat:v};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r187`),n.addEventListener(`webglcontextlost`,st,!1),n.addEventListener(`webglcontextrestored`,ct,!1),n.addEventListener(`webglcontextcreationerror`,lt,!1),K===null){let t=`webgl2`;if(K=Fe(t,e),K===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw n.removeEventListener(`webglcontextlost`,st,!1),n.removeEventListener(`webglcontextrestored`,ct,!1),n.removeEventListener(`webglcontextcreationerror`,lt,!1),b(`WebGLRenderer: `+e.message),e}function at(){Le=new Bt(K),Le.init(),nt=new li(K,Le),q=new bt(K,Le,e,nt),J=new si(K,Le),q.reversedDepthBuffer&&y&&J.buffers.depth.setReversed(!0),z=K.createFramebuffer(),B=K.createFramebuffer(),V=K.createFramebuffer(),Re=new Ut(K),Y=new Vr,X=new ci(K,Le,J,Y,q,nt,Re),ze=new zt(P),Be=new ft(K),rt=new vt(K,Be),Ve=new Vt(K,Be,Re,rt),He=new Gt(K,Ve,Be,rt,Re),Ze=new Wt(K,q,X),qe=new xt(Y),Ue=new Br(P,ze,Le,q,rt,qe),We=new gi(P,Y),Ge=new Gr,Ke=new Qr(Le),Xe=new _t(P,ze,J,He,C,m),Je=new oi(P,He,q),it=new _i(K,Re,q,J),Qe=new yt(K,Le,Re),tt=new Ht(K,Le,Re),Re.programs=Ue.programs,P.capabilities=q,P.extensions=Le,P.properties=Y,P.renderLists=Ge,P.shadowMap=Je,P.state=J,P.info=Re}w!==1009&&(ne=new qt(w,n.width,n.height,l,a,o));let ot=new pi(P,K);this.xr=ot,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,t,r=!0){ot.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=t,n.width=Math.floor(e*_e),n.height=Math.floor(t*_e),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),ne!==null&&ne.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,t,r){he=e,ge=t,_e=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(w===1009)b(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),J.viewport(de.copy(xe).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),J.scissor(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){J.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(U!==null){let t=U.texture.format;e=T.has(t)}if(e){let e=U.texture.type,t=E.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(D[0]=i,D[1]=a,D[2]=o,D[3]=r,K.clearBufferuiv(K.COLOR,0,D)):(O[0]=i,O[1]=a,O[2]=o,O[3]=r,K.clearBufferiv(K.COLOR,0,O))}else r|=K.COLOR_BUFFER_BIT}t&&(r|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&K.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,st,!1),n.removeEventListener(`webglcontextrestored`,ct,!1),n.removeEventListener(`webglcontextcreationerror`,lt,!1),Xe.dispose(),Ge.dispose(),Ke.dispose(),X.dispose(),Y.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),rt.dispose(),it.dispose(),Ue.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,gt),ot.removeEventListener(`sessionend`,St),Ct.stop()};function st(e){e.preventDefault(),re(`WebGLRenderer: Context Lost.`),I=!0}function ct(){re(`WebGLRenderer: Context Restored.`),I=!1;let e=Re.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;at(),Re.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function lt(e){b(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),Z(t)}function Z(e){Q(e),Y.remove(e)}function Q(e){let t=Y.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Pt(e,t,n,r,i);J.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Be.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(J.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(K.LINES)):g.setMode(K.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),J.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(K.LINES):i.isLineLoop?g.setMode(K.LINE_LOOP):g.setMode(K.LINE_STRIP)}else i.isPoints?g.setMode(K.POINTS):i.isSprite&&g.setMode(K.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=Y.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(K,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),Ee===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,At(e,t,r),e.side=0,e.needsUpdate=!0,At(e,t,r),e.side=2):At(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),j=Ke.get(n),j.init(t),ee.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),L!==null&&L.updateLights(j.state.lightsArray),Oe=this.localClippingEnabled,Ee=qe.init(this.clippingPlanes,Oe),Ee===!0&&qe.setGlobalState(this.clippingPlanes,t),L!==null&&Je.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),j=ee.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Y.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){Ct.stop()}function St(){Ct.start()}let Ct=new dt;Ct.setAnimationLoop(ht),typeof self<`u`&&Ct.setContext(self),this.setAnimationLoop=function(e){mt=e,ot.setAnimationLoop(e),e===null?Ct.stop():Ct.start()},ot.addEventListener(`sessionstart`,gt),ot.addEventListener(`sessionend`,St),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){b(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(I===!0)return;L!==null&&L.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=ne!==null&&(U===null||n)&&ne.begin(P,U);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,U),j=Ke.get(e,ee.length),j.init(t),j.state.textureUnits=X.getTextureUnits(),ee.push(j),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(ke,De,t.reversedDepth),Oe=this.localClippingEnabled,Ee=qe.init(this.clippingPlanes,Oe),A=Ge.get(e,M.length),A.init(),M.push(A),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,P.sortObjects)}wt(e,t,0,P.sortObjects),A.finish(),L!==null&&L.updateLights(j.state.lightsArray),P.sortObjects===!0&&A.sort(ve,ye),Ne=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ne&&Xe.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&qe.beginShadows();let i=j.state.shadowsArray;if(Je.render(i,e,t),Ee===!0&&qe.endShadows(),(r&&ne.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Et(n,r,e,i[t]);Ne&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(A,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),Ne&&Xe.render(e),Tt(A,e,t)}U!==null&&se===0&&(X.updateMultisampleRenderTarget(U),X.updateRenderTargetMipmap(U)),r&&ne.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),rt.resetDefaultState(),ce=-1,le=null,ee.pop(),ee.length>0?(j=ee[ee.length-1],X.setTextureUnits(j.state.textureUnits),Ee===!0&&qe.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,M.pop(),A=M.length>0?M[M.length-1]:null,L!==null&&L.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=He.update(e),a=e.material;a.visible&&A.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,je.z,s,t)}}else a.visible&&A.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ee===!0&&qe.setGlobalState(P.clippingPlanes,n),r&&J.viewport(de.copy(r)),i.length>0&&Dt(i,t,n),a.length>0&&Dt(a,t,n),o.length>0&&Dt(o,t,n),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new S(1,1,{generateMipmaps:!0,type:e?et:ue,minFilter:p,samples:Math.max(4,q.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:H.workingColorSpace})}let i=j.state.transmissionRenderTarget[r.id],a=r.viewport||de;i.setSize(a.z*P.transmissionResolutionScale,a.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(i),P.getClearColor(W),me=P.getClearAlpha(),me<1&&P.setClearColor(0xffffff,.5),P.clear(),Ne&&Xe.render(n);let u=P.toneMapping;P.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ee===!0&&qe.setGlobalState(P.clippingPlanes,r),Dt(e,n,r),X.updateMultisampleRenderTarget(i),X.updateRenderTargetMipmap(i),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ot(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(X.updateMultisampleRenderTarget(i),X.updateRenderTargetMipmap(i))}P.setRenderTarget(s,c,l),P.setClearColor(W,me),d!==void 0&&(r.viewport=d),P.toneMapping=u}function Dt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ot(o,t,n,s,l,c)}}function Ot(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function kt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function At(e,t,n){t.isScene!==!0&&(t=Me);let r=Y.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=Ue.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,P),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),Nt(e,s),r.needsLights=It(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=kt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function jt(e,t,n,r,i){let a=Y.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=At(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=rr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=Y.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Pt(e,t,n,r,i){t.isScene!==!0&&(t=Me),X.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=U===null?P.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:H.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Y.get(r),y=j.state.lights;if(Ee===!0&&(Oe===!0||e!==le)){let t=e===le&&r.id===ce;qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===kt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?jt(r,t,i,s,h):At(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(J.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ce&&(ce=r.id,w=!0),C||le!==e){J.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(K,`projectionMatrix`,e.projectionMatrix),E.setValue(K,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(K,Ae.setFromMatrixPosition(e.matrixWorld)),q.logarithmicDepthBuffer&&E.setValue(K,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(K,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(K,`sunShadowMap`,y.state.sunShadowMap,X),y.state.directionalShadowMap.length>0&&E.setValue(K,`directionalShadowMap`,y.state.directionalShadowMap,X),y.state.spotShadowMap.length>0&&E.setValue(K,`spotShadowMap`,y.state.spotShadowMap,X),y.state.pointShadowMap.length>0&&E.setValue(K,`pointShadowMap`,y.state.pointShadowMap,X)),i.isSkinnedMesh){E.setOptional(K,i,`bindMatrix`),E.setOptional(K,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(K,`boneTexture`,e.boneTexture,X))}i.isBatchedMesh&&(E.setOptional(K,i,`batchingTexture`),E.setValue(K,`batchingTexture`,i._matricesTexture,X),E.setOptional(K,i,`batchingIdTexture`),E.setValue(K,`batchingIdTexture`,i._indirectTexture,X),E.setOptional(K,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(K,`batchingColorTexture`,i._colorsTexture,X));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&Ze.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(K,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=bi()),w){if(E.setValue(K,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&Ft(D,T),a&&r.fog===!0&&We.refreshFogUniforms(D,a),We.refreshMaterialUniforms(D,r,_e,ge,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=k,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}rr.upload(K,Mt(v),D,X)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(rr.upload(K,Mt(v),D,X),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(K,`center`,i.center),E.setValue(K,`modelViewMatrix`,i.modelViewMatrix),E.setValue(K,`normalMatrix`,i.normalMatrix),E.setValue(K,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,S),it.bind(n,S)}}return S}function Ft(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function It(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(e,t,n){let r=Y.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Y.get(e.texture).__webglTexture=t,Y.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Y.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){U=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=Y.get(e);if(o.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(K.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,J.viewport(de),J.scissor(fe),J.setScissorTest(pe),ce=-1;return}if(o.__webglFramebuffer===void 0)X.setupRenderTarget(e);else if(o.__hasExternalTextures)X.rebindTextures(e,Y.get(e.texture).__webglTexture,Y.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Y.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);X.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Y.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&X.useMultisampledRTT(e)===!1?Y.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(_e).floor(),fe.copy(Se).multiplyScalar(_e).floor(),pe=Ce;if(n!==0&&(r=z),J.bindFramebuffer(K.FRAMEBUFFER,r)&&J.drawBuffers(e,r),J.viewport(de),J.scissor(fe),J.setScissorTest(pe),i){let r=Y.get(e.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Y.get(e.textures[t]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Y.get(e.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function Lt(e){let t=Y.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=q.textureFormatReadable(e.format),t.__typeReadable=q.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){b(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Y.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){J.bindFramebuffer(K.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+s);let u=Lt(o);if(u.__formatReadable===!1){b(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){b(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&K.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=U===null?null:Y.get(U).__webglFramebuffer;J.bindFramebuffer(K.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Y.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){J.bindFramebuffer(K.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+s);let d=Lt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,f),K.bufferData(K.PIXEL_PACK_BUFFER,a.byteLength,K.STREAM_READ),K.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let p=U===null?null:Y.get(U).__webglFramebuffer;J.bindFramebuffer(K.FRAMEBUFFER,p);let m=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await F(K,m,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,f),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,a),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(f),K.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;X.setTexture2D(e,0),K.copyTexSubImage2D(K.TEXTURE_2D,n,0,0,o,s,i,a),J.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(X.setTexture3D(t,0),v=K.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(X.setTexture2DArray(t,0),v=K.TEXTURE_2D_ARRAY):(X.setTexture2D(t,0),v=K.TEXTURE_2D),J.activeTexture(K.TEXTURE0),J.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,t.flipY),J.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),J.pixelStorei(K.UNPACK_ALIGNMENT,t.unpackAlignment);let y=J.getParameter(K.UNPACK_ROW_LENGTH),b=J.getParameter(K.UNPACK_IMAGE_HEIGHT),x=J.getParameter(K.UNPACK_SKIP_PIXELS),S=J.getParameter(K.UNPACK_SKIP_ROWS),C=J.getParameter(K.UNPACK_SKIP_IMAGES);J.pixelStorei(K.UNPACK_ROW_LENGTH,h.width),J.pixelStorei(K.UNPACK_IMAGE_HEIGHT,h.height),J.pixelStorei(K.UNPACK_SKIP_PIXELS,l),J.pixelStorei(K.UNPACK_SKIP_ROWS,u),J.pixelStorei(K.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Y.get(e),r=Y.get(t),h=Y.get(n.__renderTarget),g=Y.get(r.__renderTarget);J.bindFramebuffer(K.READ_FRAMEBUFFER,h.__webglFramebuffer),J.bindFramebuffer(K.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Y.get(e).__webglTexture,i,d+n),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Y.get(t).__webglTexture,a,m+n)),K.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,K.DEPTH_BUFFER_BIT,K.NEAREST);J.bindFramebuffer(K.READ_FRAMEBUFFER,null),J.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Y.has(e)){let n=Y.get(e),r=Y.get(t);J.bindFramebuffer(K.READ_FRAMEBUFFER,B),J.bindFramebuffer(K.DRAW_FRAMEBUFFER,V);for(let e=0;e<c;e++)w?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,n.__webglTexture,i),T?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,r.__webglTexture,a),i===0?T?K.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):K.copyTexSubImage2D(v,a,f,p,l,u,o,s):K.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,K.COLOR_BUFFER_BIT,K.NEAREST);J.bindFramebuffer(K.READ_FRAMEBUFFER,null),J.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?K.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?K.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):K.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):K.texSubImage2D(K.TEXTURE_2D,a,f,p,o,s,g,_,h);J.pixelStorei(K.UNPACK_ROW_LENGTH,y),J.pixelStorei(K.UNPACK_IMAGE_HEIGHT,b),J.pixelStorei(K.UNPACK_SKIP_PIXELS,x),J.pixelStorei(K.UNPACK_SKIP_ROWS,S),J.pixelStorei(K.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&K.generateMipmap(v),J.unbindTexture()},this.initRenderTarget=function(e){Y.get(e).__webglFramebuffer===void 0&&X.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?X.setTextureCube(e,0):e.isData3DTexture?X.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?X.setTexture2DArray(e,0):X.setTexture2D(e,0),J.unbindTexture()},this.resetState=function(){oe=0,se=0,U=null,J.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return De}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=H._getDrawingBufferColorSpace(e),t.unpackColorSpace=H._getUnpackColorSpace()}},Si=new WeakMap,Ci=new WeakMap;function wi(e,t,n=!1){let r=Ci.get(e);r||Ci.set(e,r=[]),r.push(e.positions.length/3-4,t,+n)}function Ti(e,t){let n=Si.get(e);n||Si.set(e,n=[]),n.push(t,2900,4500,t+1,5200,3600);for(let e=0;e<10;e++){let r=e*Math.PI/5;n.push(t+e+2,4096+2980*Math.cos(r),4096+2980*Math.sin(r))}}function Ei(e,t,n,r,i,a,o=!1){let s=Si.get(e);s||Si.set(e,s=[]);let c=e.positions.length/3-4,l=t%8*8192+256,u=(7-(t>>3))*8192+7936,d=l+32*(o?240-n:n),f=l+32*(o?240-i:i),p=u-32*a,m=u-32*r;s.push(c,d,p,c+1,f,p,c+2,f,m,c+3,d,m)}function Di(e,t,n,r){let i=Si.get(e);i||Si.set(e,i=[]);let a=e.positions.length/3-t,o=1/0,s=1/0,c=-1/0,l=-1/0,u=Math.cos(r),d=Math.sin(r),f=[];for(let n=a;n<a+t;n++){let t=e.positions[3*n],r=e.positions[3*n+2],i=t*u+r*d,a=r*u-t*d;f.push([i,a]),o=Math.min(i,o),c=Math.max(i,c),s=Math.min(a,s),l=Math.max(a,l)}f.forEach(([e,t],r)=>i.push(a+r,n%8*8192+256+(e-o)*7680/Math.max(c-o,.01),256+(t-s)*7680/Math.max(l-s,.01)))}function Oi(e,t){let n=Ci.get(e)??[],r=new Uint16Array(e.positions.length/3*2),i=8192;for(let e=0;e<n.length;e+=3){let t=n[e]*2,a=n[e+1],o=a%8*i+256,s=(7-(a>>3))*i+256,c=n[e+2]?o+7680:o,l=n[e+2]?o:o+7680;r.set([c,s,l,s,l,s+7680,c,s+7680],t)}let a=Si.get(e)??[];for(let e=0;e<a.length;e+=3)r[a[e]*2]=a[e+1],r[a[e]*2+1]=a[e+2];return t.setAttribute(`uv`,new W(r,2,!0)),t}var ki={brick:40,stone:41,block:42},Ai=[`#b86349`,`#f1d8ae`,`#9ecbc5`,`#e4a991`,`#80a0ae`,`#f6eddd`],ji=[`#99312b`,`#196351`,`#244d81`,`#925225`,`#a52736`,`#285285`,`#356861`,`#823a34`],Mi=[`चिया घर`,`औषधि पसल`,`पुस्तक पसल`,`बेकरी`,`मःमः घर`,`कपडा पसल`,`किराना`,`खाजा घर`],Ni=[`TEA HOUSE`,`PHARMACY`,`BOOKS`,`BAKERY`,`MOMO`,`TEXTILES`,`GROCERY`,`SNACKS`];function Pi(){let e=document.createElement(`canvas`);e.width=e.height=2048;let t=e.getContext(`2d`),n=(e,n,r,i,a)=>{t.fillStyle=a,t.fillRect(e,n,r,i)};n(0,0,2048,2048,`white`);function r(e){t.setTransform(1,0,0,1,e%8*256+8,Math.floor(e/8)*256+8)}let i=Fe(5827),a=`#1d181654`,o=`#292c30`,s=`#f3e2ca`,c=(e,n,r,i,a)=>{let o=t.createLinearGradient(0,n,0,n+i);o.addColorStop(0,a),o.addColorStop(1,`transparent`),t.fillStyle=o,t.fillRect(e,n,r,i)};function l(e,r,a,o,s,l,u){let d=s===4,f=(s+u+l)%4,p=d?`#81aec3`:`#8d9faa`,m=t.createLinearGradient(0,r,0,r+o);m.addColorStop(0,`#28363b`),m.addColorStop(.33,p),m.addColorStop(.62,d?`#4a788a`:`#485863`),m.addColorStop(1,`#18242c`),t.fillStyle=m,t.fillRect(e,r,a,o);let h=r+o*(d?.55:.48);for(let t=0;t<a;){let s=Math.min(a-t,17+i()*41),c=h-26*i();if(n(e+t,c,s,r+o-c,`#141e2a65`),n(e+t,c,s,2,`#c5ceca66`),s>20){n(e+t+4,c-8,9,8,`#20242dad`),n(e+t+3,c-9,11,2,`#37414aaa`);for(let r=4;r<s-5;r+=12)n(e+t+r,c+10,6,8,`#c6b79937`)}t+=s}if((l===1||l===3)&&!d){let t=[`#9b664d`,`#b6926a`,`#b8a699`,`#cb9854`][f],i=a*(f===2?1:.29+f*.12),s=u%2==0?e:e+a-i;n(s,r+31,i,o-31,t);for(let e=1;e<i-4;e+=7)n(s+e,r+31,2,o-31,`#452e2761`),n(s+e+3,r+31,2,o-31,`#feeaca58`);c(s,r+31,i,o*.67,`#21161c94`)}else if(d&&f===1||l===0&&f===0){let t=r+o*(.4+i()*.47);for(let i=r+30;i<t;i+=6)n(e,i,a,4,`#aebaba92`),n(e,i+4,a,2,`#0f233677`)}if(!d&&(l===2||l===0)){for(let t=e+12;t<e+a-3;t+=15)n(t,r+30,2,o-30,`#191a1ce0`);for(let t=r+59;t<r+o;t+=28)n(e,t,a,2,`#191a1ce0`)}d&&(n(e,r,a,o,[`#86b6c429`,`#41687525`,`#2039533f`,`#89a7c02a`][f]),(l===2||l===4)&&(n(e,r+o*.72,a,o*.28,`#263f54a8`),n(e,r+o*.72,a,3,`#bfdaeb73`))),n(e,r,4,o,`#07131e87`),n(e+a-2,r,2,o,`#ccdeeb75`),n(e,r+o-3,a,3,`#091c2bb0`),c(e,r+32,a,23,`#10202e9c`)}function u(e,t,r,i,o){n(e-1,t+3,r+3,i+2,a),n(e,t,r,i,o),n(e,t,2,i,`#f2be8174`);for(let a=5;a<i-5;a+=7)n(e+4,t+a,r-8,3,`#26170ed6`),n(e+4,t+a+3,r-8,1,`#ffc38399`);n(e,t+i/2,r,6,o);for(let a of[12,i-12])n(e+3,t+a,r-6,3,`#272323`)}function d(e){let t=e?`#50281d35`:`#6753402d`;for(let e=0;e<3;e++){let r=i()*233,a=e?0:218,o=(e?40:20)*i()+8;for(let s=0;s<14;s++){let s=i()*o,c=i()*22-11;n(r+c,a,1+i()*5,(e?1:-1)*s,`#674e360c`),n(r+c,a+(e?1:-1)*s,1+i()*3,2,t)}}}for(let e=0;e<6;e++)for(let p=0;p<8;p++){if(e===5&&p<6)continue;r(e*8+p),t.save(),t.beginPath(),t.rect(-8,-8,256,256),t.clip();let m=e===0,h=e===4,g=e===5,_=p===7,v=m?`#3d221c`:p===3?`#52403b`:o,y=m?`#704031`:h?`#a6b7b7`:s;if(n(-8,-8,256,256,Ai[e]),m){let e=[`#904833`,`#aa543e`,`#9c4e36`,`#ba6044`,`#b5644b`,`#c37853`];n(-8,-8,256,256,`#cc906e`);for(let t=-1;t<31;t++){for(let r=-1;r<11;r++){let a=r*24+t%2*12;n(a,t*8,23,7,e[Math.floor(i()*e.length)]),i()<.36&&n(a+1,t*8+6,20*i(),1,`#ffcd992d`)}n(-8,t*8,256,1,`#47211f47`)}}if(h||d(m),c(-8,0,256,54,`#30201c66`),n(-8,219,256,29,g?s:m?v:`#49352427`),n(-8,218,256,4,`#fff6d977`),n(-8,222,256,2,`#32150552`),p===6&&!g){t.restore();continue}let b=_?106:h?229:p===2?96:p===5?182:146,x=120-b/2,S=h?10:g?26:43,C=_?232-S:h?212:138;if(n(x-10,S+13,b+23,C+3,a),n(x-9,S-7,b+18,C+15,`#482e224a`),n(x-8,S-6,b+16,C+12,y),t.save(),g&&(t.beginPath(),t.roundRect(x,S,b,C,[b*.45,b*.45,0,0]),t.clip()),n(x,S,b,C,v),m||_)for(let e=0;e<b;e+=3)n(x+e,S+i()*25,1,C-30,i()<.5?`#f4be7742`:`#1c0a0c77`);let w=_?2:m?3:p===5?4:2;for(let r=0;r<w;r++){let a=x+5+r*(b-6)/w,o=(b-6)/w-4;if(m&&!_){t.save(),t.beginPath();let e=p%2?o*.48:2;t.roundRect(a,S+6,o,C-11,[e,e,0,0]),t.strokeStyle=`#a36c48`,t.lineWidth=3,t.stroke(),t.clip(),n(a,S+6,o,C-11,`#1b1513`),(p===1||p===4)&&r%2==0&&c(a,S+41,o,110,`#e09844bf`),t.strokeStyle=p===2?`#96684b`:`#875739`,t.lineWidth=2,t.beginPath();for(let e=-60;e<C+60;e+=11)for(let n of[-1,1])t.moveTo(a,S+e),t.lineTo(a+o,S+e+n*o);t.stroke(),n(a,S+7,3,C-12,`#210f0da8`),n(a+o-3,S+7,3,C-12,`#210f0da8`),t.restore()}else if(_&&!h){n(a,S+6,o,C-11,`#684032`),n(a+1,S+7,o-2,24,`#221a18`);for(let e=0;e<3;e++)n(a+3+e*(o-4)/3,S+9,(o-8)/3,20,`#495050`);for(let e of[S+42,S+110]){n(a+4,e,o-8,60,`#c17e46`),n(a+6,e+2,o-12,56,`#332017`),n(a+9,e+6,o-18,50,`#78432b`);for(let t=0;t<o-20;t+=5)n(a+10+t,e+7,1,46,i()<.5?`#c9926659`:`#46251b77`);c(a+9,e+6,o-18,15,`#24110f88`)}let e=r===0?a+o-8:a+8;f(e,S+97,4,5,`#cf9951`),f(e,S+99,2,3,`#5e3319`),n(e-1,S+98,2,14,`#f4c678`)}else l(a,S+6,o,C-11,e,p,r)}if(n(x,S+33,b,5,v),(p===2||g||m)&&n(x,S+C*.72,b,4,v),n(x,S+33,b,1,`#ffdcb15c`),c(x,S,b,28,`#15110ee0`),t.restore(),n(x-14,S-9,b+28,8,y),n(x-11,S+C+3,b+22,8,y),n(x-11,S+C+3,b+22,2,`#fff3bc6c`),n(x-11,S+C+10,b+22,2,`#271f1e9d`),c(x-11,S+C+12,b+22,25,`#331e1464`),(p===2||p===4)&&!h){let t=p===2?44:26,n=[`#5e3325`,`#405c51`,`#513937`,`#436359`][e];u(x-10-t,S,t,C,n),u(x+b+10,S,t,C,n)}if(m){for(let e of[S-9,S+C+2]){n(x-11,e,b+22,9,`#42251b`),n(x-11,e,b+22,1,`#bd825d`);for(let t=x-8;t<x+b+9;t+=8)n(t,e+2,4,5,`#925537`)}for(let e of[x-8,x+b]){n(e,S,8,C,`#502d20`),n(e+1,S,1,C,`#bc7a4d`);for(let t of[S,S+C-12])n(e-2,t,12,10,`#854b2e`)}}t.restore()}function f(e,n,r,i,a){t.fillStyle=a,t.beginPath(),t.ellipse(e,n,r,i,0,0,Math.PI*2),t.fill()}function p(e,t){n(e,89,73,126,`#773d27`);for(let t=0;t<73;t+=6)n(e+t,89,1,126,`#28130d6b`);if(c(e,88,73,38,`#ffe1a763`),n(e,151,73,3,`#d59a5a`),n(e,154,73,5,`#311911`),c(e,159,73,27,`#2c160e99`),n(e+34,82,2,24,o),f(e+35,107,9,5,`#ffc476`),f(e+35,109,7,2,`#fff5c0`),e>120&&t!==3){n(e+5,115,62,34,`#c4985c`),n(e+7,117,58,30,`#1b3231`);for(let t=0;t<4;t++)n(e+11,121+t*6,17+i()*17,2,`#eee6d4c5`),n(e+50,121+t*6,9,2,`#efd17bbf`)}else if(t===4){for(let t=0;t<4;t++)n(e+9,145-t*7,38,6,`#a09c96`),n(e+15,145-t*7,5,6,`#e3dacc`);f(e+28,122,19,4,`#c6c2ba`),n(e+25,115,6,4,o),n(e+51,133,9,18,`#bb3425`)}else if(t===3)for(let t of[132,151]){n(e,t-2,73,2,`#eed894`);for(let r=0;r<4;r++){let i=e+10+r*17;f(i,t-6,7,5,`#de8c3c`),n(i-3,t-10,6,2,`#ffc17f`)}}else if(t===7)for(let t=0;t<3;t++){let r=e+12+24*t;f(r,141,10,8,`#b0a398`),n(r-10,135,20,7,`#e5d8bd`),f(r,135,10,3,[`#a4411b`,`#bb8629`,`#5c6e34`][t])}else{n(e+9,128,30,23,`#252521`),n(e+9,128,30,6,`#c99962`);for(let t=0;t<3;t++)n(e+43+t*9,142,7,9,`#ffebbf`),n(e+43+t*9,141,7,2,`#d3924e`)}}function m(e,t){let r=t===1?[`#ebe9db`,`#c1d2e4`,`#acd6ce`,`#cde1eb`,`#d3c7a7`]:[`#cc9748`,`#af3b26`,`#78544c`,`#3a7a71`,`#eed7a6`],a=t===2?6:t===1?11:14;for(let o=115;o<=215;o+=25){n(e,o,73,4,`#997350`),n(e,o,73,1,`#ebce8c`),c(e,o+4,73,9,`#25150f94`);for(let s=e+1;s+a<e+73;s+=a){let e=t===1?14:10+i()*11,c=r[Math.floor(i()*r.length)];t===6&&o<165?(n(s+1,o-e,a-4,e,c),n(s+3,o-e-4,a-8,5,c),n(s+3,o-e-5,a-8,2,`#e2dfcb`)):n(s,o-e,a-1,e,c);let l=t===1?`#327c98`:`#ebdfbbab`;n(s+1,o-e+3,a-3,t===2?1:4,l),n(s+a-3,o-e,2,e,`#1e130d42`)}}}for(let e=0;e<8;e++){if(r(48+e),n(-8,-8,256,256,`#977f67`),n(8,62,224,168,`#211d1b`),e===5){for(let e=0;e<19;e++){let t=13+e*11.3;n(t,119,10,93+i()*13,[`#ab3f38`,`#b9a375`,`#326c72`,`#912b41`,`#3e6184`][e%5]),n(t+1,123,3,87,`#ffefd333`),n(t+7,122,3,88,`#1510124d`);let r=193+e%4*4;n(t,r,10,3,`#f4c987`),n(t,r+6,10,1,`#e8c386`);for(let e=0;e<3;e++)n(t+e*3,r+8,1,4+i()*9,`#e6d3ad8f`)}for(let e=0;e<10;e++)n(10,65+e*7,220,6,`#637b88`),n(10,65+e*7,220,2,`#a9bcc2`),n(10,70+e*7,220,1,`#343f49`),n(10,67+e*7,220,2,`#81959f`);for(let e of[12,217])n(e,63,11,77,`#1c191970`);n(10,134,220,6,`#303b43`),n(106,131,26,4,`#d3d0bc`),n(109,132,20,2,`#342922`),c(10,140,220,25,`#191210cc`)}else{let r=e===1||e===2;n(12,72,216,23,r?`#bbced0`:`#dba25f`),n(90,95,61,128,r?`#49585d`:`#493128`),n(103,110,34,76,r?`#232f3a`:`#221818`),c(90,95,61,93,r?`#d8eceb95`:`#ffbb6d78`),n(103,101,35,3,`#fffade`);for(let e=0;e<4;e++)n(90,185+e*e*3,61,1+e*.34,`#edd6b444`);for(let e=0;e<3;e++)n(22+e*75,80,43,6,`#fff8e3`);for(let t of[14,153])e===0||e===3||e===4||e===7?p(t,e):m(t,e);e===1&&(n(110,123,18,52,`#3fba6e`),n(93,140,52,18,`#3fba6e`));let i=t.createLinearGradient(0,75,0,222);i.addColorStop(0,`#bde1ff45`),i.addColorStop(.5,`#83b0c22b`),i.addColorStop(1,`#161b2708`),t.fillStyle=i,t.fillRect(11,68,218,158);for(let e of[28,153])t.fillStyle=`#c0e5ff17`,t.beginPath(),t.moveTo(e,207),t.lineTo(e+38,89),t.lineTo(e+57,89),t.lineTo(e+19,207),t.fill();for(let e of[13,156])n(e,178,70,2,`#d0b089`),n(e+1,179,70,4,`#1e151477`);for(let e of[10,87,150,226])n(e,64,4,165,`#ccc9b9`);for(let e of[14,91,154,222])n(e,65,3,163,`#17182070`);n(140,139,4,35,`#efc477`),n(140,139,1,35,`#f9eccc`),n(11,218,218,7,`#564637`)}c(8,62,224,55,`#0f0804b5`);for(let e of[8,229])n(e,62,4,169,`#251c1a99`);n(-8,230,256,18,`#ae9c84`),n(-8,230,256,3,s)}r(56),t.clearRect(0,0,240,240);for(let e=0;e<88;e++){let e=i()**.59*97,n=i()*Math.PI*2,r=120+e*Math.cos(n),a=120+e*Math.sin(n);for(let e=0;e<21;e++){let e=i()*25,n=i()*Math.PI*2,o=Math.floor(135+i()*120);t.fillStyle=`rgb(`+[o,o,o].join(`,`)+`)`,t.beginPath(),t.ellipse(r+Math.cos(n)*e,a+Math.sin(n)*e,3+i()*5,1.5+i()*2.8,n,0,Math.PI*2),t.fill()}}for(let e=57;e<64;e++)if(r(e),n(-8,-8,256,256,[`#bcb2a4`,`#afa59b`,`#99533a`,`#365f80`,`#374956`,`#f8ebe0`,`#a44e39`][e-57]),e<59){for(let e=0;e<600;e++)n(i()*240,i()*240,i()*20,i()*14,i()>.5?`#4c443610`:`#fff8e314`);for(let e=38;e<240;e+=60)n(0,e,240,1,`#4436264a`);for(let e=0;e<4;e++)c(0,0,240,18,`#3e332784`),t.translate(240,0),t.rotate(Math.PI/2)}else if(e===63){let e=t.createLinearGradient(0,0,240,0),r=[`#655f59`,`#585758`,`#4e4d4f`,`#5b5959`,`#4e4d4f`,`#585758`,`#655f59`];for(let[t,n]of[0,.15,.29,.5,.71,.85,1].entries())e.addColorStop(n,r[t]);t.fillStyle=e,t.fillRect(-8,-8,256,256);for(let e=0;e<3900;e++)n(i()*240,i()*240,1+i()*2,1+i()*2,i()<.5?`#211b163b`:`#fff0d321`)}else if(e===59)for(let e=0;e<240;e+=15)for(let t=0;t<240;t+=9)n(t,e,8,14,i()>.5?`#68302c48`:`#f98d612d`),n(t,e,2,15,`#61221488`),n(t+3,e,2,14,`#ffa78069`),n(t,e,9,2,`#43271f90`);else if(e===60)for(let e=0;e<240;e+=5)n(e,0,2,240,`#84b2cd`),n(e+2,0,2,240,`#254763`);else if(e===61)for(let e=0;e<240;e+=12){let t=e%60?`#547797`:`#bacad0`;n(e,0,1,240,t),n(0,e,240,1,t)}else for(let e=0;e<240;e+=24)n(e,0,12,240,`#a9412f`);for(let e of Object.values(ki)){r(e);let a=e===ki.brick,o=e===ki.block,s=a?[`#b2755b`,`#ad7056`,`#b67f65`,`#be8568`,`#a76e58`]:o?[`#aa9483`,`#bca28e`,`#b29781`,`#957f72`,`#b49683`]:[`#97938b`,`#8b8985`,`#9f9a93`,`#909089`,`#a7a196`],c=a?24:o?30:48,l=a?12:o?20:30;n(-8,-8,256,256,a?`#6f4c3c`:`#67655f`),t.save(),t.beginPath(),t.rect(-8,-8,256,256),t.clip();for(let e=-1;e<=240/l;e++){let r=l*e;for(let a=-1;a<=240/c;a++){let u=a*c+(e%2?c/2:0),d=s[Math.floor(i()*s.length)];t.beginPath(),t.roundRect(u+.5,r+.5,c-1,l-1,o?3:1),t.fillStyle=d,t.fill(),n(u+2,r+1,c-4,1,`#fff4dc56`),n(u+1,r+2,1,l-4,`#fff4dc36`),n(u+2,r+l-2,c-4,1,`#402d263c`);for(let e=0;e<7;e++)n(u+1+i()*(c-4),r+1+i()*(l-3),i()*2.1,1,i()<.5?`#1b191533`:`#fff9df36`)}}t.restore()}function h(e){let i=e?[`मःम`,`फलफूल`,`चिया घर`]:[`MOMO`,`FRUIT`,`CHIYA`];for(let e=0;e<3;e++)r(43+e),n(-8,-8,256,256,[`#992e26`,`#11554a`,`#265173`][e]),n(1,10,238,218,`#f6d7a2`),n(4,18,232,202,[`#992e26`,`#11554a`,`#265173`][e]),t.textAlign=`center`,t.save(),t.scale(1,3),t.font=`bold 48px "Noto Sans Devanagari Variable", sans-serif`,t.fillStyle=`#fff3d8`,t.fillText(i[e],120,57,206),t.restore();for(let i=0;i<8;i++){r(48+i),n(-8,-8,256,70,ji[i]);let a=i===1||i===2,o=[`#f8bf65`,`#3cba7c`,`#9ddbe6`,`#ffe5ab`,`#ffb03a`,`#d3ad6b`,`#f0b545`,`#f7d59e`][i];a&&n(4,3,232,54,`#f9edd4`),n(0,0,240,2,o),n(0,56,240,4,o);for(let e of[8,226])n(e,12,5,35,o),n(e,6,5,3,o);c(0,0,240,10,`#240f0e5c`),t.textAlign=`center`,t.fillStyle=a?ji[i]:`#fff5de`,e?(t.font=`bold 32px "Noto Sans Devanagari Variable", sans-serif`,t.fillText(Mi[i],120,36,199),t.fillStyle=a?ji[i]:o,t.font=`bold 13px sans-serif`,t.fillText(Ni[i],120,51,177)):(t.font=`bold 30px sans-serif`,t.fillText(Ni[i],120,40,200))}}h(!1);let g=new Me(e);return g.colorSpace=Ie,g.anisotropy=4,document.fonts&&document.fonts.load(`bold 32px "Noto Sans Devanagari Variable"`,`नेपाली`).then(e=>{e.length&&(h(!0),g.needsUpdate=!0)}).catch(()=>{}),g}function Fi(e,t,n){let r=n[0]-t[0],i=n[1]-t[1],a=r*r+i*i,o=a===0?0:Math.max(0,Math.min(1,((e[0]-t[0])*r+(e[1]-t[1])*i)/a));return Math.hypot(e[0]-t[0]-o*r,e[1]-t[1]-o*i)}var Ii=[[`#263e31`,`#415b36`,`#657b39`,`#93a555`],[`#253c36`,`#33513f`,`#496a49`,`#819554`],[`#42462a`,`#59602f`,`#758444`,`#a0a954`],[`#343c32`,`#555444`,`#9776a5`,`#c299ce`]];function Li(e,t,n,r,i,a,o,s){let c=e.positions.length/3,l=s()*6.28;t*t+r*r<26244&&Ti(e,c),e.vertex([t,n-a,r],o[0]),e.vertex([t,n+a,r],o[3]);for(let u=0;u<10;u++){let d=l+u*Math.PI/5,f=i*(.62+s()*.5),p=u%2?1:-1;e.vertex([t+Math.cos(d)*f,n+a*(p*.4+(s()-.5)*.45),r+Math.sin(d)*f],o[s()<.3?2+p:p>0?2:1]);let m=c+2+(u+1)%10,h=c+2+(u+2)%10,g=c+2+u;u%2?e.indices.push(c+1,h,g,g,h,m):e.indices.push(c,g,h,g,m,h)}}function Ri(e,t,n,r,i){let a=Ii[i()>.5?0:2];if(Li(e,t,r*.35,n,r*.7,r*.56,a,i),!(t*t+n*n>7744))for(let o=0;o<3;o++){let s=o*2.095+t+n,c=t+r*.36*Math.cos(s),l=n+r*.36*Math.sin(s);Li(e,c,r*.49,l,r*.44,r*.44,a,i)}}function zi(e,t,n,r,i,a,o,s){let c=(e,c)=>[t+(i-t)*c+Math.cos(e*2*Math.PI/3)*s*(1-.58*c),n+(a-n)*c,r+(o-r)*c+Math.sin(e*2*Math.PI/3)*s*(1-.58*c)];for(let t=0;t<3;t++)e.quad(c(t,0),c(t,1),c(t+1,1),c(t+1,0),`#5c4c3f`)}function Bi([e,t],n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function Vi(e,t,n,r){let i=new Map,a=e=>Math.floor(e/20);function o(e,t,n){let r=330,o=-330,s=330,c=-330;for(let[t,n]of e)r=Math.min(t,r),o=Math.max(t,o),s=Math.min(n,s),c=Math.max(n,c);let l=i=>{if(i[0]<r-t||i[0]>o+t||i[1]<s-t||i[1]>c+t)return!1;if(n&&Bi(i,e))return!0;for(let n=1;n<e.length;n++)if(Fi(i,e[n-1],e[n])<t)return!0;return!1};for(let e=a(Math.max(-330,r-t));e<=a(Math.min(330,o+t));e++)for(let n=a(Math.max(-330,s-t));n<=a(Math.min(330,c+t));n++){let t=e*100+n,r=i.get(t);r?r.push(l):i.set(t,[l])}}for(let{kind:e,ring:n}of t)e!==`garden`&&o(n,e===`river`?6:e===`local`?2.1:e===`lane`?.85:1.65,e===`building`||e===`water`);for(let e of n)for(let{a:t,b:n}of e.segments)o([t,n],e.width/2+.14,!1);let[s,c]=U([85.3168186,27.7075063],r),l=(e,t)=>Math.hypot(e-s,t-c)<9||i.get(a(e)*100+a(t))?.some(n=>n([e,t])),u=[];function d(t,n,i,a=!1){let o=Math.hypot(t,n);if(o>320||u.length>=465||l(t,n)||u.some(([e,r])=>(t-e)**2+(n-r)**2<14))return;u.push([t,n]);let s=Math.round(r[0]*98625+t)*673+Math.round(r[1]*110810-n),c=Fe(s),d=Ii[a?3:Math.floor(c()*3)],f=(a?.345:.22+c()*.16)*i,p=c()*Math.PI*2,m=o<85?19:o<160?10:5,h=c()<.5?`#685748`:`#53483e`;e.drum(t,-.32,n,i*.034,i*.013,i*.66+.32,h,o<95?7:4);let g=o<145;Li(e,t,i*.71,n,f*(g?.57:.83),i*.26,d,c);for(let r=0;r<m;r++){let a=p+r*2.4,s=f*(.46+c()*.5),l=t+Math.cos(a)*s,u=n+Math.sin(a)*s,m=i*(.81+c()*.17-.31*s/f);r<(o<85?7:4)&&o<160&&zi(e,t,i*(.27+c()*.15),n,l,m,u,i*.017);let h=f*(.34+c()*.31)*(r>=10?.65:1),_=h*(g?.8:1);if(Li(e,l,m,u,_,_*(.74+c()*.43),d,c),g)for(let t=0;t<(o<62?4:2);t++){let n=a+t*1.57,r=Math.cos(n)*h,i=Math.sin(n)*h,o=l+r*.71,s=u+i*.71,f=m+(c()-.5)*h;e.quad([o-i*.91,f,s+r*.91],[o,f+h*.97,s],[o+i*.91,f,s-r*.91],[o+r*.18,f-h*.84,s+i*.18],d[c()<.46?2:3]),wi(e,56)}}return!0}function f(t){let n=r[0]*98625%12,i=-r[1]*110810%12,a=t.map(e=>e[0]),o=t.map(e=>e[1]),s=Math.max(-320,Math.min(...a)),c=Math.min(320,Math.max(...a)),u=Math.max(-320,Math.min(...o)),f=Math.min(320,Math.max(...o));for(let a=Math.floor((s+n)/12);a<=(c+n)/12;a++)for(let o=Math.floor((u+i)/12);o<=(f+i)/12;o++){let s=a*12-n,c=o*12-i,u=Fe(Math.round(r[0]*98625+s)*2947+Math.round(r[1]*110810-c)*37),f=s+u()*12,p=c+u()*12;if(Bi([f,p],t)){if(u()<.59)d(f,p,5+u()*8,u()<.08);else if(Math.hypot(f,p)<145&&!l(f,p))for(let t=0;t<4;t++)Ri(e,f+u()*2,p+u(),.55+u()*.8,u)}}}return{tree:d,garden:f,occupied:l,reserve:o}}function Hi(e,t){let n=e.positions.length/3;for(let r=0;r<=100;r++)for(let i=0;i<=100;i++){let a=n+r*101+i,o=r*10-500,s=i*10-500;e.vertex([o,-.1,s],t(o,s).color),r>0&&i>0&&Math.hypot(o,s)<455&&e.indices.push(a-102,a-101,a,a,a-1,a-102)}}function Ui(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n]}function Wi(e,t,n){let r=Ue.triangulateShape(t.map(e=>new E(...e)),[]),i=n?[`#4a7972`,`#547e72`,`#517d79`,`#457374`]:[`#929b56`,`#839455`,`#9c9d63`,`#929956`],a=Fe(15);function o([t,r]){let o=e.positions.length/3;return e.vertex([t,n?.016:-.036,r],i[Math.floor(a()*4)]),o}function s(t,n,r,i,a,c){if(Math.min(t[0],n[0],r[0])>475||Math.max(t[0],n[0],r[0])<-475||Math.min(t[1],n[1],r[1])>475||Math.max(t[1],n[1],r[1])<-475)return;let l=(t[0]-n[0])**2+(t[1]-n[1])**2,u=(n[0]-r[0])**2+(n[1]-r[1])**2,d=(r[0]-t[0])**2+(r[1]-t[1])**2;if(Math.max(l,u,d)<225){e.indices.push(c,a,i);return}if(u>l&&u>=d){s(n,r,t,a,c,i);return}if(d>l){s(r,t,n,c,i,a);return}let f=Ui(t,n,.5),p=o(f);s(t,f,r,i,p,c),s(f,n,r,p,a,c)}let c=t.map(o);for(let[e,n,i]of r)s(t[e],t[n],t[i],c[e],c[n],c[i])}function Gi(e,t,n,r){let i=t[0]-e[0],a=t[1]-e[1],o=Math.hypot(i,a);if(o<.01)return;let s=Math.ceil(o/n),c=Math.atan2(a,i),l=e;for(let n=1;n<=s;n++){let i=Ui(e,t,n/s);Math.abs(l[0])<500&&Math.abs(l[1])<500&&r(l,i,o/s,c),l=i}}function Ki(e,t,n,r,i,a,o=0){let s=Math.hypot(n[0]-t[0],n[1]-t[1]);if(s<.02)return;let c=Math.max(1,Math.round(s/2.55)),l=Math.max(1,Math.round(r/2.5));for(let s=0;s<c;s++){let u=Ui(t,n,s/c),d=Ui(t,n,(s+1)/c);for(let t=0;t<l;t++)e.strip(u,d,r/l,i,`white`,o+(t+.5)*r/l-r/2),wi(e,a)}}function qi(e,t,n){let r=Fe(99);for(let{kind:i,ring:a}of t){if(i===`building`)continue;let t=i===`water`;if(!((t||i===`garden`)&&(Wi(e,a,t),!t))){for(let o=1;o<a.length;o++)Gi(a[o-1],a[o],t?4:10,(a,o,s,c)=>{let[l,u]=Ui(a,o,.5),d=Math.hypot(l,u)<265;if(t){let t=l-n[0],r=u-n[1];if(Math.abs(t)<76&&Math.abs(r)<12)return;e.strip(a,o,2.5,.119,`#c6ac8c`),d&&(e.box(l,.23,u,s+.03,.48,1.05,`#996248`,c),e.box(l,.51,u,s+.04,.15,1.1,`#d5be9d`,c))}else if(i===`river`){if(e.strip(a,o,17,-.042,`#928672`),e.strip(a,o,12,.015,`#70867b`),d)for(let t=0;t<3;t++){let t=r()*.66;e.strip(Ui(a,o,t),Ui(a,o,t+.1+r()*.22),.08,.046,r()<.5?`#92a294`:`#62776f`,r()*11-5.5)}}else{let t=i===`lane`,r=t?2:4.5;e.strip(a,o,r+.42,-.014,`#b09e85`);let c=l-n[0],f=u-n[1],p=Math.hypot((c+610)*.95,f-250)<525||Math.hypot(c-1e3,f-3840)<520,m=p&&(t||Math.sin((c+f)*.005)>.1);if((t||p)&&d?Ki(e,a,o,r,t?.026:.018,m?ki.brick:p?ki.stone:ki.block):e.strip(a,o,r,.014,m?`#b37d65`:t?`#b09f87`:`#847e74`),Math.hypot(l,u)<165&&s>1)for(let t of[-1,1]){let n=t*(r/2-.14);e.strip(a,o,.23,.032,p?`#89786b`:`#726a60`,n),e.strip(a,o,.032,.039,`#494441`,n)}}});if(t&&Math.hypot(...n)<400&&Bi([n[0]+19,n[1]],a))for(let t=0;t<525;t++){let t=n[0]+(r()-.5)*151,i=n[1]+(r()-.5)*116;Math.abs(i-n[1])<11&&t<n[0]+12||e.strip([t,i],[t+.5+r()*3,i-.15],.04+r()*.12,.049,r()<.4?`#8faea3`:`#3d6867`)}}}}function Ji(e,[t,n]){if(Math.hypot(t,n)>470)return;let r=.028,i=(e,i,a)=>[t+e-a*r,i,n-.98+e*r+a];for(let t=0;t<16;t++){let n=-79+t*4.5;e.box(...i(n+2.25,1.21,0),4.51,.36,3.74,`#ae7858`,r),e.box(...i(n+2.25,1.43,0),4.51,.13,3.88,`#d8c3a4`,r),e.box(...i(n,.45,0),.86,1.32,3.65,`#965436`,r);for(let t of[-1,1]){e.box(...i(n,1.89,t*1.74),.38,.93,.38,`#ece0c7`,r),e.box(...i(n+2.25,2.23,t*1.74),4.5,.14,.17,`#734031`,r),e.box(...i(n+2.25,1.75,t*1.74),4.5,.51,.22,`#a15d3f`,r);for(let r=0;r<6;r++){let a=e=>i(n+2.25-1.85*Math.cos(e*Math.PI/6),.24+.79*Math.sin(e*Math.PI/6),t*1.82),o=e=>i(n+2.25-1.85*Math.cos(e*Math.PI/6),1.11,t*1.82);e.quad(a(r),a(r+1),o(r+1),o(r),`#99583b`)}}}e.box(t+2,.6,n-.1,17.8,1.7,18.55,`#b07654`,r),e.box(t+2,1.43,n-.1,18.2,.15,18.8,`#d8c3a4`,r);for(let t=0;t<5;t++)e.box(...i(-79.45-t*.52,.59-t*.14,0),.57,1.24-t*.28,3.7,`#c9b697`,r)}var Yi=JSON.parse(`[[85.3508487,27.7100262,"shrine",10,"w111956443"],[85.3102176,27.7066737,"buddhist",10,"w111984917"],[85.3062815,27.704451,"shrine",10,"w111984927"],[85.3458765,27.7158751,"buddhist",10,"w112144558"],[85.3153279,27.707803,"shrine",10,"w112448570"],[85.3526768,27.7091062,"shrine",10,"w112664373"],[85.2907377,27.7151597,"buddhist",10,"w115376616"],[85.3094271,27.7060033,"shrine",10,"w136526480"],[85.3495844,27.6834597,"shrine",10,"w163347486"],[85.30722,27.7046466,"shrine",10,"w169429518"],[85.3064918,27.7044129,"shrine",10,"w185882281"],[85.344646,27.6994076,"shrine",10,"w192307565"],[85.3379123,27.7231739,"shrine",10,"w198726418"],[85.3083851,27.7051247,"shrine",10,"w199296908"],[85.3124894,27.7155654,"buddhist",10,"w201527639"],[85.3029638,27.7065216,"stupa",10,"w202983112"],[85.3592639,27.7232779,"buddhist",10,"w207562614"],[85.3622358,27.7260499,"buddhist",10,"w207562675"],[85.3428745,27.7251602,"shrine",10,"w208172021"],[85.3405881,27.7066928,"shrine",10,"w209492493"],[85.3584149,27.7216982,"buddhist",10,"w209530164"],[85.3408539,27.6803779,"shrine",10,"w222756533"],[85.2839186,27.7163148,"stupa",10,"w244356909"],[85.3495516,27.713038,"shrine",10,"w255634474"],[85.2904118,27.715647,"buddhist",10,"w257736697"],[85.3382893,27.711301,"buddhist",10,"w303137352"],[85.3421302,27.7148357,"shrine",10,"w309869905"],[85.3127941,27.71028,"shrine",10,"w325147614"],[85.2912704,27.6977897,"buddhist",10,"w501305151"],[85.3439822,27.7103268,"shrine",10,"w503538554"],[85.3620682,27.7227112,"buddhist",10,"w517153255"],[85.3097557,27.7095404,"shrine",10,"w732171321"],[85.3049229,27.7004762,"shrine",10,"w903765128"],[85.3285502,27.7156185,"shrine",10,"w1214977134"],[85.3062745,27.7039584,"shrine",10,"w1414593331"],[85.3614004,27.7222105,"buddhist",10,"w1418542893"],[85.3074257,27.7049812,"shrine",9.6,"w169429525"],[85.3611155,27.7214821,"buddhist",9.6,"w209530023"],[85.3100046,27.7091266,"shrine",9.4,"w209325746"],[85.3094685,27.7038181,"shrine",9.4,"w305746842"],[85.3024828,27.7064044,"buddhist",9.2,"w201786155"],[85.3129393,27.7021827,"buddhist",9.2,"w344321939"],[85.3098114,27.7068936,"shrine",9.2,"w1027358114"],[85.3125903,27.7119304,"shrine",9.1,"w232610446"],[85.3478786,27.6941112,"shrine",9.1,"w249688074"],[85.3128687,27.7155243,"shrine",9.1,"w304751336"],[85.2824738,27.6991303,"shrine",9.0,"w520753216"],[85.3579314,27.7252759,"statue",9.0,"w1093143119"],[85.3073069,27.7047896,"shrine",8.9,"w169429514"],[85.3179535,27.7051491,"buddhist",8.9,"w200890638"],[85.34298,27.725099,"shrine",8.9,"w1033952710"],[85.341543,27.6817046,"shrine",8.8,"w188322226"],[85.3119379,27.7020435,"shrine",8.6,"w136525992"],[85.335492,27.7168516,"shrine",8.4,"w199010451"],[85.2885452,27.7164406,"buddhist",8.4,"w906534476"],[85.3065038,27.7066259,"buddhist",8.3,"w211850393"],[85.3122865,27.7057969,"buddhist",8.3,"w302529197"],[85.353299,27.7112131,"shrine",8.2,"w112664308"],[85.3286331,27.6846963,"shrine",8.2,"w305101483"],[85.3119223,27.6934058,"shrine",8.2,"w341776926"],[85.3221191,27.7185477,"shrine",8.2,"w908905241"],[85.3009784,27.7225866,"shrine",7.8,"w226693205"],[85.3188006,27.7136811,"shrine",7.8,"w497352009"],[85.2877187,27.7159405,"buddhist",7.6,"w256276407"],[85.2860519,27.7151261,"shrine",7.6,"w649805186"],[85.3452853,27.6999343,"shrine",7.5,"w206254272"],[85.3116744,27.7151593,"shrine",7.5,"w304689735"],[85.3024554,27.7058755,"buddhist",7.5,"w501336263"],[85.362491,27.7218984,"buddhist",7.3,"w209312611"],[85.2907072,27.688946,"shrine",7.2,"w206074168"],[85.3192092,27.7078096,"shrine",7.1,"w495365591"],[85.2914382,27.6892738,"shrine",7.1,"w500910136"],[85.2861865,27.71507,"shrine",7.0,"w904330696"],[85.3234256,27.7079708,"shrine",6.9,"w238430768"],[85.2861214,27.7150964,"shrine",6.8,"w904330695"],[85.3057089,27.7040972,"shrine",6.7,"w196809462"],[85.319085,27.7077717,"shrine",6.7,"w351223347"],[85.305779,27.6938374,"shrine",6.6,"w185943145"],[85.3204222,27.7036364,"buddhist",6.6,"w221035578"],[85.3124676,27.7149047,"shrine",6.6,"w304690533"],[85.3076285,27.705328,"shrine",6.6,"w907048006"],[85.2905984,27.6890409,"shrine",6.5,"w206074216"],[85.2841926,27.7160587,"statue",6.4,"w619948099"],[85.3018096,27.700269,"shrine",6.3,"w221602061"],[85.2904846,27.7147584,"buddhist",6.3,"w255752871"],[85.3191664,27.7138981,"shrine",6.3,"w909138359"],[85.2964118,27.6800378,"shrine",6.2,"w649430191"],[85.3100854,27.7066346,"shrine",6.0,"w501427078"],[85.2905803,27.7149855,"buddhist",5.7,"w115376623"],[85.3055938,27.7038342,"shrine",5.7,"w196809346"],[85.2904335,27.7147011,"buddhist",5.7,"w257590741"],[85.343114,27.6844525,"shrine",5.7,"w501368631"],[85.3471007,27.7113137,"shrine",5.7,"w503537129"],[85.3445868,27.7166973,"shrine",5.7,"w1342473495"],[85.2902097,27.7150452,"shrine",5.6,"w257581957"],[85.3491062,27.7246837,"shrine",5.5,"w245747100"],[85.3446258,27.7117385,"shrine",5.5,"w329423411"],[85.3123954,27.7152314,"shrine",5.1,"w304684945"],[85.304382,27.7000482,"shrine",5.1,"w389514649"],[85.3001096,27.7044523,"shrine",5.1,"w643342993"],[85.3425881,27.7205067,"shrine",5.1,"w1381641615"],[85.3058771,27.7134415,"shrine",5.0,"w1416502084"],[85.3514642,27.7105296,"shrine",4.9,"w112664329"],[85.3070925,27.7047246,"shrine",4.9,"w196261745"],[85.3085049,27.7044144,"shrine",4.9,"w199296907"],[85.3353729,27.6898399,"shrine",4.9,"w206839622"],[85.3446863,27.7165972,"shrine",4.8,"w647623900"],[85.342864,27.7110496,"shrine",4.7,"w329427022"],[85.3454612,27.6971933,"shrine",4.7,"w1180114495"],[85.3081825,27.7056399,"shrine",4.6,"w519923662"],[85.2884904,27.7141376,"buddhist",4.6,"w1180014424"],[85.284175,27.7159722,"statue",4.4,"w619948098"],[85.284199,27.7161402,"statue",4.4,"w619948100"],[85.3073256,27.6988227,"shrine",4.3,"w112449570"],[85.3094178,27.7037439,"shrine",4.3,"w305746843"],[85.2905126,27.689085,"shrine",4.1,"w206073093"],[85.3086742,27.7056937,"shrine",4.1,"w519934305"],[85.3283405,27.68969,"shrine",3.9,"w184109155"],[85.2896132,27.7157882,"stupa",3.9,"w619948053"],[85.2844056,27.7158571,"stupa",3.9,"w619948085"],[85.2895246,27.7157229,"stupa",3.9,"w619948087"],[85.2896118,27.7156197,"stupa",3.9,"w619948088"],[85.288948,27.7160471,"stupa",3.9,"w619948089"],[85.3097992,27.7062324,"shrine",3.9,"w1352865374"],[85.3023727,27.7007597,"shrine",3.8,"w547407675"],[85.308026,27.7052637,"shrine",3.7,"w519923651"],[85.308078,27.7052951,"shrine",3.5,"w519923654"],[85.2842451,27.6889367,"shrine",3.4,"w369491078"],[85.3128447,27.7020827,"shrine",3.4,"w1252760259"],[85.3036267,27.6986836,"shrine",3.1,"w501323352"],[85.3042053,27.6988189,"shrine",3.1,"w904022015"],[85.30771,27.7052806,"shrine",3.1,"w907048005"],[85.2901715,27.7147511,"buddhist",3.0,"w257747924"],[85.3127518,27.7162368,"shrine",3.0,"w304750886"],[85.3025191,27.7057347,"shrine",2.8,"w501335467"],[85.2901703,27.7152356,"buddhist",2.8,"w1179997380"],[85.2932006,27.7141853,"statue",2.8,"w1180013332"],[85.329002,27.7048778,"shrine",2.5,"w500914007"],[85.2892175,27.7158423,"buddhist",2.4,"n279376643"],[85.3046155,27.6999229,"buddhist",2.4,"n564137121"],[85.3157522,27.7120545,"shrine",2.4,"n724369852"],[85.3146751,27.7071698,"shrine",2.4,"n764925206"],[85.310888,27.7104283,"buddhist",2.4,"n947910112"],[85.307694,27.705133,"buddhist",2.4,"n947955738"],[85.3072942,27.7077724,"buddhist",2.4,"n949307727"],[85.3078378,27.7053263,"shrine",2.4,"n992595493"],[85.3310708,27.7195904,"shrine",2.4,"n1144695418"],[85.3046342,27.7004708,"shrine",2.4,"n1496676801"],[85.3074345,27.7016677,"shrine",2.4,"n1496687882"],[85.3060612,27.7030165,"shrine",2.4,"n1496687887"],[85.3046825,27.7014444,"buddhist",2.4,"n1496687922"],[85.3041965,27.7024928,"shrine",2.4,"n1496690034"],[85.3096834,27.710551,"shrine",2.4,"n1497162604"],[85.3026094,27.7138935,"shrine",2.4,"n1497167623"],[85.2850611,27.694177,"shrine",2.4,"n1497177774"],[85.3074066,27.6992022,"buddhist",2.4,"n1498844458"],[85.3026904,27.7071542,"shrine",2.4,"n1518024116"],[85.3275196,27.6933054,"shrine",2.4,"n1832898441"],[85.3196187,27.7138635,"shrine",2.4,"n1836232862"],[85.3268259,27.7137139,"shrine",2.4,"n1837870771"],[85.330954,27.7248346,"shrine",2.4,"n1886640827"],[85.3241641,27.6869896,"shrine",2.4,"n1892835042"],[85.3181079,27.6911498,"shrine",2.4,"n1894356841"],[85.3276152,27.7217795,"shrine",2.4,"n1898492938"],[85.3304429,27.7170783,"shrine",2.4,"n1898593312"],[85.3408328,27.7061326,"shrine",2.4,"n1905248817"],[85.3252225,27.7055683,"shrine",2.4,"n1905390351"],[85.3020351,27.6922328,"shrine",2.4,"n1906500181"],[85.3025813,27.6920213,"shrine",2.4,"n1906502973"],[85.3051386,27.6943699,"shrine",2.4,"n1906506573"],[85.3039838,27.6982219,"shrine",2.4,"n1906507517"],[85.3354908,27.7217658,"shrine",2.4,"n1907893659"],[85.3252919,27.703302,"shrine",2.4,"n1910625700"],[85.3377928,27.735373,"shrine",2.4,"n1918582152"],[85.3449446,27.716288,"buddhist",2.4,"n1920127740"],[85.34132,27.6741059,"shrine",2.4,"n1927587723"],[85.3343784,27.6821284,"shrine",2.4,"n1933467831"],[85.3342428,27.6836422,"shrine",2.4,"n1936281019"],[85.3009584,27.7149682,"shrine",2.4,"n1940065064"],[85.3238513,27.6909723,"shrine",2.4,"n1945544795"],[85.3242237,27.6892631,"shrine",2.4,"n1945608796"],[85.3284008,27.6897149,"shrine",2.4,"n1945608811"],[85.3370706,27.7199725,"shrine",2.4,"n1947211137"],[85.3448571,27.702577,"shrine",2.4,"n1950488470"],[85.342465,27.7341189,"shrine",2.4,"n1950630081"],[85.3423814,27.7341508,"shrine",2.4,"n1950630085"],[85.3104679,27.7189146,"shrine",2.4,"n1956163053"],[85.3330497,27.7245002,"shrine",2.4,"n1962218763"],[85.3363155,27.7178247,"shrine",2.4,"n1962290905"],[85.3327242,27.7138827,"shrine",2.4,"n1962367506"],[85.3348676,27.7184757,"shrine",2.4,"n1962367533"],[85.3337231,27.7162149,"shrine",2.4,"n1962367554"],[85.3350335,27.7155314,"shrine",2.4,"n1962367571"],[85.3357173,27.7162054,"shrine",2.4,"n1962367577"],[85.3365802,27.7158611,"shrine",2.4,"n1962367578"],[85.3329603,27.7173258,"shrine",2.4,"n1962367579"],[85.3347742,27.7182431,"shrine",2.4,"n1962367594"],[85.3159465,27.719705,"shrine",2.4,"n1963998984"],[85.2997078,27.6865636,"shrine",2.4,"n1964888719"],[85.3154333,27.7204963,"shrine",2.4,"n1967824840"],[85.315751,27.7233995,"shrine",2.4,"n1967824852"],[85.3121179,27.7185934,"shrine",2.4,"n1977485230"],[85.3100344,27.7183927,"shrine",2.4,"n1977485273"],[85.3123405,27.7324186,"shrine",2.4,"n1982425176"],[85.3118491,27.7293773,"shrine",2.4,"n1982425189"],[85.3182922,27.72665,"shrine",2.4,"n1983912862"],[85.3174737,27.725922,"shrine",2.4,"n1983912863"],[85.3482155,27.6806123,"shrine",2.4,"n1989508720"],[85.3461021,27.6826884,"shrine",2.4,"n1989508797"],[85.3446994,27.6860841,"shrine",2.4,"n1989508835"],[85.3334445,27.7101115,"shrine",2.4,"n1996650878"],[85.3259275,27.7201001,"shrine",2.4,"n2003952917"],[85.3267744,27.7131832,"shrine",2.4,"n2006419477"],[85.3480267,27.6895325,"shrine",2.4,"n2024244698"],[85.349231,27.6918624,"shrine",2.4,"n2024244700"],[85.33252,27.6915013,"shrine",2.4,"n2027847563"],[85.3291229,27.6926771,"shrine",2.4,"n2027887755"],[85.3419918,27.6887066,"shrine",2.4,"n2028363753"],[85.3428596,27.6902257,"shrine",2.4,"n2028415804"],[85.3194217,27.7231476,"shrine",2.4,"n2029462274"],[85.3423298,27.70269,"shrine",2.4,"n2030361086"],[85.3192748,27.7120292,"shrine",2.4,"n2059476821"],[85.3122453,27.7181967,"shrine",2.4,"n2064586659"],[85.3257849,27.7373257,"shrine",2.4,"n2077234128"],[85.3201917,27.7351995,"shrine",2.4,"n2077279072"],[85.3391918,27.7196842,"shrine",2.4,"n2082987759"],[85.3059924,27.7037582,"shrine",2.4,"n2083743548"],[85.3068977,27.7047444,"shrine",2.4,"n2083743575"],[85.3067754,27.7046378,"shrine",2.4,"n2083751556"],[85.3062336,27.7040151,"shrine",2.4,"n2084347899"],[85.3059703,27.7041903,"shrine",2.4,"n2084347901"],[85.3216035,27.6984614,"statue",2.4,"n2088245265"],[85.3122513,27.7075298,"shrine",2.4,"n2088657256"],[85.3248935,27.7212103,"shrine",2.4,"n2089553003"],[85.3340406,27.7158644,"shrine",2.4,"n2090735387"],[85.3255316,27.7240585,"shrine",2.4,"n2090824709"],[85.3272527,27.7286709,"shrine",2.4,"n2090824734"],[85.3318406,27.706499,"shrine",2.4,"n2094670361"],[85.3368156,27.7312601,"shrine",2.4,"n2097794157"],[85.2995848,27.6899693,"shrine",2.4,"n2102489423"],[85.331486,27.7081525,"shrine",2.4,"n2106824008"],[85.3262072,27.7099169,"shrine",2.4,"n2106855875"],[85.3276152,27.7091649,"shrine",2.4,"n2108676802"],[85.3268987,27.7055019,"shrine",2.4,"n2111864389"],[85.3114332,27.7181286,"shrine",2.4,"n2127168044"],[85.308717,27.7169487,"shrine",2.4,"n2127180605"],[85.3309546,27.6880113,"shrine",2.4,"n2131315032"],[85.3451526,27.7039743,"shrine",2.4,"n2153188267"],[85.3455048,27.7000843,"shrine",2.4,"n2160826531"],[85.3445793,27.6995691,"shrine",2.4,"n2161030145"],[85.3086773,27.6966881,"shrine",2.4,"n2165424705"],[85.3548968,27.7270135,"shrine",2.4,"n2168874678"],[85.2869954,27.6965321,"buddhist",2.4,"n2214585948"],[85.3385535,27.6928172,"shrine",2.4,"n2236944118"],[85.3265188,27.7032618,"shrine",2.4,"n2249066995"],[85.2965198,27.73539,"shrine",2.4,"n2302338833"],[85.3498299,27.7125621,"shrine",2.4,"n2322977673"],[85.3485083,27.7102307,"shrine",2.4,"n2322979162"],[85.3012969,27.7228559,"shrine",2.4,"n2354572329"],[85.325639,27.707505,"shrine",2.4,"n2396118076"],[85.3340498,27.7311412,"shrine",2.4,"n2509326776"],[85.3364993,27.7314892,"shrine",2.4,"n2509326882"],[85.3426897,27.7366893,"shrine",2.4,"n2515022672"],[85.3103379,27.7082973,"shrine",2.4,"n2538142860"],[85.3069883,27.7087653,"shrine",2.4,"n2538150645"],[85.3076823,27.7087001,"shrine",2.4,"n2538151608"],[85.3386707,27.7438616,"shrine",2.4,"n2585365253"],[85.2972739,27.7037216,"shrine",2.4,"n2591256896"],[85.3068501,27.6976863,"shrine",2.4,"n2591277843"],[85.3071793,27.6984556,"shrine",2.4,"n2591277844"],[85.3041905,27.7022543,"shrine",2.4,"n2599218224"],[85.3401084,27.7015199,"shrine",2.4,"n2607616454"],[85.348373,27.7097584,"shrine",2.4,"n2620944363"],[85.3065239,27.7037702,"shrine",2.4,"n2659104413"],[85.3463102,27.7105311,"shrine",2.4,"n2671152253"],[85.3457126,27.7101631,"shrine",2.4,"n2671331583"],[85.3470006,27.711358,"shrine",2.4,"n2671331585"],[85.3462217,27.7112607,"shrine",2.4,"n2671331586"],[85.3427058,27.7284089,"shrine",2.4,"n2699873400"],[85.3085101,27.7149096,"shrine",2.4,"n2796681069"],[85.3478263,27.6940531,"shrine",2.4,"n3071249788"],[85.344737,27.6954328,"shrine",2.4,"n3071249789"],[85.3261337,27.6874872,"shrine",2.4,"n3072759751"],[85.3321943,27.7233173,"shrine",2.4,"n3072768288"],[85.3458375,27.716973,"shrine",2.4,"n3074564886"],[85.349376,27.7166076,"shrine",2.4,"n3074569076"],[85.339716,27.7094976,"shrine",2.4,"n3074569311"],[85.3390972,27.7092052,"shrine",2.4,"n3074569321"],[85.3463729,27.7160991,"shrine",2.4,"n3074575816"],[85.3446599,27.7114496,"shrine",2.4,"n3074581507"],[85.3435379,27.7109095,"shrine",2.4,"n3074596867"],[85.342175,27.6861455,"shrine",2.4,"n3079590588"],[85.31283,27.7174842,"shrine",2.4,"n3092577042"],[85.3125554,27.7156386,"buddhist",2.4,"n3095071781"],[85.3421518,27.7117788,"shrine",2.4,"n3166114447"],[85.3412188,27.7273121,"shrine",2.4,"n3393705294"],[85.3047097,27.7099056,"shrine",2.4,"n3393817990"],[85.3121723,27.7104481,"shrine",2.4,"n3478158726"],[85.3699001,27.7239063,"buddhist",2.4,"n3479586475"],[85.3665756,27.7236472,"shrine",2.4,"n3479591027"],[85.3626479,27.7254687,"buddhist",2.4,"n3480338714"],[85.367803,27.7243757,"buddhist",2.4,"n3480351238"],[85.3701237,27.7275192,"buddhist",2.4,"n3481359219"],[85.3054251,27.7013142,"shrine",2.4,"n3483704945"],[85.3021106,27.7234803,"buddhist",2.4,"n3486745927"],[85.3338068,27.716269,"shrine",2.4,"n3487340406"],[85.3063461,27.7041617,"shrine",2.4,"n3499843086"],[85.3099873,27.7098176,"buddhist",2.4,"n3508175150"],[85.3108932,27.7105153,"shrine",2.4,"n3508175171"],[85.312224,27.7073663,"shrine",2.4,"n3569849497"],[85.3112324,27.7077857,"shrine",2.4,"n3569857003"],[85.3354095,27.6900537,"shrine",2.4,"n3763288863"],[85.3305794,27.7393574,"shrine",2.4,"n3766701677"],[85.3094104,27.73887,"shrine",2.4,"n4104810307"],[85.3093687,27.7389404,"shrine",2.4,"n4104811496"],[85.3239149,27.7134812,"shrine",2.4,"n4109727625"],[85.3280515,27.7053331,"shrine",2.4,"n4210719297"],[85.3097322,27.7387899,"shrine",2.4,"n4219642800"],[85.3527595,27.7080117,"shrine",2.4,"n4221781891"],[85.3311776,27.6984576,"shrine",2.4,"n4264083856"],[85.294667,27.7372462,"shrine",2.4,"n4264091427"],[85.3423037,27.7140273,"buddhist",2.4,"n4272592389"],[85.3666189,27.7232114,"buddhist",2.4,"n4362956116"],[85.3544237,27.6942155,"shrine",2.4,"n4428735608"],[85.2852672,27.7143933,"buddhist",2.4,"n4476654489"],[85.2912588,27.7391838,"shrine",2.4,"n4488410949"],[85.3056949,27.704662,"shrine",2.4,"n4525104030"],[85.3554309,27.7172018,"shrine",2.4,"n4540412298"],[85.3044486,27.7025012,"shrine",2.4,"n4541058310"],[85.3053672,27.7115757,"shrine",2.4,"n4565205591"],[85.3211009,27.7313018,"shrine",2.4,"n4577832591"],[85.3097448,27.7096905,"shrine",2.4,"n4582884189"],[85.3055528,27.7137202,"shrine",2.4,"n4611455491"],[85.3542122,27.7233782,"shrine",2.4,"n4644276790"],[85.2997546,27.7209486,"shrine",2.4,"n4689735089"],[85.3639737,27.6901593,"shrine",2.4,"n4696591138"],[85.317103,27.6937774,"shrine",2.4,"n4713210890"],[85.3145514,27.6926175,"shrine",2.4,"n4713210990"],[85.312171,27.707519,"shrine",2.4,"n4719599589"],[85.3604393,27.6891455,"shrine",2.4,"n4730046289"],[85.311911,27.7128291,"buddhist",2.4,"n4735499028"],[85.2933049,27.7103546,"buddhist",2.4,"n4739116423"],[85.3122083,27.7053643,"shrine",2.4,"n4763981721"],[85.3132458,27.7072985,"shrine",2.4,"n4772081521"],[85.365121,27.7205533,"buddhist",2.4,"n4908895021"],[85.3033509,27.6957391,"shrine",2.4,"n4921600414"],[85.2951985,27.6863364,"shrine",2.4,"n4921888063"],[85.2876645,27.6974749,"shrine",2.4,"n4923908198"],[85.3583024,27.7254374,"shrine",2.4,"n4924701487"],[85.3260309,27.7201425,"shrine",2.4,"n4925809505"],[85.3257787,27.7134293,"shrine",2.4,"n4926158273"],[85.3288398,27.7125816,"shrine",2.4,"n4926234667"],[85.3432874,27.7062568,"shrine",2.4,"n4926473922"],[85.3224448,27.7083397,"shrine",2.4,"n4926527100"],[85.3241051,27.7065183,"shrine",2.4,"n4926527103"],[85.3243344,27.7067653,"shrine",2.4,"n4926527104"],[85.3082299,27.7051762,"shrine",2.4,"n4928107986"],[85.311344,27.7069324,"shrine",2.4,"n4928167142"],[85.3325292,27.6849872,"shrine",2.4,"n4928295406"],[85.3293555,27.6887948,"shrine",2.4,"n4928295408"],[85.3282317,27.6863627,"shrine",2.4,"n4928295413"],[85.3519749,27.6706931,"shrine",2.4,"n4928620973"],[85.344404,27.7104307,"shrine",2.4,"n4938245611"],[85.3315296,27.6985998,"shrine",2.4,"n4943524128"],[85.3403583,27.6898147,"shrine",2.4,"n4968182776"],[85.3325325,27.7279104,"shrine",2.4,"n4973727028"],[85.3281941,27.7017756,"shrine",2.4,"n5025667419"],[85.3620811,27.7220534,"shrine",2.4,"n5075026795"],[85.3362259,27.7030022,"shrine",2.4,"n5075370828"],[85.3488943,27.7100237,"shrine",2.4,"n5141971023"],[85.3108303,27.7111239,"shrine",2.4,"n5196126122"],[85.3385052,27.715947,"buddhist",2.4,"n5358760921"],[85.3177523,27.6906149,"shrine",2.4,"n5398947470"],[85.3453718,27.6999163,"shrine",2.4,"n5479588213"],[85.3453539,27.7056157,"shrine",2.4,"n5518348837"],[85.362115,27.7220235,"buddhist",2.4,"n5566335222"],[85.2876757,27.7138318,"buddhist",2.4,"n5566335621"],[85.2933832,27.7143573,"buddhist",2.4,"n5575742821"],[85.3561497,27.7229996,"shrine",2.4,"n5587298321"],[85.3029111,27.7136074,"buddhist",2.4,"n5600331476"],[85.2882641,27.7160761,"buddhist",2.4,"n5669406025"],[85.3438136,27.7006474,"shrine",2.4,"n5819599554"],[85.3333458,27.7100271,"shrine",2.4,"n5884038909"],[85.3276623,27.7090862,"shrine",2.4,"n5909455368"],[85.3514122,27.699066,"shrine",2.4,"n5921925037"],[85.331252,27.7087712,"shrine",2.4,"n5921949703"],[85.3643972,27.729786,"buddhist",2.4,"n5981623811"],[85.3338583,27.7060949,"shrine",2.4,"n6046114554"],[85.3280091,27.7095548,"shrine",2.4,"n6052523328"],[85.2845764,27.6995926,"shrine",2.4,"n6053557888"],[85.3092989,27.7383554,"buddhist",2.4,"n6069491885"],[85.3446977,27.7291004,"shrine",2.4,"n6092195498"],[85.3012607,27.7022374,"shrine",2.4,"n6113361512"],[85.3465749,27.7133005,"shrine",2.4,"n6129867290"],[85.2878698,27.7102742,"buddhist",2.4,"n6176821128"],[85.3133722,27.7093989,"shrine",2.4,"n6278264166"],[85.3614547,27.7223984,"buddhist",2.4,"n6370326877"],[85.295946,27.6984205,"shrine",2.4,"n6385093525"],[85.2934017,27.693743,"shrine",2.4,"n6546988299"],[85.2989209,27.7300868,"shrine",2.4,"n6547016478"],[85.3078568,27.7211272,"shrine",2.4,"n6699738185"],[85.3053592,27.7021737,"shrine",2.4,"n6715251785"],[85.2949953,27.6893793,"shrine",2.4,"n6760978985"],[85.3448882,27.7157805,"shrine",2.4,"n7010502419"],[85.336349,27.7001419,"shrine",2.4,"n7056593386"],[85.2998401,27.7014895,"shrine",2.4,"n7114400586"],[85.3294455,27.7093771,"shrine",2.4,"n7658115549"],[85.3423067,27.727183,"shrine",2.4,"n7735719985"],[85.3041326,27.7021318,"shrine",2.4,"n7765273341"],[85.3455801,27.6952525,"shrine",2.4,"n8187573014"],[85.3109944,27.7078424,"shrine",2.4,"n8220252945"],[85.329013,27.6958539,"shrine",2.4,"n8231317115"],[85.3453519,27.7482375,"shrine",2.4,"n8383066717"],[85.3099111,27.7097097,"buddhist",2.4,"n8417015938"],[85.3142938,27.7302478,"shrine",2.4,"n8426007041"],[85.3153523,27.7309624,"shrine",2.4,"n8429364457"],[85.3153791,27.7308181,"shrine",2.4,"n8429364458"],[85.315365,27.7307807,"shrine",2.4,"n8429364459"],[85.3517671,27.7153311,"shrine",2.4,"n8575744917"],[85.3508487,27.717556,"shrine",2.4,"n9401668334"],[85.3116435,27.7087643,"buddhist",2.4,"n9494794657"],[85.3403813,27.7244671,"shrine",2.4,"n9523303867"],[85.3402834,27.7244416,"shrine",2.4,"n9523303868"],[85.312882,27.7033459,"shrine",2.4,"n9529639386"],[85.3664821,27.7278288,"buddhist",2.4,"n9717696317"],[85.3701286,27.7341868,"shrine",2.4,"n9722113220"],[85.3715969,27.7336531,"shrine",2.4,"n9722113420"],[85.3177972,27.7081395,"shrine",2.4,"n9926053085"],[85.3547226,27.7139741,"shrine",2.4,"n9927079918"],[85.3510172,27.6711336,"shrine",2.4,"n9993397553"],[85.3576756,27.724985,"shrine",2.4,"n10011338682"],[85.2904662,27.7148428,"buddhist",2.4,"n10959587873"],[85.2902624,27.7149301,"buddhist",2.4,"n10959599249"],[85.2905159,27.7149085,"buddhist",2.4,"n10959612608"],[85.2904018,27.7150456,"buddhist",2.4,"n10959612609"],[85.2903659,27.714819,"buddhist",2.4,"n10959612610"],[85.2902999,27.7148544,"buddhist",2.4,"n10959612611"],[85.2902999,27.7150095,"buddhist",2.4,"n10959612612"],[85.2904898,27.7149958,"buddhist",2.4,"n10959612613"],[85.2905167,27.7149482,"buddhist",2.4,"n10959618751"],[85.2915416,27.7147162,"statue",2.4,"n10959703544"],[85.3090471,27.707929,"shrine",2.4,"n11043384653"],[85.3077977,27.7077569,"shrine",2.4,"n11043384682"],[85.3084689,27.7081125,"shrine",2.4,"n11043430714"],[85.3089613,27.7076154,"shrine",2.4,"n11043430731"],[85.3081378,27.7072389,"shrine",2.4,"n11052092387"],[85.3072064,27.7071424,"shrine",2.4,"n11052105624"],[85.31132,27.707163,"shrine",2.4,"n11052130892"],[85.3115788,27.7126088,"buddhist",2.4,"n11260169813"],[85.310563,27.7114517,"shrine",2.4,"n11373030865"],[85.3015573,27.7343705,"shrine",2.4,"n11505220268"],[85.3585835,27.7199767,"buddhist",2.4,"n12301047401"],[85.2846784,27.7120079,"shrine",2.4,"n12309281301"],[85.3118255,27.708393,"shrine",2.4,"n12409826769"],[85.3630848,27.7218183,"buddhist",2.4,"n12959355617"],[85.2996952,27.7077969,"shrine",2.4,"n13008988097"],[85.3047826,27.7056161,"shrine",2.4,"n13011477282"],[85.3212776,27.7231449,"shrine",2.4,"n13154752394"],[85.3205791,27.7221476,"shrine",2.4,"n13164298383"],[85.3217039,27.7261115,"shrine",2.4,"n13164317456"],[85.3104125,27.7094722,"shrine",2.4,"n13164317458"],[85.318434,27.7195877,"shrine",2.4,"n13164320623"],[85.3189351,27.7201454,"shrine",2.4,"n13164329534"],[85.3116108,27.7160172,"shrine",2.4,"n13164330292"],[85.3115811,27.715121,"shrine",2.4,"n13164331513"],[85.3195962,27.7208367,"shrine",2.4,"n13164339584"],[85.3065101,27.7045749,"shrine",2.4,"n13164639885"],[85.311126,27.7113724,"shrine",2.4,"n13172567519"],[85.3173594,27.6993087,"statue",2.4,"n13240105816"],[85.3100943,27.7167182,"shrine",2.4,"n13311127701"],[85.2974277,27.7306611,"shrine",2.4,"n14165288801"],[85.3258955,27.7301287,"shrine",2.4,"w196967552"],[85.3234282,27.7078667,"shrine",2.4,"w501328687"],[85.3138818,27.7167712,"buddhist",2.4,"w732171322"],[85.2948308,27.6917996,"shrine",2.4,"w903321815"],[85.3573655,27.7247384,"statue",2.4,"w1093143125"],[85.2902637,27.7151145,"buddhist",2.4,"w1179992315"],[85.3066611,27.706707,"shrine",2.4,"w1415377501"]]`),Xi=`#fff9e9`,Zi=`#edb845`,Qi=`#a86521`,$i=`#40261d`,ea=2*Math.PI,ta=[`#216ebe`,`#fff7e8`,`#dc3f2d`,`#149467`,`#ffcc32`];function na(e,t,n){let r=Math.cos(n),i=Math.sin(n);return(n,a,o)=>[e+r*n-i*o,a,t+i*n+r*o]}function ra(e,t,n,r,i){for(let a=0;a<4;a++){let o=na(t,n,a*ea/4),s=(e,t,n)=>o(e*i,r+t*i,(.502+n)*i);for(let t of[-1,1]){let n=(n,r,i,a,o,c,l,u)=>e.quad(s(t*n,i,l),s(t*r,a,l),s(t*r,a+c,l),s(t*n,i+o,l),u);n(.035,.235,.01,-.057,.024,.134,.002,`#812f1d`),n(.235,.445,-.057,.04,.134,.002,.002,`#812f1d`),n(.055,.235,.01,-.041,.007,.098,.006,Xi),n(.235,.418,-.041,.04,.098,.003,.006,Xi),n(.182,.281,-.035,-.035,.097,.097,.009,`#215d82`),n(.205,.258,-.008,-.008,.07,.07,.012,`#132138`),n(.03,.115,.06,.112,.026,.02,.002,`#252132`),n(.115,.425,.112,.076,.02,.005,.002,`#252132`)}e.quad(s(-.033,-.02,.003),s(0,.02,.003),s(.033,-.02,.003),s(0,-.072,.003),`#953823`),e.quad(s(-.009,-.04,.003),s(.009,-.04,.003),s(.006,-.153,.003),s(-.015,-.117,.003),`#953823`)}}function ia(e,t,n,r,i,a,o){for(let s=0;s<o;s++){let c=na(t,n,s*ea/o+.18),l=Math.round(i*.95),u=(e,t)=>c(.65+(i-.65)*e,r+(a-r)*e-6*e*(1-e)-t,.15*Math.sin(13*e+s)*Math.sin(Math.PI*e)),[d,,f]=c(i,0,0);e.drum(d,0,f,.085,.06,a+.16,$i,5);for(let t=0;t<l;t++){let n=t/l,r=(t+.89)/l;e.quad(u(n,0),u(r,0),u(r,.58),u(n,.62),ta[(t+s)%5])}}}function aa(e){return(t,n,r,i)=>{let a=i?36:18,o=e?6.7:1.05,s=e?18:12.6,c=o+(e?1.7:1.1),l=e?11.2:9.9,u=(e,i,o,s,c,l=a)=>t.drum(n,e,r,i,o,s,c,l,Math.PI/4);if(e){u(-.16,49.5,49.5,.32,`#c89e7b`);for(let e=0;e<3;e++){let i=36-e*6.3;for(let a=0;a<3;a++){let o=i*(2-a*.36),s=i*(1.28+a*.36),c=e*2.05+a*.012;t.box(n,c+1.05,r,o,2.1,s,Xi,-.13),t.box(n,c+2.02,r,o+.35,.22,s+.35,`#e0d2b8`,-.13)}}for(let e=0;e<16;e++){let[i,,a]=na(n,r,e*ea/16-.13)(47,.1,0);t.drum(i,.12,a,1.02,.63,1.15,Xi,8),t.drum(i,1.27,a,.59,.08,1.22,Zi,8)}}u(e?6:-.15,s+1.05,s+1.05,e?.7:1.2,Xi),u(o,s+.54,s,.3,e?`#d9c6a4`:`#3f5360`),u(o+.3,s,s,c-o-.3,Xi);let d=i?9:5;for(let e=0;e<d;e++){let t=1.38*e/d,n=1.38*(e+1)/d;u(c+l*Math.sin(t),s*Math.cos(t),s*Math.cos(n),l*(Math.sin(n)-Math.sin(t)),Xi)}if(i)for(let e=0;e<4;e++){let i=e*ea/4,a=na(n,r,i),[c,,l]=a(0,0,s+.08);t.box(c,o+1.2,l,2.1,2.45,1.27,Qi,i),t.box(c,o+2.5,l,2.37,.25,1.6,Zi,i),t.drum(c,o+2.6,l,1.24,.2,1.36,Zi,4,Math.PI/4),t.drum(c,o+3.96,l,.19,.01,.64,Qi,6);let u=(e,t)=>a(e,o+t,s+.73);t.quad(u(-.67,.19),u(.67,.19),u(.67,2.04),u(-.67,2.04),`#4e3023`)}let f=c+l*.97,p=e?7.25:5.6;t.box(n,f+.16,r,p+.5,.55,p+.5,Qi),t.box(n,f+p*.23,r,p,p*.46,p,e?Xi:Zi),i&&ra(t,n,r,f+p*.24,p),t.box(n,f+p*.46,r,p+.43,.35,p+.43,`#a02d1b`),t.box(n,f+p*.46+.27,r,p+.62,.21,p+.62,Zi);let m=f+p*.46+.36,h=e?10.5:8.4,g=i?13:7;for(let t=0;t<g;t++){let n=(1-t/g)*p*.5+.55,r=n-p*.5/g,i=h/g,a=m+t*i,o=e?4:14;u(a,n+.16,n+.13,.14,Qi,o),u(a+.14,n,r,i-.14,Zi,o)}let _=m+h;u(_,.67,.72,.76,`#972e23`,14),u(_+.76,1.62,.72,.79,Zi,14),u(_+1.55,.6,.02,1.58,Zi,12),i&&ia(t,n,r,_+.68,e?43:15.8,e?3.6:3.1,e?14:12)}}function oa(e,t,n,r){if(e.drum(t,-.15,n,4.1,4,1.25,`#a18876`,12),e.drum(t,1.1,n,3.68,3.63,3.9,Xi,12),e.drum(t,5,n,3.9,3.8,.4,`#c3af8b`,12),e.drum(t,5.4,n,3.7,1.18,8.74,Xi,12),r)for(let r=0;r<12;r++){let i=na(t,n,ea*r/12);e.quad(i(3.9,5.4,-.22),i(1.2,14.14,-.1),i(1.2,14.14,.1),i(3.9,5.4,.22),`#d2b893`)}e.drum(t,14.14,n,1.44,.97,.62,Qi,12),e.drum(t,14.76,n,.82,.02,2.24,Zi,10)}function sa(e,t,n,r,i,a=!1){return(o,s,c,l)=>{let u=r*.34,d=r>t*1.2?r:t,f=0;for(let n=0;n<i;n++){let r=d-(d-t*.77)*n/i,a=u/i;o.box(s,f+a*.5-.08,c,r,a+.16,r,n%2?`#a4583f`:`#b76442`,e),f+=a,l&&o.box(s,f,c,r+.09,.105,r+.09,`#d39267`,e)}if(l&&i>=8){let n=(d-t*.77)/i/2,r=u/i;for(let a=0;a<4;a++){let l=e+a*ea/4,u=na(s,c,l);for(let e=0;e<i*3;e++){let[i,,a]=u(0,0,d/2+n*(.84-e/3));o.box(i,(e+.5)*r/3,a,t*.21,r/3+.02,n*.36,`#c7825d`,l)}}}for(let r=0;r<n;r++){let i=t*.5*.72**r,u=f+i*(r===0?a?.74:.54:.49),d=u+i*(r===n-1?.65:.39),p=i*.59;o.box(s,(f+u)/2,c,p*2,u-f,p*2,r===0?`#8d462d`:$i,e),o.box(s,u-.18,c,1.47*i,.4,1.47*i,`#321c17`,e);for(let t=0;t<4;t++){let m=e+t*ea/4,h=na(s,c,m),g=(e,t,a=0)=>{let o=i*(1-(r===n-1?.95:.67)*t),s=e*e*.076*i*(1-t);return h(e*o,u+s+(d-u)*(.65*t+.35*t*t)+a,o)},_=l?6:2;for(let e=0;e<_;e++){let t=2*e/_-1,n=2*(e+1)/_-1;o.quad(g(t,0,-.19),g(n,0,-.19),g(n,0),g(t,0),a?Qi:`#6d3423`),o.quad(g(t,0),g(n,0),g(n,.48),g(t,.48),a?`#edae41`:`#7c5643`),o.quad(g(t,.48),g(n,.48),g(n,1),g(t,1),a?`#d78d29`:`#533e36`),l&&o.quad(g(t,0,.025),g(n,0,.025),g(n,.045,.025),g(t,.045,.025),a?Zi:`#c48861`)}if(!l)continue;for(let e of[0,.48]){let t=e===0?.48:1;o.quad(g(.945,e,.045),g(1,e,.045),g(1,t,.045),g(.945,t,.045),a?`#ffd678`:`#b68361`)}let v=r===0?5:3;for(let e=0;e<v;e++){let t=p*((2*e+1)/v-1),n=t-p*.71/v,s=t+p*.71/v,c=f+(u-f)*(r===0?.07:.19),l=u-(u-f)*.2;o.quad(h(n,c,p+.02),h(s,c,p+.02),h(s,l,p+.02),h(n,l,p+.02),`#231916`);let[d,,g]=h(t,l,p+.06);o.box(d,l,g,p*1.68/v,.14,.16,a?Zi:`#b06031`,m);let[_,,y]=h(t,0,p*1.19);o.box(_,(f+u)*.5,y,.19,u-f,.19,$i,m),o.quad(h(t-.1,l,p*1.19),h(t+.1,l,p*1.19),h(t+.1,u,i*.92),h(t-.1,u,i*.92),$i)}}f=d-.035}let p=t*.042;o.drum(s,f,c,p,p*.56,p,Zi,8),o.drum(s,f+p,c,p*.54,.02,p*2.4,Zi,8)}}function ca(e,t,n,r){let i=r?32:16,a=(r,a,o,s,c)=>e.drum(t,r,n,a,o,s,c,i);a(-.2,12,12,.65,`#c0ab96`),a(.45,10,9.8,.75,Xi),a(1.2,7.8,7.8,3.8,`#e8dece`),a(5,8.2,7.9,.73,Xi),a(5.73,6.1,4.82,50.27,`#fcf7ed`);for(let i=0;i<8;i++){let o=6.1+i*6.21,s=6.1-(o-5.73)*1.28/50.27;if(a(o,s+.19,s+.25,.21,`#ac9e87`),a(o+.21,s+.25,s+.15,.19,Xi),r)for(let r=0;r<6;r++){let a=na(t,n,ea*(r+i%2*.5)/6);e.quad(a(-.2,o+2.35,s),a(.2,o+2.35,s),a(.2,o+3.12,s),a(-.2,o+3.12,s),`#39414a`)}}a(55.5,5,7.52,1.54,`#dbcdba`),a(57.04,7.62,7.62,.52,Xi),a(57.56,4.56,4.56,4.1,`#434d56`),a(58.58,7.62,7.62,.15,`#805932`);for(let a=0;a<i;a++){let o=ea*a/i,s=na(t,n,o);if(a%(r?2:1)==0){let[t,,n]=s(0,0,4.55);e.box(t,59.61,n,.48,4.1,.55,Xi,o)}let[c,,l]=s(0,0,7.48);e.box(c,58.12,l,.095,1.11,.095,`#806145`,o)}a(61.66,5.28,5.28,.48,Xi),a(62.14,4.56,4.56,.65,`#c9b69c`),a(62.79,4.7,4.41,1.35,Xi),a(64.14,4.41,3.62,1.5,Xi),a(65.64,3.62,1.4,1.7,Xi),a(67.34,1.4,.62,.42,Qi),a(67.76,.48,0,4.24,Zi)}function la(e,t,n,r){let i=.21,a=na(t,n,i),o=(t,n,r,o,s,c,l)=>e.box(...a(t,n,r),o,s,c,l,i),s=`#f6e8d3`,c=`#fff8eb`,l=`#433937`;o(0,7,0,37,14,29,s);for(let e of[1,7.5,13.9,14.5,15.6])o(0,e,0,38.4,.38,30.4,c);for(let e of[-1,1])for(let t=-4;t<=4;t++){for(let n of[4,10.4])o(e*18.55,n,t*3,.18,4.1,1.72,l),o(e*18.7,n,t*3,.17,4.3,.13,c),o(e*18.7,n-2.14,t*3,.35,.3,2.35,c);o(t*4,9.4,e*14.6,1.6,4,.23,l)}for(let e=0;e<9;e++)o(-22-e*.42,1-e*.12,0,1,.24,18,s);for(let t=-3;t<=3;t++){let[n,,r]=a(-21.6,0,t*2.65);e.drum(n,1,r,.52,.4,12.6,c,12);for(let e of[1.1,1.7,12.9,13.4])o(-21.6,e,t*2.65,1.36,.38,1.36,s)}for(let e of[13.8,14.3,16])o(-20.35,e,0,5.3,.48,19.7,c);if(r)for(let e=-18;e<=18;e++)o(-22.7,15,e*.5,.24,1.8,.24,s)}function ua(e,t){return(n,r,i)=>{let a=t*.46;if(n.box(r,.22,i,t,.5,t,`#ad6850`),e===`statue`)n.box(r,1.2,i,1,2,1,`#67564d`),n.drum(r,2.2,i,.42,.28,1.2,`#344339`,8),n.drum(r,3.4,i,.23,.2,.4,`#485c49`,8);else if(e===`stupa`||e===`buddhist`)n.drum(r,.48,i,a,a*.84,a*.55,Xi,12),n.drum(r,.48+a*.55,i,a*.84,a*.32,a*.45,Xi,12),n.box(r,.48+a*1.16,i,a*.53,a*.35,a*.53,Qi),n.drum(r,.48+a*1.33,i,a*.33,.035,a*1.06,Zi,8);else{n.box(r,.48+a*.55,i,a*1.03,a*1.1,a*1.03,`#a44c30`),n.box(r,.48+a*.43,i+a*.53,a*.49,a*.87,.1,$i);for(let e=0;e<2;e++){let t=a*(1.47-.52*e),o=.48+a*(1.1+.52*e);n.drum(r,o,i,t,t*.31,a*.55,`#99422a`,4,Math.PI/4),n.drum(r,o-.09,i,t,t,.11,$i,4,Math.PI/4)}n.drum(r,.48+a*2.1,i,a*.18,.015,a*.48,Zi,8)}}}var da=(e,t,n,r)=>{let i=.106,a=na(t,n,i),o=(t,n,r,o,s,c,l)=>e.box(...a(t,n,r),o,s,c,l,i),s=`#f1c9b5`,c=`#bf6343`,l=`#52625e`,u=`#293539`,d=(t,n,i,s,c,u)=>{o(t,i-.18,n,s,.38,c,`#503c30`);let d=(e,r)=>{let o=1-.61*r;return a(t+e*s*o/2,i+u*r,n+c*o/2)};for(let r of[-1,1])e.quad(d(-1,0),d(1,0),d(1,1),d(-1,1),l),e.quad(d(r,0),d(r,1),a(t+r*s*.195,i+u,n-c*.195),a(t+r*s*.5,i,n-c*.5),`#4a534e`);if(e.quad(a(t-s/2,i,n-c/2),a(t+s/2,i,n-c/2),a(t+s*.195,i+u,n-c*.195),a(t-s*.195,i+u,n-c*.195),l),o(t,i+u,n,s*.4,.17,c*.4,`#384544`),r)for(let e=-s/2+1;e<s/2;e+=1.2)o(t+e,i-.42,n+c/2-.98,.22,.41,1.94,$i)};o(0,4.8,0,94,9.6,12,c);for(let e of[-1,1]){for(let[t,n,i,a]of[[15,14,16,1],[29,14,12,0],[43,14,9,-2]]){o(t*e,i/2,a,n,i,18,c),d(t*e,a,i,n+1.8,20,1.55);for(let c=3;c<i;c+=4){o(t*e,c,a+9.04,n-.6,1.85,.17,u),o(t*e,c-1,a+9.24,n,.21,.6,s);for(let n=-6;n<7;n+=r?1.55:3)o(t*e+n,c,a+9.15,.19,2,.24,s)}}for(let t=0;t<3;t++)o(e*(2.5-t*1.15),3.5,12.88,.085,6.95,.18,Qi);o(7.2*e,13,8,3.6,26,12,s),o(4.5*e,4,14,.74,8,2.4,s)}o(0,12.5,3,17.4,25,19,s),o(0,7.9,13,16,.75,5.2,c);for(let e of[-1,1])o(5.6*e,5.1,14,.48,5.5,.48,s),o(0,5.1+e*1.9,12.94,7.9,.12,.21,Qi);o(0,4,12.61,8,7.9,.3,u);for(let e=-6;e<=6;e++){let t=e/6,n=22-2.6*t*t;o(e*.51,(8+n)/2,12.84,.53,n-8,.16,u),o(e*.51,(8+n)/2,12.96,.058,n-8,.1,`#b9afa5`)}for(let e=9;e<=21;e+=1.7)o(0,e,13,e>20?5:6.65,.09,.11,`#a4927b`);d(0,6,25.4,23,22,2.85),o(0,29,6,8.3,1.65,8.3,u),d(0,6,30,11,11,1.5),e.drum(...a(0,31.5,6),.56,.03,2.5,Qi),e.drum(...a(24,0,6),4.4,2.6,19,s,8),e.drum(...a(24,19,6),2.6,2,17,s,8),e.drum(...a(24,36,6),2,.24,2.4,`#938678`,8),e.drum(...a(24,38,6),.28,.04,1.7,Qi);for(let e=0;e<8;e++){let t=e*ea/8;o(24+1.92*Math.sin(t),34.6,6+1.92*Math.cos(t),.52,2,.52,u)}for(let e=0;e<7;e++)o(0,.15+e*.21,20-e*.68,10,.3,.75,`#b89d88`)},fa=(e,t,n,r)=>{let i=-.055,a=na(t,n,i);for(let t of[-1,1]){e.box(...a(25*t,.62,0),40,1.25,.86,`#9e5440`,i),e.box(...a(25*t,1.4,-1),40,2.8,1.5,`#315028`,i);for(let n=5;n<=45;n+=r?1:4){let r=n%10==5;e.box(...a(n*t,r?2:1.94,0),r?.72:.06,r?4:2,r?.72:.06,r?`#dbb391`:$i,i),r&&e.drum(...a(n*t,4,0),.55,.05,.7,`#626d65`,4),n%4==1&&e.drum(...a(n*t,.05,-3),.084,.056,7.6,`#cecbc1`,6)}}},pa=(e,t,n,r)=>{let i=.19,a=na(t,n,i),o=(t,n,r,o,s,c,l)=>e.box(...a(t,n,r),o,s,c,l,i);o(0,5.4,0,12,10.8,45,`#ae5737`);for(let e of[.55,3.8,7.2,10.6])o(-.15,e,0,12.8,.28,45.5,$i);for(let e=-6;e<=6;e++){for(let t of[2,5.5,8.9]){let n=!e&&t===2;if(o(-6.1,t,e*3.25,.4,n?3.5:2,2.6,n?Zi:$i),o(-6.36,t,e*3.25,.2,n?3.1:1.65,2.14,`#211513`),r)for(let r of[-1,0,1])o(-6.5,t,e*3.25+r*.88,.17,1.8,.12,n?Qi:`#7e492d`)}r&&o(-7.05,10.4,e*3.25,2.65,.24,.24,`#43261a`)}for(let t of[-1,1])e.quad(a(8.6*t,10.8,-24),a(8.6*t,10.8,24),a(0,14,20),a(0,14,-20),`#8d4329`),e.quad(a(-8.6,10.8,24*t),a(8.6,10.8,24*t),a(0,14,20*t),a(0,14,20*t),`#ab5734`);o(0,14,0,.47,.44,41,`#d48152`);for(let t of[-1,1])e.drum(...a(0,14,19*t),.37,.08,1.43,Zi)},ma=(e,t,n,r)=>{let i=.26,a=`#847664`,o=`#b6a58c`,s=`#463d36`;for(let r=0;r<6;r++)e.box(t,.24+r*.42,n,14.4-.57*r,.48,14.4-.57*r,r%2?a:o,i);for(let[c,l,u,d]of[[2.55,5.5,3.6,7],[6.6,4.45,3.2,5],[10.25,2.75,2.9,3]]){e.box(t,c+u/2,n,l*1.18,u,l*1.18,s,i);for(let s=0;s<4;s++){let f=i+s*ea/4,p=na(t,n,f);for(let t=0;t<d;t++){let n=l*(t*2/d-1),i=2*l/d;if(e.box(...p(n,c+u/2,l),.36,u,.36,a,f),e.box(...p(n,c+u-.49,l),.65,.46,.65,o,f),r){let t=(e,t=!1)=>p(n+e*i,c+u-(t?0:.2+.68*(2*e-1)**2),l+.09);for(let n=0;n<6;n++)e.quad(t(n/6),t((n+1)/6),t((n+1)/6,!0),t(n/6,!0),a)}}}e.box(t,c+u+.2,n,2*l+1.1,.45,2*l+1.1,o,i),e.box(t,c+u+.09,n,2*l+1.25,.14,2*l+1.25,a,i)}for(let[r,s,c]of[[12,5.3,6.6],[8,4,10.25]])for(let l=0;l<r;l++){let[u,,d]=na(t,n,i+Math.floor(l*4/r)*ea/4)(s*(8*(l%(r/4))/r-1),0,s);e.drum(u,c,d,.88,.83,.45,a,4,i+Math.PI/4),e.drum(u,c+.45,d,1,.33,.84,o,4,i+Math.PI/4),e.drum(u,c+1.29,d,.25,.02,.72,Zi)}if(e.drum(t,13.55,n,3.15,2.34,4.85,a,16),e.drum(t,18.4,n,2.34,1.17,2.72,o,16),r)for(let r=0;r<16;r++){let a=na(t,n,i+ea*r/16);e.quad(a(-.12,13.56,3.25),a(.12,13.56,3.25),a(.1,18.4,2.4),a(-.1,18.4,2.4),o)}e.drum(t,21.12,n,1.45,1.28,.66,s,16),e.drum(t,21.78,n,.84,.075,2.45,Zi,12)},ha=(e,t,n,r)=>{let i=na(t,n,.07),a=`#b29d78`,o=`#897c63`,s=(t,n,s,c,l)=>{for(let u of[-1,1]){let d=(e,r,a)=>i(t+u*e*n,s+c*(1-e**1.89)*(.98+.02*Math.cos(e*5))+r,a),f=r?18:7;for(let t=0;t<f;t++){let n=t/f,r=(t+1)/f;for(let i of[-.72,.72])e.quad(d(n,0,i),d(r,0,i),d(r,l,i),d(n,l,i),t%3?a:`#bea986`);for(let t of[0,l])e.quad(d(n,t,-.72),d(r,t,-.72),d(r,t,.72),d(n,t,.72),o)}}};s(0,6.8,1.5,6.7,1.44),s(0,2.15,9.52,3.15,.59);for(let t of[-1,1]){e.box(...i(t*2.06,10.96,0),.58,4.05,1.5,a,.07),e.box(...i(t*9.9,.86,0),5.8,1.73,1.45,a,.07),e.box(...i(t*9.9,1.64,0),5.95,.21,1.7,o,.07);for(let n of[7.14,12.69])e.box(...i(t*n,3.5,0),.67,3.64,1.52,a,.07);s(t*9.9,2.9,1.47,3.05,.83),e.box(...i(t*10,5.38,0),6.3,.36,1.89,o,.07);for(let n of[6.8,12.8])e.box(...i(t*n,1,0),1.32,2.1,1.68,a,.07)}e.box(t,13.22,n,6.1,.44,2,o,.07);for(let[t,n]of[[0,13.4],[10,5.51],[-10,5.51]])for(let r of[-1,1])for(let o of[-1,1]){let s=(e,a)=>i(t+r*e*3.1,n+(a===0?0:a+(1-e)**3*1.42),o);for(let t=0;t<6;t++)e.quad(s(t/6,0),s((t+1)/6,0),s((t+1)/6,.34),s(t/6,.34),a)}let c=(t,n)=>{e.box(...i(t,n+.22,0),1,.44,1,`#564b39`),e.drum(...i(t,n+.44,0),.32,.48,.66,`#39332d`),e.drum(...i(t,n+1.1,0),.19,.24,.4,`#483629`),e.drum(...i(t,n+1.5,0),.25,.05,.26,Qi)};c(0,9.55);for(let e of[-10.65,-9.15,9.15,10.65])c(e,1.7)},ga=(e,t,n,r)=>{for(let r=0;r<3;r++)e.drum(t,r*.37,n,7-r*.6,7-r*.6,.39,Xi,24);for(let r=0;r<9;r++){let i=e=>5.5*Math.cos(e*.146),a=e=>1.15+5.6*Math.sin(e*.146);e.drum(t,a(r),n,i(r),i(r+1),a(r+1)-a(r),Xi,24)}e.box(t,7.73,n,3.1,2.46,3.1,`#d5a953`),ra(e,t,n,7.8,3.1);for(let r=0;r<13;r++)e.drum(t,8.96+r*.42,n,1.65-r*.1,1.44-r*.1,.42,Qi,12);e.drum(t,14.42,n,1,.05,1.4,Zi),r&&ia(e,t,n,14.36,9,2,10)};function _a(e){return(t,n,r)=>{if(t.box(n,.38,r,1.72,.82,1.72,`#776651`),t.drum(n,.78,r,.53,.41,5.9,`#aba188`,8),t.drum(n,6.68,r,.43,.96,.47,`#3f3935`),t.drum(n,7.15,r,.68,.38,.86,Zi),t.drum(n,8.01,r,.29,.24,.48,Qi),t.drum(n,8.49,r,.34,.03,.55,Zi),e)for(let e of[-1,1])t.quad([n,7.4,r],[n+.27,7.85,r+e*.85],[n+.73,8.67,r+e*1.02],[n+.17,7.97,r],Qi);else t.drum(n-.32,7.66,r,.15,.24,1.52,Qi),t.drum(n-.22,9.18,r,.65,.43,.26,Qi),t.drum(n-.22,9.44,r,.12,.03,.26,Zi)}}var va=[{center:[85.3180179,27.7149086],radius:51,model:da},{center:[85.317849,27.7133161],radius:0,model:fa},{center:[85.3149734,27.69958],radius:2,model:ha},{center:[85.3097563,27.7095419],radius:6.3,model:ga},{center:[85.312224,27.7073663],radius:3.5,model:sa(.25,7.2,3,2.1,2,!0)},{center:[85.3249641,27.6736225],radius:7.7,model:ma},{center:[85.3253354,27.6734438],radius:15,model:pa},{center:[85.325062,27.6735977],radius:1,model:_a(!0)},{center:[85.3250167,27.6732932],radius:1,model:_a(!1)},{center:[85.3251827,27.6738729],radius:7.1,model:sa(.22,14,3,4.5,4)},{center:[85.3251336,27.6737111],radius:7,model:sa(.27,13.4,2,4.8,4,!0)},{center:[85.3249561,27.6732096],radius:6.2,model:sa(.24,12,3,4.5,5)},{center:[85.3246111,27.6731453],radius:9.5,model:sa(.14,14,3,18,8)},{center:[85.3252229,27.6732017],radius:8.5,model:sa(.2,15.5,3,5,4,!0)},{center:[85.3260464,27.6765808],radius:10,model:sa(.18,17,5,4,4)},{center:[85.324622,27.6752375],radius:6,model:sa(.2,11,3,2,2,!0)},{center:[85.30633,27.704257],radius:3.5,model:ua(`shrine`,4)},{center:[85.3066962,27.704578],radius:4.5,model:(e,t,n)=>{for(let r of[-1,1])e.box(t+r*1.95,2.5,n,.56,5,.56,$i);e.box(t,5,n,5.3,.54,.76,$i),e.drum(t,1.9,n,1.39,1.03,.46,Qi,16),e.drum(t,2.36,n,1.03,.76,1.65,`#685338`,16),e.drum(t,4,n,.38,.14,.8,Qi,12)}},{center:[85.3067955,27.7040503],radius:21,model:la},{center:[85.3064918,27.7044129],radius:8,model:sa(.21,14,2,10,5)},{center:[85.3074257,27.7049812],radius:6,model:sa(.23,10,2,7,4)},{center:[85.3055938,27.7038342],radius:4,model:sa(.2,6,1,4,3)},{center:[85.3057089,27.7040972],radius:5,model:sa(.2,8,2,4,3)},{center:[85.3619719,27.7214802],radius:46,model:aa(!0)},{center:[85.290391,27.7149311],radius:13,model:aa(!1)},{center:[85.2905803,27.7149855],radius:4,model:oa},{center:[85.2904846,27.7147584],radius:4.3,model:oa},{center:[85.2902097,27.7150452],radius:3.8,model:sa(.224,7,2,2,2,!0)},{center:[85.3486653,27.7104646],radius:10.8,model:sa(.65,19.3,2,4.3,3,!0)},{center:[85.3121692,27.700545],radius:10,model:ca},{center:[85.3061733,27.7042636],radius:11,model:sa(.293,13.5,3,22.2,9)},{center:[85.3057787,27.7039337],radius:10.7,model:sa(.201,21.4,3,2.7,2)},{center:[85.3079574,27.7049025],radius:22,model:sa(.22,22,3,45.2,12)},{center:[85.30722,27.7046466],radius:7,model:sa(.192,14.5,2,6,3)},{center:[85.3073069,27.7047896],radius:5,model:sa(.218,10.2,2,5,3)},{center:[85.3062815,27.704451],radius:6.4,model:sa(.37,12.5,2,5,3)},{center:[85.3062745,27.7039584],radius:5,model:sa(.26,12,3,5,3)}],ya=new WeakMap;function ba(e){let t=ya.get(e);if(t)return t;let n=va.filter(t=>Math.hypot(...U(t.center,e))<780);for(let[t,r,i,a]of Yi){let o=[t,r];Math.hypot(...U(o,e))>720||n.some(e=>Math.hypot(...U(o,e.center))<e.radius+a/2)||Math.hypot(...U(o,[85.31531,27.70781]))<15||n.push({center:o,radius:a*.57,model:ua(i,a)})}return ya.set(e,n),n}function xa(e,t,n){for(let{center:r,radius:i,model:a}of ba(n)){let o=(r[0]-n[0])*98625-e;if(Math.abs(o)>i)continue;let s=(n[1]-r[1])*110810-t;if(a===da||a===pa){let e=a===da?.106:.19,t=o*Math.cos(e)+s*Math.sin(e),n=s*Math.cos(e)-o*Math.sin(e);if(a===da?Math.abs(n)<14:Math.abs(t)<7.4&&Math.abs(n)<23)return!0}else if(o*o+s*s<i*i)return!0}return!1}function Sa(e,t){let[n,r]=U([85.32504,27.67334],t);if(Math.hypot(n,r)<285){let t=[n-11.75,r+55],i=[n+11.75,r-55];Ki(e,t,i,33,.048,ki.brick);for(let n of[-1,1])Ki(e,t,i,1.5,.05,ki.stone,n*17.25)}let[i,a]=U([85.30643,27.70423],t);if(Math.hypot(i,a)<280){let t=na(i,a,.21),n=[`#a2583b`,`#af6041`,`#b4664a`,`#b87055`,`#9e5036`];for(let r=-36;r<25;r++)for(let i=-35;i<31;i++){let a=r*1.3+i%2*.65,o=i*1.35;e.quad(t(a,.065,o),t(a,.065,o+1.35),t(a+1.3,.065,o+1.35),t(a+1.3,.065,o),n[Math.abs(r*23+i*17+r*i)%5])}}for(let{center:n,model:r}of ba(t)){let[i,a]=U(n,t);Math.abs(i)>490||Math.abs(a)>490||r(e,i,a,Math.hypot(i,a)<185)}}var Ca=e=>e===`wall`||e===`fence`||e===`hedge`,wa=({kind:e})=>!Re(e)||Ca(e);function Ta(e,t,n,r,i){let a=[],o=e.filter(e=>e.kind===`gate`),s=Vi(new we,t.filter(e=>e.kind===`local`||e.kind===`lane`),n,r),[c,l]=U(r,[85.32,27.71]);for(let{curb:[e,t],road:[n,r],depth:a}of i){let i=a/Math.max(.01,Math.hypot(e-n,t-r)),o=[n-c,r-l],u=[e-c+(e-n)*i,t-l+(t-r)*i];Fi([0,0],o,u)<315&&s.reserve([o,u],3,!1)}for(let t of e)if(!Ca(t.kind))a.push(t);else for(let e=1;e<t.ring.length;e++)Gi(t.ring[e-1],t.ring[e],2.4,(e,n,i)=>{let[c,l]=Ui(e,n,.5);i<.15||Math.hypot(c,l)>285||xa(c,l,r)||s.occupied(c,l)||s.occupied(...e)||s.occupied(...n)||o.some(t=>Fi(t.ring[0],e,n)<1.5)||a.push({...t,ring:[e,n]})});return a}function Ea([e,t]){let n=Math.atan2(t[1]-e[1],t[0]-e[0]),r=.15*Math.sin(n),i=.15*Math.cos(n);return[[e[0]+r,e[1]-i],[t[0]+r,t[1]-i],[t[0]-r,t[1]+i],[e[0]-r,e[1]+i]]}function Da(e,{kind:t,ring:[n,r],h:i,paint:a}){let[o,s]=Ui(n,r,.5),c=Math.hypot(o,s)<125,l=Math.hypot(r[0]-n[0],r[1]-n[1]),u=Math.atan2(r[1]-n[1],r[0]-n[0]),d=Math.min(i||(t===`wall`?1.74:1.34),3.5),f=`#384542`,p=[`#996049`,`#b78366`,`#94533e`,`#c6ae8e`,`#d7c6a8`,`#b06c50`][a%6],m=(t,n,r,i)=>e.box(o,t,s,l+.02,n,r,i,u);if(t===`hedge`){if(m(d*.4,d,.54,`#42502f`),c){let t=Fe(a);for(let i=0;i<l;i+=.72){let[a,o]=Ui(n,r,i/l);Ri(e,a,o,d*(.97+.22*t()),t)}}return}let h=t===`fence`,g=h?Math.min(.45,d*.33):d;if(m((g-.18)/2,g+.18,.24,p),m(g+.03,.09,.34,`#ccbc9f`),c&&(m(.115,.25,.32,`#746052`),m(g-.075,.06,.278,`#7c5745`),e.box(n[0],d*.5,n[1],.37,d+.18,.37,p,u),e.box(n[0],d+.115,n[1],.47,.108,.47,`#ad9d84`,u)),h){for(let e of[g+.2,d])m(e,.07,.075,f);for(let t=0;t<l;t+=c?.165:.48){let[i,a]=Ui(n,r,t/l),o=.021*Math.cos(u),s=.021*Math.sin(u);e.quad([i-o,g,a-s],[i+o,g,a+s],[i+o,d+.095,a+s],[i-o,d+.095,a-s],f)}}}function Oa(e,t){for(let n=1;n<t.length;n++)Gi(t[n-1],t[n],2.5,(t,n,r,i)=>{let[a,o]=Ui(t,n,.5);if(Math.hypot(a,o)>196)return;let s=Math.max(1,Math.round(r/.37));for(let a=0;a<s;a++){let o=Ui(t,n,a/s),c=Ui(t,n,(a+1)/s),[l,u]=Ui(o,c,.5),d=e.positions.length;e.box(l,-.023,u,r/s,.23,1.85,a%2?`#9d9488`:`#aea294`,i),e.strip(o,Ui(o,c,.12),1.85,.097,`#655e52`),e.levelFrom(d,l,u)}for(let r of[-1,1])e.strip(t,n,.12,.117,`#847461`,r*.94)})}function ka(e,t,n,r,i){let a=`#445353`;for(let o of t){let{kind:t,ring:s,h:c,paint:l}=o;if(Ca(t)){Da(e,o);continue}if(t===`steps`){Oa(e,s);continue}let[u,d]=s[0];if(Math.hypot(u,d)>245||xa(u,d,i))continue;if(t===`tree`){r.tree(u,d,Math.min(19,c||6+l%7));continue}if(![`gate`,`bench`,`lamp`,`tap`,`bollard`].includes(t))continue;let f=0,p=1/0;for(let e of n)for(let t of e.segments){let n=Fi([u,d],t.a,t.b)-e.width/2;n<p&&(p=n,f=t.angle,(u-t.a[0])*Math.sin(f)-(d-t.a[1])*Math.cos(f)<0&&(f+=Math.PI))}if(p<.48)continue;let m=Math.cos(f),h=Math.sin(f),g=(t,n,r,i,a,o,s)=>e.box(u+m*t-h*r,n,d+h*t+m*r,i,a,o,s,f);if(t===`gate`)for(let e of[-1,1]){let t=e*1.7;r.occupied(u+t*m,d+t*h)||(g(t,1,0,.46,2.22,.46,`#a16347`),g(t,.19,0,.58,.45,.58,`#746656`),g(t,2.14,0,.6,.14,.6,`#dbb994`),g(t,2.27,0,.4,.145,.4,`#8c4a36`))}else if(!r.occupied(u,d)){if(t===`bench`){for(let e of[-1,1])g(e*.7,.36,0,.085,.62,.42,a),g(e*.7,.84,-.22,.065,.65,.065,a);for(let e=0;e<4;e++)g(0,.68,.143*e-.21,1.84,.065,.12,`#ae724b`);for(let e=0;e<3;e++)g(0,.83+.14*e,-.22,1.84,.116,.054,`#915336`)}else if(t===`lamp`){let t=Math.max(3,Math.min(c||5.3,9));e.drum(u,-.18,d,.094,.055,t+.18,a,6),e.drum(u,.02,d,.18,.12,.7,`#697268`,7),g(0,t,.42,.086,.095,.92,a),g(0,t-.024,.93,.32,.14,.62,`#61665e`),g(0,t-.113,.93,.25,.048,.49,`#fff0cd`)}else t===`tap`?(g(0,.19,0,1.15,.38,.93,`#888077`),g(0,.83,-.28,.54,1.04,.29,`#998a78`),g(0,1.37,-.28,.64,.1,.37,`#c4b395`),g(0,1.1,-.09,.095,.1,.38,`#ac8344`),g(0,1.04,.102,.084,.13,.082,`#b99852`),g(0,.39,.095,.76,.024,.5,`#555c55`)):(e.drum(u,0,d,.1,.075,1,`#484749`,6),e.drum(u,.75,d,.086,.086,.15,`#ecc565`,6))}}}var Aa=new G;function ja(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Aa.copy(t),Aa[r]=0,Aa.normalize();let l=.5*o/(o+s),u=1-Aa.angleTo(e)/c;return Math.sign(Aa[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Ma=class e extends He{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new G,c=new G,l=new G(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new G,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ja(m,c,`z`,`y`,i,n),f[a+1]=1-ja(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ja(m,c,`z`,`y`,i,n),f[a+1]=1-ja(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ja(m,c,`x`,`z`,i,e),f[a+1]=ja(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ja(m,c,`x`,`z`,i,e),f[a+1]=1-ja(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ja(m,c,`x`,`y`,i,e),f[a+1]=1-ja(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ja(m,c,`x`,`y`,i,e),f[a+1]=1-ja(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Na=`#171a22`,Pa=`#2b333d`,Fa=`#a8b3bc`,Ia=`#085455`,La=`#e44224`,Ra=`#ff621b`,za=`#fff4ce`,Ba=`#293847`,Va=new G(0,1,0),Ha=Math.PI*2,Ua=class{positions=[];normals=[];colors=[];indices=[];add(e,t,[n,r,i]){let a=this.positions.length/3,o=new be(t),{position:s,normal:c}=e.attributes;for(let e=0;e<s.count;e++)this.positions.push(n+s.getX(e),r+s.getY(e),i+s.getZ(e)),this.normals.push(c.getX(e),c.getY(e),c.getZ(e)),this.colors.push(o.r,o.g,o.b);if(e.index)for(let t=0;t<e.index.count;t++)this.indices.push(a+e.index.getX(t));else for(let e=0;e<s.count;e++)this.indices.push(a+e);e.dispose()}box(e,t,n,r=0,i=0){let a=r?new Ma(...n,1,r):new He(...n);this.add(a.rotateX(i),e,t)}oval(e,t,n,r=0){this.add(new q(.5,14,10).scale(...n).rotateX(r),e,t)}rod(e,t,n,r,i=r){let a=new G(...n).sub(new G(...t)),o=new Xe(i,r,a.length(),10);o.applyQuaternion(new ye().setFromUnitVectors(Va,a.normalize())),this.add(o,e,[(t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2])}mesh(){let e=new _e;return e.setAttribute(`position`,new x(this.positions,3)),e.setAttribute(`normal`,new x(this.normals,3)),e.setAttribute(`color`,new x(this.colors,3)),e.setIndex(this.indices),new V(e,new K({vertexColors:!0,specular:`#292b2d`,shininess:24}))}};function Wa(){let e=new Ua;for(let[t,n,r]of[[.246,.069,Na],[.186,.018,Pa],[.118,.012,Fa]])e.add(new xe(t,n,10,32).rotateY(Math.PI/2),r,[0,0,0]);e.rod(Fa,[-.075,0,0],[.075,0,0],.054);for(let t=0;t<8;t++){let n=t*Ha/8;e.rod(Pa,[0,0,0],[0,.19*Math.sin(n),.19*Math.cos(n)],.017,.012)}for(let t of[-1,1]){e.add(new xe(.208,.006,5,32).rotateY(Math.PI/2),La,[t*.057,0,0]);for(let n=0;n<20;n++){let r=n*Ha/20,i=new He(.066,.005,.013).rotateY(t*.42).rotateX(r);e.add(i,`#292c31`,[t*.028,.31*Math.cos(r),.31*Math.sin(r)])}}return e.mesh()}function Ga(e){e.box(Pa,[0,.44,.02],[.33,.29,.47],.076);for(let t=0;t<5;t++)e.box(`#65747e`,[0,.395+t*.033,-.08],[.37,.016,.25]);e.oval(La,[0,.755,-.285],[.434,.392,.574],.22),e.oval(`#9d1f17`,[0,.625,.34],[.416,.29,.95],-.115),e.box(Na,[0,.757,.252],[.41,.144,.886],.067,-.065),e.box(Pa,[0,.832,.534],[.534,.045,.46],.02),e.box(Na,[0,.572,.935],[.194,.35,.055],.016,-.52),e.box(Pa,[0,.715,.84],[.36,.13,.132],.042),e.box(`#a12323`,[0,.51,1.023],[.237,.097,.018],.009,-.24),e.rod(za,[-.06,.495,1.04],[-.017,.532,1.034],.006),e.rod(za,[-.017,.532,1.034],[.02,.495,1.04],.006),e.rod(za,[.008,.507,1.038],[.031,.524,1.035],.006),e.rod(za,[.031,.524,1.035],[.062,.495,1.04],.006);for(let t of[-1,1])e.box(za,[t*.087,.52,1.034],[.016,.014,.006]),e.rod(Fa,[t*.132,.328,.65],[t*.129,.704,.356],.025),e.rod(Pa,[t*.114,.316,.67],[t*.128,.344,0],.045),e.rod(Fa,[t*.118,.315,-.69],[t*.121,.995,-.484],.027),e.rod(Pa,[t*.119,.32,-.69],[t*.119,.58,-.61],.041),e.rod(Na,[t*.12,.67,.77],[t*.23,.67,.814],.019),e.oval(`#ffa024`,[t*.225,.675,.822],[.081,.063,.074]),e.rod(Pa,[t*.107,.57,-.284],[t*.107,.372,.406],.032),e.rod(Na,[t*.15,.282,.054],[t*.316,.282,.054],.023),e.rod(Pa,[0,1.015,-.495],[t*.343,1.089,-.475],.022),e.rod(Na,[t*.254,1.089,-.475],[t*.404,1.089,-.475],.026),e.rod(Pa,[t*.261,1.092,-.487],[t*.417,1.365,-.536],.013),e.oval(Na,[t*.435,1.375,-.54],[.18,.114,.075]),e.oval(`#a4c9cf`,[t*.435,1.375,-.52],[.148,.086,.043]);e.rod(Pa,[.204,.334,.008],[.23,.398,.815],.063,.081),e.rod(Fa,[.227,.362,.36],[.231,.39,.73],.085),e.rod(`#0c111a`,[.23,.398,.813],[.23,.401,.829],.05),e.oval(La,[0,.631,-.682],[.183,.121,.505]),e.oval(Pa,[0,.933,-.558],[.358,.355,.267]),e.oval(`#ffefaa`,[0,.926,-.611],[.292,.275,.21]),e.oval(`#516b7b`,[0,1.063,-.55],[.32,.201,.148],.31)}function Ka(e){e.box(Na,[0,1.078,.528],[.566,.461,.438],.033),e.box(Ra,[0,1.077,.528],[.58,.406,.458],.031),e.box(`#932b14`,[0,1.231,.528],[.59,.043,.47],.02),e.box(Ra,[0,1.273,.528],[.601,.078,.486],.028),e.box(za,[0,.916,.528],[.585,.027,.462],.012);for(let t of[-1,1])e.box(Pa,[t*.235,1.09,.528],[.036,.46,.495],.014),e.box(Na,[t*.235,1.195,.765],[.073,.064,.034],.007),e.box(Fa,[t*.235,1.194,.785],[.043,.026,.01]),e.box(za,[t*.292,1.086,.51],[.01,.038,.252]);e.box(Pa,[0,1.313,.521],[.181,.026,.056],.012);let t=(t,n,r,i)=>e.rod(za,[t,1.069+n,.762],[r,1.069+i,.762],.0115);for(let e of[-1,1])t(0,.112,e*.103,.06),t(e*.103,.063,e*.103,-.052),t(e*.106,-.05,0,-.108),t(e*.103,.061,0,.007);t(0,.007,0,-.109),t(-.05,.086,.054,.035)}function qa(e){let t=new Ua;t.oval(Ba,[0,.87,.028],[.419,.227,.307]);let n=-.034*e,r=-.096*e;t.rod(Ia,[0,.912,.021],[0,1.301+n,-.081+r],.18,.222),t.oval(Ia,[0,1.315+n,-.087+r],[.529,.245,.35]),t.rod(`#102d31`,[0,1.342+n,-.087+r],[0,1.47+n,-.119+r],.139,.119),t.oval(za,[0,1.281+n,-.067+r],[.534,.051,.465]);for(let i of[-1,1]){let a=[.229*i,1.311+n,-.08+r],o=[(.336+.043*e)*i,1.096+n,-.202+r*.17],s=[.337*i,1.096,-.473];t.oval(La,a,[.164,.18,.19]),t.rod(La,a,o,.084,.071),t.rod(za,[(.271+.017*e)*i,1.225+n,-.128+r*.67],[(.289+.024*e)*i,1.19+n,-.151+r*.54],.083),t.oval(Ia,o,[.154,.147,.15]),t.rod(Ia,o,s,.072,.051),t.oval(Na,s,[.119,.127,.145])}return t}function Ja(){let e=new Ua;e.oval(`#15242e`,[0,0,0],[.375,.403,.434]);for(let t of[-1,1]){let n=new q(.5,24,5,0,Ha,Math.PI/2+t*.166-.09,.18);e.add(n.rotateZ(Math.PI/2).scale(.381,.409,.44),La,[0,0,0])}e.oval(`#354f62`,[0,.017,-.103],[.362,.201,.31]),e.oval(`#7396a8`,[0,.066,-.131],[.309,.037,.204]),e.oval(Na,[0,-.119,-.046],[.336,.112,.363]),e.box(za,[0,-.038,.212],[.106,.026,.014],.005);for(let t of[-1,1])e.rod(`#344554`,[t*.163,0,-.068],[t*.191,0,-.068],.046),e.rod(Fa,[t*.19,0,-.068],[t*.196,0,-.068],.023);return e.mesh()}function Ya(){let e=document.createElement(`canvas`);e.width=128,e.height=256;let t=e.getContext(`2d`);t.scale(64,128);function n(e,n,r,i){t.save(),t.translate(e,n),t.scale(r,i);let a=t.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,`rgba(15, 18, 28, .85)`),a.addColorStop(1,`rgba(15, 18, 28, 0)`),t.fillStyle=a,t.fillRect(-1,-1,2,2),t.restore()}n(1,1,1,1),n(1,.455,.28,.22),n(1,1.545,.28,.22);let r=new V(new me(1.76,2.5),new k({map:new Me(e),transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=.025,r}function Xa(){function e(e){let t=new Ua;for(let n of[-1,1]){let r=e&&n<0,i=r?[-.308,.476,-.123]:[n*.258,.623,-.248],a=r?[-.386,.096,.046]:[n*.239,.375,.046],[o,s]=a;t.rod(Ba,[n*.139,.873,.04],i,.115,.097),t.oval(Ba,i,[.198,.195,.198]),t.rod(Ba,i,a,.098,.072),t.oval(Na,[o,s-.015,-.014],[.161,.164,.294]),t.box(`#ded5bd`,[o,s-.077,-.014],[.15,.036,.285],.016)}return t}return Za(e(!1),e(!0))}function Za(e,t){let n=e.mesh();return n.geometry.morphAttributes.position=[new x(t.positions,3)],n.geometry.morphAttributes.normal=[new x(t.normals,3)],n.updateMorphTargets(),n}function Qa(){let e=new j,t=new j,n=new Ua;Ga(n),Ka(n);let r=Wa(),i=Wa(),a=Za(qa(0),qa(1)),o=Ja(),s=Xa();r.position.set(0,.315,-.69),i.position.set(0,.315,.669);let c=new V(new Ma(.285,.071,.044,1,.021),new k({color:`#f63420`}));c.position.set(0,.731,.902);let l=new j,u=new j,d=Ya();l.add(a,o,s),l.position.y=-.87,u.add(l);let f=new j;f.add(n.mesh(),c),t.add(f,r,i);let p=Ya();p.scale.set(.68,1,.95),e.add(d,p,t,u);let m=0,h=1,g=0,_=0,v=0,y=0;return{root:e,update(e,n,l,b){m=(m-n*e/.315)%Ha,i.rotation.x=r.rotation.x=m;let x=Math.max(0,1-Math.abs(n)/1.7),S=Math.abs(n)/20,C=e>0?Math.max(-16,Math.min(9,(n-g)/e)):0;g=n,h+=(x-h)*(1-Math.exp(-e*14));let w=b?.lean??0,T=b?.spill,E=T?st(T.age):0,D=T?.side??1,O=T?.age!==void 0&&T.age<.65?Math.sin(Math.PI*T.age/.65)*.26:0,k=T?Math.min(1,T.age/.84)*(1-Math.max(0,T.age-2.3)):0,A=T?0:C*.0032,j=Math.ceil(e*90);for(let t=0;t<j;t++){let t=e/j;v+=((A-_)*178-v*19)*t,_+=v*t}let M=w*(1-E),ee=(Math.sin(m)*.004+Math.sin(m*2)*.002)*S-Math.abs(_)*.22;f.rotation.x=_,f.position.y=ee,t.rotation.z=M+D*E*1.37,t.position.y=E*.29;let te=.87*Math.cos(_)+ee;u.position.set(-Math.sin(M)*te+D*E*1.08,Math.cos(M)*te-.52*E+O,Math.sin(_)*.87-k*Math.min(1.75,(T?.speed??0)*.125)),u.rotation.set(_-E*1.49,-D*E*.32,M-D*.12*E,`ZXY`),p.visible=E>.035,p.position.set(u.position.x,.038,u.position.z),p.rotation.z=-D*E*.32,p.material.opacity=E,d.position.x=-E*D*.18,d.scale.x=1+E*.45,s.morphTargetInfluences[0]=h*(1-E);let ne=b?.steering??0;r.rotation.set(m,-ne*(.36-.28*S)+D*E*.35,0,`YXZ`),y+=(Math.min(1,S*.78+Math.max(0,_)*8+Math.abs(M)*.26)-y)*(1-Math.exp(-e*7)),a.morphTargetInfluences[0]=y;let N=.005*Math.sin(l*2.3);o.position.set(0,1.597+N-y*.034-ee*.4,-.135-y*.096),o.rotation.set(N*3-_*.55,M*.38-ne*.21+D*E*.52,-M*.54),c.material.color.setHex(b?.brake?0xff9774:0xe82216)}}}var $a=`#1d3049`,eo=`#81bfec`,to=`#161f2d`,no=`#d6ef34`,ro=`#fffef2`,io=`#e5f3fc`,ao=`#b7744f`,oo=`#ffc754`;function so(){let e=new Ua;e.box($a,[0,0,0],[.411,.19,.296],.074),e.box(eo,[0,.298,0],[.473,.493,.303],.093),e.box(to,[0,.088,0],[.432,.073,.32],.03),e.box(oo,[0,.088,.167],[.088,.053,.013],.005),e.box($a,[-.225,.066,0],[.066,.141,.114],.02),e.box(to,[.216,.07,0],[.064,.13,.163],.017),e.rod(ao,[0,.484,0],[0,.609,0],.088),e.box($a,[0,.385,.154],[.052,.259,.018]);for(let t of[-1,1]){e.rod(`#d3e6fa`,[.094*t,.523,.058],[.033*t,.434,.159],.036,.013),e.box($a,[.186*t,.537,0],[.116,.026,.125],.008),e.box(oo,[.21*t,.554,0],[.012,.006,.111]),e.box(no,[.14*t,.299,.142],[.192,.334,.067],.016),e.rod(no,[.157*t,.403,.155],[.157*t,.511,.058],.072,.043),e.box(io,[.142*t,.374,.177],[.044,.174,.012]);for(let n of[.175,.258])e.box(io,[.14*t,n,.177],[.193,.039,.014])}e.box(to,[-.156,.362,.2],[.091,.134,.043],.012),e.rod(to,[-.184,.41,.202],[-.2,.533,.18],.008);for(let t=0;t<3;t++)e.box(`#697687`,[-.156,.35+t*.019,.225],[.061,.008,.007]);return e.box(`#9d2125`,[-.155,.314,.224],[.024,.012,.006]),e.box($a,[.137,.334,.184],[.141,.055,.013],.003),e.box(ro,[.137,.334,.193],[.108,.012,.003]),e.oval(oo,[.093,.405,.191],[.049,.057,.015]),e.mesh()}function co(){let e=new Ua;e.oval(ao,[0,0,0],[.315,.381,.322]),e.oval(`#24232a`,[0,.048,-.055],[.329,.332,.273]);for(let t of[-1,1])e.oval(ao,[t*.154,0,0],[.052,.085,.068]),e.oval(`#281d19`,[t*.062,.01,.146],[.029,.027,.019]),e.rod(`#35251f`,[t*.032,.039,.151],[t*.094,.051,.126],.011,.007),e.rod(`#2a2022`,[t*.004,-.057,.152],[t*.066,-.074,.127],.018,.013);return e.oval(`#c58460`,[0,-.028,.151],[.052,.055,.046]),e.rod(`#743d36`,[-.032,-.094,.133],[.032,-.094,.133],.006),e.rod($a,[0,.082,0],[0,.15,0],.17,.181),e.oval(to,[0,.093,.126],[.344,.032,.25],.14),e.rod(ro,[0,.137,0],[0,.209,.022],.18,.219),e.oval(ro,[0,.208,.022],[.438,.079,.438]),e.oval($a,[0,.153,.204],[.09,.098,.031]),e.oval(oo,[0,.157,.218],[.064,.076,.02]),e.oval(`#b42539`,[0,.157,.23],[.029,.038,.008]),e.mesh()}function lo(e){let t=new Ua;if(e){t.box(ro,[0,.053,0],[.127,.129,.064],.03);for(let e=0;e<4;e++){let n=e-1.5;t.rod(ro,[.031*n,.09,0],[.039*n,.222-.022*Math.abs(n),0],.017,.014)}t.rod(ro,[.038,.031,0],[.108,.117,.011],.026,.018)}else t.oval(ro,[0,.046,0],[.137,.119,.132]),t.box(`#283447`,[0,.139,.041],[.123,.235,.083],.02),t.box(`#83e6ff`,[0,.187,.087],[.086,.064,.009]),t.oval(`#e14833`,[0,.124,.089],[.035,.035,.01]),t.rod(ro,[0,.233,.043],[0,.294,.043],.024),t.rod(ro,[-.117,.294,.1],[.071,.294,.019],.016),t.rod(ro,[-.061,.058,.027],[-.023,.094,.08],.022);return t.mesh()}function uo(e){let t=new Ua,n=new Ua,r=new Ua,i=new Ua,a=new Ua;t.rod($a,[0,0,0],[0,-.416,0],.111,.087),n.oval($a,[0,0,0],[.178,.18,.183]),n.rod($a,[0,0,0],[0,-.416,0],.091,.076),r.box(to,[0,-.03,.047],[.162,.104,.298],.045),r.box(`#292932`,[0,-.077,.047],[.17,.03,.303],.012),i.oval(eo,[0,0,0],[.176,.177,.179]),i.rod(eo,[0,0,0],[0,-.303,0],.084,.066),i.rod($a,[0,-.101,0],[0,-.176,0],.084,.082),i.box(`#df3b45`,[0,-.136,.082],[.055,.045,.009]),a.oval(eo,[0,0,0],[.137,.142,.136]),a.rod(eo,[0,0,0],[0,-.193,0],.067,.06),a.rod(ro,[0,-.179,0],[0,-.274,0],.069,.05);let o=i.mesh(),s=a.mesh(),c=lo(e<0);o.position.set(e*.261,.464,0),s.position.y=-.303,c.position.y=-.274,o.add(s),s.add(c);let l=t.mesh(),u=n.mesh(),d=r.mesh();return l.position.x=e*.115,u.position.y=d.position.y=-.416,l.add(u),u.add(d),{side:e,upper:o,lower:s,wrist:c,hip:l,knee:u,boot:d}}function fo(){let e=new Uint8Array(4096);for(let t=0;t<1024;t++){let n=Math.hypot(t%32-15.5,Math.floor(t/32)-15.5)/16;e[4*t+3]=Math.round(133*Math.max(0,1-n*n)**2)}let t=new Je(e,32,32);t.magFilter=L,t.needsUpdate=!0;let n=new V(new me(1.04,1.44),new k({map:t,transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.069,n}function po(e){let t=Math.min(1,Math.max(e,0));return t*t*(3-2*t)}function mo(e,t=1){let n=new j,r=so(),i=co(),a=fo(),o=[uo(-1),uo(1)];i.position.y=.715,r.add(i),n.add(r,a);for(let e of o)n.add(e.hip),r.add(e.upper);function s(n,r,i){for(let a of[.16,-.16,.56,-.56,.97,-.97,1.34,-1.34,1.72,-1.72]){let o=i+a*t,s=Math.sin(o),c=Math.cos(o),l=2.46;for(;l<7.9&&!e?.(n-s*l,r-c*l);)l+=.3;if(l>=7.9)return o}return i+t*1.36}let c;return{group:n,update(e,t,a,l,u){c??=s(e,t,a);let d=Math.max(0,u-.19),f=po((d-2.1)/.78),p=Math.min(.78,Math.max(0,d-2.1))/.78,m=2.12*(Math.min(2.1,d)+.78*(p-p**3+.5*p**4)),h=7.7388-m,g=e-Math.sin(c)*h,_=t-Math.cos(c)*h;n.visible=u>=.19,n.position.set(g,l(g,_)+.137,_),n.rotation.y=c;let v=1-f,y=m/1.32,b=Math.sin(y*2*Math.PI)*v,x=.911-.068*Math.cos(2*Math.PI*y)**2*v,S=po((u-1.5)/.68),C=po((u-2.64)/.68);r.position.set(0,x,0),r.rotation.set(.05*v,.083*b,-.032*b),i.rotation.set(.1+.13*f+.065*Math.sin(u*6)*C,-.085*b+.139*C,0);for(let{side:e,hip:t,knee:n,boot:r,upper:i,lower:a,wrist:s}of o){let o=(y+(e>0?.5:0))%1,c=Math.max(0,2*o-1),l=(.33-1.32*o+1.32*po(c))*v+e*.043*f,u=.112*Math.sin(Math.PI*c)*v,d=x-.092-u,p=Math.acos(Math.min(1,Math.hypot(d,l)/.832));t.position.y=x,t.rotation.x=-Math.atan2(l,d)-p,n.rotation.x=2*p,r.rotation.x=-t.rotation.x-n.rotation.x+.087*u;let m=e<0,h=m?S:C;i.rotation.x=(.89*l-.085)*(1-h)-(m?1.3:.57)*h,i.rotation.z=e*(.132+.31*h),a.rotation.x=-.37-(m?1.18:1.28)*h,s.rotation.x=-Math.PI-i.rotation.x-a.rotation.x+(m?3.14:3.28)*h}},dispose(){n.removeFromParent(),a.material.map?.dispose(),n.traverse(e=>{e instanceof V&&(e.geometry.dispose(),e.material.dispose())})}}}var ho=`#e1a24b`,go=`#2c3034`,_o=`#573227`,vo=`#c6ccc9`,yo=`#ffedbf`,bo=`#a64932`,xo=`#30221f`;function So(e,t){e.box(0,-.105,-.98,3.87,.5,1.9,`#a79e8e`),e.box(0,1.35,-1.79,3.78,2.6,.34,`#7b4227`),e.box(0,1.43,-1.6,3.41,1.9,.08,`#cf803e`),e.box(0,2.25,-1.54,3.44,.48,.14,`#9f522b`);for(let n of[-1,1])e.box(n*1.82,1.34,-1.12,.18,2.6,1.55,t),e.box(n*1.81,1.45,-.34,.08,2.2,.05,ho),e.box(n*1.81,.33,-.34,.23,.54,.14,go),e.drum(n*.95,2.31,-.84,.015,.015,.24,go),e.drum(n*.95,2.18,-.84,.2,.055,.16,`#8b4528`),e.drum(n*.95,2.14,-.84,.15,.17,.05,`#fff6cd`);for(let t of[1.17,1.64]){e.box(0,t,-1.4,3.4,.07,.3,_o);for(let n=-5;n<=5;n++){let r=n*.288,i=n%2==0?`#d64b28`:`#e9ba57`;if(n<1)e.drum(r,t+.04,-1.38,.086,.086,.23,i,7),e.drum(r,t+.27,-1.38,.09,.085,.05,yo,7);else for(let n=0;n<3;n++)e.drum(r,t+.04+n*.04,-1.38,.089,.13,.053,vo,7)}}e.box(-.37,.58,-.79,2.7,.88,.62,t),e.box(-.37,1.05,-.79,2.81,.09,.76,vo);for(let t of[.25,.92])e.box(-.37,t,-.48,2.69,.04,.03,ho);for(let t=-4;t<6;t++)e.box(-.5+t*.26,.59,-.479,.036,.63,.05,_o);for(let t=0;t<3;t++)e.drum(-1.17,1.09+t*.169,-.8,.26,.26,.166,vo,14),e.drum(-1.17,1.23+t*.169,-.8,.27,.27,.029,`#757c81`,14),e.box(-1.17,1.21+t*.169,-.8,.68,.039,.064,go);e.drum(-1.17,1.6,-.8,.264,.072,.095,vo,14),e.drum(-1.17,1.695,-.8,.059,.041,.043,go),e.drum(-.32,1.09,-.7,.23,.27,.05,`#f8eee0`,12);for(let t=0;t<7;t++){let n=t*2*Math.PI/7;e.drum(-.32+.177*Math.sin(n),1.14,-.7+.177*Math.cos(n),.073,.025,.09,yo,6)}e.drum(-.32,1.14,-.7,.074,.083,.063,`#cf4622`),e.box(.57,1.32,-.8,.41,.45,.26,`#d9af72`),e.box(.57,1.47,-.8,.42,.05,.28,`#b9834d`),e.box(.57,1.32,-.668,.13,.15,.01,t),e.box(0,2.97,-1.11,3.85,.84,1.53,_o);for(let n=0;n<16;n++){let r=(n-8)*.24,i=n%2==0?t:yo;e.quad([r,2.62,-.63],[r,2.4,-.02],[r+.24,2.4,-.02],[r+.24,2.62,-.63],i),e.box(r+.12,2.33,-.02,.24,.14,.035,i)}}function Co(e,t,n){e.drum(t,.12,n,.135,.22,.33,`#b95736`),e.drum(t,.42,n,.236,.236,.056,`#d67b52`),e.drum(t,.47,n,.2,.19,.014,xo);for(let r=0;r<8;r++){let i=r*Math.PI/4,a=(e,r)=>[t+Math.sin(i+e)*.205,r,n+Math.cos(i+e)*.205];e.quad([t,.47,n],a(-.29,.66),a(0,.8),a(.29,.66),r%2?`#497444`:`#2e5534`),e.drum(t+.13*Math.sin(i),.48,n+.13*Math.cos(i),.034,.06,.31+r%3*.07,`#42653b`,5),e.drum(t+.13*Math.sin(i),.78+r%3*.07,n+.13*Math.cos(i),.085,.051,.094,r%3?ho:`#e96024`,6)}}function wo(e,t,n){let r=[`#f4d69a`,`#c2cfc5`,`#e2a370`,`#f0e2c1`][n],i=`#be8a4b`;e.box(0,-.14,-.97,3.88,.52,1.93,`#918477`),e.box(0,.175,-1.06,2.3,.14,1.57,`#b9a697`),e.box(0,.3,-1.22,2.3,.14,1.25,`#d4c4ad`),e.box(0,1.52,-1.6,3.85,2.9,.71,r),e.box(0,1.53,-1.18,2.26,2.46,.18,_o);for(let n of[-1,1]){e.box(1.53*n,1.44,-1.03,.8,2.79,.85,bo);for(let t=0;t<16;t++){let r=.28+t*.148;e.box(1.53*n,r,-.602,.8,.014,.01,`#d39977`),e.box((1.41+t%2*.22)*n,r+.074,-.601,.015,.145,.01,`#d39977`)}e.box(1.53*n,.21,-1.04,.83,.25,1,_o),e.box(1.53*n,2.6,-1.04,.83,.21,1,_o),e.box(.533*n,1.435,-1.055,1.05,2.18,.135,t);for(let t=0;t<6;t++){let r=(.103+t*.17)*n;e.box(r,1.46,-.98,.027,2.08,.045,go),e.drum(r,2.53,-1.03,.024,.024,.205,i,5)}for(let t of[.43,1.41,2.43])e.box(n*.537,t,-.946,1.045,.084,.049,i);e.box(.124*n,1.26,-.895,.04,.29,.055,ho);for(let r of[.94,1.92])e.quad([n*.53,r+.31,-.931],[n*.84,r,-.931],[n*.53,r-.31,-.931],[n*.22,r,-.931],i),e.box(n*.53,r,-.927,.21,.21,.03,t);e.box(1.53*n,2.14,-.5,.055,.14,.26,go),e.drum(1.53*n,1.94,-.36,.098,.145,.29,`#fff1a5`,6),e.drum(1.53*n,2.23,-.36,.18,.025,.13,go,6),e.drum(1.53*n,1.89,-.36,.045,.122,.056,go,6),Co(e,n*1.51,-.287)}e.box(0,2.772,-1.07,3.9,.13,1.75,_o);for(let t=0;t<32;t++){let n=(t-16)*.12;e.quad([n,3.24,-1.83],[n,2.83,-.124],[n+.12,2.83,-.124],[n+.12,3.24,-1.83],t%3?bo:`#b85c42`),e.box(n+.06,2.804,-.15,.079,.07,.083,bo)}for(let t of[-1,1]){let n=t*1.919;e.quad([n,2.83,-1.83],[n,3.24,-1.83],[n,2.83,-.124],[n,2.83,-.124],_o)}e.box(0,2.46,-1.074,.16,.088,.18,ho),e.box(-1.52,1.37,-.6,.61,.34,.089,go),e.box(1.52,1.3,-.5,.12,.18,.11,_o),e.box(1.52,1.31,-.437,.058,.065,.03,yo)}function To(e,t,n,r){let i=new j,a=e===`pickup`,o=Math.abs(Math.trunc(r))%4,s=(a?[`#a82320`,`#115957`,`#8b3531`,`#1a4974`]:[`#274941`,`#354659`,`#743928`,`#483838`])[o],c=new we;a?So(c,s):wo(c,s,o);let l=Math.max(.8,t-1.65),u=Math.floor((l-.68)/.55);for(let e=0;e<u;e++)for(let t of[-1,1])c.box(t*.43,-.144,.55*e+.255,.845,.36,.535,(e+ +(t>0))%2?`#ab9c84`:`#b8ad96`);let d=c.geometry(),f=new Ve({vertexColors:!0,side:2}),p=new V(d,f),m=document.createElement(`canvas`);m.width=a?1024:256,m.height=a?208:128;let h=m.getContext(`2d`);h.fillStyle=a?s:`#193a65`,h.fillRect(0,0,m.width,m.height),h.strokeStyle=a?ho:`#fff8e6`,h.lineWidth=5,h.strokeRect(8,8,m.width-16,m.height-16),h.textAlign=`center`,h.textBaseline=`middle`,h.font=a?`bold 123px sans-serif`:`bold 61px sans-serif`,h.fillStyle=`#fff8e6`,h.fillText(a?n.toUpperCase():n,m.width/2,m.height*.54,m.width-54);let g=new Me(m);g.colorSpace=Ie,g.anisotropy=4;let _=new we;if(a){_.quad([-1.9,2.596,-.334],[1.9,2.596,-.334],[1.9,3.356,-.334],[-1.9,3.356,-.334],`white`);for(let e of[-1,1]){let t=e*1.934,n=-1.11+e*.74,r=-1.11-e*.74;_.quad([t,2.767,n],[t,2.767,r],[t,3.185,r],[t,3.185,n],`white`)}}else _.quad([-1.81,1.225,-.545],[-1.23,1.225,-.545],[-1.23,1.515,-.545],[-1.81,1.515,-.545],`white`);let v=_.geometry(),y=[0,0,1,0,1,1,0,1];v.setAttribute(`uv`,new x(a?[...y,...y,...y]:y,2));let b=new V(v,new k({map:g}));return p.position.z=b.position.z=-l,i.add(p,b),{group:i,dispose(){i.removeFromParent(),d.dispose(),f.dispose(),b.geometry.dispose(),b.material.dispose(),g.dispose()}}}function Eo(e){let t=Object.keys(it).map((e,t)=>({kind:`pickup`,variant:t,site:nt[e][0],label:it[e][0]})),n=new Map;function r(r,i,a,o,s){let c=e=>Math.hypot(e.curb[0]-a[0]-r,e.curb[1]-a[1]-i);function l({kind:t,site:r,variant:i,label:a}){if(n.has(r)||c(r)>130)return;let o=To(t,r.depth,a,i);n.set(r,o),o.group.rotation.y=Math.atan2(r.road[0]-r.curb[0],r.road[1]-r.curb[1]),e.add(o.group)}for(let e of t)l(e);s?.kind===`drop`&&l(s);for(let[e,t]of n){if(c(e)>160){t.dispose(),n.delete(e);continue}let r=e.curb[0]-a[0],i=e.curb[1]-a[1];t.group.position.set(r,o(r,i)+.15,i)}}function i(e,t){for(let[r,{group:i}]of n){let n=e-i.position.x,a=t-i.position.z;if(Math.abs(n)>14||Math.abs(a)>14)continue;let o=i.rotation.y,s=Math.cos(o),c=Math.sin(o),l=-(n*c+a*s)-Math.max(.8,r.depth-1.65);if(Math.abs(n*s-a*c)<2.18&&l>=-.2&&l<2.15)return!0}return!1}return{update:r,blocked:i,dispose(){for(let e of n.values())e.dispose();n.clear()}}}function Do(e,t,n){let r=new Map,i=e.index.array,a=e.attributes.position.array;if(n)for(let e=0;e<i.length;e+=3){let t=i[e]*3,n=Math.floor(a[t]/56)*1e4+Math.floor(a[t+2]/56),o=r.get(n);o||(o={bounds:new ke,indices:[]},r.set(n,o));let{min:s,max:c}=o.bounds;for(let t=e;t<e+3;t++){let e=i[t]*3;o.indices.push(i[t]),s.x=Math.min(s.x,a[e]),s.y=Math.min(s.y,a[e+1]),s.z=Math.min(s.z,a[e+2]),c.x=Math.max(c.x,a[e]),c.y=Math.max(c.y,a[e+1]),c.z=Math.max(c.z,a[e+2])}}return(n?Array.from(r.values(),({indices:t,bounds:n})=>{let r=new _e;return r.attributes=e.attributes,r.setIndex(t),r.boundingSphere=n.getBoundingSphere(new ve),r}):[e]).map(e=>{let n=new V(e,t);return n.receiveShadow=n.castShadow=!0,n})}var Oo=`#201e24`,ko=`#b7714f`,Ao=`#fff2d9`;function $(e,t,n,r,i,a,o,s,c=`box`){let l=new V(c===`box`?new He:c===`round`?new q(.5,12,10):new Xe(.5,.5,1,16),new Ve({color:t}));return l.position.set(n,r,i),l.scale.set(a,o,s),e.add(l),l}function jo(e,t,n,r){let i=new Ua,a=new Ua;if(e){i.box(`#344040`,[0,1.053,-.159],[.382,.57,.032],.008),i.box(`#506060`,[0,.911,-.182],[.22,.143,.012]),i.box(Ao,[0,1.186,-.18],[.139,.063,.011]);for(let e of[-1,1])i.rod(`#344040`,[.119*e,1.31,-.158],[.108*e,1.433,-.057],.022),a.rod(`#97531f`,[.082*e,-.112,0],[.04*e,-.034,0],.011);let e=new Ua;e.oval(`#f4ebd8`,[0,.139,.015],[.394,.258,.407]),e.oval(`#ae3f24`,[0,.101,-.165],[.351,.039,.249]),n.add(e.mesh()),a.rod(`#97531f`,[-.041,-.034,0],[.041,-.034,0],.013),a.box(`#e0a356`,[0,-.255,0],[.31,.297,.197],.009),a.box(`#b76e34`,[0,-.129,0],[.321,.042,.209]),a.oval(`#b73321`,[0,-.243,-.098],[.118,.118,.016]),a.box(Ao,[0,-.238,-.109],[.081,.019,.008])}else i.box(`#e4d7b0`,[0,1.112,-.159],[.014,.528,.014]),i.oval(`#373443`,[0,1.395,.067],[.45,.152,.308]),a.box(Oo,[.024,.053,-.023],[.107,.192,.023],.01),a.box(`#9cdcff`,[.024,.06,-.01],[.095,.165,.004]),a.oval(`#647988`,[-.006,.121,-.036],[.026,.026,.005]);t.add(i.mesh()),r.add(a.mesh())}function Mo(e,t,n){let r=new j,i=new j;r.add(i);let a=[`#ef611b`,`#216272`,`#7e2336`,t][e],o=e===1?`#284261`:`#373443`,s=[],c=[],l=[],u=new j,d=new j;u.position.y=1.63,i.add(u);let f=[$(i,a,0,1.09,0,.48,.63,.31,`tube`),$(i,a,0,1.34,0,.5,.24,.32,`round`)];$(i,ko,0,1.45,0,.16,.21,.17,`tube`),$(u,ko,0,0,0,.34,.42,.35,`round`),$(u,e===2?`#c2bbb1`:Oo,0,.09,.036,.37,.3,.36,`round`);for(let t of[-1,1]){$(u,Oo,t*.071,.01,-.16,.035,.034,.024,`round`);let r=new j,d=new j;s.push(r),c.push(d),i.add(r,d),r.position.set(t*.263,1.34,0),d.position.set(t*.117,.85,0);let p=new j;l.push(p),p.position.y=-.286,r.add(p);let m=e===2?Ao:a;f.push($(r,m,0,-.127,0,.147,.346,.157,`tube`),$(p,n===`seller`?ko:m,0,-.098,0,.126,.257,.136,`tube`)),$(p,ko,0,-.259,0,.106,.148,.103,`round`),$(d,o,0,-.185,0,.21,.44,.24,`tube`);let h=new j;h.position.y=-.39,d.add(h),$(h,o,0,-.19,0,.18,.4,.193,`tube`),$(h,e===1?Ao:Oo,0,-.39,-.042,.195,.14,.32,`round`)}if(n&&(d.position.y=-.259,l[0].add(d),jo(n===`seller`,i,u,d),$(u,`#744733`,0,-.069,-.151,.064,.015,.019)),e===1)$(i,Oo,0,1.58,.16,.31,.48,.19,`round`),$(i,Oo,0,1.33,.224,.21,.54,.15,`round`),$(i,Ao,-.2,1.18,.17,.055,.52,.06),$(i,Ao,-.235,.89,.23,.32,.42,.14),$(i,`#d44a23`,-.235,.93,.306,.12,.12,.016,`round`);else if(e===2){$(i,`#c6463b`,0,1.84,0,.37,.225,.38,`tube`).rotation.z=.13;for(let e=0;e<12;e++){let t=e*Math.PI/6;$(i,e%2?Ao:Oo,.185*Math.cos(t),1.83,.19*Math.sin(t),.065,.072,.06).rotation.z=.78}$(i,Ao,0,1.54,-.155,.18,.05,.04);for(let e of[.83,.87,1.35])$(i,`#af4b4d`,0,e,0,.49,.018,.32,`tube`)}let p=new V(new Xe(.42,.42,.01,20),new k({color:1709857,transparent:!0,opacity:.35})),m=n===`recipient`?$(u,Oo,0,.173,.155,.228,.217,.24,`round`):void 0,h=0,g=-1;return p.scale.z=.72,r.add(p),{root:r,body:i,shadow:p,dress(e){if(!m||g===e)return;g=e;let t=[`#215e77`,`#b04453`,`#bd722a`,`#3d7463`,`#77467e`,`#38415b`];for(let n of f)n.material.color.set(t[e%t.length]);m.visible=e%2==1,i.scale.y=.94+e%7*.017},pose:(e,t,r=!1,a=0,o=0)=>{let f=t?Math.sin(e)*.62:0;if(i.position.y=Math.abs(f)*.065,c.forEach((n,i)=>{n.rotation.x=i?f:-f,n.children[1].rotation.x=t?Math.min(0,Math.cos(e)*(i?1:-1))*.55:0,s[i].rotation.x=-n.rotation.x*.77,s[i].rotation.z=r&&i?2.45+.23*Math.sin(e):0}),!n)return;let p=n===`seller`;h+=(Number(r)-h)*(1-Math.exp(-a*6));let m=h*(1-o),g=Math.sin(e*.42);u.rotation.x=(p?-.05:-.49)*(1-m)+g*.038,u.rotation.y=(1-m)*(p?.25*Math.sin(e*.27):.34),s[1].rotation.set(.12+.25*m,0,.09+1.33*m+.48*o),l[1].rotation.set(.19,0,(1.21+.35*Math.sin(e*1.65))*m);let _=p?.25+m*.58:.42-m*.32,v=p?1.33+m*.61:2.25-m*1.04;s[0].rotation.set(_,p?0:-.24,0),l[0].rotation.x=v-_,d.rotation.x=(p?.066*Math.sin(e):-.42)-v,d.visible=o<.2}}}function No(e){let t=new j,n={"Snowman Café":`#813034`,"Himalayan Java":`#302520`,"French Bakery":`#284f66`,"Roadhouse Café":`#8a4a28`,"Kar.ma Coffee":`#416152`}[e]||Oo;$(t,n,0,1.68,0,6,3.4,.3);for(let n=-2;n<=2;n++)if($(t,`#284044`,n*1.14,1.37,.17,1.04,2.48,.1),$(t,`#f6be5c`,n*1.14,2.27,.25,.32,.25,.21,`round`),n!==0){if($(t,`#9b6940`,n*1.14,1,.3,1.04,.09,.33),e===`Roadhouse Café`)for(let e=0;e<3;e++)for(let r=0;r<5;r++)$(t,[`#ceb787`,`#46817f`,`#935332`,`#295f75`][(e+r+Math.abs(n))%4],n*1.14+(r-2)*.209,.25+.21*e,.233,.198,.2,.024);else if(e===`Snowman Café`||e===`French Bakery`)for(let r of[-.23,.23])$(t,Ao,n*1.14+r,1.06,.37,.39,.035,.29,`tube`),e===`French Bakery`?$(t,`#daa355`,n*1.14+r,1.14,.37,.35,.15,.2,`round`):($(t,`#522e25`,n*1.14+r,1.14,.37,.26,.15,.24,`tube`),$(t,`#fff0c3`,n*1.14+r,1.22,.37,.27,.024,.25,`tube`));else for(let e=-2;e<=2;e++)$(t,e%2?`#d29b52`:`#faf0c2`,n*1.14+e*.18,1.2,.3,.15,.32,.14)}else $(t,`#ccad78`,.37,1.24,.27,.04,.58,.07),$(t,`#a99986`,0,.08,.3,1.16,.15,.64);$(t,n,0,2.76,.54,6.13,.14,1.6).rotation.x=.14;for(let r=-9;r<=9;r++)$(t,r%2||e!==`French Bakery`?n:Ao,r*.32,2.58,1.32,.32,.26,.05);let r=document.createElement(`canvas`);r.width=1024,r.height=128;let i=r.getContext(`2d`);i.fillStyle=n,i.fillRect(0,0,1024,128),i.fillStyle=Ao,i.textAlign=`center`,i.font=`bold 79px Georgia`,i.fillText(e,512,93,970);let a=new Me(r);a.colorSpace=Ie;let o=new V(new me(5.9,.72),new k({map:a}));t.add(o),o.position.set(0,3.16,.38);let s=o.clone();s.material=o.material.clone(),s.material.side=2,s.scale.set(.29,.62,1),s.rotation.y=Math.PI/2,s.position.set(2.7,3.35,1.14),t.add(s);for(let e of[-1,1])$(t,`#b25531`,e*2.54,.24,.76,.47,.48,.47,`tube`),$(t,`#417338`,e*2.54,.72,.76,.68,.83,.61,`round`);return t}function Po(e,t){let n=e===0?Qa():Mo(e,Oo),r=Mo(3,[`#39728c`,`#ae4a32`,`#ac6933`,`#226a56`][t.person.length%4],e===0?`recipient`:void 0),i=e===0?Mo(3,`#dc6330`,`seller`):void 0,a=new j;i&&a.add(i.root),a.add(n.root,r.root);let o=e===1?No(t.name):void 0;o&&a.add(o);let s=0;return{group:a,update(e,a,c,l,u,d,f,p,m,h,g){let _=d(e,a)+(`update`in n?.11:.18);if(n.root.position.set(e,_,a),n.root.rotation.y=c,`update`in n){let t=Math.sin(c)*.68,r=Math.cos(c)*.68,i=Math.atan2(d(e-t,a-r)-d(e+t,a+r),1.36);n.root.rotation.set(i,c,0,`YXZ`),n.update(f,p,m,g)}else s+=f*p*2.7,n.pose(s,p>.01);if(g&&i){let t=!!g.hasGoal&&Math.hypot(e-l,a-u)<110;if(i.root.visible=t&&!h,r.root.visible=t&&h,t){let t=h?r:i;h&&r.dress(g.variant??Math.round(Math.abs(l+u*7)));let n=g.struckGoal&&g.spill?st(g.spill.age):0;if(t.root.position.set(l,d(l,u)+.15,u),t.body.rotation.x=n*1.5,t.shadow.position.z=.78*n,t.shadow.scale.z=.72+1.85*n,!n){let n=Math.atan2(l-e,u-a)-t.root.rotation.y;t.root.rotation.y+=Math.atan2(Math.sin(n),Math.cos(n))*(1-Math.exp(-f*8))}t.pose(m*5,!1,n===0&&Math.hypot(e-l,a-u)<16,f,n),t.body.position.y=.15*n}return}if(i){let n=(t.distance-15)*Math.sin(t.yaw),r=(t.distance-15)*Math.cos(t.yaw);h||(l-=n,u-=r),i.root.position.set(l+n,d(l+n,u+r)+.18,u+r),i.root.rotation.y=Math.atan2(l+n-e,u+r-a),i.pose(m*5,!1,!h&&Math.hypot(e-l-n,a-u-r)<8,f),i.root.visible=!h||Math.hypot(e-l-n,a-u-r)>6}let v=Math.hypot(e-l,a-u);if(r.root.position.set(l,d(l,u)+.18,u),r.root.rotation.y=Math.atan2(l-e,u-a),r.pose(m*6,!1,v<8,f),o){let e=t.target[0]*Math.cos(t.yaw)-t.target[1]*Math.sin(t.yaw)>0?-1:1;o.rotation.y=t.yaw-e*Math.PI/2,o.position.set(l+e*2.45*Math.cos(t.yaw),d(l,u),u-e*2.45*Math.sin(t.yaw))}},dispose(){a.traverse(e=>{e instanceof V&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())})}}}function Fo(e,t,n,r=Vi(new we,e,t,n).occupied){let i=[];function a(e,t,a,o){if(e*e+t*t>25600||i.some(n=>(e-n.x)**2+(t-n.z)**2<225)||r(e,t)||xa(e,t,n))return;let s=Math.cos(a),c=Math.sin(a),l=(n,r)=>[e+n*s-r*c,t+n*c+r*s],u=[l(-.85,-.72),l(.85,-.72),l(.85,.72),l(-.85,.72)];if(u.some(([e,t])=>r(e,t)))return;u.push(u[0]);let d=Math.round(n[0]*98625+e)*311+Math.round(n[1]*110810-t);i.push({x:e,z:t,angle:a,base:o,kind:Math.floor(Fe(d)()*3),ring:u})}for(let e of t){let t=Fe((e.road.osmWayId??123)*31);for(let n=10+t()*14;n<e.length-6;n+=35){let r=t()<.5?-1:1;for(let t of[r,-r]){let{x:r,z:i,angle:o}=e.at(n,t*(e.width/2+1.83));a(r,i,o+(t===1?Math.PI:0),.205)}}}for(let{kind:t,ring:n}of e)if(t===`local`||t===`lane`)for(let e=1;e<n.length;e++){let[r,i]=n[e-1],[o,s]=n[e],c=Math.hypot(o-r,s-i);if(c<10)continue;let l=Math.atan2(s-i,o-r);for(let e=6;e<c-3;e+=32)for(let n of[1,-1]){let u=n*(t===`lane`?2.1:3.2);a(r+((o-r)*e-(s-i)*u)/c,i+((s-i)*e+(o-r)*u)/c,l+(n===1?Math.PI:0),.04)}}return i.sort((e,t)=>e.x*e.x+e.z*e.z-t.x*t.x-t.z*t.z).slice(0,24)}function Io(e,{x:t,z:n,angle:r,base:i,kind:a}){let o=Math.cos(r),s=Math.sin(r),c=(e,r,a)=>[t+e*o-a*s,i+r,n+e*s+a*o],l=(t,n,i,a,o,s,l)=>e.box(...c(t,n,i),a,o,s,l,r),u=(t,n,r,i,a,o,s,l=7)=>e.drum(...c(t,n,r),i,a,o,s,l),d=[`#a33128`,`#186460`,`#2b5480`][a],f=`#323131`,p=`#d5d2c8`,m=`#ffe5ab`,h=Math.hypot(t,n)<95;l(0,.63,.25,1.62,.52,.75,d),l(0,.92,.25,1.77,.07,.81,p),l(0,.41,.25,1.67,.075,.78,f);for(let t of[-1,1]){l(.76*t,1.52,.01,.045,1.46,.045,p);for(let n of[-.04,.55]){let r=(e,r)=>c(.62*t+r*Math.cos(e*Math.PI/5),.228+r*Math.sin(e*Math.PI/5),n);for(let t=0;t<5;t++)e.quad(r(t,.226),r(t+1,.226),r(9-t,.226),r(10-t,.226),f);h&&l(.62*t,.23,n,.134,.134,.07,p)}}l(0,2.22,.12,2.03,.07,1.72,d);for(let e=-5;e<=5;e++)l(e*.184,2.1,.94,.181,.2,.03,e%2?m:d);e.quad(c(-.76,.435,.631),c(.76,.435,.631),c(.76,.844,.631),c(-.76,.844,.631),`white`),wi(e,43+a);let g=[`#537278`,`#c74b39`,`#92733b`][a],_=[`#b77551`,`#c48962`,`#a86b46`][a];for(let e of[-1,1])l(e*.107,.43,-.35,.17,.86,.2,`#34373e`),l(e*.245,1.2,-.31,.12,.36,.16,g),l(e*.245,1.08,-.095,.1,.115,.4,_);if(u(0,.78,-.35,.23,.248,.63,g),l(0,1.06,-.149,.32,.58,.074,m),u(0,1.36,-.35,.08,.09,.12,_),u(0,1.45,-.33,.12,.174,.29,_,9),u(0,1.67,-.35,.181,.138,.12,f,9),h){if(a===0)u(0,1.69,-.35,.188,.174,.112,m,10),l(0,1.704,-.17,.27,.024,.178,m);else if(a===1){u(.02,1.72,-.46,.098,.12,.17,f,8),u(0,1.365,-.34,.166,.165,.064,`#d99c47`);for(let e of[-1,1])u(.166*e,1.501,-.328,.026,.015,.081,`#f2c67a`,5)}else u(0,1.73,-.34,.186,.16,.138,`#a84641`,8),u(0,1.787,-.34,.185,.184,.028,m,8),l(0,1.548,-.19,.123,.026,.021,f);for(let e of[-1,1])l(e*.06,1.596,-.192,.029,.02,.02,f);l(0,1.533,-.196,.072,.013,.014,`#73362b`)}if(a===0){u(-.37,.956,.3,.235,.235,.37,p,12);for(let e of[1,1.14,1.29])u(-.37,e,.3,.246,.246,.023,`#858985`,12);u(-.37,1.326,.3,.24,.066,.098,`#f2f1df`,12),u(-.37,1.424,.3,.05,.05,.034,f);for(let e of[.23,.46])u(e,.96,.34,.081,.095,.19,e<.3?`#ae351e`:`#b98136`)}else if(a===1)for(let e=-1;e<=1;e++)if(l(e*.52,1,.32,.48,.105,.5,`#bd8a52`),h)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)u(e*.52+t*.145,1.05,.32+n*.14,.076,.05,.119,[`#e7a427`,`#b72c1c`,`#88a245`][e+1],5);else l(e*.52,1.07,.32,.43,.11,.4,[`#e7a427`,`#b72c1c`,`#88a245`][e+1]);else{u(.44,.96,.3,.17,.18,.41,p),u(.44,1.36,.3,.19,.09,.06,f);for(let e=0;e<5;e++)u(e*.155-.62,.96,.43,.049,.063,.14,m,6)}}function Lo(e){return Math.atan2(Math.sin(e),Math.cos(e))}function Ro(e,t,n){return e+Math.sign(t-e)*Math.min(n,Math.abs(t-e))}function zo(e=0){return{speed:0,yaw:e,steering:0,lean:0,braking:!1}}function Bo(e,t,n,r,i,a){if(t<=0)return;let o=Math.ceil(t*90),s=t/o;r=Math.max(-1,Math.min(1,r)),n=Math.max(-1,Math.min(1,n));for(let t=0;t<o;t++){e.steering=Ro(e.steering,n,s*(n===0?8:5.8));let t=e.speed*r<0;e.braking=i||t;let o=i?0:r*(r>0?20:4.4),c=i?17.5:t?11:r===0?3.2:r<0?4.5:7.4;e.speed=Ro(e.speed,o,s*c);let l=Math.abs(e.speed),u=(1.96-Math.min(1,l/20)*1.02)*(e.speed<0?-1:1),d=-e.steering*u;e.yaw=Lo(e.yaw+d*s);let f=Math.atan(d*e.speed*.065)*.54;if(e.lean+=(f-e.lean)*(1-Math.exp(-s*9)),e.speed!==0&&!a(-Math.sin(e.yaw)*e.speed*s,-Math.cos(e.yaw)*e.speed*s)){e.speed=0,e.braking=!0;break}}}function Vo(e,t){let n=new Map,r=(e,t)=>Math.floor(e/12)*1e4+Math.floor(t/12);for(let t of e){if(t.length<3)continue;let e=1/0,r=-1/0,i=1/0,a=-1/0;for(let[n,o]of t)e=Math.min(e,n),r=Math.max(r,n),i=Math.min(i,o),a=Math.max(a,o);for(let o=Math.max(-26,Math.floor(e/12));o<=Math.min(26,Math.floor(r/12));o++)for(let e=Math.max(-26,Math.floor(i/12));e<=Math.min(26,Math.floor(a/12));e++){let r=o*1e4+e,i=n.get(r);i?i.push(t):n.set(r,[t])}}function i(e,t){return!!n.get(r(e,t))?.some(n=>Bi([e,t],n))}function a(e,n){return!!t?.(e,n)||i(e,n)||i(e+.4,n)||i(e-.4,n)||i(e,n+.4)||i(e,n-.4)}function o(e,t,n,r){let i=Math.sin(n),o=Math.cos(n);for(let n=.35;n<r+.5;n+=.35)if(a(e+n*i,t+n*o))return Math.max(.12,n-.56);return r}return{blocked:a,cameraRange:o}}function Ho(e,t,n){let r=[],i=[],a=[],o=[];for(let{kind:t,ring:s}of e){if(t===`water`&&i.push(s),Ca(t)&&s.length===2&&r.push(Ea(s)),t===`river`||t===`local`||t===`lane`)for(let e=1;e<s.length;e++){let n=s[e-1],r=s[e];Fi([0,0],n,r)>285||(t===`river`?a.push([n,r]):o.push([n,r,t===`local`?2.25:1]))}if(t!==`building`||s.length<4)continue;let e=s.length-1,c=0,l=0,u=0;for(let t=0;t<e;t++)c+=s[t][0]/e,l+=s[t][1]/e,u+=s[t][0]*s[t+1][1]-s[t+1][0]*s[t][1];Math.abs(u)>=19&&Math.hypot(c,l)<280&&!xa(c,l,n)&&r.push(s)}let s=Vo(r,(e,t)=>xa(e,t,n)),c=Vo(i),l=Vo(Fo(e.filter(wa),t,n).map(e=>e.ring));function u(e,n){if(l.blocked(e,n))return!0;let r=[e,n];return!s.blocked(e,n)&&!c.blocked(e,n)&&!a.some(([e,t])=>Fi(r,e,t)<6)||t.some(e=>e.segments.some(({a:t,b:n})=>Fi(r,t,n)<e.width*.5))?!1:!o.some(([e,t,n])=>Fi(r,e,t)<n)}return{blocked:u,cameraRange:s.cameraRange}}function Uo(){let e=new _e,t=new x(new Float32Array(1980),3);e.setAttribute(`position`,t);let n=new k({color:`#ffd253`,transparent:!0,opacity:.86,side:2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3}),r=new V(e,n);r.frustumCulled=!1;let i,a,o,s,c=0;function l(e,n){t.setXYZ(c++,e,s(e,n)+.205,n)}function u(n,u,d,f){if(i===n&&o===d&&u===a)return;i=n,o=d,s=f,a=u,c=0;let[p,m]=d;if(u&&Math.hypot(u[0]-p,u[1]-m)<320){let e=u[0]-p,t=u[1]-m,n=(n,r)=>l(e+Math.cos(n)*r,t+Math.sin(n)*r);for(let e=0;e<48;e++){let t=Math.PI*e/24,r=Math.PI*(e+1)/24;n(t,2.6),n(t,2.82),n(r,2.6),n(r,2.6),n(t,2.82),n(r,2.82)}}if(n&&u){let e=3;for(let t=1;t<n.length&&c<620;t++){let[r,i]=n[t-1],a=n[t][0]-r,o=n[t][1]-i,s=Math.hypot(a,o);if(s<.001)continue;let d=a/s,f=o/s;for(;e<s&&c<620;e+=6.8){let t=r-p+d*e,n=i-m+f*e;if(Math.hypot(t+p-u[0],n+m-u[1])<3)continue;let a=(e,r)=>l(t+d*e-f*r,n+f*e+d*r);for(let e of[-.54,.54])a(.38,0),a(-.08,e),a(-.36,e),a(-.36,e),a(.1,0),a(.38,0)}e-=s}}e.setDrawRange(0,c),t.needsUpdate=!0,r.visible=c>0}return{mesh:r,update:u,dispose(){e.dispose(),n.dispose()}}}function Wo(e,t){let n={position:new W(e.position,3),normal:new W(e.normal,3),color:new W(e.color,3,!0),uv:new W(e.uv,2,!0)};return e.parts.map(({index:e,sphere:r})=>{let i=new _e;i.attributes=n,i.setIndex(new W(e,1)),i.boundingSphere=new ve(new G().fromArray(r),r[3]);let a=new V(i,t);return a.castShadow=a.receiveShadow=!0,a})}function Go(e){let t,n=!1,r;function i(){n=!0,t?.terminate(),t=void 0,r?.()}async function a(a,o,s,c,l){if(!n&&globalThis.Worker)try{let n=t??=new Worker(new URL(new URL(`rideDistrict.worker-DeqWbNR0.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),u=[];for(let e=-50;e<=50;e++)for(let t=-50;t<=50;t++)u.push(l(t*10,e*10));let d=new Float32Array(16641);for(let e=0;e<129;e++)for(let t=0;t<129;t++)d[t+129*e]=c((t-64)*12,(e-64)*12);let f={features:a,origin:o,roads:s.map(e=>e.road),cover:u,heights:d},p=await new Promise((e,t)=>{let a=setTimeout(i,12e3),o=t=>{clearTimeout(a),n.onmessage=n.onerror=n.onmessageerror=null,r=void 0,e(t)};r=o,n.onmessage=({data:e})=>o(e),n.onmessageerror=i,n.onerror=i;try{n.postMessage(f,[d.buffer])}catch(e){t(e)}});if(p)return Wo(p,e)}catch{i()}}return{build:a,stop:i}}var Ko={source:`city`,"source-layer":`city`,minzoom:15};({...Ko}),{...Ko},{...Ko},{...Ko},{...Ko};function qo(e){let t=e.coordinates,n=t.slice(1).map(([e,n],r)=>Math.hypot((e-t[r][0])*.885,n-t[r][1])),r=n.reduce((e,t)=>e+t,0)/2;for(let e=0;e<n.length;e++){if(r<=n[e]&&n[e]>0){let i=r/n[e],[a,o]=t[e];return[a+(t[e+1][0]-a)*i,o+(t[e+1][1]-o)*i]}r-=n[e]}return t[0]}function Jo([e,t],n,r){let i,a=1/0;for(let o of n)if(!(o.width<5))for(let{a:n,b:s,start:c,end:l}of o.segments){let u=l-c;if(u<.01)continue;let d=(s[0]-n[0])/u,f=(s[1]-n[1])/u,p=e-n[0],m=t-n[1],h=Math.max(0,Math.min(u,p*d+m*f)),g=Math.hypot(p-h*d,m-h*f);g>o.width/2+r||g>=a||(a=g,i={path:o,along:c+h,offset:m*d-p*f})}return i}function Yo(e,t,n,r,i){let{x:a,z:o,angle:s}=t.at(n);if(Math.hypot(a,o)>345||r.some(([e,t])=>(a-e)**2+(o-t)**2<i*i))return;r.push([a,o]);let c=Math.cos(s)*1.19,l=Math.sin(s)*1.19,u=Math.max(4,Math.floor((t.width-.7)/.86));for(let t=0;t<u;t++)e.strip([a-c,o-l],[a+c,o+l],.42,.136,t%3?`#e4ddc9`:`#d4cfc3`,(t-(u-1)/2)*.86)}function Xo(e,t,n,r){let i=Math.cos(r),a=Math.sin(r),o=(e,r,o)=>[t+i*e-a*o,r,n+a*e+i*o];return{box:(t,n,i,a,s,c,l)=>e.box(...o(t,n,i),a,s,c,l,r),at:o}}var Zo=`#485359`,Qo=`#232c32`,$o=`#f1eddb`,es=`#20538c`;function ts(e,{box:t,at:n}){let[r,,i]=n(0,0,0);e.drum(r,-.1,i,.109,.066,4.68,Zo,7),t(0,.35,0,.35,.45,.35,`#8e887a`);for(let t=0;t<4;t++)e.drum(r,.66+.4*t,i,.109-.0035*t,.107-.0035*t,.18,`#ebaf36`,7);t(0,4.43,.49,.12,.12,1.13,Zo),t(0,3.72,.94,.23,1.31,.51,Qo),t(-.118,3.72,.94,.022,1.26,.47,`#d4c199`),t(-.138,3.72,.94,.029,1.22,.43,Qo);for(let[r,i]of[`#762e2a`,`#96571f`,`#4aecac`].entries()){let a=4.103-r*.383;t(-.231,a+.153,.94,.19,.038,.35,Zo);let o=e=>n(-.16,a+Math.cos(e*Math.PI/5)*.135,.94+Math.sin(e*Math.PI/5)*.135);for(let t=0;t<5;t++)e.quad(o(2*t),o(2*t+1),o(2*t+2),n(-.17,a,.94),i)}}function ns({box:e},t){if(e(0,1.48,0,.084,3.12,.084,Zo),e(0,.345,0,.22,.39,.22,`#a09c8b`),e(0,2.64,0,.77,.93,.097,$o),e(0,2.64,.015,.71,.86,.086,es),t){e(0,2.68,.06,.46,.49,.018,$o),e(0,2.735,.072,.389,.19,.014,Qo),e(0,2.87,.072,.217,.04,.014,es);for(let t of[-1,1])e(t*.155,2.507,.073,.077,.055,.015,Qo),e(t*.152,2.402,.062,.074,.085,.022,$o)}else e(-.13,2.64,.067,.092,.553,.024,$o),e(.03,2.72,.067,.31,.38,.024,$o),e(.013,2.717,.084,.178,.202,.02,es)}function rs({box:e}){for(let t of[-1.18,1.18])e(t,1.38,-.3,.086,2.82,.1,Zo),e(t,2.64,.19,.09,.09,1.38,Zo),e(t,.287,.05,.072,.86,.49,Zo);e(0,2.763,.17,2.95,.147,1.47,`#4f7f89`),e(0,2.704,.91,3,.18,.066,es),e(0,2.623,.91,3,.036,.075,$o);for(let t=0;t<5;t++)e(0,.76+t*.134,-.273,2.34,.094,.054,`#8aa2a1`);for(let t of[-.12,.033,.186])e(0,.716,t,2.59,.073,.134,`#965f3b`)}function is({box:e}){for(let t=-1;t<=1;t++){let n=t*.8;for(let t of[-.36,.36])e(n,.48,t,.068,1.23,.068,Zo),e(n,.92,t,.072,.11,.072,`#e6ad34`);e(n,1.09,0,.071,.061,.78,Zo)}}function as(e,t,n,r){let i=new Set,a=[],o=[];for(let{kind:s,ring:c}of t){if(s!==`signal`&&s!==`crossing`&&s!==`busStop`&&s!==`bikeParking`||!c[0]||Math.hypot(...c[0])>275)continue;let t=s+`:`+c[0].join(`,`);if(i.has(t))continue;i.add(t);let l=s===`bikeParking`,u=Jo(c[0],n,l?15:s===`crossing`?1.2:7);if(!u)continue;let{path:d,along:f,offset:p}=u;if(s===`crossing`){Yo(e,d,f,a,5.4);continue}let m=s===`signal`,h=m&&d.road.direction===`one-way`||p<=.1?-1:1,g=m?.58:l?Math.max(1.65,Math.abs(p)-d.width/2):1.68;for(let t of m?[0,3,-3,6,-6,9,-9,12,-12]:[0,2.6,-2.6,5,-5]){let n=f+h*t;if(n<0||n>d.length)continue;let{x:i,z:a,angle:s}=d.at(n,h*(d.width/2+g));if(r.occupied(i,a)||o.some(([e,t])=>(i-e)**2+(a-t)**2<12))continue;let c=Xo(e,i,a,s+(h>0?Math.PI:0)),u=(e,t)=>{let[n,,i]=c.at(e,0,t);return!r.occupied(n,i)};if(!m&&(!u(-.4,0)||!u(.4,0)))continue;o.push([i,a]);let p=e.positions.length;if(m)ts(e,c);else{ns(c,!l);let[t,,n]=c.at(-1.95,0,0),o=l?.92:1.46;if([-o,0,o].every(e=>u(e-1.95,-.46)&&u(e-1.95,.52))){let o=Xo(e,t,n,s+(h>0?Math.PI:0));l?is(o):rs(o),r.reserve([[i,a],[t,n]],1.32,!1)}}e.levelFrom(p,i,a),r.reserve([[i,a],[i,a]],.6,!1);break}}for(let t of n)if(!(t.width<5||t.length<=35))for(let n of[7.17,t.length-6.83])Yo(e,t,n,a,12)}var os=()=>({green:!1,color:`#baab96`});async function ss(){let e=await new Ce().loadAsync(`./terrain/centre-s2.webp`),t=document.createElement(`canvas`),n=t.width=t.height=1536,r=t.getContext(`2d`);r.drawImage(e.image,0,0),e.dispose();let i=r.getImageData(0,0,n,n).data;return([e,t])=>(r,a)=>{let o=Math.floor((e+r/98625-85.242)*n/.16),s=Math.floor((27.773-t+a/110810)*n/.14);if(o<0||s<0||o>=n||s>=n)return os(r,a);let c=(o+s*n)*4,l=i[c],u=i[c+1],d=i[c+2],f=u>l+1&&u>d+4,p=Math.min(6,Math.floor((l+u+d)/58));return{green:f,color:f?[`#405335`,`#566739`,`#6d793c`,`#82904c`,`#93974e`,`#99955a`,`#a7a465`][p]:[`#757063`,`#857966`,`#94856f`,`#9c8d79`,`#afa08c`,`#b6a692`,`#c1b39f`][p]}}}var cs=[`#fffaf4`,`#e6dbcc`,`#ebedef`,`#eed3ba`,`#f2eddb`,`#d6ccc5`],ls=[0,1,3,4],us=[`#b5a79a`,`#bbb3a9`,`#bfada1`,`#aab5b1`,`#889eac`,`#c49782`],ds=[85.3168186,27.7075063],fs=[85.31531,27.70781];function ps(e,t){let n=new Map;function r([e,t],[r,i],a){if(Math.min(e,r)>240||Math.max(e,r)<-240||Math.min(t,i)>240||Math.max(t,i)<-240)return;let o=Math.ceil(Math.hypot(r-e,i-t)/4);for(let s=0;s<o;s++){let c=e+(r-e)*s/o,l=t+(i-t)*s/o,u=Math.floor(c/24)*1e3+Math.floor(l/24),d=n.get(u);d||n.set(u,d=[]),d.push([c,a,l])}}for(let{kind:t,ring:n}of e)if(t===`local`||t===`lane`)for(let e=1;e<n.length;e++)r(n[e-1],n[e],2);for(let e of t)for(let t of e.segments)r(t.a,t.b,e.width/2);return(e,t,r,i)=>{let a=Math.floor(e/24)*1e3+Math.floor(t/24);for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=n.get(a+o*1e3+s);if(c)for(let[n,a,o]of c){let s=(n-e)*r+(o-t)*i;if(s>0&&s<a+7&&Math.abs((o-t)*r-(n-e)*i)<Math.max(2.6,s*.62))return!0}}return!1}}function ms(e){let t=new Map,n=e=>Math.floor(e/14);for(let r of e){if(r.kind!==`building`)continue;let e=225,i=225,a=-225,o=-225;for(let[t,n]of r.ring)e=Math.min(e,t),a=Math.max(a,t),i=Math.min(i,n),o=Math.max(o,n);if(!(e>=225||a<=-225||i>=225||o<=-225))for(let s=n(e);s<=n(a);s++)for(let e=n(i);e<=n(o);e++){let n=s*1e3+e,i=t.get(n);i?i.push(r):t.set(n,[r])}}return(e,r)=>{let i=t.get(n(e[0])*1e3+n(e[1]));if(i){for(let t of i)if(t.ring!==r&&Bi(e,t.ring))return!0}return!1}}function hs(e,t,n,r,i,a,o,s,c,l,u,d,f,p=`white`){let m=(e,o,s=0)=>t(n+r*e/240,i+a*(1-o/240),s),h=(t,n,r,i,a=0)=>{e.quad(m(t,i,a),m(r,i,a),m(r,n,a),m(t,n,a),p),Ei(e,o,t,n,r,i,s)},g=240-c;h(0,0,c,240),h(g,0,240,240),h(c,0,g,l),h(c,u,g,240),h(c,l,g,u,d);for(let t of[c,g])e.quad(m(t,u),m(t,u,d),m(t,l,d),m(t,l),f);for(let t of[l,u])e.quad(m(c,t),m(g,t),m(g,t,d),m(c,t,d),f)}function gs(e,t,n,r,i,a){let o=r+.44;for(let s of[-1,1]){let c=n+s*.041;e.quad(t(c,r,.14),t(c,r,1.44),t(c,o,1.44),t(c,o,.14),`white`),Ei(e,i,0,0,240,61,s!==a)}for(let i of[.14,1.44])e.quad(t(n-.041,r,i),t(n+.041,r,i),t(n+.041,o,i),t(n-.041,o,i),`#6b5d53`);for(let i of[r,o])e.quad(t(n-.041,i,0),t(n+.041,i,0),t(n+.041,i,1.44),t(n-.041,i,1.44),`#584e46`)}function _s(e,t,n,r,i,a,o,s){let c=`#383c40`,l=Math.min(8,n-.48),u=(n-l)*.5,d=u+l;e.box(...t(n/2,i,.51),l,.18,1.08,a,r),e.quad(t(u,i-.09,0),t(d,i-.09,0),t(d,i-.09,1.05),t(u,i-.09,1.05),`#968477`);for(let n of[.48,.92])e.quad(t(u,i+n,1),t(d,i+n,1),t(d,i+n+.06,1),t(u,i+n+.06,1),c);for(let n=0,r=Math.ceil(l/(o?.54:1.5));n<=r;n++){let a=u+n*l/r;e.quad(t(a-.025,i,1),t(a+.025,i,1),t(a+.025,i+.95,1),t(a-.025,i+.95,1),c)}for(let n of[u,d])e.quad(t(n,i+.92,0),t(n,i+.92,1),t(n,i+.98,1),t(n,i+.98,0),c);if(!o)return;let f=Fe(s);if(f()<.54){let n=f()<.5?u+.67:d-.67;e.box(...t(n,i+.26,.74),1.02,.34,.36,`#a35637`,r),e.box(...t(n,i+.417,.74),1.1,.083,.41,`#bf724c`,r);for(let r=0;r<7;r++){let a=n+(f()-.5)*.94,o=i+.59+f()*.35,s=.68+f()*.14,c=a+(f()-.5)*.45;e.quad(t(a-.052,i+.45,s),t(a+.052,i+.45,s),t(c+.087,o-.09,s+.14),t(c,o,s+.12),r%2?`#46613b`:`#739151`)}}else if(f()<.55){let n=[`#a0493d`,`#d0b692`,`#546c86`,`#de995c`],r=u+(l-1.18)*f(),a=n[Math.floor(f()*n.length)],o=(n,a,o)=>{let s=(e,n)=>t(e,i+.985-n,1.012+n*.13);e.quad(s(r,n),s(r+.99,n),s(r+.99,a),s(r,a),o)};o(0,.56,a),o(.56,.601,`#efe0bf`),o(.601,.66,a)}}function vs(e,t,n,r){let i=`#a9aba7`;e.quad(t(-3.4,.16,1.28),t(-1.98,.16,1.28),t(-1.98,1.15,-1.02),t(-3.4,1.15,-1.02),`white`),wi(e,61);for(let n of[-3.31,-2.07])e.quad(t(n-.04,0,-1.04),t(n+.04,0,-1.04),t(n+.04,1.15,-1.04),t(n-.04,1.15,-1.04),`#55554f`),e.quad(t(n,0,-1.04),t(n,0,-.96),t(n,1.15,-.96),t(n,1.15,-1.04),`#55554f`);if(e.box(...t(-2.69,.11,1.28),1.48,.22,.1,i,n),!r){e.box(...t(-2.69,1.27,-1.08),1.58,.36,.38,i,n);return}let a=(e,n)=>t(e,1.29+.235*Math.cos(n*Math.PI/4),-1.09+.235*Math.sin(n*Math.PI/4));for(let n=0;n<8;n++){e.quad(a(-3.48,n),a(-1.9,n),a(-1.9,n+1),a(-3.48,n+1),i);for(let r of[-3.48,-1.9]){let i=t(r,1.29,-1.09);e.quad(i,a(r,n),a(r,n+1),i,`#384558`)}}}function ys(e,t,n,r,i,a,o,s,c,l){let u=Fe(c),d=Math.cos(r),f=Math.sin(r),p=s>2.45&&u()<.71,m=p?2.52:0,h=Math.min(1.35,s-(p?2.45:1.22))*((c>>>16)/65535),g=t+d*h,_=n+f*h,v=(e,t,n)=>[g+e*d-n*f,i+t,_+e*f+n*d],y=(e,t,n)=>v(e-h,t,n);if(p&&(e.box(...v(0,1.18,0),3.32,2.36,2.88,o,r),e.box(...v(0,2.44,0),3.61,.16,3.18,a,r),e.quad(v(-.4,.03,1.45),v(.46,.03,1.45),v(.46,2.02,1.45),v(-.4,2.02,1.45),`#4a413a`),l))for(let t of[-1,1]){let n=(n,r,i,a,o,s)=>e.quad(v(t*o,i,n),v(t*o,i,r),v(t*o,a,r),v(t*o,a,n),s);n(-.89,.89,.94,1.97,1.67,a),n(-.8,.8,1.02,1.89,1.69,`#344754`);for(let e of[-.4,0,.4])n(e-.024,e+.024,1.02,1.89,1.701,a)}let b=u()<.84?`#2d3235`:`#4783a0`;if(!l)e.drum(g,i+m,_,.72,.69,1.34,b,7);else{e.box(...v(.79,m+.735,0),.058,1.47,.058,`#657477`,r),e.box(...v(.56,m+1.44,0),.52,.065,.07,`#819194`,r);let t=(e,t,n=.72)=>[g+n*Math.cos(2*Math.PI*e/8),i+m+t,_+n*Math.sin(2*Math.PI*e/8)];for(let n=0;n<8;n++){e.quad(t(n,0),t(n,1.19),t(n+1,1.19),t(n+1,0),b),e.quad(t(n,1.19),t(n,1.38,.4),t(n+1,1.38,.4),t(n+1,1.19),b);for(let r of[.16,.6,1.03])e.quad(t(n,r,.74),t(n,r+.06,.74),t(n+1,r+.06,.74),t(n+1,r,.74),`#444847`)}e.drum(g,i+m+1.38,_,.4,.4,.1,`#1c2225`,9)}if(s>4.05&&u()<.57&&vs(e,y,r,l),l&&s>3.5&&u()<.5){for(let t of[-1.7,1.7])e.box(...y(t,.84,2.56),.06,1.68,.06,`#54453d`,r);e.box(...y(0,1.64,2.56),3.4,.03,.03,`#393936`,r);let t=[`#a73832`,`#e8dac5`,`#eeab52`,`#61818e`,`#ebd7bf`];for(let n=0;n<5;n++){let r=n*.62-1.51,i=.6+u()*.49;e.quad(y(r,i,2.68),y(r+.54,i,2.68),y(r+.54,1.64,2.56),y(r,1.64,2.56),t[n])}}}function bs(e,t,n,r,i,a,o,s){let c=Math.cos(i),l=Math.sin(i),u=(e,i,a)=>[t+e*c-a*l,r+i,n+e*l+a*c],d=a/2+.55,f=o/2+.5,p=Math.max(.12,d-f*.7),m=Math.min(2.9,f*.57);for(let t of[-1,1]){let n=u(-d,0,f*t),r=u(d,0,f*t),a=u(p*t,m,0);e.quad(n,r,u(p,m,0),u(-p,m,0),`white`),wi(e,s),e.quad(u(d*t,0,-f),u(d*t,0,f),a,a,`white`),wi(e,s),e.box(...u(0,-.07,f*t),2*d,.2,.15,`#573326`,i),e.box(...u(d*t,-.07,0),.15,.2,2*f,`#573326`,i)}e.box(...u(0,m,0),p*2+.38,.19,.21,`#743429`,i)}function xs(e,t,n,r=[]){let[i,a]=U(ds,n),[o,s]=U(fs,n),[c,l]=U([85.3078,27.7056],n),[u,d]=U([85.3172,27.7114],n),[f,p]=U([85.3112,27.7149],n),[m,h]=U([85.325,27.6735],n),g=n[0]*32768/360*1083.5,_=-Math.asinh(Math.tan(n[1]*Math.PI/180))/Math.PI*16384*1077.4,v=ps(t,r),y=ms(t);for(let{kind:r,ring:b,h:x,paint:S}of t){if(r!==`building`||b.length<4)continue;let t=b.length-1,C=0,w=0,T=0,E=0,D=0;for(let e=0;e<t;e++){C+=b[e][0]/t,w+=b[e][1]/t,T+=b[e][0]*b[e+1][1]-b[e+1][0]*b[e][1];let n=b[e+1][0]-b[e][0],r=b[e+1][1]-b[e][1],i=Math.hypot(n,r);i>E+1e-5&&(E=i,D=Math.atan2(r,n))}if(Math.abs(T)<19||Math.hypot(C-i,w-a)<6||Math.hypot(C-o,w-s)<9||xa(C,w,n))continue;let O=e.positions.length,k=Math.imul(Math.round((g+C)*10),73856093)^Math.imul(Math.round((_+w)*10),19349663)^S,A=Fe(k),j=Math.hypot(C,w),M=Math.hypot(C-i-19,w-a)<22,ee=Math.hypot((C-c)*.8,w-l)<486||Math.hypot(C-m,w-h)<470,te=Math.hypot((C-u)*3,w-d)<368,ne=ee||te||Math.hypot(C-f,w-p)<385,N=M?11:x,P=!M&&A()<(ee?.69:ne?.28:.19),F=!P&&N>=9&&A()<(te?.63:ne?.21:.084),I=M?5:P?0:F?4:1+Math.floor(A()*3),re=Ai[I],L=P?`#593428`:F?`#6c797c`:`#f1e3ca`,R=M?`white`:cs[(k>>>8)%cs.length],ie=Math.max(1,Math.round(N/3.25)),ae=N/ie,z=!P&&!F&&!M&&A()<.73,B=!M&&N>5&&A()<(ne?.71:.43),V=Math.floor(A()*6),oe=T>0?1:-1,H=Math.abs(T)/(2*E),se=j<225&&t===4&&N<=16&&E<25&&H>3&&A()<(P?.62:.08)&&b.every(([e,t])=>Math.abs(Math.abs((e-C)*Math.cos(D)+(t-w)*Math.sin(D))-E/2)<.35&&Math.abs(Math.abs((t-w)*Math.cos(D)-(e-C)*Math.sin(D))-H/2)<.35),U=Math.floor(A()*us.length),ce=-.35;e.polygon(b,N,j<190?`white`:us[U]),j<190&&Di(e,b.length,U===4&&!se?60:57+U%2,D),se&&bs(e,C,w,N,D,E,H,59);let le=1/0;for(let n=0;n<t;n++){let[t,r]=b[n],[i,a]=b[n+1],o=Math.hypot(i-t,a-r);if(o<.1)continue;let s=(i-t)/o,c=(a-r)/o;le=Math.min(le,oe*((t-C)*c-(r-w)*s));let l=(e,n,i)=>[t+s*e+oe*c*i,n,r+c*e-oe*s*i];function u(t,n,r,i,a,o){e.quad(l(t,r,a),l(n,r,a),l(n,i,a),l(t,i,a),o)}!se&&j<178&&(u(0,o,N,N+.46,0,L),j<100&&e.strip(b[n],b[n+1],.24,N+.46,L));let d=oe*(t*c-r*s)>142,f=(t+i)*.5,p=(r+a)*.5,m=oe*c,h=-oe*s;if(j>213||o<1.6||d||y([f+m*.8,p+h*.8],b)){u(0,o,ce,N,0,re);continue}u(0,o,ce,0,0,P?`#764e42`:`#898172`);let g=v(f,p,m,h),_=g&&B&&o>2.1,x=Math.max(1,Math.round(o/(F?4.1:3.3))),S=o/x,T=Math.atan2(c,s),E=j<85,D=Fe(k+n*14761),O=j<140&&z&&g&&o>4;if(E&&!se&&!F&&o>3.6&&(k+n)%3==0){let t=P?`#604634`:`#827d75`;u(.051,.159,.24,N+.35,.12,t);for(let n of[.051,.159])e.quad(l(n,.24,0),l(n,.24,.12),l(n,N+.35,.12),l(n,N+.35,0),t);for(let e=1.1;e<N;e+=ae)u(.021,.189,e,e+.098,.132,`#494542`)}let A=-1;for(let t=0;t<ie;t++){let r=t*ae;for(let i=0;i<x;i++){let a=i*S,o=a+S,s=!g&&D()<.24,c=t===0&&g&&i===Math.floor(x/2),d=O&&t>0&&i===Math.floor((x-1)/2),f=_&&t===0&&(x<3||!c),p=V===2||V===5?V:ls[Math.floor(D()*ls.length)],m=f?48+Math.floor(D()*8):I*8+(c||d?7:s?6:p);if(f&&(A===m&&(m=48+(m-48+3)%8),A=m),E&&(c||f)){if(hs(e,l,a,S,r,ae,m,oe>0,f?8:67,f?62:F?10:M?26:43,230,f?-.38:-.23,P?`#513025`:f?`#82725f`:`#bdaa93`,f?`white`:R),f&&i===0&&ne&&(k+n)%3!=0){let t=Math.max(2.68,ae-.41);gs(e,l,a+.21,t,m,oe)}if(f&&m!==53)for(let e of[89,152]){let t=a+(oe>0?240-e:e)*S/240;u(t-.027,t+.027,.23,ae*.73,-.24,`#baa995`)}}else if(E&&g&&P&&t===1&&S>2.3){let t=m===2?63:m===5?19:37;hs(e,l,a,S,r,ae,m,oe>0,t,33,193,.285,`#563123`,R);let n=S*t/240,i=r+ae*47/240,s=a+n,c=o-n;u(s,c,i-.11,i,.35,`#4a281c`),e.quad(l(s,i-.11,0),l(s,i-.11,.35),l(c,i-.11,.35),l(c,i-.11,0),`#41271f`);for(let t of[s,c])e.quad(l(t,i-.11,0),l(t,i-.11,.35),l(t,i,.35),l(t,i,0),`#503125`);for(let t of[a+n+.09,o-n-.09])e.quad(l(t,i-.46,0),l(t,i-.34,0),l(t,i,.33),l(t,i,.19),`#5e3423`)}else g&&!M&&!P&&t>0&&j<55&&S>2.3?hs(e,l,a,S,r,ae,m,oe>0,d?67:F?6:p===2?72:p===5?29:47,F?10:43,d?232:F?222:181,-.13,F?`#4a5054`:`#a99b88`,R):(u(a,o,r,r+ae,0,f?`white`:R),wi(e,M&&m<46?46:m,oe>0));if(E&&(c||f)){let t=(a+o)*.5,n=f?S-.11:Math.min(S,1.55);if(e.box(...l(t,.089,.25),n,.19,.5,`#887c71`,T),e.box(...l(t,.19,-.03),n-.06,.188,.73,`#b3a598`,T),P&&!f){for(let r of[-1,1])e.box(...l(t+r*n*.47,ae*.45,.046),.094,ae*.9,.144,`#462a21`,T);e.box(...l(t,ae*.897,.1),n+.19,.14,.29,`#5b3528`,T)}}if(f&&m!==53&&D()<.67&&j<142){let t=ae*.73;if(e.quad(l(a,t,0),l(o,t,0),l(o,t-.23,.92),l(a,t-.23,.92),m===51||m===48?`white`:ji[m-48]),(m===51||m===48)&&wi(e,62),E&&(m===54||m===55||m===48)){let t=a+.45;e.box(...l(t,.395,.35),.58,.29,.45,`#996239`,T),e.box(...l(t,.545,.35),.54,.069,.42,`#68823d`,T);for(let n=0;n<4;n++)e.box(...l(t-.19+n*.124,.62,.45),.103,.116,.15,n%2?`#db842b`:`#bd5035`,T)}u(a,o,t-.36,t-.23,.92,ji[m-48])}if(E&&g&&t>0&&!s&&!F){let t=Math.min(S*.405,1.425),n=a+S*.5,i=P?.58:.34,o=r+ae*.85;e.quad(l(n-t,o,0),l(n+t,o,0),l(n+t,o,i),l(n-t,o,i),L),u(n-t,n+t,o-.12,o,i,L)}}O&&t>0&&_s(e,l,o,T,r,L,E,k+Math.imul(t,79291)+n*3853),M&&g&&e.box(...l(0,r+ae/2,.19),.47,ae,.39,`#fff9e4`,T)}}!se&&!M&&j<174&&N>5&&le>1.22&&A()<.79&&ys(e,C,w,D,N,L,re,le,k,j<76),e.levelFrom(O,C,w)}Math.hypot(i,a)<440&&Ss(e,i,a),Math.hypot(o,s)<440&&Cs(e,o,s)}function Ss(e,t,n){let r=`#fff4da`,i=`#ddac53`,a=`#4e4442`,o=.25,s=(r,i,a,s)=>e.box(t,r,n,i,a,i,s,o);s(13,8.1,26,r),s(1.2,9.6,2.4,`#ba8a62`);for(let e of[5,18.6,19.3,25.3,26,29.3,29.8])s(e,e===29.8?11:e>24?9.8:8.7,.38,e===18.6||e===25.3?i:r);for(let s=0;s<4;s++){let c=o+s*Math.PI/2,l=(e,r,i)=>[t+Math.cos(c)*e-Math.sin(c)*i,r,n+Math.sin(c)*e+Math.cos(c)*i];for(let t of[-1,0,1])e.box(...l(t*1.75,11.8,4.09),.52,12,.18,i,c),e.box(...l(t*1.75,12,4.22),.62,2.6,.1,a,c);for(let t of[-1.5,-.5,.5,1.5])e.box(...l(t*2.35,27.74,3.5),.58,3.3,.58,r,c);for(let[t,n,a]of[[2.55,4.12,i],[2.1,4.16,`#2b456d`],[1.78,4.2,r]]){let r=e=>l(Math.cos(e*Math.PI/12)*t,22.35+Math.sin(e*Math.PI/12)*t,n);for(let t=0;t<12;t++)e.quad(r(t),r(t+1),r(23-t),r(24-t),a)}for(let t=0;t<12;t++)e.box(...l(Math.cos(t*Math.PI/6)*1.51,22.35+Math.sin(t*Math.PI/6)*1.51,4.25),.22,.22,.08,a,c);e.box(...l(0,22.97,4.28),.2,1.35,.1,a,c),e.box(...l(.47,22.35,4.28),1.1,.21,.1,a,c)}e.drum(t,30,n,4.35,4.1,1.5,r,12),e.drum(t,31.5,n,4.1,3.4,1.45,`#e6decb`,12),e.drum(t,32.95,n,3.4,1.8,1.36,`#d1c3b1`,12),e.drum(t,34.31,n,1.8,.5,.5,r,12),e.drum(t,34.8,n,.56,.03,2.8,i)}function Cs(e,t,n){for(let r=0;r<3;r++)e.box(t,1+r*.5,n,15-r*2,1,15-r*2,`#dbcec0`);e.box(t,5,n,8,5,8,`#fcefdc`);for(let r=0;r<3;r++)e.drum(t,7.5+r*2.3,n,8-r*1.9,4-r*1.1,2.3,`#986343`,4,Math.PI/4),e.drum(t,7.45+r*2.3,n,8.1-r*1.9,8.1-r*1.9,.21,`#e1b760`,4,Math.PI/4);e.drum(t,14,n,1,.08,3,`#dfa337`)}function ws(e,t){return e.map(e=>{let n=e.coordinates.map(e=>U(e,t)),r=0,i=n.slice(1).map((e,t)=>{let i=n[t],a=r,o=e[0]-i[0],s=e[1]-i[1];return r+=Math.hypot(o,s),{a:i,b:e,start:a,end:r,angle:Math.atan2(s,o)}}),a=e.highway===`residential`||e.highway===`living_street`,o=a?1:Math.max(e.direction===`two-way`?2:1,e.lanes),s=a?e.highway===`living_street`?3:3.6:Math.max(5,o*3.8)+(e.name===`Durbar Marg`?2:0);return{road:e,segments:i,length:r,width:s,at:(e,t=0)=>{let{a:n,start:r,angle:a}=i.find(t=>t.end>=e)??i[i.length-1],o=Math.cos(a),s=Math.sin(a);return{x:n[0]+o*(e-r)-s*t,z:n[1]+s*(e-r)+o*t,angle:a}},laneCount:o}}).filter(e=>e.segments.some(({a:e,b:t})=>Fi([0,0],e,t)<440))}function Ts(e,t,n){let r=[7.34,6.84,6.36,6.26];for(let i=0;i<r.length;i++){let a=(e,a)=>{let[o,s]=Ui(t,n,e);return[o,r[i]-4*e*(1-e)*(.41+.18*i)+a,s]};for(let t=0;t<7;t++){let n=t/7,r=(t+1)/7,o=i===2?.065:.035;e.quad(a(n,0),a(n,o),a(r,o),a(r,0),`#2e302f`)}}}function Es(e,t,n,r){let{segments:i,width:a,length:o,road:s,laneCount:c,at:l}=t;if(s.highway===`residential`||s.highway===`living_street`){let t=s.highway===`living_street`;for(let{a:n,b:r}of i)Gi(n,r,6,(n,r)=>{Math.hypot(...n)<220?Ki(e,n,r,a,.091,t?ki.brick:ki.stone):e.strip(n,r,a,.091,t?`#b37d65`:`#92918c`);for(let t of[-1,1])e.strip(n,r,.118,.097,`#706963`,t*(a/2-.06))});return}let u=s.name===`Durbar Marg`,d=Fe([...s.id].reduce((e,t)=>Math.imul(e,31)+t.charCodeAt(0),3)),f=(e,t)=>{let{x:n,z:r}=l(e,t);return[n,r]},p=e=>n.some(n=>n!==t&&n.segments.some(({a:t,b:r})=>Fi(e,t,r)<n.width/2+1.35)),m=Fe(Math.round(o*100));for(let t=15;t<o-10;t+=24){let n=m()<.5?-1:1,r=n*(a/2-.16),[i,o]=f(t,r);if(Math.hypot(i,o)>85||p([i,o]))continue;e.strip(f(t-.38,r),f(t+.38,r),.29,.115,`#393a38`);for(let n=-3;n<=3;n++){let i=t+n*.093;e.strip(f(i-.019,r),f(i+.019,r),.28,.124,`#66665f`)}let s=n*(a/2-.95);m()>.5&&e.strip(f(t+1,s),f(t+2+m()*2,s),.84,.101,`#504f4e`)}for(let{a:t,b:n,angle:r}of i)Gi(t,n,6,(t,n,i)=>{let[o,l]=Ui(t,n,.5),d=Math.hypot(o,l)<128;if(d){let r=a/c;for(let i=0;i<c;i++)e.strip(t,n,r,.09,`white`,(i+.5)*r-a/2),wi(e,63)}else e.strip(t,n,a,.09,`#585758`);for(let c of[-1,1]){let f=c*(a/2+.98),m=o-Math.sin(r)*f,h=l+Math.cos(r)*f;if(p([m,h]))continue;e.strip(t,n,.31,.104,`#787368`,c*(a/2-.155)),e.strip(t,n,.1,.12,`#d7b864`,c*(a/2-.37)),Math.hypot(o,l)<185?Ki(e,t,n,2,.205,s.name===`New Road`||u?ki.block:ki.stone,f):e.strip(t,n,2,.205,u?`#bfaa98`:`#baa892`,f);let g=c*(a/2+.105),_=o-Math.sin(r)*g,v=l+Math.cos(r)*g;if(d){e.box(_,.1,v,i+.02,.26,.245,`#d3c8b3`,r);let a=Math.ceil(i/1.4);for(let t=0;t<a;t++)u&&t%2==0&&e.box(_+Math.cos(r)*i*((t+.5)/a-.5),.113,v+Math.sin(r)*i*((t+.5)/a-.5),i/a,.25,.254,`#55534e`,r);u&&e.strip(t,n,.21,.214,`#d7b363`,f+c*.26)}else e.strip(t,n,.26,.23,`#cfc2a9`,g)}}),Math.hypot(...t)<460&&e.drum(t[0],.04,t[1],a/2,a/2,.04,`#585758`,10);for(let t=1;t<c;t++){let n=t*a/c-a/2;for(let r=10;r<o-11;r+=5){let i=f(r,n);Math.hypot(...i)<455&&e.strip(i,f(r+2.68,n),.13,.126,s.direction===`two-way`&&t===c/2?`#d7b864`:`#e7dfc7`)}}let h;for(let t=13;t<o-7;t+=27){let{x:n,z:i,angle:o}=l(t,a/2+.55);if(Math.hypot(n,i)>258||r.occupied(n,i)){h=void 0;continue}let s=u?`#475250`:`#9d988d`;if(e.drum(n,-.18,i,.146,.078,7.85,s,6),e.drum(n,.23,i,.176,.17,.63,`#474c4b`,6),!u){if(h&&Ts(e,h,[n,i]),h=[n,i],Math.hypot(n,i)<105){e.box(n,4.42,i,.27,.48,.32,`#424846`,o),e.box(n,4.34,i,.29,.048,.34,`#8a8476`,o);let t=(e,t)=>{let r=e*Math.PI/6,a=.32+t*Math.cos(r);return[n+Math.cos(o)*a,5.13+t*Math.sin(r)*1.16,i+Math.sin(o)*a]};for(let n=0;n<12;n++)e.quad(t(n,.31),t(n,.255),t(n+1,.255),t(n+1,.31),`#2d2b2a`)}for(let t of[7.36,6.84,6.37])e.box(n,t,i,.17,.1,.45,`#434644`,o);if(t%2==0)continue}let c=l(t,a/2-.48),d=l(t,a/2-1.41);e.box(c.x,7.63,c.z,.115,.13,2.21,s,o),e.box(d.x,7.59,d.z,.42,.16,.93,`#647270`,o),e.box(d.x,7.49,d.z,.35,.06,.82,`#fcf1cf`,o)}for(let t=11;t<o-7;t+=u?12:21)for(let n of[-1,1]){let{x:i,z:o}=l(t,n*(a/2+(u?3.28:1.73)));if(!u&&d()>=.38)continue;let s=(u?7:5)+d()*4,c=u&&d()<.42;if(r.tree(i,o,s,c)&&c&&Math.hypot(i,o)<78){let r=Fe(Math.round(t*123));for(let i=0;i<46;i++){let i=t+(r()-.5)*7,o=r()<.78,s=n*(a/2+(o?.28+r()*1.56:-.08-r()*.24));e.strip(f(i,s),f(i+.04+r()*.09,s+.037),.035+r()*.06,o?.226:.129,r()<.5?`#926496`:`#b984c9`)}}}if(u)for(let t=6;t<o-9;t+=3){let{x:n,z:i,angle:o}=l(t+1.5,a/2+2.05);if(Math.hypot(n,i)>215)continue;if(!p([n,i])&&!r.occupied(n,i)){e.box(n,.23,i,3.04,.46,.32,`#b3997c`,o);for(let t of[.55,1.18])e.box(n,t,i,3.04,.07,.073,`#3c4547`,o);let r=l(t,a/2+2.05);if(e.box(r.x,.7,r.z,.23,1.36,.23,`#ded7c0`,o),Math.hypot(n,i)<115)for(let n=1;n<12;n++){let r=l(t+.25*n,a/2+2.05),i=Math.cos(o)*.019,s=Math.sin(o)*.019;e.quad([r.x-i,.44,r.z-s],[r.x-i,1.18,r.z-s],[r.x+i,1.18,r.z+s],[r.x+i,.44,r.z+s],`#45504f`)}}let s=l(t+1.5,-a/2-2.5);if(!r.occupied(s.x,s.z)){e.box(s.x,.13,s.z,3.05,.5,.92,`#9e7157`,s.angle);for(let n=0;n<4;n++){let r=l(t+n*.8,-a/2-2.5);Ri(e,r.x,r.z,.92+d()*.37,d)}}}}function Ds(e,t,n,r=os,i=[]){let a=new we,o=U([85.3153,27.7078],t);Hi(a,r);let s=e.filter(e=>Re(e.kind));qi(a,e.filter(e=>!Re(e.kind)),o),Ji(a,o);let c=Vi(a,e.filter(wa),n,t);for(let r of Fo(e,n,t,c.occupied))Io(a,r);let l=(t[0]-85.32)*98625,u=(27.71-t[1])*110810;for(let{curb:[e,t],road:[n,r],depth:a}of i){let i=e-l,o=t-u;if(Math.abs(i)>330||Math.abs(o)>330)continue;let s=a/Math.hypot(e-n,t-r);c.reserve([[i,o],[i+(e-n)*s,o+(t-r)*s]],2.9,!1)}ka(a,s,n,c,t);for(let e of n)Es(a,e,n,c);if(as(a,s,n,c),Math.hypot(...o)<425){let e=Fe(984);for(let t of[-1,1])for(let n=0;n<16;n++){let n=o[0]+(e()-.5)*150,r=o[1]+t*(69+e()*4);c.tree(n,r,5+e()*6,e()<.16)}for(let t=0;t<14;t++)c.tree(o[0]+94+e()*6,o[1]+(t-7)*10,5+e()*5,e()<.33);for(let t=0;t<17;t++)c.tree(o[0]+115+e()*22,o[1]+142+e()*19,6+e()*6,e()<.24)}for(let{kind:t,ring:n}of e)t===`garden`&&c.garden(n);let d=Fe(476);for(let e=1;e<40;e++)for(let n=0;n<6*e;n++){let i=(n+d())*Math.PI/(3*e),a=(e+d())*8.5,o=Math.sin(i)*a,s=Math.cos(i)*a;r(o,s).green&&!xa(o,s,t)&&c.tree(o,s,6+d()*9)}return xs(a,e,t,n),Sa(a,t),Oi(a,a.geometry())}var Os=`#263944`,ks=`#242328`,As=`#b0b6b4`;function js(e,t,n,r,i){let a=n+(Math.sign(n)||1)*i*.5,o=2*n-a,s=(e,n,i)=>{let a=(e+.5)*Math.PI*2/10;return[t+r*Math.cos(a)*n,r*(1+Math.sin(a)*n),i]};for(let t=0;t<10;t++){e.quad(s(t,1,a),s(t,1,o),s(t+1,1,o),s(t+1,1,a),ks);for(let r of n===0?[a,o]:[a])e.quad(s(t,1,r),s(t,.57,r),s(t+1,.57,r),s(t+1,1,r),ks)}let c=[0,1,2,3,4,5,6,7,8,9].map(e=>s(e,.57,n===0?n:a));for(let t=1;t<9;t+=2)e.quad(c[0],c[t],c[t+1],c[t+2],As)}function Ms(e,t,n,r){let i=([e,t,n,r])=>[[t,e,-r],[t,e,r],[n,e,r],[n,e,-r]],a=i(t),o=i(n);for(let t=0;t<4;t++){let n=(t+1)%4;e.quad(a[t],a[n],o[n],o[t],r)}e.quad(o[0],o[1],o[2],o[3],r)}function Ns(e,t=!1,n=!1){let r=new we,i=[.88,-1.92,1.88,.84],a=[n?1.58:1.44,n?-1.64:-1.48,n?.56:.44,.7];Ms(r,[.18,-1.86,1.89,.8],i,e),Ms(r,[.882,-1.84,1.18,.82],a,Os),Ms(r,a,[a[0]+.09,a[1]+.08,a[2]-.06,.65],e),r.box(1.895,.51,0,.05,.27,.92,ks),r.box(-1.916,.58,0,.04,.17,.43,t?ks:`#962d25`),t&&(r.box(1.51,.89,0,.71,.03,1.43,`#302f32`),r.box(-.43,1.61,0,.24,.16,.58,`#f4bc3e`));for(let t of[-1,1]){let i=(e,n)=>[e,n?a[0]+.005:.88,t*(n?.706:.825)];for(let[t,n,o]of[[-1.84,a[1],.2],[-.48,-.47,.1],[1.07,a[2]-.1,.1]])r.quad(i(t,!1),i(t+o,!1),i(n+o,!0),i(n,!0),e);n&&r.box(-.56,a[0]+.112,t*.53,1.75,.065,.055,ks),r.box(.88,.96,t*.88,.14,.12,.21,e),r.box(1.89,.73,t*.6,.06,.15,.36,`#fff4d5`),r.box(-1.912,.74,t*.66,.055,.24,.29,`#b5251f`);for(let e of[-1.25,1.29])js(r,e,t*.75,.334,.2)}return r.geometry()}function Ps(e){let t=new we;t.box(0,.875,0,8.81,1.15,2.43,e),t.box(0,2.12,0,8.77,1.34,2.42,Os),t.box(0,2.87,0,8.8,.16,2.45,e),t.box(-.94,3.04,0,2.5,.19,1.5,`#d5d2c9`);for(let e=0;e<6;e++)t.box(-1.9+e*.19,3.14,0,.09,.02,1.25,`#737d83`);t.box(0,2.5,0,8.8,.058,2.45,ks),t.box(4.408,.81,0,.058,.24,1.84,ks),t.box(4.39,2.67,0,.04,.25,2.36,ks);for(let e of[-1,1]){let n=e*1.224;for(let e of[.56,.75,1.07]){let r=e===1.07?.19:.045;t.quad([-4.36,e-r,n],[4.36,e-r,n],[4.36,e+r,n],[-4.36,e+r,n],`#f9f6eb`)}for(let e=-3;e<=3;e++){let r=e*1.15;t.quad([r-.043,1.45,n],[r+.043,1.45,n],[r+.043,2.79,n],[r-.043,2.79,n],ks)}t.box(4.4,2.28,e*1.39,.14,.4,.17,ks),t.box(4.32,2.51,e*1.31,.31,.065,.26,ks),t.box(4.416,.69,e*.93,.04,.21,.32,`#ffecc7`),t.box(-4.42,.86,e*1.05,.04,.48,.2,`#ac2018`);for(let n of[-2.65,2.68])js(t,n,e*1.12,.55,.27)}for(let e of[-1.7,3.87])t.box(e,1.43,-1.246,.91,2.15,.042,Os),t.box(e,1.43,-1.274,.058,2.15,.025,ks);return t.geometry()}function Fs(){let e=new we,t=`#f1efde`;e.box(0,.79,0,3.03,.92,1.46,t),e.box(0,1.09,0,3.05,.14,1.48,`#39885f`),Ms(e,[1.25,-1.52,1.52,.73],[2.02,-1.52,1.29,.73],Os),e.box(-.1,2.08,0,2.89,.13,1.52,t),e.box(-1.529,1.17,0,.038,1.56,.78,ks),e.box(1.516,.51,0,.055,.24,1.45,`#284f4f`);for(let n of[-1,1]){e.box(1.525,.81,n*.52,.05,.18,.24,`#f8ebc0`);for(let r of[-1.41,-.54,.37])e.box(r,1.63,n*.728,.16,.78,.036,t);js(e,-.91,n*.67,.31,.18)}return js(e,1.22,0,.34,.17),e.geometry()}function Is(e){let t=new we;for(let e of[-.69,.69])js(t,e,0,.315,.154);t.box(-.02,.52,0,1.05,.41,.37,`#424346`),t.box(-.34,.76,0,.91,.15,.38,ks),t.box(.23,.8,0,.41,.25,.42,`#aa3421`),t.box(.65,.68,0,.14,.61,.16,As),t.box(.66,1,0,.2,.22,.26,`#fff2c3`),t.box(-.8,.76,0,.08,.1,.22,`#c83226`),Ms(t,[.82,-.33,.04,.2],[1.37,-.15,.2,.24],e);for(let n of[-1,1])t.box(0,.82,n*.22,.52,.19,.16,ks),t.box(-.14,.58,n*.22,.17,.44,.16,ks),t.box(.25,1.18,n*.246,.54,.15,.13,e);return t.drum(.11,1.36,0,.16,.205,.24,ks,8),t.drum(.11,1.6,0,.205,.096,.105,ks,8),t.box(.289,1.52,0,.06,.13,.26,`#6a7a84`),t.geometry()}function Ls(){return[Ns(`#f6f3e8`,!0),...[`#ac392e`,`#efeee9`,`#597897`,`#444e59`,`#c6ccce`].map((e,t)=>Ns(e,!1,t===2||t===4)),Ps(`#69ad3f`),Ps(`#337b96`),Is(`#354d68`),Is(`#853e3b`),Fs()]}function Rs(e,t,n){let r=e();return r<.1&&t>=14&&n===0?e()<.65?6:7:r<.45?e()<.5?8:9:r<.52?10:Math.floor(e()*6)}function zs(e){let t=new Uint8Array(4096);for(let e=0;e<1024;++e){let n=(e%32+.5)/32*2-1,r=(Math.floor(e/32)+.5)/32*2-1,i=Math.max(0,1-n**4-r**4);t[4*e+3]=148*i**2}let n=new Je(t,32,32);n.magFilter=L,n.needsUpdate=!0;let r=new k({map:n,transparent:!0,depthWrite:!1});return new I(new me(1,1).rotateX(-Math.PI/2),r,e)}function Bs(e,t){let n=new we,r=`#2d2423`,i=[`#ab7250`,`#955837`,`#c98d61`,`#af6c48`][t];n.drum(0,t%2?.81:.61,0,.208,.182,t%2?.6:.8,e,7),n.drum(0,1.39,0,.078,.08,.14,i,6),n.drum(.025,1.47,0,.098,.132,.186,i,7),n.drum(.01,1.63,0,.144,.096,.09,r,7);for(let e of[-1,1])n.box(.134,1.578,e*.049,.021,.014,.03,r);return n.box(-.078,1.586,0,.099,.16,.196,r),t%2?(n.box(-.18,1.162,0,.172,.392,.28,`#4a3831`),n.box(-.265,1.093,0,.058,.161,.241,`#705546`)):(n.drum(0,1.338,0,.201,.151,.096,`#b2393c`,7),n.box(-.18,1.13,.045,.074,.416,.128,`#b2393c`)),n.geometry()}var Vs=180,Hs=240;function Us(e,t,n,r=()=>0,i,a=!1){let o=new j,s=new Map(t.map(e=>[e.id,e])),c=new Ve({vertexColors:!0,side:2}),l=new ze,u=(a?Ls():[]).map(e=>(e.computeBoundingBox(),new I(e,c,Hs))),d=[-1,1].map(e=>{let t=new we;return t.quad([-.27,0,0],[.25,0,0],[.29,.17,.59*e],[-.12,.14,.59*e],`#32303a`),t.quad([-.12,.14,.59*e],[.29,.17,.59*e],[-.29,0,1.08*e],[-.29,0,1.08*e],`#262732`),e<0&&(t.box(0,0,0,.61,.117,.143,`#333338`),t.box(.284,.046,0,.143,.135,.133,`#423e3b`),t.quad([-.22,0,-.055],[-.5,0,-.161],[-.5,0,.161],[-.22,0,.055],`#262732`)),new I(t.geometry(),c,9)});o.add(...u,...d);let f=[],p=[`#b9364e`,`#354361`,`#efaf45`,`#487f74`].map((e,t)=>new I(Bs(e,t),c,Vs)),m=Vs*p.length,h=new we,g=.403;h.drum(0,-.403-.026,0,.072,.087,.453,`#373746`,6);let _=new I(h.geometry(),c,m*4),v=new we;v.box(.046,-.003,0,.237,.105,.136,`#27252a`),v.box(.046,-.054,0,.24,.022,.142,`#c5bbac`);let y=new I(v.geometry(),c,m*2),b=new we;b.box(0,-.15,0,.12,.376,.126,`#3c3e48`),b.box(.029,-.41,0,.101,.191,.102,`#b67a52`),b.box(.087,-.555,0,.112,.133,.101,`#b67a52`);let x=new I(b.geometry(),c,m*2),S=zs(m+u.length*Hs),C=[...u,...p,_,y,x,S];o.add(...p,_,y,x,S);for(let e of[...C,...d])e.frustumCulled=!1,e.instanceMatrix.setUsage(Oe);function w(e,t){l.scale.set(e,1,t),l.updateMatrix(),S.setMatrixAt(S.count++,l.matrix),l.scale.setScalar(1)}let T=[];for(let t of e){let e=Fe((t.road.osmWayId??731)*29);for(let n=0;n<Math.floor(t.length/(a?9:14));n++){let n=e()>.5?1:-1;f.push({s:t,model:Math.floor(e()*4),start:e()*t.length,offset:n*(t.width/2+.64+.68*e()),speed:n*(1+e()*.6)})}if(u.length&&t.road.id!==n)for(let[e,n]of t.road.flowEdgeIds.entries()){let r=s.get(n);if(!a&&(!r?.travelTimeSeconds||r.closed||r.flowPcuPerHour<1))continue;let i=Fe((t.road.osmWayId??332)*17+e*8849),o=e===1,c=t.road.direction===`one-way`?t.laneCount:Math.max(1,Math.floor(t.laneCount/2));for(let e=0;e<c;e++){let n=(o?-1:1)*((e+.5)*t.width/t.laneCount-t.width/2),s=a?Math.round(t.length/(62+22*i())):Math.min(Math.floor(t.length/7),Math.max(1,Math.round(r.flowPcuPerHour*r.travelTimeSeconds/3600/c)));if(!s)continue;let l=t.length/s,d=Array.from({length:s},(n,r)=>{let a=Rs(i,l,e),o=u[a].geometry.boundingBox,s=Math.max(0,t.width/t.laneCount-(o.max.z-o.min.z));return{model:a,bias:(i()-.5)*s*(s>3?.42:.19),wait:0,hold:0,shift:(r+i()*.22)*l}});T.push({s:t,cars:d,offset:n,reverse:o,speed:a?Math.min(12,t.road.speedKph/3.6)*(.68+i()*.26):t.length/r.travelTimeSeconds*(.92+e*.08),start:i()*t.length})}}}if(i){let e=Fe(903),[t,n]=U([85.3619719,27.7214802],i),[r,a]=U([85.30639,27.70423],i);if(Math.hypot(t,n)<200)for(let r=0;r<92;r++){let i=50.7+e()*2.8,a=Math.PI*2*i;f.push({s:{length:a,at:e=>({x:t+Math.cos(e/i)*i,z:n+Math.sin(e/i)*i,angle:e/i+Math.PI/2})},model:r%4,start:e()*a,offset:0,speed:.72+e()*.66})}if(Math.hypot(r,a)<200)for(let t=0;t<34;t++){let n=2+e()*6;f.push({s:{length:58,at:e=>({x:r+n+Math.sin(e*.13),z:a+Math.abs(e-29)-10,angle:e<29?-Math.PI/2:Math.PI/2})},model:t%4,start:e()*58,offset:0,speed:.7+e()*.65})}}let E=T,D=f,O=new at,k=new WeakMap,A=0,M=0;function ee(e,t,n,i=0){let o=Math.max(0,Math.min(.16,e-A));A=e,M+=i,O.clear();let s=0,c=0,[f,m]=t??[0,0];for(let e of C)e.count=0;for(let n of D){let{s:i,model:a,start:s,speed:u,offset:d}=n,h=k.get(n);h||(h={lag:0,fall:-10,yield:0,fallYaw:0},k.set(n,h));let v=M-h.fall;v<3.35&&(h.lag+=o);let b=i.at(((s+(e-h.lag)*u)%i.length+i.length)%i.length,d),S=p[a];if(S.count>=Vs||(b.x-f)**2+(b.z-m)**2>148**2)continue;let C=Math.hypot(b.x-f,b.z-m),T=st(v),E=(b.z-m)*Math.cos(b.angle)-(b.x-f)*Math.sin(b.angle),D=t&&C<5&&v>3.5?Math.sign(E||1)*Math.min(.57,(5-C)*.2):0;h.yield+=(D-h.yield)*Math.min(1,o*3.5),b.x-=Math.sin(b.angle)*h.yield,b.z+=Math.cos(b.angle)*h.yield,t&&C<12&&(c++,v>3.5&&O.bodies.push({x:b.x,z:b.z,c:1,s:0,half:.29,width:.29,kind:`pedestrian`,hit:()=>{h.fall=M,h.fallYaw=Math.atan2(m-b.z,b.x-f)}}));let A=.46+.107*Math.abs(u),j=((e-h.lag)*Math.abs(u)+s)/(2*A)%1,ee=Math.cos(j*Math.PI*2)*(1-T),te=r(b.x,b.z)+.205,ne=-b.angle+(u<0?Math.PI:0),N=h.fallYaw-ne,P=ne+Math.atan2(Math.sin(N),Math.cos(N))*T,F=Math.sin(P),I=Math.cos(P);l.position.set(b.x+I*T*.91,te+.015,b.z-F*T*.91),l.rotation.set(0,P,0,`YXZ`),w(1.48+T*1.5,1.04);let re=-T*1.48,L=Math.sin(re),R=Math.cos(re),ie=.858-.063*ee**2,ae=.023*Math.sin(j*Math.PI*2)*(1-T);function z(e,t,n,r=0){let i=-L*t+T*.2+R*r;l.position.set(b.x+F*(e+ae)+I*i,te+t*R+.177*T+L*r,b.z+I*(e+ae)-F*i),l.rotation.set(0,P,re+n,`YXZ`)}z(0,ie-.844,-.031*(1-T));let B=h.yield*Math.sign(u)*(1-T);l.rotation.y+=B*.63-ee*.08,l.updateMatrix(),S.setMatrixAt(S.count++,l.matrix);for(let e of[-1,1]){let t=(j+(e<0?.5:0))%1,n=Math.max(0,2*t-1),r=A*(t<.5?.5-2*t:n*n*(3-2*n)-.5),i=.065+.129*Math.sin(n*Math.PI)**2,a=(1-T)*r,o=Math.acos(Math.min(1,Math.hypot(a,ie-i)/(2*g))),s=Math.atan2(a,ie-i)+T*e*.09,c=s+o,u=s-o,d=(.09+.045*T)*e;z(d,ie,c),l.updateMatrix(),_.setMatrixAt(_.count++,l.matrix);let f=ie-g*Math.cos(c),p=g*Math.sin(c);z(d,f,u,p),l.updateMatrix(),_.setMatrixAt(_.count++,l.matrix),z(d,f-g*Math.cos(u),-.26*Math.sin(n*Math.PI*2),p+g*Math.sin(u)),l.updateMatrix(),y.setMatrixAt(y.count++,l.matrix),z((.213+.12*T)*e,ie+.48,-ee*e*.324+T*.42+Math.abs(B)*e*.45,.04),l.updateMatrix(),x.setMatrixAt(x.count++,l.matrix)}}for(let{s:i,cars:c,offset:d,reverse:p,speed:h,start:g}of E)for(let _ of c){_.hold>M&&(_.wait+=o);let c=((e-_.wait)*h+g+_.shift)%i.length,v=p?i.length-c:c,y=u[_.model];if(y.count>=Hs)continue;let b=i.at(v+1.6),x=i.at(v-1.6),S=Math.atan2(b.z-x.z,b.x-x.x),C=d+_.bias,T=(b.x+x.x)*.5,E=(b.z+x.z)*.5;if((T-f)**2+(E-m)**2>(a?185:370)**2)continue;if(t){let e=-(f-T)*Math.sin(S)+(m-E)*Math.cos(S),t=(f-T)*Math.cos(S)+(m-E)*Math.sin(S),n=y.geometry.boundingBox.max.z,r=Math.min(1,Math.max(0,(18-Math.abs(t))/12)),a=Math.max(0,n+.68-Math.abs(C-e));Math.abs(C-e)<n+.8&&t*(p?-1:1)>0&&Math.abs(t)<y.geometry.boundingBox.max.x+4&&(_.hold=Math.max(_.hold,M+.25));let o=C>e?1:-1,s=i.width/2-n-.15;C=Math.max(-s,Math.min(s,C+a*o*r*r*(3-2*r)))}let D=T-Math.sin(S)*C,k=E+Math.cos(S)*C;if(t&&Math.hypot(D-f,k-m)<14){s++;let e=y.geometry.boundingBox;O.bodies.push({x:D,z:k,c:Math.cos(S),s:Math.sin(S),half:e.max.x,width:e.max.z,kind:`vehicle`,hit:()=>{_.hold=M+3.5}})}if(t&&n){let e=y.geometry.boundingBox,t=(t,n)=>Math.abs((D-t)*Math.cos(S)+(k-n)*Math.sin(S))<e.max.x+.71&&Math.abs(-(D-t)*Math.sin(S)+(k-n)*Math.cos(S))<e.max.z+.47;if(e.max.y>1.8&&(t(...n)||t((n[0]+f)/2,(n[1]+m)/2)))continue}let A=-S+(p?Math.PI:0),j=Math.cos(A),ee=-Math.sin(A),te=Math.atan2(r(D+j,k+ee)-r(D-j,k-ee),2),ne=Math.atan2(r(D+ee,k-j)-r(D-ee,k+j),2);l.position.set(D,r(D,k)+.115,k),l.rotation.set(ne,A,te,`YXZ`),l.updateMatrix(),y.setMatrixAt(y.count++,l.matrix);let N=y.geometry.boundingBox;w((N.max.x-N.min.x)*1.4,(N.max.z-N.min.z)*1.55)}for(let e of C)e.count&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0);return d.forEach((t,n)=>{for(let i=0;i<t.count;i++){let a=e*(.112+i*.001)+i*.096+1.05,o=55+10*Math.sin(i*9.2);l.position.set(Math.cos(a)*o,r(0,0)+31+Math.sin(a*3+i)*3+i*.57,Math.sin(a)*o-28),l.rotation.set((n===0?-1:1)*(.17+Math.sin(e*12+i*4)*.51),-a-Math.PI/2,.12,`YXZ`),l.updateMatrix(),t.setMatrixAt(i,l.matrix)}t.instanceMatrix.needsUpdate=!0}),{nearbyCars:s,nearbyPeople:c}}return{group:o,contacts:O,update:ee,dispose(){for(let e of[...C,...d])e.geometry.dispose(),e.dispose();S.material.map?.dispose(),S.material.dispose(),c.dispose()}}}function Ws(e){let t=new we;for(let n of[6,e.length-6]){let{x:r,z:i,angle:a}=e.at(n),o=Math.round(e.width/.55);for(let r=0;r<o;r++){let i=e.at(n,(r-(o-1)/2)*.55);t.box(i.x,.91,i.z,.51,1.27,.56,r%2?`#ff4c21`:`#fff8e3`,a)}t.box(r,.27,i,.91,.33,e.width,`#c4361c`,a)}for(let n=0;n<e.length;n+=6){let r=e.at(n),i=e.at(Math.min(n+6,e.length));t.strip([r.x,r.z],[i.x,i.z],e.width-.4,.18,`#a5442e`)}return t.geometry()}function Gs(e){return e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)}function Ks(e,t){let n=t(...e),r=[[[85.30685,27.70425],130,102,0],[[85.3153,27.7078],115,120,0],[[85.3619719,27.7214802],39,39,0],[[85.290391,27.7149311],28,28,0],[[85.3486653,27.7104646],24,24,0]].filter(([t])=>Math.hypot(...U(t,e))<1200);function i(r,i){return t(e[0]+r/98625,e[1]-i/110810)-n}for(let t of r)t[0]=U(t[0],e),t[3]=i(...t[0]);let a=new Float32Array(16641);for(let e=0;e<129;e++)for(let t=0;t<129;t++){let n=(e-64)*12,o=(t-64)*12,s=0;for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)s+=i(n+e*30,o+t*30)*(3-Math.abs(e))*(3-Math.abs(t));s/=81;for(let[[e,t],i,a,c]of r){let r=Math.hypot((n-e)/i,(o-t)/a);s=c+(s-c)*Gs((r-1)*Math.min(i,a)/95)}a[e+t*129]=s}return{ground:(e,t)=>{let n=e/12+64,r=t/12+64,o=Math.floor(n),s=Math.floor(r);if(o<0||s<0||o>=128||s>=128)return i(e,t);let c=n-o,l=r-s,u=o+s*129,d=a[u]*(1-c)+a[u+1]*c,f=a[u+129]*(1-c)+a[u+129+1]*c,p=d*(1-l)+f*l,m=Math.max(Math.abs(e),Math.abs(t));return m<590?p:p+(i(e,t)-p)*Gs((m-590)/160)},reference:n}}function qs(e,t){let n=e.getAttribute(`position`),r=n.array,i=e.userData.foundations??[],a=0;function o(e){for(;a<e;a+=3)r[a+1]+=t(r[a],r[a+2])}for(let e=0;e<i.length;e+=4){o(i[e]);let n=t(i[e+2],i[e+3]);for(;a<i[e+1];a+=3){let e=r[a+1];r[a+1]=e+(e<0?Math.min(n,t(r[a],r[a+2])):n)}}return o(r.length),n.needsUpdate=!0,e}var Js=1083.5,Ys=1077.4,Xs=2050,Zs=[`#b98268`,`#e3cdb6`,`#dba598`,`#dfdbcf`,`#a0bcb8`,`#dec8ab`,`#af6a4d`,`#d7c6b5`,`#a8aebd`,`#b88877`].map(e=>new be(e)),Qs=new WeakMap,$s=8,ec=()=>new Promise(e=>setTimeout(e,0));async function tc(e){let t=Qs.get(e);if(t)return t;let n=new Float32Array(e.length*$s),r=0,i=performance.now(),a=Js/e.extent,o=Ys/e.extent;for(let t=0;t<e.length;t++){t%256==0&&performance.now()-i>4&&(await ec(),i=performance.now());let s=e.feature(t),c=s.properties;if(c.kind!==`building`)continue;let l=s.loadGeometry()[0];if(!l||l.length<4)continue;let u=0,d=0,f=0,p=0,m=0,h=0;for(let e=0;e<l.length;e++){let t=l[e],n=l[e+1];if(u+=t.x,d+=t.y,!n)break;f+=t.x*n.y-n.x*t.y;let r=(n.x-t.x)*a,i=(n.y-t.y)*o;r*r+i*i>p&&(m=r,h=i,p=r*r+i*i)}if(p===0||(u/=l.length,d/=l.length,u<0||d<0||u>=e.extent||d>=e.extent))continue;let g=Number(c.paint),_=Number(c.h);if(f=Math.abs(f)*a*o/2,f<12||!Number.isFinite(_)||_<2||!Zs[g])continue;let v=Math.sqrt(p);m/=v,h/=v;let y=1/0,b=-1/0,x=1/0,S=-1/0;for(let e of l){let t=e.x*a*m+e.y*o*h,n=-e.x*a*h+e.y*o*m;y=Math.min(y,t),b=Math.max(b,t),x=Math.min(x,n),S=Math.max(S,n)}let C=b-y,w=S-x;if(C<1||w<1)continue;let T=C*Math.sqrt(f/(C*w));n[r++]=((y+b)*m-(x+S)*h)/2,n[r++]=((y+b)*h+(x+S)*m)/2,n[r++]=m*T,n[r++]=h*T,n[r++]=w/C,n[r++]=_,n[r++]=g,n[r++]=f}let s=n.subarray(0,r);return Qs.set(e,s),s}function nc(e,t,n,r,i,a){let o=(r[0]-85.32)*98625,s=(27.71-r[1])*110810;for(let c=0;c<e.length;c+=$s){let l=t+e[c],u=n+e[c+1],d=e[c+2],f=e[c+3],p=e[c+4],m=e[c+5],h=e[c+6],g=e[c+7];if(Math.abs(l)<420+(Math.abs(d)+Math.abs(f*p))*.5&&Math.abs(u)<420+(Math.abs(f)+Math.abs(d*p))*.5)continue;let _=Math.sqrt(l*l+u*u);if(_>Xs-h*25||_<660&&xa(l,u,r))continue;let v=_<820?0:_<1340?1:2,y=(a?15:11)*(v+1),b=v*1e7+Math.floor((l+o)/y)*3e3+Math.floor((u+s)/y),x=g*m*m;(i.get(b)?.score??0)>=x||i.set(b,{x:l,z:u,dx:d,dz:f,depthRatio:p,height:m,paint:h,score:x})}}async function rc(e,t,n=()=>!1){let r=(e[0]+180)/360*32768,i=(1-Math.asinh(Math.tan(e[1]*Math.PI/180))/Math.PI)*16384,a=[];for(let e=Math.max(24146,Math.floor(r-Xs/Js));e<=Math.min(24154,r+Xs/Js);e++)for(let t=Math.max(13753,Math.floor(i-Xs/Ys));t<=Math.min(13761,i+Xs/Ys);t++){let n=(e-r)*Js,o=(t-i)*Ys;if(Math.hypot(Math.max(0,n,-n-Js),Math.max(0,o,-o-Ys))>Xs)continue;let s=[13758,13759,13759,13760,13760][e-24148],c=t>=s?[`city`,`patan`]:[`city`];for(let r of c)a.push(lt(e,t,r).then(e=>({layer:e.layers.city,west:n,north:o})).catch(()=>void 0))}let o=typeof matchMedia<`u`&&matchMedia(`(pointer: coarse)`).matches,s=new Map,c=performance.now();for(let t of a){let r=await t;if(n())return;r?.layer&&(nc(await tc(r.layer),r.west,r.north,e,s,o),performance.now()-c>6&&(await ec(),c=performance.now()))}if(!s.size||n())return;let l=new we;l.box(0,0,0,1,1,1,`#ffffff`);let u=l.geometry(),d=u.getAttribute(`color`),f=u.getAttribute(`normal`),p=u.getAttribute(`position`);for(let e=0;e<d.count;e++)f.getY(e)>0?d.setXYZ(e,.76,.8,.87):p.getY(e)<0&&d.setXYZ(e,.32,.31,.3);let m=new I(u,new Ve({vertexColors:!0}),s.size+Math.ceil(s.size/4));m.boundingSphere=new ve,m.boundingSphere.radius=Xs*1.25,m.material.onBeforeCompile=e=>{let t=`varying vec4 facade; varying vec2 roofEdge;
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
    `)};let h=new ie,g=0,_=s.size;for(let{x:e,z:r,dx:i,dz:a,height:o,depthRatio:l,paint:d}of s.values()){if(g%512==0&&performance.now()-c>6&&(await ec(),c=performance.now(),n())){u.dispose(),m.material.dispose(),m.dispose();return}let s=t(e,r);h.set(i,0,-a*l,e,0,o+4,0,s+(o-4)/2,a,0,i*l,r,0,0,0,1),m.setMatrixAt(g,h),m.setColorAt(g++,Zs[d]);let f=Math.sqrt(i*i+a*a);if(e*e+r*r<902500&&d%2==0&&o>=6&&f>6&&f*l>6&&_<m.instanceMatrix.count){let t=d%4?.19:-.19,n=Math.min(4,f*.45)/f,c=Math.min(3.4,f*l*.45)/f;h.set(i*n,0,-a*c,e+i*t-a*l*.18,0,2.55,0,s+o+1.24,a*n,0,i*c,r+a*t+i*l*.18,0,0,0,1),m.setMatrixAt(_,h),m.setColorAt(_++,Zs[d])}}return m.count=_,m}function ic(){let e=new Uint8Array(65536),t=Fe(4203);for(let n=0;n<e.length;n++)e[n]=t()*256;let n=new Je(e,256,256,A);return n.wrapS=n.wrapT=he,n.magFilter=L,n.minFilter=p,n.generateMipmaps=!0,n.needsUpdate=!0,n}var ac=`
uniform sampler2D grain;
float cloud(vec2 p){
  float n=texture2D(grain,p).r*.52;
  n+=texture2D(grain,p*2.11).r*.26;
  n+=texture2D(grain,p*4.32).r*.14;
  n+=texture2D(grain,p*8.15).r*.08;
  return n;
}
`,oc=ac+`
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
}`,sc=ac+`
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
}`;function cc(e,t,n){let r=matchMedia(`(pointer: coarse)`).matches,i=r?480:640,a=r?148:174,o=i*a,s=new Float32Array(o*3),c=new Float32Array(o*2),l=new Float32Array(o),u=new Uint32Array(6*i*(a-1));for(let r=0;r<a;r++){let o=290*420**(r/(a-1));for(let a=0;a<i;a++){let d=a*Math.PI*2/i,f=o*Math.sin(d),p=o*Math.cos(d),m=r*i+a,h=t(f,p),g=1+.18*Math.min(1,Math.max(0,(o-2250)/6200))+1.02*Math.min(1,Math.max(0,(o-22e3)/45e3));if(s.set([f,h*g-1.45,p],m*3),c.set([(e[0]+f/98625-85.035)/.6,(e[1]-p/110810-27.46)/.52],m*2),l[m]=n+h,r){let e=r*i+(a+1)%i;u.set([m-i,m,e,e,e-i,m-i],(m-i)*6)}}}let d=new _e;return d.setAttribute(`position`,new W(s,3)),d.setAttribute(`uv`,new W(c,2)),d.setAttribute(`heightM`,new W(l,1)),d.setIndex(new W(u,1)),d.computeVertexNormals(),d}function lc(e,t,n,r){let i=new fe,a=new je,o=i.fog=new D(`#b8c6d4`,52e-5),s=new T(n.color,n.intensity*.83);s.position.copy(n.position);let c=new V(new q(15e4,32,20),new Ae({uniforms:{grain:{value:t}},side:1,depthWrite:!1,vertexShader:`varying vec3 dir;
    void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:oc}));c.renderOrder=-1,i.add(c,s,r.clone());let l={value:0},u=0,d=!1,f=new Ce().load(`./terrain/valley-s2.webp`,()=>{l.value=1,d||e()});f.anisotropy=4;let p={value:0},m=new Ce().load(`./terrain/centre-s2.webp`,()=>{p.value=1,d||e()});m.anisotropy=4;let h=new V(new _e,new Ae({uniforms:{grain:{value:t},satellite:{value:f},usePhoto:l,centre:{value:m},useCentre:p},side:2,vertexShader:`varying vec3 world, slope;
    varying vec2 coord;
    varying float altitude;
    attribute float heightM;
    void main(){
      coord=uv;world=position;slope=normal;altitude=heightM;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:sc}));i.add(h);let g,_;function v(e){e&&(i.remove(e),e.geometry.dispose(),e.material.dispose(),e.dispose())}function y(t,n,r){if(h.geometry.dispose(),h.geometry=cc(t,n,r),g&&_){let[e,n]=U(_.origin,t);Math.hypot(e,n)<275?g.position.set(e,_.reference-r,n):(v(g),g=void 0)}let a=++u,o=()=>d||u!==a;rc(t,n,o).then(n=>{if(o())return v(n);v(g),g=n,n&&(_={origin:t,reference:r},i.add(n)),e()}).catch(()=>{})}return{focus:y,render(e,t){a.copy(t),o.density=69e-5/(1+Math.max(0,t.position.y)/420),a.near=Math.max(t.near,2),a.far=165e3,a.updateProjectionMatrix(),c.position.copy(a.position),e.render(i,a),t.far<165e3&&e.clearDepth()},dispose(){d=!0,v(g),f.dispose(),m.dispose();for(let e of[h,c])e.geometry.dispose(),e.material.dispose()}}}function uc(e){let t=new Ve({side:2,vertexColors:!0,map:Pi(),alphaTest:.36}),n=new G;return t.userData.origin=n,t.onBeforeCompile=t=>{t.uniforms.worldOrigin={value:n},t.uniforms.grain={value:e},t.vertexShader=`uniform vec3 worldOrigin; varying vec3 surface;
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
    `)},t}function dc(e){return new Ae({uniforms:{picture:{value:e.texture},depthMap:{value:e.depthTexture},planes:{value:new E}},vertexShader:`varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 coord;
    uniform sampler2D picture,depthMap;
    uniform vec2 planes;
    float linearZ(float depth){
      return planes.x*planes.y/(planes.y-depth*(planes.y-planes.x));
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
      vec3 light=texture2D(picture,coord).rgb;
      if(depth<1. && linearZ(depth)<650.){
        float z=linearZ(depth);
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
    }`})}function fc(e,t,n,r,a){let o=a?.ride,c=zo(),l,u=0,d,f=0,p=!1;function m(e,t,n){let r=Math.abs(c.speed);if(!o||d||f>0||r<.45)return;let i=rt(e,r).hard;f=i?4.25:.5,i&&(n?.(),d={age:0,speed:r,kind:e,side:t<0?-1:1},o.recovering=!0,se=te=0,y=U=0),o.impact(e,r),o.trafficStop&&d&&(l=mo((e,t)=>h.blocked(e,t)||!!j?.blocked(e,t),d.side),A.add(l.group),Le=1,v=y=U=0)}let h=Vo([]),g=o?Uo():void 0,_=[0,0],v=0,y=0,b=4.8,x=0,C=0,w=0,E=matchMedia(`(prefers-reduced-motion: reduce)`).matches,O=new xi({canvas:e,antialias:!0,alpha:!1,powerPreference:o?`high-performance`:`low-power`});O.shadowMap.enabled=!0,O.shadowMap.type=1,O.shadowMap.autoUpdate=!0,O.autoClear=!1;let k=new fe,A=new fe,j=o?Eo(k):void 0,M=a?Po(a.id,a.stop):void 0;M&&A.add(M.group),g&&A.add(g.mesh);let ee=[],te=0,ne=0;function N(){if(o){let e=o.goal??(p?o.handoff?.site.curb:void 0);return e?[e[0]-_[0],e[1]-_[1]]:[z,B]}if(!a)return le;let{target:e,yaw:t,distance:n}=a.stop,r=a.id===0&&!a.picked?n-15:0;return[le[0]+e[0]+r*Math.sin(t),le[1]+e[1]+r*Math.cos(t)]}let P=new je(58,1,1,1400),F=new je(70,1,.12,900),I=P,re,L=()=>0,R=ct().catch(()=>()=>1310),ie=ss().catch(()=>()=>os),ae=matchMedia(`(pointer: coarse)`).matches,z=0,B=0,oe=!1,H=0,se=0,U=0,ce=[0,0],le=[0,0],ue=!1,de=0,pe=new i(`#e1ebff`,`#e4c5a3`,1.45),W=new T(`#ffedcf`,3.03);W.position.set(200,186,128),W.castShadow=!0,W.shadow.autoUpdate=!1,W.shadow.mapSize.setScalar(ae?1536:2048),Object.assign(W.shadow.camera,{left:-195,right:195,top:195,bottom:-195,near:2,far:600}),W.shadow.camera.updateProjectionMatrix(),W.shadow.normalBias=.125,W.shadow.bias=-19e-5,W.shadow.radius=2,k.add(W,pe);let he=new T(W.color,W.intensity*.88);he.position.copy(W.position),A.add(pe.clone(),he);let ge=k.fog=A.fog=new D(`#c0d2e0`,66e-5),_e=ic(),ve=uc(_e),ye=o?Go(ve):void 0,be=new Ve({vertexColors:!0,side:2}),xe=lc(()=>{Ie=!0,Xe()},_e,W,pe),Se=new S(1,1,{samples:ae||a?0:2,depthTexture:new s(1,1)}),Ce=new fe,we=new V(new me(2,2),dc(Se));we.frustumCulled=!1,Ce.add(we);let Te,Ee,De,Oe=[],ke={edges:[],paused:!0},Ae,Me=0,Ne=!1,Pe=0,K=0,Fe=0,Ie=!0,Le=1,q=-.63,J=.83,Re=0,Y=0;function X(){z=le[0],B=le[1],U=0,H=se=0,Le=1;let e=Ae?.name===`Durbar Marg`;J=re?.pitch??(e?.215:.6);let t=Oe.find(e=>e.road.id===Ae?.id)?.at((Ae?.lengthMeters??0)/2).angle??0;if(q=re?.yaw??(e?-.105:Math.PI/2-t-.34),o)oe=!0,I=F,ze(o.position??{x:_[0],z:_[1],yaw:q});else if(a){oe=!0,I=F;let{target:e,yaw:t,distance:n}=a.stop;z+=e[0]+n*Math.sin(t),B+=e[1]+n*Math.cos(t),q=t,ne=q,a.id===2&&(U=.28)}else if(oe){if(re&&re.slug!==`valley`){let e=re.slug===`boudhanath`?46:re.slug===`swayambhunath`?22:34;z+=e*Math.sin(q),B+=e*Math.cos(q),U=Math.min(.7,re.height/e)}else q=-Math.PI/2-t}Ie=!0,Xe()}function ze(e){o&&(d=void 0,o.recovering=!1,p=!1,f=.35,v=H=se=te=y=U=C=0,x=ne=q=e.yaw,Object.assign(c,zo(q)),z=e.x-_[0],B=e.z-_[1],b=4.8/Le,Fe=0,Ie=!0,Xe())}function Be(e,t){if(!f&&o){let n=z+e,r=B+t,i=De?.contacts.probe(n,r,c.yaw,Math.sign(c.speed));if(i)return m(i.kind,(z-i.x)*Math.cos(q)-(B-i.z)*Math.sin(q),i.hit),!1;if(o.handoff){let[i,a]=N();if(Math.hypot(n-i,r-a)<1.04&&(i-z)*e+(a-B)*t>0)return m(`pedestrian`,1,()=>{p=!0}),!1}}let n=(e,t)=>{let n=e+_[0],r=t+_[1];return n<-4231.012499998899||n>5315.887500001276||r<-4532.129000000067||r>4753.748999999944||j?.blocked(e,t)&&!j.blocked(z,B)?!1:!h.blocked(e,t)||h.blocked(z,B)};if(n(z+e,B+t))z+=e,B+=t;else if(Math.abs(e)>Math.abs(t)*.45&&n(z+e,B))z+=e;else if(Math.abs(t)>Math.abs(e)*.45&&n(z,B+t))B+=t;else return m(`obstacle`,c.steering),!1;return!0}function He(e,t){if(!o)return;let n=Math.abs(c.speed),r=Re<Y,i=d?st(d.age):0,a=l?6.8:(4.7+i*1.2+(E?0:n*.027))/Le,s=x+y+v+(o.lookBack?Math.PI:0);if(l){let e=l.group.position,t=Lo(Math.atan2(z-e.x,B-e.z)-x);s=x+t*Math.min(1,u*1.7)*.88}let f=l?0:6.5*Math.max(0,1/Le-1/.39),p=Math.min(1,Math.max(0,(f-9)/33)),m=h.cameraRange(z,B,s,Math.min(a,15)),g=m+(a-m)*p*p*(3-2*p);b=Math.min(g,b+(g-b)*(1-Math.exp(-t*6.5)));let S=z+b*Math.sin(s),C=B+b*Math.cos(s),w=Math.max(0,b-5),T=i*.75+Math.max(2.62,2.91+w*.53+(L(S,C)-e)*.72),D=e+f+T+Math.max(0,2.6-b)*.59;F.near=.12+Math.min(2,f*.03),F.fov=(r?71:61)-10*p+(E?0:n*.22),F.position.set(S,D,C),F.lookAt(z,e+1.99-i*1.36+U*(1.25+b*.24)+w*.052,B),o.report({x:z+_[0],z:B+_[1],yaw:ne},c.speed*3.6)}function Ue(e){oe=e,I=oe?F:P,X()}function We(e,t,n=0){te=n,H=e,se=t,Xe()}function Ge(e,t){let n=z+e*Math.cos(q)+t*Math.sin(q),r=B+t*Math.cos(q)-e*Math.sin(q),i=(e,t,n,r)=>Math.min(Math.max(n,r),Math.max(Math.min(t,r),e));if(a){let[e,t]=N(),i=Math.hypot(n-e,r-t);if(i<(a.id===0?3.5:2.4)&&i<Math.hypot(z-e,B-t)){H=se=0;return}}a&&ee.some(e=>Bi([n,r],e)&&!Bi([z,B],e))||(z=i(n,(85.2771-ce[0])*98625,(85.3739-ce[0])*98625,z),B=i(r,(ce[1]-27.7509)*110810,(ce[1]-27.6671)*110810,B),Ie=!0),Xe()}function Ke(){if(Re=e.clientWidth,Y=e.clientHeight,!Re||!Y)return;let t=Math.min(2,devicePixelRatio,Math.sqrt((a?ae?64e4:11e5:ae?13e5:2073600)/(Re*Y)));O.setPixelRatio(t),O.setSize(Re,Y,!1),Se.setSize(Math.floor(Re*t),Math.floor(Y*t)),Ie=!0,Xe()}let qe=new ResizeObserver(Ke);qe.observe(e);function Je(){return(re?.distance??112)/Le}function Ye(e){if(Pe=0,Ne||!Re||!Y||!Te||document.hidden)return;let n=o?o.paused:ke.paused;if(!Ie&&!n&&e-Fe<(o&&(H||se||c.speed)?15:32)){Xe();return}let r=o?Fe&&!n?Math.min(.14,(e-Fe)/1e3):0:Math.min(.2,(e-Fe)/1e3);!n&&!ke.paused&&Fe&&(K+=Math.min(.15,r));let i=a?.id===0,s=i?12:a?3.8:5;if(o){if(!n){let t=c.speed||c.steering||Math.abs(c.lean)>.001;if(f=Math.max(0,f-r),d){if(Ie=!0,l){let t=u;u+=Fe?Math.min(.6,(e-Fe)/1e3):0,d.age=Math.min(1.8,u),t<1.3&&u>=1.3&&o.officerArrived()}else d.age+=r;!l&&d.age>=3.3&&(d=void 0,o.recovering=!1,p=!1)}else Bo(c,r,H,-se,o.brake,Be);if(q=ne=c.yaw,te&&(y=Lo(y-te*r*2.3),w=.35),w=Math.max(0,w-r),!nt.size&&w<=0&&(Math.abs(c.speed)>1||H)&&!te){let e=E?0:Math.exp(-r*4.8);y*=e,U*=e}let n=Lo(q-x);x=Lo(x+n*(E?1:1-Math.exp(-r*12))),Math.abs(n)<.001&&(x=q);let i=0;if(o.handoff&&!d&&!o.lookBack&&!se&&!H&&!nt.size&&Math.abs(y)<.02&&!w){let[e,t]=N(),{curb:n,road:r,depth:a}=o.handoff.site,s=n[0]-r[0],l=n[1]-r[1],u=Re<Y?a*.4/Math.hypot(s,l):0,d=Lo(Math.atan2(z-e-s*u,B-t-l*u)-x),f=Math.min(1,Math.max(0,(17-Math.hypot(z-e,B-t))/8)),p=Math.min(1,Math.max(0,(8-Math.abs(c.speed))/6));Math.abs(d)<2.65&&(i=d*f*p*(Re<Y?1:.69))}Math.abs(i-v)>.001&&(v+=(i-v)*(E?1:1-Math.exp(-r*6)),Ie=!0),C!==Number(!!o.lookBack)&&(Ie=!0,C=Number(!!o.lookBack)),(t||H||se||te||Math.abs(n)>1e-4||o.brake)&&(Ie=!0)}}else if(oe&&(H||se||te)){q-=(te+(i?H:0))*r*1.85;let e=i?0:H,t=r*s/Math.max(1,Math.hypot(e,se));ne=q+(i?0:Math.atan2(-e,-se)),!e&&!se&&(ne=q),Ge(e*t,se*t)}if(Fe=o?.paused?0:e,Ie){if(!ue&&e>=de&&Ae&&Math.hypot(z,B)>(o?145:a?195:135)&&(oe||nt.size===0||Math.hypot(z,B)>310)){let e=[ce[0]+z/98625,ce[1]-B/110810];e[0]>85.277&&e[0]<85.374&&e[1]>27.667&&e[1]<27.751&&$e(Ae,e,re).catch(()=>{ue=!1,de=performance.now()+3e3,Ne||(Ie=!0,Xe())})}let n=L(z,B);if(I.aspect=Re/Y,o)l?.update(z,B,ne,L,u),He(n,r),j?.update(z,B,_,L,o.handoff),g?.update(o.route,o.goal,_,L);else if(a){let e=i?5:3.65;F.fov=Re<Y?76:65,F.position.set(z+e*Math.sin(q),n+2.65,B+e*Math.cos(q)),F.lookAt(z,n+1.72+U*2,B);let[t,r]=N();a.report({x:z-le[0],z:B-le[1],yaw:q},Math.hypot(z-t,B-r),Math.atan2(z-t,B-r)-q)}else if(I===F)F.position.set(z,n+1.85,B),F.lookAt(z-Math.sin(q),n+1.85+U,B-Math.cos(q));else{let e=Je()*Math.cos(J);P.fov=Re<Y?64:Math.max(46,Math.min(58,105/P.aspect)),P.near=Math.max(.45,Je()*.006),P.far=Je()>360?165e3:Je()+1080;let t=n+(re?.height??4);P.position.set(z+e*Math.sin(q),t+Je()*Math.sin(J),B+e*Math.cos(q)),P.lookAt(z,t,B)}ge.density=I===F?.00112:58e-5/(1+Math.max(0,I.position.y)/340),I.updateProjectionMatrix(),we.material.uniforms.planes.value.set(I.near,I.far),O.setRenderTarget(Se),O.clear(),xe.render(O,I),O.render(k,I),O.setRenderTarget(null);let s=et();t.style.left=(1+s.x)*50+`%`,t.style.top=(1-s.y)*50+`%`,t.hidden=!!o&&!o.goal||!a&&(oe||!!re)||Math.abs(s.z)>1||Math.abs(s.x)>.9||Math.abs(s.y)>.85,Ie=!1}M?.update(z,B,ne,...N(),L,r,o?c.speed:Math.hypot(H,se)*s,K,a?.picked??!1,o?{spill:d,struckGoal:p,lean:c.lean,steering:c.steering,variant:o.handoff?.variant,brake:c.braking,hasGoal:!!o.handoff&&(!l||p)}:void 0);let m=De?.update(K,o?[z,B]:void 0,o?[F.position.x,F.position.z]:void 0,r);o&&m&&!n&&o.ambience(m.nearbyCars,m.nearbyPeople),O.clear(),O.render(Ce,I),O.render(A,I),l&&u>=4&&!n?o?.finishStop():n||Xe()}function Xe(){!Pe&&!Ne&&(Pe=requestAnimationFrame(Ye))}function Ze(){De&&=(A.remove(De.group),De.dispose(),void 0),Ee&&=(A.remove(Ee),Ee.geometry.dispose(),void 0)}function Qe(e,t=!1){if(t||ke.edges!==e.edges||ke.closed!==e.closed){Ze(),De=Us(Oe,e.edges,e.closed,L,ce,!!o),A.add(De.group);let t=Oe.find(t=>t.road.id===e.closed);t&&(Ee=new V(qs(Ws(t),L),be),A.add(Ee))}ke=e,Xe()}async function $e(e,t,r){clearTimeout(at),at=void 0;let i=++Me;ue=!0;let s=o?.position?[85.32+o.position.x/98625,27.71-o.position.z/110810]:r?.location??qo(e),c=t??s,[l,u,d]=await Promise.all([ut(c),R,ie]);if(Ne||i!==Me)return;let f=Ks(c,u),p=ws(n,c),m=d(c);l.features.push(...Ta(l.details,l.features,p,c,o?ot:[]));let g=await ye?.build(l.features,c,p,f.ground,m);if(Ne||i!==Me){g?.forEach(e=>e.geometry.dispose());return}let v=g??Do(qs(Ds(l.features,c,p,m,o?ot:[]),f.ground),ve,!!a);if(ue=!1,re=r,L=f.ground,xe.focus(c,L,f.reference),t&&(z-=(c[0]-ce[0])*98625,B-=(ce[1]-c[1])*110810),ce=c,_=[(ce[0]-85.32)*98625,(27.71-ce[1])*110810],ve.userData.origin.set(_[0],f.reference,_[1]),le=[(s[0]-ce[0])*98625,(ce[1]-s[1])*110810],Te){k.remove(...Te);for(let e of Te)e.geometry.dispose()}return Ae=e,Oe=p,o?h=Ho(l.features,Oe,ce):a&&(ee=l.features.filter(e=>e.kind===`building`&&e.ring.some(e=>Math.hypot(...e)<210)).map(e=>e.ring)),Te=v,k.add(...Te),W.shadow.needsUpdate=!0,Qe(ke,!0),t||(X(),!o&&a?.position&&(z=a.position.x,B=a.position.z,q=ne=a.position.yaw)),Re&&Y||Ke(),Ie=!0,cancelAnimationFrame(Pe),Ye(performance.now()),l.partial?`partial`:`ready`}function et(){let[e,t]=N();return new G(e,L(e,t)+(a?2.36:0),t).project(I)}function tt(e,t){let n=([e,t])=>{let n=new G(e,L(e,t)+.1,t).project(I);return Math.abs(n.z)>1?[NaN,NaN]:[(n.x+1)*Re/2,(1-n.y)*Y/2]},i=24,a;for(let r of Oe)for(let o of r.segments){let s=Fi([e,t],n(o.a),n(o.b));s<i&&(i=s,a=r.road)}a&&r(a)}let nt=new Map,it=0,at,lt=[0,0];function dt(){let[e,t]=[...nt.values()];return Math.atan2(t[1]-e[1],t[0]-e[0])}function ft(e,t){let n=2*Math.min(1100,Je())*Math.tan(P.fov*Math.PI/360)/Y;Ge(-e*n,-t*n/Math.max(.35,Math.sin(J)))}function Z(){let[e,t]=[...nt.values()];return Math.hypot(e[0]-t[0],e[1]-t[1])}function Q(t){e.setPointerCapture(t.pointerId),nt.set(t.pointerId,[t.clientX,t.clientY]),it=nt.size>1?10:0}function pt(e,t=0){l||(o?(Le=Math.max(.05,Math.min(1.52,Le*e)),y=Lo(y+t),w=.5,b=4.7/Le,Ie=!0,Xe()):(Le=Math.min((re?.distance??112)/32,Math.max((re?.distance??112)/4700,Le*e)),q+=t,Ie=!0,Xe()))}function mt(e){let t=nt.get(e.pointerId);if(!t)return;let n=nt.size===2?dt():0,r=nt.size===2?Z():0,i=e.clientX-t[0],a=e.clientY-t[1];nt.set(e.pointerId,[e.clientX,e.clientY]),it+=Math.abs(i)+Math.abs(a),r>0&&o?pt(Z()/r):r>0&&!oe?(J=Math.max(.13,Math.min(1.48,J+a*.003)),pt(Z()/r,dt()-n)):nt.size===1&&it>=5&&(oe?(U=o?Math.min(.22,Math.max(-.5,U+a*.003)):Math.min(.9,Math.max(-.9,U+a*.004)),pt(1,-i*.006)):ft(i,a))}function ht(e){if(!nt.delete(e.pointerId)||(!nt.size&&Math.hypot(z,B)>(o?145:a?195:135)&&(Ie=!0,Xe()),nt.size||oe||it>=7||e.type!==`pointerup`))return;let t=e.offsetX,n=e.offsetY;if(at&&Math.hypot(t-lt[0],n-lt[1])<38){clearTimeout(at),at=void 0;let e=Math.min(1.65,Je()/32);ft((Re/2-t)*(1-1/e),(Y/2-n)*(1-1/e)),pt(e)}else clearTimeout(at),lt=[t,n],at=setTimeout(()=>{at=void 0,tt(t,n)},310)}function gt(e){e.preventDefault(),pt(Math.exp(-e.deltaY*.001))}let _t=new AbortController,vt={signal:_t.signal};return e.addEventListener(`pointerdown`,Q,vt),e.addEventListener(`pointermove`,mt,vt),e.addEventListener(`pointerup`,ht,vt),e.addEventListener(`pointercancel`,ht,vt),e.addEventListener(`wheel`,gt,{...vt,passive:!1}),document.addEventListener(`visibilitychange`,()=>{Fe=0,o&&document.hidden&&(H=se=te=0,Object.assign(c,zo(q)),Ie=!0),Xe()},vt),{focus:$e,recover:ze,aim(){let[e,t]=N();o?(y=0,Le=1,b=4.7,x=q):q=ne=Math.atan2(z-e,B-t),U=0,Ie=!0,Xe()},refresh(){Ie=!0,Xe()},walk:Ue,drive:We,traffic:Qe,adjust:pt,reset:X,dispose(){clearTimeout(at),Ne=!0,cancelAnimationFrame(Pe),_t.abort(),qe.disconnect(),Ze(),Te?.forEach(e=>e.geometry.dispose()),ye?.stop(),l?.dispose(),j?.dispose(),g?.dispose(),M?.dispose(),xe.dispose(),_e.dispose(),ve.map?.dispose(),ve.dispose(),be.dispose(),Se.dispose(),we.geometry.dispose(),we.material.dispose(),W.shadow.dispose(),O.dispose()}}}export{fc as createView};