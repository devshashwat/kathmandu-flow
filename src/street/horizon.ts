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
  Vector3,
  type WebGLRenderer,
} from 'three'
import { local, rng, type Point } from './geometry'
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
uniform vec3 sunDir;
uniform float golden;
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
}`

// Increasing radial spacing spends triangles on nearby folds and keeps the
// entire Himalayan horizon in a single static mesh, even when turning around.
function mountainGrid(origin: Point, ground: Ground, reference: number) {
  // Reserve part of the vertex budget for near-field roofs on phones.
  const compact = matchMedia('(pointer: coarse)').matches
  const steps = compact ? 480 : 640,
    rings = compact ? 148 : 174,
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
  const mist = (world.fog = new FogExp2('#b8c6d4', 0.00052))
  const light = new DirectionalLight(sun.color, sun.intensity * 0.83)
  light.position.copy(sun.position)
  const lighting = {
    grain: { value: grain },
    sunDir: { value: new Vector3() },
    golden: { value: 0 },
  }
  const dome = new Mesh(
    new SphereGeometry(150000, 32, 20),
    new ShaderMaterial({
      uniforms: lighting,
      side: BackSide,
      depthWrite: false,
      vertexShader: `varying vec3 dir;
    void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: skyShader,
    }),
  )
  dome.renderOrder = -1
  const skylight = sky.clone()
  world.add(dome, light, skylight)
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
        ...lighting,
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
  let prior: { origin: Point; reference: number } | undefined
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
    // Rebase the old ring immediately on a district crossing, then swap
    // meshes only after the next set of tiles has finished. A teleport to
    // another neighbourhood has no overlap worth preserving.
    if (blocks && prior) {
      const [x, z] = local(prior.origin, origin)
      if (Math.hypot(x, z) < 275) blocks.position.set(x, prior.reference - reference, z)
      else {
        clear(blocks)
        blocks = undefined
      }
    }
    const token = ++serial
    const stale = () => disposed || serial !== token
    void skyline(origin, ground, stale)
      .then((mesh) => {
        if (stale()) return clear(mesh)
        clear(blocks)
        blocks = mesh
        if (mesh) {
          prior = { origin, reference }
          world.add(mesh)
        }
        wake()
      })
      .catch(() => {
        /* The DEM and satellite layer also work without distant buildings. */
      })
  }
  return {
    focus,
    lighting(golden: boolean) {
      lighting.sunDir.value.copy(sun.position).normalize()
      lighting.golden.value = Number(golden)
      skylight.copy(sky)
      light.color.copy(sun.color)
      light.position.copy(sun.position)
      light.intensity = sun.intensity * 0.83
      mist.color.set(golden ? '#e8c2a6' : '#b8c6d4')
    },
    render(renderer: WebGLRenderer, lens: PerspectiveCamera) {
      camera.copy(lens)
      mist.density = 0.00069 / (1 + Math.max(0, lens.position.y) / 420)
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
