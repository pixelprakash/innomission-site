import React, { useId } from 'react';

/* ═══════════════════════════════════════════════════════════════
   Hand-drawn line art for v2.
   One ink line, flat colour printed slightly off-register, and a
   gentle wobble so nothing looks machine-perfect. No gradients.
   ═══════════════════════════════════════════════════════════════ */

const INK = '#27102a';
const CORAL = '#ec6b56';
const TEAL = '#2aa58c';
const SAND = '#f2d7a6';
const PAPER = '#fff9f3';

function Sheet({ w = 400, h = 300, label, children, className = '', wobble = 2.2 }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`v2-art ${className}`} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} focusable="false">
      <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" />
        <feDisplacementMap in="SourceGraphic" scale={wobble} />
      </filter>
      <g filter={`url(#${id})`} stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
      </g>
    </svg>
  );
}

/* flat colour block, nudged off its outline like a two-colour print */
const Fill = ({ d, c, dx = 5, dy = 4 }) => <path d={d} fill={c} stroke="none" transform={`translate(${dx} ${dy})`} />;
const Ink = ({ d, ...p }) => <path d={d} {...p} />;
const Block = ({ d, c = SAND }) => (<><Fill d={d} c={c} /><Ink d={d} /></>);

const Person = ({ x, y, c = CORAL, s = 1, arm = 'down' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Fill d="M-17 62 Q-18 22 0 22 Q18 22 17 62 Z" c={c} />
    <circle cx="0" cy="8" r="12" fill={PAPER} />
    <path d="M-11 4 Q-6 -8 8 -4 Q13 -1 12 6" />
    <path d="M-17 62 Q-18 22 0 22 Q18 22 17 62" />
    <path d="M-8 62 L-10 92 M8 62 L11 92" />
    {arm === 'down' && <path d="M-13 32 L-23 56 M13 32 L23 56" />}
    {arm === 'point' && <path d="M-13 32 L-23 56 M13 31 L36 22" />}
    {arm === 'up' && <path d="M-13 31 L-28 12 M13 31 L28 12" />}
    {arm === 'hold' && <path d="M-13 34 L0 48 L13 34" />}
  </g>
);

/* ── Inspire: one small drawing per video series ──
   Decorative (the name sits beside it). The colour is a separate layer so the
   chooser can print it only on the selected series. */
function Spot({ children }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className="v2-spot" viewBox="-2 -2 100 76" aria-hidden="true" focusable="false">
      <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="1.6" />
      </filter>
      <g filter={`url(#${id})`} stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
      </g>
    </svg>
  );
}
const Print = ({ d, c }) => <path className="v2-spot__print" d={d} fill={c} stroke="none" transform="translate(4 3)" />;
const Shape = ({ d, c }) => (<><path d={d} fill={PAPER} stroke="none" />{c && <Print d={d} c={c} />}<path d={d} /></>);

export const SERIES_ART = {
  /* a stack of screens */
  all: () => (
    <Spot>
      <Shape d="M24 6 L84 5 L85 42 L25 44 Z" />
      <Shape d="M17 14 L77 13 L78 51 L19 53 Z" />
      <Shape d="M9 23 L70 21 L72 63 L11 65 Z" c={SAND} />
      <Shape d="M33 33 L52 43 L34 53 Z" c={CORAL} />
    </Spot>
  ),
  /* a microphone, being spoken into */
  voices: () => (
    <Spot>
      <Shape d="M37 12 C37 1 59 1 59 12 L59 32 C59 44 37 44 37 32 Z" c={CORAL} />
      <path d="M41 15 L55 15 M41 23 L55 23 M41 31 L55 31" />
      <path d="M29 29 C29 57 67 57 67 29 M48 50 L48 63 M34 65 L63 64" />
      <path d="M22 13 Q15 22 22 32 M13 7 Q2 22 13 38 M74 13 Q81 22 74 32 M83 7 Q94 22 83 38" />
    </Spot>
  ),
  /* a paper plane taking off */
  future: () => (
    <Spot>
      <Shape d="M26 27 L90 5 L66 58 L49 42 Z" c={TEAL} />
      <path d="M49 42 L90 5 M49 42 L47 60 L57 50" />
      <path d="M4 66 C17 72 33 68 36 55" strokeDasharray="2 7" />
    </Spot>
  ),
  /* a speaker at a lectern, slides behind */
  conference: () => (
    <Spot>
      <Shape d="M5 6 L55 4 L56 42 L7 44 Z" />
      <path d="M15 16 L44 15 M15 25 L35 25 M15 34 L40 33" />
      <Shape d="M56 48 C56 29 86 29 86 48 Z" c={CORAL} />
      <circle cx="71" cy="22" r="8.5" fill={PAPER} />
      <Shape d="M52 45 L91 44 L86 53 L57 54 Z" c={SAND} />
      <path d="M61 54 L59 68 M82 53 L84 68 M50 69 L93 68" />
    </Spot>
  ),
};

/* ── Programs: doodles on the filter notes ── */
export const PROGRAM_ART = {
  /* a handful of notes, pinned together */
  all: () => (
    <Spot>
      <Shape d="M8 20 L42 15 L47 49 L13 54 Z" c={TEAL} />
      <Shape d="M50 11 L85 15 L81 49 L46 45 Z" c={CORAL} />
      <Shape d="M29 33 L66 32 L67 68 L30 69 Z" c={SAND} />
      <path d="M38 47 L57 46 M38 57 L50 57" />
      <circle cx="48" cy="33" r="5" fill={CORAL} />
    </Spot>
  ),
  /* an idea switching on */
  student: () => (
    <Spot>
      <Shape d="M37 49 C36 40 27 37 27 26 C27 12 37 5 48 5 C59 5 69 12 69 26 C69 37 60 40 59 49 Z" c={SAND} />
      <path d="M40 27 L45 37 L48 29 L51 37 L56 27 M45 37 L45 49 M51 37 L51 49" />
      <path d="M38 55 L58 54 M39 62 L57 61 M44 69 L52 69" />
      <path d="M17 26 L7 25 M21 9 L14 3 M79 25 L89 24 M75 8 L82 2 M20 43 L12 49 M76 42 L84 48" />
    </Spot>
  ),
  /* results climbing on a flip chart */
  executive: () => (
    <Spot>
      <Shape d="M11 6 L85 5 L86 53 L12 54 Z" />
      <Shape d="M22 36 L33 36 L33 46 L22 46 Z" c={TEAL} />
      <Shape d="M40 28 L51 28 L51 46 L40 46 Z" c={TEAL} />
      <Shape d="M58 19 L69 19 L69 46 L58 46 Z" c={CORAL} />
      <path d="M20 27 L40 17 L48 20 L72 10 M65 10 L73 10 L71 17" />
      <path d="M6 6 L91 5 M30 54 L21 71 M66 54 L76 70 M48 54 L48 66" />
    </Spot>
  ),
  /* a three-minute stopwatch with a question on it */
  quizzes: () => (
    <Spot>
      <path d="M42 3 L54 3 M48 4 L48 12 M70 17 L76 11" />
      <circle cx="48" cy="42" r="28" fill={PAPER} />
      <circle className="v2-spot__print" cx="52" cy="45" r="28" fill={CORAL} stroke="none" />
      <circle cx="48" cy="42" r="21" fill={PAPER} />
      <circle cx="48" cy="42" r="28" />
      <path d="M41 36 C41 27 56 27 56 35 C56 41 48 40 48 48" strokeWidth="3" />
      <circle cx="48" cy="55" r="2" fill={INK} />
    </Spot>
  ),
};

/* ── Collaborate: one small drawing per kind of partner ── */
export const OFFER_ART = {
  /* an interface being designed */
  ux: () => (
    <Spot>
      <Shape d="M6 8 L86 6 L87 58 L8 60 Z" />
      <path d="M7 19 L86 17" />
      <Shape d="M15 27 L42 26 L43 50 L16 51 Z" c={CORAL} />
      <path d="M52 29 L77 28 M52 38 L70 37 M52 47 L64 46" />
      <Shape d="M66 44 L90 56 L80 58 L86 68 L80 71 L75 61 L68 68 Z" c={SAND} />
    </Spot>
  ),
  /* a mortarboard */
  academia: () => (
    <Spot>
      <Shape d="M24 34 L25 54 C36 66 60 66 72 53 L72 33 L48 44 Z" c={SAND} />
      <Shape d="M3 25 L47 7 L93 23 L49 44 Z" c={TEAL} />
      <path d="M48 25 L81 31 L83 53" />
      <Shape d="M78 53 L88 53 L90 66 L76 66 Z" c={CORAL} />
    </Spot>
  ),
  /* a public building with its flag up */
  government: () => (
    <Spot>
      <path d="M48 17 L48 2" />
      <Shape d="M48 3 L66 6 L48 11 Z" c={CORAL} />
      <Shape d="M8 32 L48 16 L88 31 Z" c={SAND} />
      <path d="M17 36 L18 58 M33 36 L33 58 M48 36 L48 58 M63 36 L63 58 M79 36 L78 58" />
      <Shape d="M9 58 L87 57 L88 64 L8 65 Z" c={SAND} />
      <path d="M3 71 L93 70" />
    </Spot>
  ),
  /* a seedling someone is backing */
  sponsor: () => (
    <Spot>
      <path d="M48 46 C49 34 47 28 48 20" />
      <Shape d="M48 28 C36 30 24 22 24 10 C38 8 48 15 48 28 Z" c={TEAL} />
      <Shape d="M48 22 C48 9 59 2 73 4 C73 18 62 24 48 22 Z" c={TEAL} />
      <Shape d="M29 46 L67 45 L61 69 L35 70 Z" c={CORAL} />
      <path d="M12 38 L18 44 M84 35 L77 42 M9 56 L18 56 M87 54 L78 55" />
    </Spot>
  ),
};

/* ── Programs: a prototyping table ── */
export const PrototypeSketch = () => (
  <Sheet label="Two people building a cardboard prototype at a table with sticky notes">
    <Block d="M36 40 L190 34 L194 130 L40 136 Z" c="#fff" />
    <Block d="M52 52 L86 50 L88 82 L54 84 Z" c={SAND} />
    <Block d="M98 56 L132 54 L134 86 L100 88 Z" c={CORAL} />
    <Block d="M144 50 L178 48 L180 80 L146 82 Z" c={TEAL} />
    <path d="M58 104 L150 100 M58 116 L120 114" />
    <Person x={86} y={136} c={TEAL} arm="point" />
    <Person x={318} y={132} c={CORAL} arm="hold" />
    <Block d="M60 214 L344 208 L352 226 L52 232 Z" />
    <path d="M78 232 L68 286 M326 228 L340 282" />
    <Block d="M164 164 L224 158 L228 208 L168 212 Z" />
    <Block d="M164 164 L184 144 L244 138 L224 158 Z" />
    <Block d="M224 158 L244 138 L248 188 L228 208 Z" c="#e9c58a" />
    <path d="M182 176 L210 174 M182 188 L200 187" />
    <path d="M250 210 L286 190 M262 212 L290 204" />
  </Sheet>
);

/* ── Challenges: a mixed team working one real problem ──
   Fuller figures than the other scenes: faces, hands and clothes. A limb is an
   ink stroke with a narrower colour stroke on top, so it reads as a sleeve. */
const SKIN = ['#c98e63', '#a8704a', '#dfa983'];
const PLUM = '#6d4670';

const Limb = ({ d, c, w = 13 }) => (
  <>
    <path d={d} strokeWidth={w + 4.4} />
    <path d={d} stroke={c} strokeWidth={w} />
  </>
);
const Hand = ({ x, y, skin }) => <circle cx={x} cy={y} r="6.5" fill={skin} />;
const Face = ({ x, y, look = 0 }) => (
  <>
    <circle cx={x - 6 + look} cy={y - 1} r="1.9" fill={INK} stroke="none" />
    <circle cx={x + 6 + look} cy={y - 1} r="1.9" fill={INK} stroke="none" />
    <path d={`M${x - 4 + look} ${y + 8} q4 4 9 -1`} strokeWidth="1.8" />
  </>
);

export const ChallengeSketch = () => (
  <Sheet w={460} h={350} wobble={1.7} label="Three people working on a neighbourhood model: a wheelchair user sketching ideas, a woman placing a tree beside a house with a solar roof, and a man pointing to a pinned plan">
    <path d="M10 338 L450 336" />

    {/* the neighbourhood outside */}
    <Block d="M22 74 L62 72 L63 138 L23 140 Z" c={SAND} />
    <Block d="M62 96 L104 94 L105 137 L63 138 Z" c="#fff" />
    <path d="M32 86 h8 M48 85 h8 M32 100 h8 M48 99 h8 M32 114 h8 M48 113 h8 M74 108 h8 M88 107 h8 M74 122 h8 M88 121 h8" />

    {/* the pinned plan */}
    <Block d="M248 26 L346 22 L350 108 L252 112 Z" c="#fff" />
    <path d="M262 92 C276 60 296 96 308 66 S330 52 336 46" stroke={CORAL} strokeWidth="2.6" strokeDasharray="3 7" />
    <Block d="M260 38 L284 37 L285 58 L261 59 Z" c={SAND} />
    <Block d="M310 80 L334 79 L335 98 L311 99 Z" c={TEAL} />
    <circle cx="298" cy="24" r="4.5" fill={CORAL} />

    {/* woman behind the table */}
    <Block d="M178 148 Q206 132 236 148 L242 236 L172 236 Z" c={TEAL} />
    <path d="M197 134 L196 148 Q206 158 217 147 L216 133" fill={SKIN[1]} />
    <circle cx="206" cy="117" r="19" fill={SKIN[1]} />
    <path d="M187 119 Q182 92 208 94 Q232 95 226 122 Q222 106 212 103 Q202 112 187 119 Z" fill={INK} />
    <circle cx="229" cy="101" r="9" fill={INK} />
    <Face x={206} y={119} />

    {/* table and the model on it */}
    <Block d="M126 232 L340 229 L342 243 L128 246 Z" c="#e9c58a" />
    <path d="M142 246 L136 337 M326 243 L334 336 M140 300 L329 298" />
    <Block d="M150 196 L188 195 L189 231 L151 232 Z" c="#fff" />
    <Block d="M143 198 L168 174 L196 196 Z" c={CORAL} />
    <path d="M163 231 L163 212 L176 212 L176 231" />
    <path d="M151 184 L166 170 L179 180 L164 194 Z" fill={PLUM} />
    <path d="M157 189 L172 175" stroke={PAPER} strokeWidth="1.4" />
    <Block d="M298 200 L322 199 L324 230 L300 231 Z" c={SAND} />
    <path d="M298 200 Q310 188 322 199 M299 214 L323 213" />
    <path d="M276 230 L276 214" />
    <circle cx="276" cy="202" r="14" fill={TEAL} />

    {/* her arms reach over the model */}
    <Limb d="M184 158 Q178 194 202 213" c={TEAL} />
    <Hand x={208} y={217} skin={SKIN[1]} />
    <Limb d="M229 158 Q256 186 262 206" c={TEAL} />
    <Hand x={265} y={211} skin={SKIN[1]} />

    {/* man pointing to the plan */}
    <Limb d="M386 240 L378 326" c={PLUM} w={15} />
    <Limb d="M404 240 L411 326" c={PLUM} w={15} />
    <path d="M382 328 L362 330 Q360 337 368 337 L384 336 Z M408 328 L424 330 Q428 337 418 337 L406 336 Z" fill={INK} />
    <Block d="M370 156 Q394 142 418 156 L416 244 L374 246 Z" c={SAND} />
    <path d="M386 142 L386 154 Q395 162 403 153 L402 141" fill={SKIN[0]} />
    <circle cx="393" cy="124" r="19" fill={SKIN[0]} />
    <path d="M374 122 Q372 99 396 101 Q418 102 413 126 Q408 111 398 112 Q386 108 374 122 Z" fill={INK} />
    <path d="M377 130 Q379 147 393 146 Q408 146 410 128 Q404 139 393 137 Q383 138 377 130 Z" fill={INK} />
    <circle cx="384" cy="122" r="6.5" strokeWidth="1.6" />
    <circle cx="400" cy="122" r="6.5" strokeWidth="1.6" />
    <path d="M390.5 122 h3" strokeWidth="1.6" />
    <circle cx="383" cy="122" r="1.6" fill={INK} stroke="none" />
    <circle cx="399" cy="122" r="1.6" fill={INK} stroke="none" />
    <path d="M389 133 q4 3 8 0" stroke={PAPER} strokeWidth="1.6" />
    <Limb d="M375 164 Q352 154 346 104" c={SAND} />
    <Hand x={345} y={97} skin={SKIN[0]} />
    <path d="M343 91 L337 82" strokeWidth="4" />
    <Limb d="M415 166 Q430 206 400 214" c={SAND} />
    <Block d="M366 192 L398 190 L401 218 L369 220 Z" c={CORAL} />
    <Hand x={399} y={214} skin={SKIN[0]} />

    {/* wheelchair user, sketching */}
    <path d="M40 214 L48 280 L100 280 M40 214 L30 212" strokeWidth="4" />
    <Limb d="M66 266 L112 268 L120 316" c="#4a5a78" w={16} />
    <path d="M116 316 L136 318 Q142 326 132 327 L114 325 Z" fill={INK} />
    <path d="M108 280 L122 322 L138 330" />
    <Block d="M50 206 Q70 194 88 208 L94 270 L54 274 Z" c={CORAL} />
    <path d="M64 192 L63 205 Q72 212 80 204 L80 192" fill={SKIN[2]} />
    <circle cx="73" cy="176" r="18" fill={SKIN[2]} />
    <path d="M62 190 Q46 200 48 178 Q46 154 74 155 Q94 156 92 176 Q86 164 74 166 Q66 172 62 190 Z" fill={INK} />
    <Face x={75} y={178} look={4} />
    <Block d="M102 224 L134 218 L140 250 L108 256 Z" c="#fff" />
    <path d="M110 233 L128 230 M112 241 L124 239" strokeWidth="1.6" />
    <Limb d="M70 216 Q70 250 108 248" c={CORAL} />
    <Hand x={112} y={247} skin={SKIN[2]} />
    <path d="M112 244 L124 230" strokeWidth="3" />
    <circle cx="62" cy="296" r="40" />
    <circle cx="62" cy="296" r="31" />
    <circle cx="62" cy="296" r="5" fill={SAND} />
    <path d="M62 265 L62 327 M31 296 L93 296 M40 274 L84 318 M84 274 L40 318" strokeWidth="1.4" />
    <circle cx="128" cy="328" r="9" fill={SAND} />

    {/* a plant, because the room is lived in */}
    <path d="M440 300 Q430 270 438 256 M440 300 Q452 276 450 262 M440 300 Q440 280 444 270" />
    <Block d="M429 300 L452 299 L449 336 L433 337 Z" c={CORAL} />
  </Sheet>
);

/* ── Inspire: a conversation being filmed ── */
export const DialogueSketch = () => (
  <Sheet label="A founder holding a prototype while being interviewed on camera, with a question and a bright idea in speech bubbles">
    <path d="M18 266 L384 263" />
    {/* camera on a tripod */}
    <Block d="M28 150 L92 147 L94 190 L30 193 Z" c={TEAL} />
    <Block d="M94 160 L116 150 L118 188 L95 179 Z" c="#fff" />
    <circle cx="46" cy="136" r="13" fill={PAPER} />
    <circle cx="76" cy="134" r="14" fill={PAPER} />
    <circle cx="46" cy="136" r="3" />
    <circle cx="76" cy="134" r="3" />
    <circle cx="44" cy="163" r="5" fill={CORAL} />
    <path d="M60 193 L36 264 M62 193 L88 264 M61 193 L62 252" />
    {/* the question */}
    <Block d="M104 40 Q146 26 188 40 Q202 68 186 96 L166 98 L170 124 L146 99 Q114 102 102 88 Q92 62 104 40 Z" c={SAND} />
    <path d="M134 54 Q136 43 149 45 Q162 49 154 61 Q146 66 146 74" strokeWidth="3" />
    <circle cx="146" cy="85" r="2.6" fill={INK} stroke="none" />
    {/* the idea */}
    <Block d="M222 24 Q278 8 322 28 Q338 62 318 94 L282 98 L268 128 L262 99 Q232 100 218 84 Q208 52 222 24 Z" c={TEAL} />
    <path d="M270 36 Q290 38 289 56 Q288 64 281 71 L280 77 L261 77 L260 71 Q252 64 252 55 Q253 37 270 36 Z" fill={PAPER} />
    <path d="M262 83 L279 83 M265 89 L276 89 M265 62 L270 70 L276 62" />
    <path d="M240 38 L231 31 M237 58 L226 58 M301 37 L309 30 M304 57 L315 57" />
    {/* interviewer, microphone out */}
    <g strokeWidth="1.75"><Person x={162} y={148} c={CORAL} s={1.26} arm="point" /></g>
    <path d="M205 177 L222 168" strokeWidth="3.5" />
    <circle cx="229" cy="164" r="9" fill={INK} />
    {/* founder, holding what they built */}
    <g strokeWidth="1.75"><Person x={270} y={148} c={SAND} s={1.26} arm="hold" /></g>
    <Block d="M252 200 L286 198 L288 224 L254 226 Z" c={CORAL} />
    <path d="M252 200 L262 190 L296 188 L286 198 M296 188 L298 213 L288 224" />
    {/* the episode, playing */}
    <Block d="M316 160 L382 156 L385 204 L319 208 Z" c="#fff" />
    <Block d="M342 170 L364 182 L343 194 Z" c={CORAL} />
    <path d="M334 208 L328 264 M368 206 L376 263" />
  </Sheet>
);

/* ── Challenge tracks ── */
export const CityTrack = () => (
  <Sheet h={240} label="Drawing of modular housing, a water tank and trees">
    <path d="M20 208 L382 204" />
    <Block d="M40 130 L112 128 L114 206 L42 208 Z" c={CORAL} />
    <Block d="M112 156 L172 154 L174 205 L114 206 Z" />
    <Block d="M60 90 L130 88 L131 128 L62 130 Z" c="#fff" />
    <path d="M56 148 L72 148 M86 146 L100 146 M56 172 L72 172 M86 170 L100 170 M76 104 L94 104 M106 103 L118 103 M130 172 L156 171" />
    <Block d="M208 84 Q240 66 272 82 L272 132 Q240 146 208 134 Z" c={TEAL} />
    <path d="M208 84 Q240 100 272 82 M220 142 L214 206 M260 140 L268 204 M240 146 L240 205" />
    <circle cx="322" cy="140" r="30" fill={TEAL} fillOpacity="0.35" />
    <path d="M322 170 L322 204 M322 150 L310 138 M322 160 L336 144" />
    <path d="M196 40 q10 -14 22 0 q12 -10 20 2 q14 -2 12 12 l-56 2 q-8 -12 2 -16 Z" />
  </Sheet>
);

export const HeritageTrack = () => (
  <Sheet h={240} label="Drawing of an arched heritage doorway beside a tablet showing two scripts">
    <path d="M20 208 L382 204" />
    <Block d="M44 206 L46 96 Q104 20 164 94 L166 204 Z" />
    <path d="M70 205 L71 108 Q105 62 140 106 L141 204" />
    <path d="M104 40 L104 24 M60 96 L48 90 M150 94 L162 86" />
    <Block d="M206 64 L350 60 L356 188 L210 194 Z" c="#fff" />
    <g stroke="none" fill={INK} fontFamily="var(--rd-sans)">
      <text x="228" y="106" fontSize="30">అ ఆ</text>
      <text x="288" y="150" fontSize="30">Aa</text>
    </g>
    <path d="M228 122 L300 120 M228 166 L276 165" />
    <path d="M262 190 L258 206 M300 189 L304 205" />
    <circle cx="352" cy="46" r="20" fill={CORAL} />
    <path d="M345 46 q7 -10 14 0 M345 52 q7 6 14 0" stroke={PAPER} />
  </Sheet>
);

/* ── Upcycling: used by the print brochure ── */
export const UpcycleSketch = () => (
  <Sheet w={460} h={300} label="Drawing of discarded banners and scrap wood turning into a laptop sleeve and a bench">
    <Block d="M26 70 Q64 52 100 74 Q124 96 108 126 Q70 144 40 124 Q16 100 26 70 Z" c={SAND} />
    <path d="M40 84 L96 112 M56 70 L112 100 M34 108 L70 130" />
    <Block d="M30 188 L140 150 L148 166 L38 204 Z" c="#e9c58a" />
    <Block d="M36 232 L146 214 L150 232 L40 250 Z" c="#e9c58a" />
    <path d="M70 190 L74 192 M60 236 L64 237 M120 224 L123 224" />
    <path d="M168 150 Q222 96 270 148" stroke={CORAL} strokeWidth="3.5" strokeDasharray="4 10" />
    <path d="M256 140 L272 152 L254 158" stroke={CORAL} strokeWidth="3.5" />
    <Block d="M300 44 L418 36 L424 118 L306 126 Z" c={CORAL} />
    <path d="M300 62 L420 55 M330 62 Q362 92 394 59" />
    <circle cx="362" cy="86" r="5" fill={PAPER} />
    <Block d="M286 188 L430 182 L436 200 L292 206 Z" c={TEAL} />
    <path d="M298 206 L292 262 M416 200 L426 256 M298 236 L420 230 M298 188 L292 150 M414 183 L420 146 M292 160 L418 154" />
  </Sheet>
);

/* ═════════ QUIZ SCENES (16:9) ═════════ */
const Quiz = ({ label, children }) => <Sheet w={480} h={270} label={label} className="v2-art--scene">{children}</Sheet>;

const Canteen = ({ label }) => (
  <Quiz label={label}>
    <path d="M14 244 L466 240" />
    {/* cashier stands behind the counter */}
    <Person x={388} y={56} c={TEAL} s={0.9} arm="up" />
    <Block d="M318 112 L458 108 L460 244 L320 246 Z" />
    <Block d="M308 98 L466 92 L468 112 L310 118 Z" c={CORAL} />
    <Block d="M340 140 L372 139 L373 170 L341 171 Z" c="#fff" />
    <path d="M346 147 h8 v8 h-8 Z M360 147 h6 v6 h-6 Z M347 161 h7 M360 162 h6" />
    <circle cx="420" cy="158" r="12" fill={SAND} />
    <Person x={276} y={142} c={CORAL} arm="point" />
    <Person x={226} y={146} c={SAND} />
    <Person x={180} y={140} c={TEAL} arm="hold" />
    <Person x={132} y={148} c={CORAL} s={0.95} />
    <Person x={54} y={146} c={SAND} arm="down" />
    <path d="M30 170 L12 176 M34 190 L14 196" />
    <circle cx="86" cy="60" r="34" fill="#fff" />
    <path d="M86 60 L86 40 M86 60 L102 66" />
    <g stroke="none" fill={INK} fontFamily="var(--rd-sans)" fontSize="16"><text x="130" y="66">1:15 PM</text></g>
  </Quiz>
);

const QrVsLocker = ({ label }) => (
  <Quiz label={label}>
    <path d="M240 20 L240 252" strokeDasharray="5 8" />
    <Block d="M56 42 L170 38 L174 226 L60 230 Z" c="#cfc4d1" />
    <path d="M56 102 L171 98 M58 164 L173 160 M114 40 L117 228" />
    <circle cx="94" cy="132" r="14" fill="#fff" />
    <path d="M88 132 q6 -9 12 0 M91 137 q3 -6 6 0" />
    <circle cx="146" cy="72" r="4" fill={CORAL} /><circle cx="146" cy="196" r="4" fill={CORAL} />
    <Block d="M284 150 L430 146 L436 204 L290 208 Z" c={TEAL} />
    <circle cx="312" cy="220" r="20" fill="#fff" /><circle cx="410" cy="217" r="20" fill="#fff" />
    <Block d="M272 100 Q358 52 450 96 L448 108 Q358 90 274 112 Z" c={CORAL} />
    <path d="M290 108 L292 150 M428 104 L428 146" />
    <Block d="M330 156 L382 154 L384 198 L332 200 Z" c="#fff" />
    <g fill={INK} stroke="none">
      <path d="M338 162 h12 v12 h-12 Z M364 161 h12 v12 h-12 Z M339 182 h12 v12 h-12 Z M356 178 h6 v6 h-6 Z M366 184 h10 v8 h-10 Z" />
    </g>
    <g stroke="none" fill={INK} fontFamily="var(--rd-sans)" fontSize="17" textAnchor="middle">
      <text x="116" y="256">₹15,000</text><text x="362" y="256">₹50</text>
    </g>
  </Quiz>
);

const Cardboard = ({ label }) => (
  <Quiz label={label}>
    <path d="M14 236 Q120 222 240 234 Q360 246 466 230" />
    <path d="M30 238 l5 -14 l5 14 M420 236 l5 -14 l5 14 M446 238 l4 -10 l4 10" stroke={TEAL} />
    <Person x={78} y={112} c={CORAL} arm="point" />
    <Person x={150} y={126} c={TEAL} s={0.92} arm="hold" />
    <Person x={332} y={124} c={SAND} s={0.92} arm="point" />
    <Person x={402} y={110} c={CORAL} arm="hold" />
    <Block d="M200 168 L278 160 L282 226 L204 232 Z" />
    <Block d="M200 168 L222 150 L300 142 L278 160 Z" />
    <Block d="M278 160 L300 142 L304 206 L282 226 Z" c="#e9c58a" />
    <path d="M186 150 L202 120 L258 114 L244 144" />
    <Block d="M214 62 L246 58 L250 90 L218 94 Z" c={CORAL} />
    <Block d="M256 50 L288 48 L290 80 L258 82 Z" c={SAND} />
    <Block d="M298 66 L328 64 L330 94 L300 96 Z" c={TEAL} />
  </Quiz>
);

const Tester = ({ label }) => (
  <Quiz label={label}>
    <path d="M14 246 L466 242" />
    <Person x={92} y={92} c={TEAL} s={1.6} arm="point" />
    <Person x={388} y={92} c={CORAL} s={1.6} />
    <Block d="M198 56 L292 52 L300 224 L206 228 Z" c="#fff" />
    <path d="M232 68 L262 67" />
    <path d="M212 90 L286 87 M214 118 Q238 104 252 132 Q262 156 288 148" stroke={TEAL} strokeWidth="3" />
    <circle cx="252" cy="132" r="9" fill={CORAL} />
    <Block d="M216 188 L256 186 L257 206 L217 208 Z" c={SAND} />
    <path d="M360 136 Q324 132 292 108" />
    <circle cx="286" cy="103" r="11" strokeDasharray="3 5" />
    <g stroke="none" fill={INK} fontFamily="var(--rd-serif)" fontSize="34"><text x="410" y="70">?</text></g>
  </Quiz>
);

const Upcycle = ({ label }) => (
  <Quiz label={label}>
    <path d="M240 24 L240 250" strokeDasharray="5 8" />
    <Block d="M30 62 L184 46 L196 106 L42 122 Z" c={SAND} />
    <path d="M52 78 L168 66 M56 96 L132 88" />
    <Block d="M40 186 L196 150 L202 166 L46 202 Z" c="#e9c58a" />
    <Block d="M54 214 L204 200 L206 218 L56 232 Z" c="#e9c58a" />
    <Block d="M292 44 L420 38 L426 120 L298 126 Z" c={CORAL} />
    <path d="M292 64 L422 58 M324 64 Q358 96 392 60" />
    <Block d="M278 176 L442 170 L448 190 L284 196 Z" c={TEAL} />
    <path d="M292 196 L286 246 M428 190 L438 242 M292 224 L432 218" />
    <path d="M214 128 L262 126 M250 114 L264 126 L252 140" stroke={CORAL} strokeWidth="3.5" />
  </Quiz>
);

const Stones = ({ label }) => (
  <Quiz label={label}>
    <path d="M14 232 Q100 218 180 236 T340 232 T466 238" stroke={TEAL} />
    <path d="M60 254 q14 -8 28 0 t28 0 M320 258 q14 -8 28 0 t28 0" stroke={TEAL} />
    <Block d="M28 196 Q82 176 136 194 Q132 220 80 222 Q34 220 28 196 Z" c="#cfc4d1" />
    <Block d="M178 160 Q236 140 292 158 Q286 186 232 188 Q184 186 178 160 Z" c="#cfc4d1" />
    <Block d="M334 118 Q392 98 450 116 Q444 146 388 148 Q340 144 334 118 Z" c="#cfc4d1" />
    <Block d="M54 124 L108 118 L112 176 L58 182 Z" c="#fff" />
    <path d="M68 136 q10 -8 18 4 t14 2 M68 154 L100 151 M68 166 L90 164" />
    <Block d="M204 88 L262 86 L264 138 L206 140 Z" c={SAND} />
    <g stroke="none" fill={INK} fontFamily="var(--rd-sans)" fontSize="17" textAnchor="middle"><text x="234" y="120">48 h</text></g>
    <Person x={392} y={30} c={CORAL} s={0.9} arm="up" />
  </Quiz>
);

export const QUIZ_ART = {
  canteen: Canteen,
  qr: QrVsLocker,
  cardboard: Cardboard,
  tester: Tester,
  upcycle: Upcycle,
  stones: Stones,
};
