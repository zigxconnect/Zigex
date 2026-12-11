/**
 * Job-hunt spot illustrations for the landing page (DESIGN.md "Imagery").
 * Flat sticker style: ink outlines, brand fills, a hard ink shadow offset
 * down-right. Hand-drawn SVG, so they weigh almost nothing and every part
 * can be animated: [data-float] bobs, [data-draw] draws its line in,
 * [data-pop] pops in (LandingMotion). Decorative: the panel text says it all.
 */

type Props = { className?: string };

const line = "stroke-lp-ink [stroke-width:4] [stroke-linejoin:round] [stroke-linecap:round]";

/** A four-point sparkle centred on (x, y). */
function Sparkle({ x, y, r, className = "fill-lp-sun" }: { x: number; y: number; r: number; className?: string }) {
  const d = `M${x},${y - r} Q${x},${y} ${x + r},${y} Q${x},${y} ${x},${y + r} Q${x},${y} ${x - r},${y} Q${x},${y} ${x},${y - r}Z`;
  return <path data-pop d={d} className={`${className} ${line}`} />;
}

function Frame({ className, children }: Props & { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 360 300" aria-hidden="true" focusable="false" className={className}>
      {children}
    </svg>
  );
}

/** A briefcase with a "Hiring" tag: internships. */
export function InternshipIllustration({ className }: Props) {
  return (
    <Frame className={className}>
      <g data-float>
        {/* shadow, then the case */}
        <rect x="88" y="118" width="200" height="140" rx="18" className="fill-lp-ink" />
        <path data-draw d="M140 110 V86 a10 10 0 0 1 10 -10 h56 a10 10 0 0 1 10 10 V110" fill="none" className={line} />
        <rect x="80" y="110" width="200" height="140" rx="18" className={`fill-lp-blue ${line}`} />
        <path d="M80 164 H280" fill="none" className={line} />
        <rect x="160" y="152" width="40" height="26" rx="6" className={`fill-lp-sun ${line}`} />
      </g>
      {/* the tag swings from the handle */}
      <g data-swing="262 112">
        <path d="M262 112 C 276 124 284 136 292 150" fill="none" className={line} />
        <g transform="rotate(12 318 170)">
          <rect x="278" y="150" width="80" height="40" rx="8" className={`fill-white ${line}`} />
          <circle cx="292" cy="170" r="4" className="fill-lp-ink" />
          <text x="304" y="178" className="fill-lp-ink font-display text-[20px] uppercase">Hiring</text>
        </g>
      </g>
      {/* a sticky note with a to-do */}
      <g data-float transform="rotate(-10 60 80)">
        <rect x="26" y="40" width="74" height="74" rx="6" className={`fill-lp-sun ${line}`} />
        <path d="M40 64 h44 M40 80 h32 M40 96 h38" fill="none" className={line} />
      </g>
      <Sparkle x={312} y={64} r={16} />
      <Sparkle x={52} y={226} r={11} className="fill-white" />
    </Frame>
  );
}

/** A laptop with code and a graduation cap: training programs. */
export function TrainingIllustration({ className }: Props) {
  return (
    <Frame className={className}>
      <g data-float>
        <rect x="98" y="72" width="180" height="124" rx="14" className="fill-lp-ink" />
        <rect x="90" y="64" width="180" height="124" rx="14" className={`fill-lp-ink ${line}`} />
        <rect x="102" y="76" width="156" height="100" rx="8" className="fill-lp-blue" />
        <text x="120" y="140" className="fill-lp-sun font-display text-[44px]">{"</>"}</text>
        <path data-draw d="M210 112 h32 M210 128 h22 M210 144 h28" fill="none" className="stroke-white [stroke-width:4] [stroke-linecap:round]" />
        <path d="M66 196 H294 L278 222 H82 Z" className={`fill-white ${line}`} />
        <path d="M160 196 h40" fill="none" className={line} />
      </g>
      {/* the cap, tilted on the screen's corner */}
      <g data-pop transform="rotate(14 270 62)">
        <path d="M226 74 v18 c0 12 88 12 88 0 v-18" className={`fill-lp-ink ${line}`} />
        <path d="M270 40 L326 62 L270 84 L214 62 Z" className={`fill-lp-ink ${line}`} />
        <path data-draw d="M270 62 L310 72 V98" fill="none" className="stroke-lp-sun [stroke-width:4] [stroke-linecap:round]" />
        <circle cx="310" cy="102" r="7" className={`fill-lp-sun ${line}`} />
      </g>
      <Sparkle x={52} y={74} r={16} />
      <Sparkle x={318} y={228} r={12} className="fill-white" />
    </Frame>
  );
}

/** A ticket, a microphone and confetti: events. */
export function EventsIllustration({ className }: Props) {
  // A ticket with a notch cut into each side.
  const ticket = "M70 118 H250 V150 a14 14 0 0 0 0 28 V214 H70 V178 a14 14 0 0 0 0 -28 Z";
  return (
    <Frame className={className}>
      {/* the microphone behind the ticket */}
      <g data-float transform="rotate(18 276 120)">
        <rect x="266" y="110" width="20" height="96" rx="8" className={`fill-lp-ink ${line}`} />
        <circle cx="276" cy="86" r="32" className={`fill-lp-blue ${line}`} />
        <path d="M252 74 h48 M248 90 h56 M254 106 h44" fill="none" className="stroke-white [stroke-width:3] [stroke-linecap:round]" />
      </g>
      <g data-float transform="rotate(-8 160 166)">
        <path d={ticket} transform="translate(8 8)" className="fill-lp-ink" />
        <path d={ticket} className={`fill-lp-sun ${line}`} />
        <path data-draw d="M200 124 V208" fill="none" className="stroke-lp-ink [stroke-width:4] [stroke-linecap:round] [stroke-dasharray:6_9]" />
        <text x="88" y="180" className="fill-lp-ink font-display text-[40px] uppercase">Event</text>
        <circle cx="226" cy="166" r="10" className={`fill-white ${line}`} />
      </g>
      {/* confetti */}
      <rect data-pop x="44" y="60" width="16" height="10" rx="2" transform="rotate(-24 52 65)" className={`fill-lp-blue ${line}`} />
      <rect data-pop x="128" y="40" width="16" height="10" rx="2" transform="rotate(30 136 45)" className={`fill-lp-sun ${line}`} />
      <rect data-pop x="58" y="240" width="16" height="10" rx="2" transform="rotate(16 66 245)" className={`fill-white ${line}`} />
      <rect data-pop x="300" y="246" width="16" height="10" rx="2" transform="rotate(-36 308 251)" className={`fill-lp-blue ${line}`} />
      <Sparkle x={196} y={58} r={14} />
    </Frame>
  );
}

/** A globe with a paper plane looping around it: remote and abroad. */
export function RemoteIllustration({ className }: Props) {
  return (
    <Frame className={className}>
      <g data-float>
        <circle cx="188" cy="158" r="84" className="fill-lp-ink" />
        <circle cx="180" cy="150" r="84" className={`fill-lp-blue ${line}`} />
        <ellipse cx="180" cy="150" rx="36" ry="84" fill="none" className="stroke-white [stroke-width:3]" />
        <path d="M96 150 H264 M110 108 H250 M110 192 H250" fill="none" className="stroke-white [stroke-width:3] [stroke-linecap:round]" />
        <circle cx="180" cy="150" r="84" fill="none" className={line} />
        {/* a map pin */}
        <g data-pop>
          <path d="M214 92 c-14 0 -24 10 -24 23 c0 17 24 37 24 37 s24 -20 24 -37 c0 -13 -10 -23 -24 -23 Z" className={`fill-lp-sun ${line}`} />
          <circle cx="214" cy="115" r="8" className={`fill-white ${line}`} />
        </g>
      </g>
      {/* the flight path, drawn in, and the plane at its end */}
      <path data-draw d="M40 236 C 70 290 300 290 320 200 S 300 40 250 30" fill="none" className="stroke-lp-ink [stroke-width:4] [stroke-linecap:round] [stroke-dasharray:2_12]" />
      <g data-pop transform="rotate(-28 262 30)">
        <path d="M232 30 L292 12 L272 50 L258 36 Z" className={`fill-white ${line}`} />
        <path d="M258 36 L292 12" fill="none" className={line} />
      </g>
      <Sparkle x={52} y={70} r={15} />
      <Sparkle x={330} y={128} r={10} className="fill-white" />
    </Frame>
  );
}
