import type { Point } from './geometry'
import type { Place } from './places'
export const cast = [
  {
    name: 'Sujan Tamang',
    age: 26,
    role: 'Delivery rider',
    goal: 'Ride a scooter and earn rupees',
    bio: 'Sujan fixed his first scooter with his dad in a shed in Chabahil. Now he rides the lunch rush. Six good orders will pay for a second-hand socket set so they can open their own repair stall.',
    end: 'Dad leaves a space on the workbench. The socket set fits perfectly. Tomorrow you put up the sign together.',
  },
  {
    name: 'Nisha Shrestha',
    age: 21,
    role: 'College student',
    goal: 'Discover cafés and write reviews',
    bio: 'Between lectures at Tri-Chandra and the last bus home, Nisha sketches cafés in the margins of her notes. Her college paper just gave her a page. She needs five honest reviews by Friday.',
    end: 'Your column makes the Friday edition. By lunch, three first-years have asked to join the next coffee walk.',
  },
  {
    name: 'Hari Adhikari',
    age: 69,
    role: 'Morning walker',
    goal: 'Visit temples and stupas',
    bio: 'Hari Uncle spent forty years delivering letters. His granddaughter wants to know what he saw along the way. He’s taking his old canvas diary out for seven morning walks, one story for each stop.',
    end: 'Your granddaughter traces the last route in your diary. “Baje, can I come along tomorrow?”',
  },
]
export type Stop = Place & {
  target: Point
  person: string
  line: string
  reply: string
  item: string
  pay: number
}
function stop(
  name: string,
  location: Point,
  target: Point,
  yaw: number,
  distance: number,
  person: string,
  line: string,
  reply: string,
  item = '',
  pay = 0,
): Stop {
  return {
    name,
    slug: name,
    location,
    target,
    yaw,
    distance,
    person,
    line,
    reply,
    item,
    pay,
    height: 0,
    pitch: 0,
    roadId: '',
  }
}
function order(
  name: string,
  location: Point,
  yaw: number,
  d: number,
  person: string,
  item: string,
  pay: number,
  line: string,
) {
  return stop(
    name,
    location,
    [12 * Math.sin(yaw) - 1.45 * Math.cos(yaw), 12 * Math.cos(yaw) + 1.45 * Math.sin(yaw)],
    yaw,
    d,
    person,
    line,
    'The payment just went through. Ride safe, hai!',
    item,
    pay,
  )
}
const deliveries = [
  order(
    'New Road',
    [85.3116015, 27.7033851],
    1.45988,
    82,
    'Rupa',
    'Two boxes of momo',
    120,
    'You made it! Did the achar stay upright?',
  ),
  order(
    'Kanti Path',
    [85.3160135, 27.7167752],
    -0.17777,
    145,
    'Bikash',
    'A roll of drawings',
    180,
    'My final architecture jury starts in ten minutes. Are the plans here?',
  ),
  order(
    'Durbar Marg',
    [85.3165018, 27.7017791],
    0.04999,
    160,
    'Asha',
    'A birthday cake',
    210,
    'Shh, my brother is upstairs. Did you bring the candles too?',
  ),
  order(
    'Lazimpat',
    [85.3238006, 27.7276548],
    -0.41122,
    130,
    'Manoj',
    'A repaired camera',
    160,
    'My sister’s graduation is today. Is the lens back?',
  ),
  order(
    'Kamaladi',
    [85.3179413, 27.7079757],
    -1.57566,
    53,
    'Soni',
    'Four cups of chiya',
    110,
    'We’ve been rehearsing all morning. Is that tea for us?',
  ),
  order(
    'Dillibazar',
    [85.33264, 27.7039133],
    -1.88581,
    114,
    'Sagar',
    'A bicycle chain',
    170,
    'Your dad used to fix my bike. Are you two still working together?',
  ),
]
const walks = [
  stop(
    'Boudhanath',
    [85.3619719, 27.7214802],
    [-45, -0.4],
    -1.58,
    14,
    'Pema',
    'Namaste, Uncle. Shall we walk clockwise together?',
    'Keep the stupa on your right. When I was little I counted the prayer wheels. I always lost count at the tea shop.',
  ),
  stop(
    'Maju Dega',
    [85.3061733, 27.7042636],
    [-0.3, 14],
    -0.02,
    15,
    'Deepa',
    'Hari dai! Remember sitting on these steps after your rounds?',
    'We used to spot friends crossing Basantapur from up there. The square felt like our living room.',
  ),
  stop(
    'Swayambhunath',
    [85.290391, 27.7149311],
    [-3.8, -15.5],
    -2.9,
    12,
    'Sonam',
    'Caught your breath yet? Look up above the dome.',
    'The painted eyes face four directions. My father used to ask which pair could see our house.',
  ),
  stop(
    'Pashupatinath',
    [85.3486653, 27.7104646],
    [12.9, 9.5],
    0.94,
    13,
    'Gita',
    'The bells carried all the way across the Bagmati this morning.',
    'Let’s pause here outside the temple. I used to know the time by the sound of the bells.',
  ),
  stop(
    'Kasthamandap',
    [85.3057787, 27.7039337],
    [2.7, 12.1],
    0.22,
    14,
    'Raju',
    'See the timber columns? I drew them for school.',
    'The story goes that the pavilion was built with wood from a single tree. Draw one column for your granddaughter.',
  ),
  stop(
    'Jagannath Temple',
    [85.30722, 27.7046466],
    [-9, 1],
    -1.46,
    14,
    'Kiran',
    'Morning, postman! Do you still look up at the roof struts?',
    'Each carving rewards a second look. My teacher made us sketch the same one twice.',
  ),
  stop(
    'Trailokya Mohan',
    [85.3062745, 27.7039584],
    [-10, -0.1],
    -1.58,
    14,
    'Mina',
    'One more page left in that diary, Hari dai?',
    'Save the last line for the person who will walk these lanes with you next.',
  ),
]
const cafes = [
  stop(
    'Snowman Café',
    [85.3079539, 27.702504],
    [-0.52, 2.36],
    1.3555,
    15,
    'Anu',
    'First time on Freak Street? Look at the writing on the walls.',
    'Everyone leaves a little piece of their trip here. I always come back for cake.',
  ),
  stop(
    'Himalayan Java',
    [85.3076481, 27.703746],
    [0.01, 0.8],
    1.5811,
    15,
    'Sabin',
    'A table for one, or are the rest of your classmates coming?',
    'My favourite seat is by the window. Watch Basantapur wake up before your next lecture.',
  ),
  stop(
    'Roadhouse Café',
    [85.3103191, 27.7144185],
    [-10.07, -0.32],
    -0.0314,
    18,
    'Isha',
    'Is that the notebook from your college column?',
    'Write about the smell of pizza baking. You can pick it out even in the bustle of Thamel.',
  ),
  stop(
    'French Bakery',
    [85.3086857, 27.7127874],
    [0.09, 0],
    -3.1042,
    15,
    'Nabin',
    'You’re early. Did you follow the smell of bread down Paknajol?',
    'I split a loaf with my flatmates every Saturday. There’s never any left by Sunday.',
  ),
  stop(
    'Kar.ma Coffee',
    [85.312336, 27.713477],
    [-6.4, -0.82],
    -0.1273,
    16,
    'Prati',
    'Last stop for the paper? What did you learn about coffee?',
    'Start with the people who grow the beans. There’s a whole landscape in that cup.',
  ),
]
export const routes = [deliveries, cafes, walks]
export type Position = { x: number; z: number; yaw: number }
export type Save = { entries: string[]; accepted: boolean; picked: boolean; pos?: Position }
export const fresh = (): Save => ({ entries: [], accepted: false, picked: false })
export function readSave(id: number): Save | undefined {
  try {
    const s = JSON.parse(localStorage.getItem('ktm-life-1-' + id) ?? 'null')
    if (
      !s ||
      !Array.isArray(s.entries) ||
      s.entries.length > routes[id].length ||
      !s.entries.every((v: unknown) => typeof v === 'string') ||
      typeof s.accepted !== 'boolean' ||
      typeof s.picked !== 'boolean'
    )
      return
    if (
      s.pos &&
      (![s.pos.x, s.pos.z, s.pos.yaw].every(Number.isFinite) ||
        Math.hypot(s.pos.x, s.pos.z) > 10000)
    )
      delete s.pos
    return s
  } catch {
    return
  }
}
export function points(n: number) {
  return n * 100 + n * (n - 1) * 10
}

// A second conversation path gives each neighbour a different story to tell.
export const personal = [
  [
    'I have a repair job for your dad. Our kitchen fan has started sounding like your scooter!',
    'The drawing on top is a workshop. Maybe you and your dad could use the design?',
    'You remembered the candles. Here, take a piece of cake for your dad.',
    'When the workshop opens, call me. I’ll take the first team photo.',
    'Our drummer needs a mechanic. Can I give him your number?',
    'Your dad once fixed my chain for the price of a cup of tea. Give him my thanks.',
  ],
  [
    'Write about the friends who squeezed six chairs around one tiny table. That was us after every exam.',
    'Some mornings I buy one cup, sit with a book and forget to open it. The square is much more interesting.',
    'Describe the mosaics in here. Someone put every one of those little pieces in place by hand.',
    'A friend and I used to practise French over breakfast here. We got very good at ordering bread.',
    'If your page has room for one more name, make it the farmer’s. Ask where today’s beans came from.',
  ],
  [
    'On my first circuit I held my grandmother’s hand. By the last one she was holding mine.',
    'Tell her how the steps became our meeting place. Nobody needed a phone to find their friends.',
    'My mother drew those eyes on the cover of my schoolbook. She said they could see my homework.',
    'If she comes with you, stand by the river for a minute and let her listen before you tell her what you hear.',
    'My grandfather taught me to join two pieces of wood. I still have the first little stool we made.',
    'Ask her which carved figure she would choose to bring to life. My little sister always picked a bird.',
    'Take her hand, walk back through the square and let her lead this time. She’ll notice things we missed.',
  ],
]
