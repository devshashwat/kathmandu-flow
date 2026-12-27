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
      shader.fragmentShader
        .replace(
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
        .replace(
          '#include <opaque_fragment>',
          `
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
      golden: { value: 0 },
      sunDir: { value: new Vector3() },
      up: { value: new Vector3() },
      project: { value: new Vector2() },
      planes: { value: new Vector2() },
    },
    vertexShader: 'varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 coord;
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
    }`,
  })
}
