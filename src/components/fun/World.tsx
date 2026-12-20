// The WaslMed world: one illustration style for every scene.
// Flat shapes, light from the top left: each object has a lit face, a darker shade on its
// lower right, and a soft shadow where it meets the ground.

const C = {
  sky: '#E6F2FE',
  skyDeep: '#D4E8FC',
  cloudShade: '#D3E6F8',
  far: '#C7DFF3',
  farShade: '#B3D1EA',
  snow: '#FFFFFF',
  hill: '#A8DDB0',
  hillShade: '#8FD09A',
  hillLit: '#BDE7C3',
  grass: '#4DBE5B',
  grassShade: '#37A045',
  grassLit: '#6BCB77',
  tree: '#46B455',
  treeShade: '#2F963D',
  treeLit: '#6FCB7B',
  trunk: '#A0703F',
  wall: '#FFFFFF',
  wallShade: '#DCE6EE',
  door: '#2B8CEE',
  doorDeep: '#1A6CC2',
  roof: '#2A9236',
  path: '#F7E6B8',
  pathShade: '#EBD292',
  sun: '#FFD34D',
  sunLit: '#FFE47F',
  ink: '#1D2B36',
};

/* ------------------------------------------------------------------ parts */

export function Cloud({ x, y, s = 1, o = 1 }: { x: number; y: number; s?: number; o?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <path d="M18 54h104a22 22 0 0 0 0-44 30 30 0 0 0-56-8A24 24 0 0 0 18 54z" fill="#fff" />
      <path d="M8 46c6 6 12 8 20 8h94c8 0 14-3 18-8-6 2-12 3-18 3H28c-8 0-14-1-20-3z" fill={C.cloudShade} />
      <ellipse cx="58" cy="18" rx="10" ry="5" fill="#fff" opacity=".9" />
    </g>
  );
}

function Palm({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="4" cy="2" rx="22" ry="5" fill={C.ink} opacity=".08" />
      <path d="M0 0c2-30 6-58 16-84l8 2C14-56 10-30 8 0z" fill={C.trunk} />
      <path d="M8 0c2-30 6-56 16-82l-4-1C10-56 6-30 4 0z" fill="#86592E" />
      {[-30, -18, -6].map((yy) => (
        <path key={yy} d={`M${5 + (yy + 30) * -0.25} ${yy}h8`} stroke="#86592E" strokeWidth="2" strokeLinecap="round" />
      ))}
      <g transform="translate(20 -84)">
        <path d="M0 0C-18-16-42-14-56 2-36-6-18-2 0 0z" fill={C.treeShade} />
        <path d="M0 0C-12-24-34-32-52-24-30-22-14-12 0 0z" fill={C.tree} />
        <path d="M0 0C6-26 26-36 46-30 26-24 12-12 0 0z" fill={C.tree} />
        <path d="M0 0C20-12 44-8 56 8 36 2 18 2 0 0z" fill={C.treeShade} />
        <path d="M0 0C-4-20 0-36 12-44 6-28 4-14 0 0z" fill={C.treeLit} />
        <circle cx="2" cy="2" r="5" fill="#86592E" />
      </g>
    </g>
  );
}

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="2" rx="20" ry="5" fill={C.ink} opacity=".08" />
      <rect x="-3" y="-20" width="6" height="22" rx="3" fill={C.trunk} />
      <circle cx="0" cy="-34" r="20" fill={C.tree} />
      <path d="M-14-20a20 20 0 0 0 34-20 20 20 0 0 1-34 20z" fill={C.treeShade} />
      <circle cx="-7" cy="-42" r="6" fill={C.treeLit} />
    </g>
  );
}

function House({ x, y, w, h, door = true, win = 1 }: { x: number; y: number; w: number; h: number; door?: boolean; win?: number }) {
  const side = Math.round(w * 0.28);
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${w} ${-h}l${side} -10v${h}l-${side} 10z`} fill={C.wallShade} />
      <rect x="0" y={-h} width={w} height={h} fill={C.wall} />
      <path d={`M0 ${-h}l${side}-10h${w}l-${side} 10z`} fill="#F1F6F9" />
      <rect x="-2" y={-h - 4} width={w + 4} height="5" rx="2" fill="#E8EFF4" />
      {door && (
        <path d={`M${w / 2 - 7} 0v-16a7 7 0 0 1 14 0v16z`} fill={C.door} />
      )}
      {Array.from({ length: win }).map((_, i) => (
        <path key={i} d={`M${8 + i * 18} ${-h + 22}v-8a4 4 0 0 1 8 0v8z`} fill={C.doorDeep} />
      ))}
    </g>
  );
}

// The clinic: a white building with arches, a green roof line and the green cross.
function Clinic({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="80" cy="4" rx="110" ry="9" fill={C.ink} opacity=".08" />
      <path d="M160 -84l34 -14v98l-34 0z" fill={C.wallShade} />
      <rect x="0" y="-84" width="160" height="84" fill={C.wall} />
      <path d="M0 -84l34 -14h160l-34 14z" fill="#F1F6F9" />
      <rect x="-6" y="-92" width="172" height="10" rx="4" fill={C.roof} />
      <path d="M166 -92l34 -14v8l-34 14z" fill="#1F7A2B" />
      {[16, 52, 108].map((ax) => (
        <g key={ax}>
          <path d={`M${ax} -24v-26a14 14 0 0 1 28 0v26z`} fill="#CFE6FA" />
          <path d={`M${ax + 14} -64a14 14 0 0 1 14 14v26h-6v-26a14 14 0 0 0-8-12.6z`} fill="#B5D6F4" />
        </g>
      ))}
      <path d="M68 0v-38a12 12 0 0 1 24 0v38z" fill={C.door} />
      <path d="M80 -50a12 12 0 0 1 12 12v38h-5v-38a12 12 0 0 0-7-11z" fill={C.doorDeep} />
      {/* the sign */}
      <circle cx="80" cy="-120" r="22" fill={C.roof} />
      <circle cx="80" cy="-122" r="22" fill={C.grass} />
      <path d="M74 -138h12v10h10v12H86v10H74v-10H64v-12h10z" fill="#fff" />
      <rect x="78" y="-98" width="4" height="8" fill="#9AA8B3" />
    </g>
  );
}

function Flower({ x, y, c = '#fff' }: { x: number; y: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0v-10" stroke={C.grassShade} strokeWidth="2" strokeLinecap="round" />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 3.4} cy={-12 + Math.sin((a * Math.PI) / 180) * 3.4} r="2.6" fill={c} />
      ))}
      <circle cx="0" cy="-12" r="2" fill="#FFC530" />
    </g>
  );
}

function Tuft({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path transform={`translate(${x} ${y}) scale(${s})`} d="M-10 0c2-8 4-12 6-14 0 6 1 9 2 12 1-6 3-12 7-16-1 8-1 12 0 16 2-4 4-7 8-8-3 3-4 6-5 10z" fill={C.grassShade} />
  );
}

function Birds({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="#8DB4D6" strokeWidth="3" fill="none" strokeLinecap="round">
      <path d="M0 0q7-7 13 0q6-7 13 0" />
      <path d="M38 -18q5-5 10 0q5-5 10 0" />
    </g>
  );
}

/* ------------------------------------------------------------------- hero */

// The hero's backdrop: a morning over the hills, with the town and its clinic on the left.
export function HeroWorld({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <rect width="1440" height="820" fill={C.sky} />
      <rect width="1440" height="200" fill={C.skyDeep} opacity=".55" />

      {/* the sun and its light */}
      <g transform="translate(1250 150)">
        <circle r="210" fill="#fff" opacity=".28" />
        <circle r="140" fill="#fff" opacity=".4" />
        <circle r="90" fill="#FFF3C9" opacity=".9" />
        <circle r="60" fill={C.sun} />
        <path d="M-60 0a60 60 0 0 1 104-41 54 54 0 0 0-98 50z" fill={C.sunLit} />
      </g>

      <Cloud x={70} y={96} s={1.15} />
      <Cloud x={560} y={48} s={0.75} o={0.9} />
      <Cloud x={1010} y={250} s={0.95} />
      <Cloud x={300} y={250} s={0.6} o={0.85} />
      <Birds x={430} y={150} />
      <Birds x={1080} y={70} />

      {/* the Atlas, far away */}
      <path d="M0 560L120 470 190 500 300 400 380 450 470 380 560 452 640 420 760 470 880 400 980 450 1080 390 1200 460 1300 420 1440 480V820H0z" fill={C.far} />
      <path d="M300 400l40 36 20-6 20 20-80-50zM470 380l46 42 22-4-68-38zM880 400l50 30 20 0-70-30zM1080 390l60 40 20 2-80-42z" fill={C.farShade} />
      <path d="M300 400l-26 22 12 2 14-10 12 8zM470 380l-24 20 12 2 12-8 14 6zM880 400l-24 20 12 0 12-8 14 6zM1080 390l-26 22 14 0 12-10 14 8z" fill={C.snow} />

      {/* rolling hills */}
      <path d="M0 600C160 520 300 520 460 570S760 640 960 580 1260 500 1440 560V820H0z" fill={C.hill} />
      <path d="M460 570C600 612 760 640 960 580c-170 70-340 60-500-10z" fill={C.hillShade} />
      <path d="M0 600C120 540 230 524 340 534 220 548 110 580 0 640z" fill={C.hillLit} />

      {/* the town and its clinic, on the right hill */}
      <g transform="translate(830 16)">
        <House x={96} y={612} w={46} h={44} win={2} />
        <House x={150} y={618} w={36} h={34} win={1} />
        <Clinic x={210} y={622} s={0.85} />
        <House x={384} y={616} w={40} h={38} win={2} />
        <House x={432} y={624} w={30} h={28} door={false} win={1} />
        <Palm x={60} y={624} s={0.95} />
        <Palm x={470} y={628} s={0.8} flip />
        <Tree x={520} y={640} s={0.8} />
      </g>

      {/* trees on the left hill */}
      <Tree x={150} y={612} s={0.9} />
      <Tree x={196} y={604} s={0.7} />
      <Tree x={430} y={606} s={0.85} />
      <Palm x={80} y={620} s={0.85} />
      <Palm x={500} y={620} s={0.7} flip />

      {/* the path from the front of the hill to the clinic */}
      <path d="M800 820C820 760 900 716 990 690 1050 672 1092 654 1104 628L1132 628C1126 656 1088 680 1036 696 950 724 892 770 880 820z" fill={C.path} />
      <path d="M1132 628c-6 28-44 52-96 68-86 28-144 74-156 124h-14c14-56 76-104 164-130 50-16 80-36 88-62z" fill={C.pathShade} />

      {/* the front hill */}
      <path d="M0 700C200 640 420 640 640 686S1080 760 1440 660V820H0z" fill={C.grass} />
      <path d="M640 686c220 46 440 74 800-26v40c-360 96-580 70-800 20z" fill={C.grassShade} opacity=".55" />
      <path d="M0 700C140 660 270 648 390 652 260 666 130 690 0 730z" fill={C.grassLit} />
      <path d="M800 820C820 760 900 716 990 690L1030 694C950 720 880 766 860 820z" fill={C.path} opacity=".9" />

      {[
        [120, 740], [210, 722], [760, 744], [980, 760], [1180, 724], [1320, 706],
      ].map(([x, y]) => (
        <Tuft key={`${x}`} x={x} y={y} s={1.2} />
      ))}
      <Flower x={160} y={752} />
      <Flower x={176} y={760} c="#FFC530" />
      <Flower x={840} y={770} c="#FF8A8D" />
      <Flower x={1240} y={738} />
      <Flower x={1256} y={746} c="#FFC530" />
    </svg>
  );
}

/* ------------------------------------------------------- the front desk */

function qrBits(seed: number, n = 7) {
  const out: [number, number][] = [];
  let s = seed;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      s = (s * 9301 + 49297) % 233280;
      const corner = (x < 2 && y < 2) || (x > n - 3 && y < 2) || (x < 2 && y > n - 3);
      if (!corner && s / 233280 > 0.5) out.push([x, y]);
    }
  return out;
}

// Reception at Clinique Agdal: the patient holds up the pass, the desk screen opens the record.
export function DeskScene({ className = 'w-full' }: { className?: string }) {
  const bits = qrBits(11);
  return (
    <svg viewBox="0 0 520 440" className={className} aria-hidden>
      <defs>
        <clipPath id="desk-room"><rect x="10" y="10" width="500" height="420" rx="36" /></clipPath>
      </defs>
      <g clipPath="url(#desk-room)">
        {/* the room */}
        <rect x="10" y="10" width="500" height="420" fill="#D9EAFB" />
        <rect x="10" y="10" width="500" height="34" fill="#CFE3F8" />
        <rect x="10" y="276" width="500" height="160" fill="#C7DDF3" />

        {/* a small arched window onto the hills */}
        <g transform="translate(184 34)">
          <path d="M0 96V40a40 40 0 0 1 80 0v56z" fill="#fff" />
          <path d="M7 96V42a33 33 0 0 1 66 0v54z" fill={C.sky} />
          <circle cx="56" cy="36" r="10" fill={C.sun} />
          <path d="M7 76c22-14 44-14 66-4v24H7z" fill={C.hill} />
          <path d="M7 86c26-10 46-10 66 0v10H7z" fill={C.grass} />
          <path d="M40 8v88M7 62h66" stroke="#fff" strokeWidth="4" />
          <rect x="-6" y="94" width="92" height="8" rx="4" fill="#fff" />
          <rect x="-6" y="99" width="92" height="5" rx="2.5" fill={C.wallShade} />
        </g>

        {/* the clock reads 10:42 */}
        <g transform="translate(320 66)">
          <circle r="28" fill={C.wallShade} />
          <circle r="26" cy="-2" fill="#fff" />
          <circle r="20" cy="-2" fill="#F3F7F9" />
          <path d="M0 -2v-13" stroke={C.ink} strokeWidth="4" strokeLinecap="round" transform="rotate(-39 0 -2)" />
          <path d="M0 -2v-17" stroke={C.ink} strokeWidth="3" strokeLinecap="round" transform="rotate(252 0 -2)" />
          <circle cy="-2" r="3" fill="#FF5B60" />
        </g>

        {/* a shelf with a plant */}
        <g transform="translate(80 -30)">
          <rect x="300" y="128" width="120" height="8" rx="4" fill="#E0A200" />
          <path d="M336 128l-6-30h44l-6 30z" fill="#E86A4C" />
          <path d="M352 128l-1-30h18l-4 30z" fill="#C9543A" />
          <path d="M352 98c-20-12-26-30-20-44 10 10 18 24 20 44zM352 98c6-24 18-36 34-38-6 16-18 30-34 38zM352 98c-2-22 4-40 14-50 2 18-4 36-14 50z" fill={C.tree} />
          <path d="M352 98c6-24 18-36 34-38-14 8-24 20-34 38z" fill={C.treeShade} />
        </g>

        {/* the desk */}
        <ellipse cx="300" cy="420" rx="230" ry="16" fill={C.ink} opacity=".08" />
        <rect x="150" y="268" width="390" height="20" rx="8" fill="#FFD36B" />
        <rect x="150" y="280" width="390" height="10" fill="#F0B43A" />
        <rect x="164" y="290" width="376" height="150" fill="#F6C24E" />
        <rect x="164" y="290" width="376" height="14" fill="#E3A733" />
        {[204, 300, 396].map((px) => (
          <g key={px}>
            <rect x={px} y="318" width="76" height="92" rx="10" fill="#EDB540" />
            <rect x={px + 4} y="322" width="68" height="84" rx="8" fill="#F9CB5F" />
          </g>
        ))}

        {/* the desk screen */}
        <g transform="translate(43 32) scale(.88)">
        <path d="M330 268l8-26h40l8 26z" fill="#AEBBC6" />
        <path d="M358 242h20l8 26h-14z" fill="#97A6B3" />
        <rect x="240" y="104" width="236" height="150" rx="18" fill={C.ink} />
        <rect x="252" y="116" width="212" height="126" rx="10" fill="#fff" />
        <rect x="252" y="116" width="212" height="22" rx="10" fill="#F3F7F9" />
        <rect x="252" y="128" width="212" height="10" fill="#F3F7F9" />
        <circle cx="266" cy="127" r="4" fill="#FF8A8D" />
        <circle cx="278" cy="127" r="4" fill={C.sun} />
        <circle cx="290" cy="127" r="4" fill="#7FD18A" />
        <circle cx="276" cy="162" r="14" fill="#8E6CF5" />
        <text x="276" y="167" textAnchor="middle" fontSize="12" fontWeight="900" fill="#fff" fontFamily="var(--font-ui)">SI</text>
        <rect x="298" y="152" width="96" height="9" rx="4.5" fill={C.ink} />
        <rect x="298" y="166" width="60" height="7" rx="3.5" fill="#C9D3DB" />
        <rect x="264" y="184" width="188" height="24" rx="8" fill="#FF5B60" />
        <path d="M276 202l7-12 7 12z" fill="#fff" />
        <rect x="296" y="192" width="98" height="8" rx="4" fill="#fff" />
        <rect x="264" y="214" width="90" height="18" rx="6" fill="#E3F0FD" />
        <rect x="362" y="214" width="90" height="18" rx="6" fill="#E4F6E6" />
        <rect x="470" y="104" width="6" height="150" rx="3" fill="#2E4150" />
        </g>

        {/* a bell on the desk */}
        <ellipse cx="206" cy="268" rx="22" ry="5" fill="#C98F1E" />
        <path d="M188 266a18 18 0 0 1 36 0z" fill="#C9D3DB" />
        <path d="M206 248a18 18 0 0 1 18 18h-8a14 14 0 0 0-10-14z" fill="#AEBBC6" />
        <circle cx="206" cy="246" r="3.5" fill="#AEBBC6" />

        {/* the scan: rings travel from the phone to the screen */}
        <g fill="none" stroke="#2B8CEE" strokeLinecap="round">
          <path d="M184 170a40 40 0 0 1 0 56" strokeWidth="6" opacity=".9" />
          <path d="M202 154a64 64 0 0 1 0 88" strokeWidth="6" opacity=".55" />
          <path d="M220 140a86 86 0 0 1 0 116" strokeWidth="6" opacity=".25" />
        </g>

        {/* the patient's hand and phone */}
        <g transform="rotate(-8 110 230)">
          <rect x="54" y="112" width="122" height="226" rx="26" fill={C.ink} />
          <rect x="64" y="124" width="102" height="202" rx="18" fill="#3DB64B" />
          <path d="M64 142a18 18 0 0 1 18-18h56L64 230z" fill="#fff" opacity=".1" />
          <rect x="98" y="130" width="34" height="8" rx="4" fill={C.ink} />
          <rect x="76" y="152" width="50" height="7" rx="3.5" fill="#fff" opacity=".85" />
          <rect x="76" y="165" width="30" height="12" rx="6" fill="#fff" />
          <rect x="76" y="192" width="78" height="78" rx="12" fill="#fff" />
          {bits.map(([bx, by]) => (
            <rect key={`${bx}${by}`} x={84 + bx * 9.2} y={200 + by * 9.2} width="7.6" height="7.6" rx="2" fill={C.ink} />
          ))}
          {[[84, 200], [130, 200], [84, 246]].map(([qx, qy]) => (
            <rect key={`${qx}-${qy}`} x={qx} y={qy} width="16" height="16" rx="4" fill="none" stroke={C.ink} strokeWidth="4" />
          ))}
          <rect x="76" y="284" width="78" height="22" rx="11" fill="#2A9236" />
        </g>
        <path d="M40 440c-8-50 0-96 26-112l48 4c10 2 12 16 2 20l-26 4c4 20 8 50 6 84z" fill="#F2B48C" />
        <path d="M66 328l48 4c10 2 12 16 2 20l-12 2c6-8 2-16-6-18l-38-4z" fill="#DE9670" />
        <path d="M110 344c8 2 10 10 4 13" stroke="#D08460" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <rect x="34" y="400" width="74" height="40" rx="10" fill="#2B8CEE" />
        <rect x="34" y="400" width="74" height="10" rx="5" fill="#1A6CC2" />
      </g>

      {/* the record opened */}
      <g transform="translate(456 116)">
        <circle r="30" cy="6" fill="#2A9236" />
        <circle r="30" fill="#3DB64B" />
        <path d="M-26 -8a30 30 0 0 1 44-20 26 26 0 0 0-40 26z" fill="#6BCB77" />
        <path d="M-12 0l8 8 16-17" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------- props */

// A shield with a keyhole, for the privacy panel.
export function ShieldArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 240" className={className} aria-hidden>
      <ellipse cx="110" cy="228" rx="70" ry="9" fill={C.ink} opacity=".08" />
      <path d="M110 12l84 30v62c0 58-38 100-84 118C64 204 26 162 26 104V42z" fill="#2A9236" />
      <path d="M110 4l84 30v62c0 58-38 100-84 118C64 196 26 154 26 96V34z" fill="#3DB64B" />
      <path d="M110 4v210C64 196 26 154 26 96V34z" fill="#6BCB77" opacity=".55" />
      <path d="M110 30l60 22v46c0 42-26 74-60 88-34-14-60-46-60-88V52z" fill="#fff" opacity=".18" />
      <circle cx="110" cy="96" r="22" fill="#1D2B36" />
      <path d="M100 108h20l6 42H94z" fill="#1D2B36" />
      <circle cx="104" cy="90" r="6" fill="#fff" opacity=".25" />
    </svg>
  );
}

// A key with a heart bow, floating beside the shield.
export function KeyArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden>
      <path d="M48 32h62v10h-8v10h-10V42h-8v8H74v-8H48z" fill="#E0A200" />
      <path d="M48 28h62v10h-8v10h-10V38h-8v8H74v-8H48z" fill="#FFC530" />
      <path d="M30 52C12 40 4 32 4 22A12 12 0 0 1 30 14a12 12 0 0 1 26 8c0 10-8 18-26 30z" fill="#E0A200" />
      <path d="M30 48C12 36 4 28 4 18A12 12 0 0 1 30 10a12 12 0 0 1 26 8c0 10-8 18-26 30z" fill="#FFC530" />
      <circle cx="18" cy="16" r="4" fill="#FFE47F" />
    </svg>
  );
}

// A wall calendar for the streak panel: the page for December, days ticked off.
export function CalendarArt({ className = '' }: { className?: string }) {
  const ticks = Array.from({ length: 21 });
  return (
    <svg viewBox="0 0 220 230" className={className} aria-hidden>
      <ellipse cx="110" cy="222" rx="80" ry="7" fill={C.ink} opacity=".08" />
      <rect x="14" y="28" width="192" height="190" rx="22" fill="#E3E9EE" />
      <rect x="14" y="22" width="192" height="190" rx="22" fill="#fff" />
      <path d="M14 44a22 22 0 0 1 22-22h148a22 22 0 0 1 22 22v18H14z" fill="#FF5B60" />
      <rect x="14" y="56" width="192" height="6" fill="#D93A40" />
      {[60, 110, 160].map((rx) => (
        <g key={rx}>
          <rect x={rx - 5} y="8" width="10" height="28" rx="5" fill="#AEBBC6" />
          <rect x={rx - 5} y="8" width="5" height="28" rx="2.5" fill="#C9D3DB" />
        </g>
      ))}
      <text x="110" y="49" textAnchor="middle" fontSize="15" fontWeight="900" fill="#fff" fontFamily="var(--font-ui)">December</text>
      {ticks.map((_, i) => {
        const cx = 40 + (i % 7) * 23.5;
        const cy = 84 + Math.floor(i / 7) * 34;
        const done = i < 18;
        return done ? (
          <g key={i}>
            <circle cx={cx} cy={cy + 2} r="9" fill="#D97A00" />
            <circle cx={cx} cy={cy} r="9" fill="#FF9F1C" />
            <path d={`M${cx - 4} ${cy}l3 3 5-6`} stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : (
          <circle key={i} cx={cx} cy={cy} r="9" fill="#F3F7F9" />
        );
      })}
      <rect x="30" y="186" width="160" height="14" rx="7" fill="#FFF4DA" />
      <rect x="30" y="186" width="118" height="14" rx="7" fill="#FFC530" />
    </svg>
  );
}

// A stethoscope, draped over the corner of the doctor's screen.
export function StethoscopeArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <path d="M40 20c-10 40 0 76 40 86s70-20 70-60" stroke="#1D2B36" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M40 20c-10 40 0 76 40 86s70-20 70-60" stroke="#44525E" strokeWidth="4" fill="none" strokeLinecap="round" transform="translate(-2 -2)" opacity=".6" />
      <path d="M80 106c4 30 20 50 48 56" stroke="#1D2B36" strokeWidth="10" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="16" r="8" fill="#AEBBC6" />
      <circle cx="150" cy="42" r="8" fill="#AEBBC6" />
      <circle cx="146" cy="170" r="24" fill="#97A6B3" />
      <circle cx="144" cy="166" r="24" fill="#C9D3DB" />
      <circle cx="144" cy="166" r="14" fill="#E3E9EE" />
      <path d="M128 156a18 18 0 0 1 18-10" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// A clipboard with the old paper form that the pass replaces.
export function ClipboardArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 200" className={className} aria-hidden>
      <rect x="10" y="20" width="140" height="176" rx="16" fill="#B97A1E" />
      <rect x="10" y="14" width="140" height="176" rx="16" fill="#E0A200" />
      <rect x="24" y="34" width="112" height="144" rx="8" fill="#fff" />
      <rect x="52" y="4" width="56" height="24" rx="8" fill="#97A6B3" />
      <rect x="52" y="4" width="56" height="10" rx="5" fill="#C9D3DB" />
      {[58, 80, 102, 124, 146].map((ly) => (
        <g key={ly}>
          <rect x="36" y={ly} width="12" height="12" rx="3" fill="#E3F0FD" />
          <rect x="56" y={ly + 3} width={ly % 44 === 14 ? 50 : 66} height="6" rx="3" fill="#C9D3DB" />
        </g>
      ))}
    </svg>
  );
}

// Stickers that float around the phones: each sits on its own shadow.
export function Sticker({ kind, className = '' }: { kind: 'pill' | 'heart' | 'check' | 'star' | 'drop'; className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <ellipse cx="40" cy="74" rx="22" ry="4" fill="#000" opacity=".14" />
      <circle cx="40" cy="38" r="32" fill="#fff" />
      <circle cx="40" cy="38" r="32" fill="none" stroke="#E3E9EE" strokeWidth="3" />
      {kind === 'pill' && (
        <g transform="rotate(-35 40 38)">
          <rect x="18" y="28" width="44" height="20" rx="10" fill="#2B8CEE" />
          <path d="M40 28h12a10 10 0 0 1 0 20H40z" fill="#fff" />
          <path d="M40 28h12a10 10 0 0 1 0 20H40z" fill="none" stroke="#2B8CEE" strokeWidth="3" />
          <rect x="24" y="32" width="12" height="4" rx="2" fill="#fff" opacity=".5" />
        </g>
      )}
      {kind === 'heart' && (
        <>
          <path d="M40 58C24 47 16 39 16 29a11 11 0 0 1 24-6 11 11 0 0 1 24 6c0 10-8 18-24 29z" fill="#FF5B60" />
          <path d="M18 30l8 0 4-8 6 16 4-8h22" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {kind === 'check' && (
        <>
          <circle cx="40" cy="38" r="20" fill="#3DB64B" />
          <path d="M31 38l6 6 12-13" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {kind === 'star' && (
        <path d="M40 16l6.6 13.4 14.8 2.2-10.7 10.4 2.5 14.7L40 49.8l-13.2 6.9 2.5-14.7-10.7-10.4 14.8-2.2z" fill="#FFC530" stroke="#E0A200" strokeWidth="2" strokeLinejoin="round" />
      )}
      {kind === 'drop' && (
        <>
          <path d="M40 14c10 14 18 24 18 34a18 18 0 0 1-36 0c0-10 8-20 18-34z" fill="#FF5B60" />
          <text x="40" y="54" textAnchor="middle" fontSize="15" fontWeight="900" fill="#fff" fontFamily="var(--font-ui)">O+</text>
        </>
      )}
    </svg>
  );
}

// The band of hills along the bottom of the closing panel, with the town far off.
export function CtaHills({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <path d="M0 150C150 110 300 110 440 140S760 180 920 130 1120 96 1200 120V260H0z" fill="#8ED799" />
      <g opacity=".95">
        <House x={110} y={140} w={30} h={30} win={1} />
        <House x={146} y={144} w={24} h={22} door={false} win={1} />
        <Clinic x={980} y={126} s={0.55} />
        <Palm x={90} y={146} s={0.6} />
        <Palm x={1100} y={128} s={0.55} flip />
      </g>
      <path d="M0 200C200 160 420 160 600 190S960 230 1200 180V260H0z" fill="#BDE7C3" />
      <path d="M0 208C200 168 420 168 600 198S960 238 1200 188V260H0z" fill="#DDF3E0" />
      {[[160, 236], [420, 214], [760, 232], [1040, 222]].map(([x, y]) => (
        <Tuft key={x} x={x} y={y} s={1.1} />
      ))}
      <Flower x={300} y={226} />
      <Flower x={314} y={232} c="#FFC530" />
      <Flower x={880} y={234} c="#FF8A8D" />
    </svg>
  );
}

// Small scenes for the dashboard banners.
export function MorningBadge({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 100" className={className} aria-hidden>
      <circle cx="104" cy="44" r="34" fill="#fff" opacity=".16" />
      <circle cx="104" cy="44" r="20" fill={C.sun} />
      <path d="M84 44a20 20 0 0 1 34-14 18 18 0 0 0-32 16z" fill={C.sunLit} />
      <Cloud x={14} y={22} s={0.42} />
      <path d="M0 80c40-24 80-26 160-6v26H0z" fill="#fff" opacity=".18" />
      <path d="M0 92c50-18 100-18 160 0v8H0z" fill="#fff" opacity=".22" />
    </svg>
  );
}

export function ClinicBadge({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 110" className={className} aria-hidden>
      <path d="M0 100c50-22 120-24 200-6v16H0z" fill="#fff" opacity=".16" />
      <g transform="translate(26 0)">
        <Clinic x={14} y={100} s={0.58} />
      </g>
      <Palm x={168} y={102} s={0.5} flip />
    </svg>
  );
}
