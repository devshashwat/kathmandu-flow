const shapes = {
  run: 'M18 4a2 2 0 1 1-4 0a2 2 0 1 1 4 0M4 11l3-4 6 1 3 4h5M13 8l-4 6 6 2 1 6M9 14l-3 4H2',
  walk: 'M15 4a2 2 0 1 1-4 0a2 2 0 1 1 4 0M5 13l2-4 5-1 4 5h3M12 8l-2 7 4 2 1 5M10 15l-4 7',
  bike: 'M8 16a3 3 0 1 1-6 0a3 3 0 1 1 6 0M22 16a3 3 0 1 1-6 0a3 3 0 1 1 6 0 M2 10h6l4-2h3M5 16l4-6M8 16h4l5-7M13 5h3l3 11M17 8l3-1v3l-2-1',
  box: 'M3 7 12 2 21 7 21 17 12 22 3 17Z M3 7 12 12 21 7 M12 12V22 M7.5 4.5 16.5 9.5V14',
  shop: 'M3 10V21H21V10 M2 10 5 3H19L22 10 Q20 15 17 10 Q15 15 12 10 Q9 15 7 10 Q4 15 2 10 M9 21V16H15V21',
  coin: 'M22 12A10 10 0 1 1 2 12A10 10 0 0 1 22 12 M7 7H17 M7 10H17 M8 7Q18 7 14 12Q13 13 8 13L14 18',
  cup: 'M7 3H17V9Q17 15 12 15Q7 15 7 9Z M7 5H3Q3 12 8 11 M17 5H21Q21 12 16 11 M12 15V20 M7 21H17',
  menu: 'M4 6H20 M4 12H20 M4 18H20',
  pause: 'M8 5V19 M16 5V19',
  map: 'M3 5 9 3 15 5 21 3V19L15 21 9 19 3 21Z M9 3V19 M15 5V21',
  check: 'M4 12 10 18 21 6',
  close: 'M5 5 19 19 M19 5 5 19',
  marker:
    'M20 10C20 15 12 22 12 22S4 15 4 10A8 8 0 1 1 20 10Z M15 10A3 3 0 1 1 9 10A3 3 0 0 1 15 10',
  clock: 'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12 M12 6V12L16 14',
  horn: 'M3 10H8L17 5V19L8 14H3ZM6 14L8 20H11L9 15M20 9Q22 12 20 15',
  sound: 'M3 9H7L12 5V19L7 15H3Z M15 8Q19 12 15 16 M18 5Q25 12 18 19',
  mute: 'M3 9H7L12 5V19L7 15H3Z M16 9 22 15 M22 9 16 15',
  recover: 'M3 11A9 9 0 1 1 6 19 M3 5V11H9 M12 9V15 M9 12H15',
  settings:
    'M4 5H11 M16 5H20 M4 12H7 M12 12H20 M4 19H13 M18 19H20 M11 3V7H15V3Z M7 10V14H11V10Z M13 17V21H17V17Z',
  helmet: 'M3 14V12A9 9 0 1 1 21 12V17L10 21 3 18Z M3 12H15L12 16H3 M7 19H8',
  pin: 'M4 20 11 3 20 20 12 16Z',
  star: 'M12 2 15.1 8.1 22 9.2 17 14 18.2 21 12 17.7 5.8 21 7 14 2 9.2 8.9 8.1Z',
  camera: 'M3 7H7L9 4H15L17 7H21V20H3Z M16 13A4 4 0 1 1 8 13A4 4 0 0 1 16 13',
  expand: 'M3 9V3H9 M15 3H21V9 M3 15V21H9 M15 21H21V15',
  flag: 'M5 22V3 Q9 1 13 4 Q16 6 21 3V14Q16 17 13 14Q9 11 5 14',
  gas: 'M9 3H15Q18 3 18 6V19Q18 21 16 21H8Q6 21 6 19V6Q6 3 9 3Z M10 7V17 M14 7V17',
  brake: 'M4 6H20Q22 6 22 8V16Q22 18 20 18H4Q2 18 2 16V8Q2 6 4 6Z M7 10V14 M12 10V14 M17 10V14',
}
export type IconKey = keyof typeof shapes
export function I({ name, size = 22 }: { name: IconKey; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={name === 'pause' ? 4.2 : 1.85}
      aria-hidden
    >
      <path d={shapes[name]} />
    </svg>
  )
}
