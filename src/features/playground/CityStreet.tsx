// A street elevation drawn for the space beside the atlas.
function Pagoda({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="white">
      <path d="M0 -6v26m-5 0 5-18 5 18M-2 7h4M-4 13h8" />
      <path d="M-36 147V78h10V51h9V27h34v24h9v27h10v69Z" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${19 + 27 * i}) scale(${0.6 + 0.24 * i} 1)`}>
          <path d="M-43 19q7 7 86 0l-9 7h-68Z" fill="currentColor" />
          <path d="M-43 19Q-21 18 -8 0H8Q21 18 43 19Q0 26 -43 19Z" strokeWidth="2.1" />
          <path
            d="M-43 19l-4-5m90 5 4-5M-6 3l-13 14M6 3l13 14M0 5v13M-10 19l6-10M10 19 4 9"
            strokeWidth="1"
          />
          <path
            d="M-35 25l10 13m60-13L25 38M-18 25v9m36-9v9M-10 26v9m20-9v9M0 26v8"
            strokeWidth="3"
          />
        </g>
      ))}
      <path
        d="M-29 100v42m6-42v42m46-42v42m6-42v42M-37 109h74m-74 5h74M-10 141v-22h20v22"
        strokeWidth="3"
      />
      <path d="M-43 137h86v10h-86zM-50 143H50v5H-50z" />
    </g>
  )
}

function Bus() {
  return (
    <g transform="translate(163 104)" strokeWidth="2" fill="white">
      <path d="M12 10V1h109v9m-91-9v8m72-8v9M10 5h113" fill="none" strokeWidth="1.5" />
      <path d="M3 61V18Q3 9 12 9h119q11 0 14 11l6 22v19Z" fill="#ff4829" />
      <path d="M3 44h148v7H3zM4 16h139M5 56H148" />
      <path d="M112 20h12v40h-12zM118 20v40M131 20h10l5 18h-15z" />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i} transform={`translate(${10 + i * 16.7} 21)`}>
          <rect width="13" height="17" rx="1.5" />
          <path d="M0 5h13" strokeWidth="1.2" />
        </g>
      ))}
      <path d="M1 58H153v5H1zM144 49h7v5h-7zM1 45H6v7H1z" />
      <path d="M4 63H150" strokeWidth="3" />
      {[30, 128].map((x) => (
        <g key={x}>
          <circle cx={x} cy="62" r="11" fill="currentColor" />
          <circle cx={x} cy="62" r="6" />
          <circle cx={x} cy="62" r="2" fill="currentColor" />
        </g>
      ))}
      <path d="M145 26h9v8m-1-2h3v7h-3zM74 46h20" />
    </g>
  )
}

export function CityStreet() {
  return (
    <svg
      className="street"
      viewBox="0 0 462 187"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="289" cy="60" r="30" fill="#ff4829" stroke="none" />
      <path
        d="M8 112l22-19 10 4 27-23 26 25 23-15 21 7 21-27 9 4 34-34 14 17 9-3 39 38 20-13 19 11 16-16 12 4 27-28 19 21 11-4 53 46v55H8"
        fill="#fff"
        strokeWidth="1.3"
      />
      <path
        d="m167 68 19-8 2 6 13-32-5 22 11-5 5 16 12-19m93 45 26-29 3 8 11-27 5 24 8-8m-145-1 17 21m-61-10-8 13"
        strokeWidth="1.1"
      />
      <path
        d="M4 141l31-27 17-3 25-12 43 33 30-27 13 2 40-21 20 5 14-3 52 23 49-21 21 5 25-10 72 47"
        strokeWidth="1.3"
      />
      <path d="M172 26q5-5 10 0m-10 0q-1-7-8-8m59 3q4-4 9-1-5-3-4-7m15 19q2-4 6-3-4-1-5-6" />
      <g strokeWidth="1.5">
        {[
          [11, 128, 39],
          [48, 112, 29],
          [129, 119, 28],
          [155, 95, 27],
          [267, 123, 40],
          [305, 107, 32],
          [372, 129, 38],
          [405, 99, 35],
          [438, 136, 14],
        ].map(([x, y, w]) => (
          <g key={x} transform={`translate(${x} ${y})`} fill="white">
            <path d="M6 0v-8h10v8M5-8h12M6-5h10" />
            <rect width={w} height={176 - y} />
            <path d={`M-2 0h${w + 4}v4H-2zM0 21h${w}`} />
            {Array.from({ length: Math.floor(w / 10) }, (_, i) => (
              <path
                key={i}
                d={`M${5 + i * 10} 10h4v6h-4zM${5 + i * 10} 28h4v10h-4z`}
                fill="currentColor"
              />
            ))}
          </g>
        ))}
      </g>
      <Pagoda x={97} y={15} scale={1.08} />
      <Pagoda x={360} y={81} scale={0.65} />
      <path d="M24 179V82m-6 4h13m-14 7h14M396 177V54m-11 4h22m-20 6h19" strokeWidth="2.3" />
      <path
        d="M4 76q10 7 20 10 22 6 47-17M7 80q29 31 65-6M396 58q-68 68-203 15m203-9q-104 68-199 13m199-19q26 17 57 9m-57-3q34 15 61 6"
        strokeWidth="1.2"
      />
      <path
        d="M38 176v-17m-4 2c-12 4-12-14-4-16-3-14 15-18 16-2 10-1 9 20-5 18m-3 4 7-12"
        fill="white"
      />
      <path d="M2 178H460M15 184h52m183 0h49m73-1h41" strokeWidth="2.5" />
      <Bus />
      <g transform="translate(326 145)" strokeWidth="2.4" fill="white">
        <circle cx="10" cy="26" r="6" />
        <circle cx="41" cy="26" r="6" />
        <path d="M4 17h17l7 6 7-11 6 14m-39-2q1-8 9-8h9l8 10h4l4-8 3 2-4 8H20Z" fill="#ff4829" />
        <path
          d="M34 11h6l-4-3m-8 6 6-3M10 17l7-14 6-1 5 11 6-2M18 9l-2 6 9 3 3 9"
          fill="currentColor"
        />
        <circle cx="22" cy="-2" r="5" fill="currentColor" />
        <path d="M23-3h5" stroke="white" />
      </g>
    </svg>
  )
}
