import {
  BackSide,
  BufferAttribute,
  BufferGeometry,
  DataTexture,
  DirectionalLight,
  DoubleSide,
  FogExp2,
  HemisphereLight,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  PerspectiveCamera,
  RedFormat,
  RepeatWrapping,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TextureLoader,
  type WebGLRenderer,
} from 'three'
import { rng, type Point } from './geometry'
import { skyline } from './skyline'
import type { Ground } from './relief'

export function noiseMap() {
  const values = new Uint8Array(256 * 256)
  const random = rng(4203)
  for (let i = 0; i < values.length; i++) values[i] = random() * 256
  const texture = new DataTexture(values, 256, 256, RedFormat)
  texture.wrapS = texture.wrapT = RepeatWrapping
  texture.magFilter = LinearFilter
  texture.minFilter = LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.needsUpdate = true
  return texture
}

const noise = `
uniform sampler2D grain;
float cloud(vec2 p){
  float n=texture2D(grain,p).r*.52;
  n+=texture2D(grain,p*2.11).r*.26;
  n+=texture2D(grain,p*4.32).r*.14;
  n+=texture2D(grain,p*8.15).r*.08;
  return n;
}
`

const skyShader =
  noise +
  `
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
}`

// The Sentinel image is true-colour display RGB. Convert the graded photograph
// to linear light before mixing it with the shaded peaks and aerial haze.
const hillsShader =
  noise +
  `
uniform sampler2D satellite,centre;
uniform float useCentre;
uniform float usePhoto;
varying vec3 world, slope;
varying vec2 coord;
varying float altitude;
void main() {
  vec3 n=normalize(slope);
  float d=length(world-cameraPosition);
  float r=length(world.xz);
  float grainy=cloud(world.xz/11650.);
  float light=max(0.,dot(n,normalize(vec3(.72,.67,.46))));
  vec3 earth=mix(vec3(.056,.087,.058),vec3(.27,.21,.132),grainy);
  vec3 raw=texture2D(satellite,coord).rgb;
  vec2 centerUV=(coord*vec2(.60,.52)-vec2(.207,.173))/vec2(.16,.14);
  float coverage=smoothstep(.0,.07,min(.5-abs(centerUV.x-.5),.5-abs(centerUV.y-.5)))*useCentre;
  raw=mix(raw,texture2D(centre,centerUV).rgb,coverage);
  vec3 photo=pow(raw,vec3(2.0))*vec3(1.67,1.85,1.55);
  photo*=.72+.56*texture2D(grain,world.xz/410.).r;
  vec2 edge=min(coord,1.-coord);
  float blend=smoothstep(.0,.11,min(edge.x,edge.y))*max(usePhoto,coverage);
  earth=mix(earth,photo,blend);
  float urban=smoothstep(.28,.48,raw.r)*(1.-smoothstep(.038,.105,raw.g-raw.r));
  earth+=vec3(.07,.062,.051)*urban*blend;
  earth+=vec3(.10,.079,.057)*(1.-smoothstep(550.,2100.,r));
  earth*=.54+light*.84;
  // Fine strata and shaded gullies break up the smoothed radar samples.
  vec2 ridge=vec2(world.x+world.z*.37,world.y)*.00017;
  float fleck=cloud(ridge);
  float rock=smoothstep(3000.,4300.,altitude);
  float snow=smoothstep(4290.,5620.,altitude+1980.*(grainy-.5)+1200.*(n.y-.7)+3700.*(fleck-.5));
  snow*=smoothstep(.22,.68,fleck+.28*light+.28*(n.y-.67));
  vec3 ice=mix(vec3(.12,.145,.185),vec3(1.13,1.13,1.19),snow);
  ice*=(vec3(.17,.26,.41)+light*vec3(1.2,1.08,.9))*(.52+.89*fleck);
  earth=mix(earth,ice,rock);
  float mist=1.-exp(-d/22500.);
  vec3 air=mix(vec3(.56,.651,.729),vec3(.51,.64,.79),smoothstep(11000.,45000.,d));
  float thin=1.-.76*smoothstep(2900.,5700.,altitude);
  vec3 color=mix(earth,air,mist*thin);
  color=mix(color,vec3(.94,.86,.75),.26*smoothstep(19000.,85000.,d)*thin);
  gl_FragColor=vec4(color,1.);
}`

// Increasing radial spacing spends triangles on nearby folds and keeps the
// entire Himalayan horizon in a single static mesh, even when turning around.
function mountainGrid(origin: Point, ground: Ground, reference: number) {
  const steps = 640,
    rings = 182,
    count = steps * rings
  const vertices = new Float32Array(count * 3),
    uv = new Float32Array(count * 2)
  const altitude = new Float32Array(count),
    triangles = new Uint32Array(6 * steps * (rings - 1))
  for (let i = 0; i < rings; i++) {
    const r = 290 * Math.pow(420, i / (rings - 1))
    for (let j = 0; j < steps; j++) {
      const t = (j * Math.PI * 2) / steps,
        x = r * Math.sin(t),
        z = r * Math.cos(t)
      const n = i * steps + j,
        y = ground(x, z)
      const exaggeration =
        1 +
        0.18 * Math.min(1, Math.max(0, (r - 2250) / 6200)) +
        1.02 * Math.min(1, Math.max(0, (r - 22000) / 45000))
      vertices.set([x, y * exaggeration - 1.45, z], n * 3)
      uv.set(
        [(origin[0] + x / 98625 - 85.035) / 0.6, (origin[1] - z / 110810 - 27.46) / 0.52],
        n * 2,
      )
      altitude[n] = reference + y
      if (i) {
        const k = i * steps + ((j + 1) % steps)
        triangles.set([n - steps, n, k, k, k - steps, n - steps], (n - steps) * 6)
      }
    }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new BufferAttribute(vertices, 3))
  geo.setAttribute('uv', new BufferAttribute(uv, 2))
  geo.setAttribute('heightM', new BufferAttribute(altitude, 1))
  geo.setIndex(new BufferAttribute(triangles, 1))
  geo.computeVertexNormals()
  return geo
}

export function horizon(
  wake: () => void,
  grain: DataTexture,
  sun: DirectionalLight,
  sky: HemisphereLight,
) {
  const world = new Scene(),
    camera = new PerspectiveCamera()
  const mist = (world.fog = new FogExp2('#acbbce', 0.00052))
  const light = new DirectionalLight(sun.color, sun.intensity * 0.83)
  light.position.copy(sun.position)
  const dome = new Mesh(
    new SphereGeometry(150000, 32, 20),
    new ShaderMaterial({
      uniforms: { grain: { value: grain } },
      side: BackSide,
      depthWrite: false,
      vertexShader: `varying vec3 dir;
    void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: skyShader,
    }),
  )
  dome.renderOrder = -1
  world.add(dome, light, sky.clone())
  const photo = { value: 0 }
  let serial = 0,
    disposed = false
  const satellite = new TextureLoader().load(
    import.meta.env.BASE_URL + 'terrain/valley-s2.webp',
    () => {
      photo.value = 1
      if (!disposed) wake()
    },
  )
  satellite.anisotropy = 4
  const useCentre = { value: 0 }
  const centre = new TextureLoader().load(
    import.meta.env.BASE_URL + 'terrain/centre-s2.webp',
    () => {
      useCentre.value = 1
      if (!disposed) wake()
    },
  )
  centre.anisotropy = 4
  const hills = new Mesh(
    new BufferGeometry(),
    new ShaderMaterial({
      uniforms: {
        grain: { value: grain },
        satellite: { value: satellite },
        usePhoto: photo,
        centre: { value: centre },
        useCentre,
      },
      side: DoubleSide,
      vertexShader: `varying vec3 world, slope;
    varying vec2 coord;
    varying float altitude;
    attribute float heightM;
    void main(){
      coord=uv;world=position;slope=normal;altitude=heightM;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
      fragmentShader: hillsShader,
    }),
  )
  world.add(hills)
  type Blocks = Awaited<ReturnType<typeof skyline>>
  let blocks: Blocks
  function clear(mesh: Blocks) {
    if (!mesh) return
    world.remove(mesh)
    mesh.geometry.dispose()
    mesh.material.dispose()
    mesh.dispose()
  }
  function focus(origin: Point, ground: Ground, reference: number) {
    hills.geometry.dispose()
    hills.geometry = mountainGrid(origin, ground, reference)
    clear(blocks)
    blocks = undefined
    const token = ++serial
    void skyline(origin, ground)
      .then((mesh) => {
        if (disposed || serial !== token) return clear(mesh)
        if (mesh) {
          blocks = mesh
          world.add(mesh)
          wake()
        }
      })
      .catch(() => {
        /* The DEM and satellite layer also work without distant buildings. */
      })
  }
  return {
    focus,
    render(renderer: WebGLRenderer, lens: PerspectiveCamera) {
      camera.copy(lens)
      mist.density = 0.00058 / (1 + Math.max(0, lens.position.y) / 340)
      camera.near = Math.max(lens.near, 2)
      camera.far = 165000
      camera.updateProjectionMatrix()
      dome.position.copy(camera.position)
      renderer.render(world, camera)
      if (lens.far < 165000) renderer.clearDepth()
    },
    dispose() {
      disposed = true
      clear(blocks)
      satellite.dispose()
      centre.dispose()
      for (const mesh of [hills, dome]) {
        mesh.geometry.dispose()
        mesh.material.dispose()
      }
    },
  }
}
