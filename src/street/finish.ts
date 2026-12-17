import {
  MeshLambertMaterial,
  DoubleSide,
  ShaderMaterial,
  Vector2,
  Vector3,
  type DataTexture,
  type WebGLRenderTarget,
} from 'three'
import { createFacadeAtlas } from './facades'

// World-space grit stays fixed to the street as the view pans. A second octave
// breaks up the larger patches without repeating a photographic road tile.
export function districtMaterial(noise: DataTexture) {
  const material = new MeshLambertMaterial({
    side: DoubleSide,
    vertexColors: true,
    map: createFacadeAtlas(),
    alphaTest: 0.36,
  })
  const offset = new Vector3()
  material.userData.origin = offset
  material.onBeforeCompile = (shader) => {
    shader.uniforms.worldOrigin = { value: offset }
    shader.uniforms.grain = { value: noise }
    shader.vertexShader =
      'uniform vec3 worldOrigin; varying vec3 surface;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nsurface=position+worldOrigin;',
      )
    shader.fragmentShader =
      'uniform sampler2D grain; varying vec3 surface;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
      vec2 p=surface.xz+surface.y*vec2(.76,.59);
      float broad=texture2D(grain,p*.0034).r;
      float fine=texture2D(grain,p*.079).r;
      float grit=texture2D(grain,p*.221).r;
      // Mottled road repairs and subtle variations in plaster.
      float worn=smoothstep(.25,.75,broad*.68+fine*.32);
      diffuseColor.rgb*=.685+.21*worn+.20*fine+.22*grit;
      diffuseColor.rgb+=vec3(.025,.021,.017)*(1.-worn)*diffuseColor.rgb;
    `,
      )
  }
  return material
}

// Compare symmetric pairs of depth samples to avoid shading a flat road merely
// because it faces away from the camera. Preserve depth for the animated pass.
export function streetComposite(target: WebGLRenderTarget) {
  return new ShaderMaterial({
    uniforms: {
      picture: { value: target.texture },
      depthMap: { value: target.depthTexture },
      planes: { value: new Vector2() },
    },
    vertexShader: 'varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 coord;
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
    }`,
  })
}
