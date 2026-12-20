/** A matching side elevation for the valuation and engine damage sections. */
export default function VehicleArt({ service = false }: { service?: boolean }) {
  const id = service ? 'repair' : 'value';
  const fill = (name: string) => `url(#${id}-${name})`;
  const paint = service
    ? ['#ffc088', '#f28137', '#c54b0d', '#ed6818', '#923009']
    : ['#ffffff', '#b6c3cc', '#748394', '#d2dbe0', '#667589'];
  return (
    <svg viewBox="0 0 760 340" aria-hidden="true" className="vehicle-art">
      <defs>
        <linearGradient id={id + '-paint'} x2="0" y2="1">
          {paint.map((color, i) => (
            <stop key={color} offset={[0, 0.38, 0.44, 0.77, 1][i]} stopColor={color} />
          ))}
        </linearGradient>
        <linearGradient id={id + '-glass'} x2=".7" y2="1">
          <stop stopColor="#0d131e" />
          <stop offset=".48" stopColor="#394553" />
          <stop offset=".5" stopColor="#232e3b" />
          <stop offset="1" stopColor="#101824" />
        </linearGradient>
        <linearGradient id={id + '-steel'}>
          <stop stopColor="#62707d" />
          <stop offset=".5" stopColor="white" />
          <stop offset="1" stopColor="#85929f" />
        </linearGradient>
        <radialGradient id={id + '-ground'}>
          <stop stopColor="#020513" stopOpacity=".75" />
          <stop offset="1" stopColor="#0b1019" stopOpacity="0" />
        </radialGradient>
        <g id={id + '-rim'}>
          <circle r="65" fill="#12161d" stroke="#39404a" strokeWidth="2" />
          <circle r="56" fill="#202630" stroke="#090e17" strokeWidth="2" />
          <circle r="49" fill="#101620" stroke={fill('steel')} strokeWidth="4" />
          <circle r="37" fill="#38414b" stroke="#535d69" strokeWidth="3" />
          <path d="M25-22Q44 0 25 22H18V-22" fill="#ff791a" />
          {Array.from({ length: 10 }, (_, n) => (
            <g key={n} transform={`rotate(${n * 36})`}>
              <path d="M-5-7L-4-48H3L5-7Z" fill={fill('steel')} />
              <path d="M-4-40L-13-24L-4-28" fill="#7f8e98" />
            </g>
          ))}
          <circle r="12" fill="#202935" stroke="#b3bec6" strokeWidth="2" />
          <circle r="5" fill="#788491" />
        </g>
      </defs>
      <ellipse cx="371" cy="292" rx="366" ry="25" fill={fill('ground')} />
      <path d="M58 212L188 146L655 162L706 223L671 256H116Z" fill="#0c101b" />
      {service && (
        <g>
          <path d="M82 170L91 137H123V117H199L201 128H248L263 173" fill="#273140" />
          <path d="M103 136V148H195L214 133M135 125H174" fill="none" stroke="#79818b" strokeWidth="6" />
          <path d="M152 134L171 68" stroke="#424a55" strokeWidth="4" />
        </g>
      )}
      <path
        d="M45 195L62 159Q97 145 244 126Q344 59 451 63C541 63 595 110 647 123L701 126L697 148L707 178L714 188L708 227L672 247H661C681 130 498 119 511 253L244 258C252 142 87 130 94 251L39 243L46 222L40 211Z"
        fill={fill('paint')}
        stroke={paint[2]}
        strokeWidth="2"
      />
      <path d="M56 172Q293 130 684 140L656 155Q324 147 56 184Z" fill="#fff" opacity=".23" />
      <path
        d="M252 127Q352 65 453 70Q529 69 613 124Q430 139 252 127Z"
        fill={fill('glass')}
        stroke={fill('steel')}
        strokeWidth="4"
      />
      <path d="M279 124L370 81L324 124M453 76L504 83L464 128L417 128" fill="#d0e3f7" opacity=".095" />
      <path d="M411 71L399 132H418L419 71M525 85L544 128H550L532 90" fill="#121922" />
      <path
        d="M280 135Q255 162 277 240H477Q485 201 531 162L544 130M408 134Q401 166 410 239M85 162L603 144"
        fill="none"
        stroke="#222e3d"
        strokeOpacity=".64"
        strokeWidth="1.6"
      />
      <path d="M272 228L488 208L477 232H278Z" fill="#151d2b" opacity=".16" />
      <path
        d="M255 248L503 243M363 155H387M479 151H503"
        stroke="#26303c"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M261 132L284 124L286 115Q289 104 312 114L317 128L288 134Z"
        fill={fill('paint')}
        stroke="#263442"
        strokeWidth="2"
      />
      <path d="M47 189L65 166L125 160L95 185Z" fill="#223244" />
      <path d="M61 178L94 173L111 165" fill="none" stroke="white" strokeWidth="5" />
      <path d="M40 204L86 200L75 232H44L52 215L37 213M660 208L710 201L705 222L675 236Z" fill="#222b37" />
      <path d="M620 143L699 135L702 155L655 158Z" fill="#901d1b" />
      <path d="M637 145L698 141" stroke="#ff583c" strokeWidth="5" />
      <path
        d="M32 242L91 243L93 253L38 251M249 253L507 248L505 260H249M666 239L710 220L704 238L666 251Z"
        fill="#232d39"
      />
      <use href={'#' + id + '-rim'} x="169" y="226" />
      <use href={'#' + id + '-rim'} x="586" y="226" />
      {service && (
        <g>
          <path
            d="M242 128L88 18Q80 13 71 19L202 124Z"
            fill={fill('paint')}
            stroke="#962f08"
            strokeWidth="2"
          />
          <path d="M226 125L96 32L193 116Z" fill="#454447" />
          <path d="M21 292H740" stroke="#7b6e60" strokeWidth="2" />
          <path d="M283 290H374M292 290L328 220L365 290" stroke="#252934" strokeWidth="6" fill="none" />
          <path
            d="M328 219L289 284H367Z"
            fill="#fff8ef"
            stroke="#f55620"
            strokeWidth="10"
            strokeLinejoin="round"
          />
          <path d="M328 242V258M328 265V271" stroke="#202635" strokeWidth="5" />
        </g>
      )}
    </svg>
  );
}
