// Shared artwork for the site and the film. Every function returns an SVG string.
// Units: about 72 = 1 metre. Origin = ground line under the front bumper; vehicles face LEFT (y goes up as negative).
(function (root) {
  const C = { ink: '#0d2b2c', petrol: '#0f4a49', petrol2: '#0a3536', mint: '#bfe3d8', bus: '#f6b913', bus2: '#dc9a06', bus3: '#ffd457', glass: '#28454d', glass2: '#4d7480', tyre: '#1b2224', rim: '#c9d2d3', white: '#fbfdfc', shade: '#dbe4e3', red: '#d8442f', vest: '#e8f04a' };

  function wheel(x, r, rot) {
    let b = '';
    for (let i = 0; i < 6; i++) b += `<rect x="-2.4" y="${-r * 0.5}" width="4.8" height="${r * 0.3}" rx="2" fill="#7c8a8c" transform="rotate(${i * 60})"/>`;
    return `<g transform="translate(${x} ${-r})"><circle r="${r}" fill="${C.tyre}"/><circle r="${r * 0.8}" fill="none" stroke="#2f393b" stroke-width="2"/><g class="whl" transform="rotate(${rot || 0})"><circle r="${r * 0.6}" fill="${C.rim}"/>${b}<circle r="${r * 0.17}" fill="#5d6b6d"/></g></g>`;
  }
  const arch = (x, r) => `<path d="M${x - r - 7} -28 a${r + 7} ${r + 9} 0 0 1 ${2 * r + 14} 0z" fill="#12191a"/>`;
  const shadow = (w) => `<ellipse cx="${w / 2}" cy="1" rx="${w / 2 + 10}" ry="9" fill="#0d2b2c" opacity=".2"/>`;

  // School bus, 610 long
  function bus(o) {
    o = o || {};
    const n = o.num || '12';
    let win = '';
    for (let i = 0; i < 6; i++) {
      const x = 134 + i * 74;
      win += `<rect x="${x}" y="-186" width="66" height="60" rx="7" fill="${C.glass}"/><path d="M${x + 8} -130 l26 -52 h15 l-26 52z" fill="${C.glass2}" opacity=".55"/><rect x="${x}" y="-157" width="66" height="2.5" fill="#132a30"/>`;
    }
    const hood = o.hood || 0; // 0..1 engine flap at the rear lifts
    return `<g class="bus">${shadow(610)}
      <path d="M8 -34 L4 -92 Q4 -110 12 -128 L30 -196 Q35 -214 56 -214 H588 Q606 -214 606 -196 V-34 Q606 -26 598 -26 H16 Q8 -26 8 -34z" fill="${C.bus}"/>
      <path d="M36 -207 Q42 -214 56 -214 H588 Q606 -214 606 -196 H33z" fill="${C.bus3}"/>
      <path d="M8 -58 H606 V-34 Q606 -26 598 -26 H16 Q8 -26 8 -34z" fill="${C.bus2}"/>
      <rect x="6" y="-108" width="600" height="7" fill="${C.ink}"/><rect x="7" y="-70" width="599" height="4" fill="${C.ink}" opacity=".75"/>
      <path d="M15 -126 L31 -188 Q33 -194 40 -194 H56 V-122 H18 Q14 -122 15 -126z" fill="${C.glass}"/><path d="M24 -124 l18 -68 h8 l-18 68z" fill="${C.glass2}" opacity=".6"/>
      <rect x="66" y="-192" width="56" height="158" rx="6" fill="${C.bus2}"/><rect x="70" y="-187" width="22" height="104" rx="4" fill="${C.glass}"/><rect x="96" y="-187" width="22" height="104" rx="4" fill="${C.glass}"/><rect x="93" y="-187" width="2" height="150" fill="${C.ink}" opacity=".5"/>
      ${win}
      <text x="352" y="-78" text-anchor="middle" font-family="Readex Pro" font-weight="700" font-size="23" fill="${C.ink}">${o.name || "نقل مدرسي"}</text>
      <text x="570" y="-77" text-anchor="middle" font-family="Readex Pro" font-weight="700" font-size="25" fill="${C.ink}">${n}</text>
      <rect x="8" y="-84" width="15" height="20" rx="6" fill="#fff6d5"/><rect x="8" y="-54" width="11" height="9" rx="3" fill="#ff8a1f"/>
      <rect x="597" y="-96" width="9" height="28" rx="3" fill="${C.red}"/>
      <path d="M22 -186 h-16 q-6 0 -6 6 v26 q0 5 5 5 h5 q5 0 5 -5 v-22 h10z" fill="${C.ink}"/>
      ${hood ? `<rect x="534" y="-66" width="66" height="36" rx="3" fill="#20292a"/><g stroke="#69787a" stroke-width="4" stroke-linecap="round"><path d="M544 -54 h20 M544 -45 h32 M572 -56 h16"/></g><circle cx="586" cy="-44" r="7" fill="#8b989a"/><g transform="translate(534 -66) rotate(${-78 * hood})"><rect width="66" height="7" rx="3" fill="${C.bus2}"/></g>` : ''}
      ${arch(150, 34)}${arch(486, 34)}${wheel(150, 34, o.rot)}${wheel(486, 34, o.rot)}
      <rect x="2" y="-38" width="30" height="13" rx="5" fill="#2a3536"/><rect x="588" y="-38" width="22" height="13" rx="5" fill="#2a3536"/></g>`;
  }

  // Service van, 400 long. open: 0..1 slides the side door back and shows the equipment
  function van(o) {
    o = o || {};
    const open = o.open || 0, dx = open * 96;
    return `<g class="van">${shadow(400)}
      <path d="M6 -38 L4 -76 Q5 -92 22 -99 L62 -112 L98 -170 Q106 -184 124 -184 H378 Q396 -184 396 -166 V-38 Q396 -28 386 -28 H16 Q6 -28 6 -38z" fill="${C.white}"/>
      <path d="M5 -62 H396 V-38 Q396 -28 386 -28 H16 Q6 -28 6 -38z" fill="${C.shade}"/>
      <path d="M58 -90 H396 V-62 H26 Q42 -90 58 -90z" fill="${C.petrol}"/><path d="M40 -76 H396 V-70 H33z" fill="${C.bus}"/>
      <path d="M74 -113 L104 -163 Q108 -170 117 -170 H160 V-110 H78 Q72 -110 74 -113z" fill="${C.glass}"/><path d="M96 -111 l30 -58 h12 l-30 58z" fill="${C.glass2}" opacity=".6"/>
      <path d="M166 -176 V-32 M64 -108 V-60" stroke="#b9c6c6" stroke-width="2"/><rect x="142" y="-102" width="16" height="5" rx="2.5" fill="#9fb0b0"/>
      ${open ? `<g><rect x="172" y="-172" width="94" height="136" rx="3" fill="#17282a"/><rect x="172" y="-172" width="94" height="4" fill="#ffe9a6"/>
        <rect x="178" y="-140" width="82" height="4" fill="#53696b"/><g><rect x="182" y="-160" width="13" height="20" rx="2" fill="${C.bus}"/><rect x="198" y="-160" width="13" height="20" rx="2" fill="${C.bus}"/><rect x="214" y="-157" width="16" height="17" rx="2" fill="#e9efee"/><rect x="233" y="-157" width="16" height="17" rx="2" fill="#e9efee"/></g>
        <rect x="180" y="-92" width="34" height="54" rx="4" fill="#2f7f78"/><path d="M180 -76 h34 M180 -56 h34" stroke="#1c5a55" stroke-width="3"/>
        <circle cx="240" cy="-70" r="20" fill="${C.bus2}"/><circle cx="240" cy="-70" r="13" fill="none" stroke="#17282a" stroke-width="4"/><circle cx="240" cy="-70" r="4" fill="#17282a"/><rect x="236" y="-50" width="8" height="12" fill="#53696b"/></g>` : ''}
      <g transform="translate(${dx} 0)"><rect x="170" y="-176" width="98" height="142" rx="4" fill="${C.white}" stroke="#b9c6c6" stroke-width="2"/><path d="M171 -90 H267 V-62 H171z" fill="${C.petrol}"/><path d="M171 -76 H267 V-70 H171z" fill="${C.bus}"/><path d="M171 -62 H267 V-36 H171z" fill="${C.shade}"/><rect x="176" y="-104" width="16" height="5" rx="2.5" fill="#9fb0b0"/></g>
      <g transform="translate(${o.open ? 330 + open * 0 : 318} -132)" opacity="${1 - open}"><path d="M0 -26 C10 -10 18 -2 18 9 A18 18 0 0 1 -18 9 C-18 -2 -10 -10 0 -26z" fill="${C.bus}"/><path d="M-8 9 l6 6 11 -12" fill="none" stroke="${C.petrol2}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
      <rect x="120" y="-196" width="250" height="6" rx="3" fill="#8fa0a1"/><path d="M140 -190 v7 M350 -190 v7" stroke="#8fa0a1" stroke-width="5"/>
      <path d="M8 -88 q14 -8 24 -9 l-4 15 h-23z" fill="#fff3c4" stroke="#c2cccc" stroke-width="1.5"/><rect x="390" y="-120" width="6" height="34" rx="2" fill="${C.red}"/>
      <path d="M92 -120 h-12 q-6 0 -6 -6 v-14 q0 -5 6 -5 h6z" fill="${C.ink}"/>
      ${arch(82, 29)}${arch(322, 29)}${wheel(82, 29, o.rot)}${wheel(322, 29, o.rot)}
      <rect x="0" y="-44" width="26" height="14" rx="5" fill="#2a3536"/><rect x="380" y="-42" width="20" height="13" rx="4" fill="#2a3536"/></g>`;
  }

  // Double-cab pickup, 390 long
  function pickup(o) {
    o = o || {};
    const c = o.color || '#f4f7f7', d = o.dark || '#cbd5d5', hd = o.hood || 0;
    return `<g class="pickup">${shadow(390)}
      <path d="M6 -44 L6 -80 Q8 -94 24 -97 L96 -104 L132 -142 Q138 -148 148 -148 H232 Q242 -148 246 -140 L258 -104 H384 V-44 Q384 -36 376 -36 H14 Q6 -36 6 -44z" fill="${c}"/>
      <path d="M6 -62 H384 V-44 Q384 -36 376 -36 H14 Q6 -36 6 -44z" fill="${d}"/>
      <path d="M110 -104 L138 -134 Q141 -138 147 -138 H176 V-104z M183 -138 H228 Q235 -138 238 -131 L247 -104 H183z" fill="${C.glass}"/><path d="M132 -105 l24 -32 h10 l-24 32z M200 -105 l14 -32 h10 l-14 32z" fill="${C.glass2}" opacity=".6"/>
      <path d="M102 -100 V-44 M180 -104 V-44 M256 -104 V-44" stroke="#9dadad" stroke-width="2"/><rect x="156" y="-94" width="15" height="4" rx="2" fill="#8b9c9c"/><rect x="232" y="-94" width="15" height="4" rx="2" fill="#8b9c9c"/>
      ${o.name ? `<g font-family="Readex Pro" font-weight="700" text-anchor="middle" fill="${o.ink || C.petrol}"><text x="179" y="-70" font-size="${o.fs || 19}">${o.name}</text><text x="179" y="-52" font-size="12" font-weight="500">${o.sub || ''}</text></g><path d="M258 -84 H384 V-74 H258z" fill="${o.ink || C.petrol}"/><text x="322" y="-52" text-anchor="middle" font-family="Readex Pro" font-weight="600" font-size="17" fill="${o.ink || C.petrol}">${o.num || ''}</text>` : ''}${hd ? `<path d="M24 -97 L96 -104 V-90 H20z" fill="#20292a"/><rect x="34" y="-108" width="34" height="13" rx="3" fill="#69787a"/><circle cx="82" cy="-104" r="6" fill="${C.bus}"/><g transform="translate(100 -106) rotate(${52 * hd})"><path d="M0 0 L-76 6 L-74 -1 L-2 -8z" fill="${c}" stroke="#9dadad" stroke-width="1.500"/></g>` : ''}<rect x="258" y="-108" width="128" height="7" rx="3" fill="#33403f"/><path d="M8 -88 l24 -4 v14 h-25z" fill="#fff3c4"/><rect x="378" y="-96" width="6" height="22" rx="2" fill="${C.red}"/>
      ${arch(84, 32)}${arch(312, 32)}${wheel(84, 32, o.rot)}${wheel(312, 32, o.rot)}<rect x="0" y="-50" width="24" height="14" rx="5" fill="#2a3536"/><rect x="374" y="-50" width="18" height="12" rx="4" fill="#2a3536"/></g>`;
  }

  // Sedan, 345 long
  function sedan(o) {
    o = o || {}; const c = o.color || '#dfe6e8', d = o.dark || '#b9c5c8', k = o.ink || C.petrol;
    return `<g class="sedan">${shadow(345)}
      <path d="M5 -40 L6 -62 Q8 -74 24 -77 L84 -84 L122 -112 Q130 -118 142 -118 H214 Q226 -118 235 -111 L268 -86 L326 -80 Q340 -78 340 -64 V-40 Q340 -30 330 -30 H15 Q5 -30 5 -40z" fill="${c}"/>
      <path d="M5 -48 H340 V-40 Q340 -30 330 -30 H15 Q5 -30 5 -40z" fill="${d}"/>
      <path d="M98 -84 L127 -106 Q131 -109 138 -109 H168 V-84z M175 -109 H212 Q220 -109 226 -104 L250 -84 H175z" fill="${C.glass}"/><path d="M122 -85 l20 -24 h10 l-20 24z M194 -85 l16 -24 h10 l-16 24z" fill="${C.glass2}" opacity=".6"/>
      <path d="M92 -82 V-40 M172 -84 V-38 M250 -82 V-44" stroke="#93a2a5" stroke-width="1.800"/><rect x="150" y="-76" width="14" height="4" rx="2" fill="#7f9093"/><rect x="228" y="-76" width="14" height="4" rx="2" fill="#7f9093"/>
      <text x="172" y="-54" text-anchor="middle" font-family="Readex Pro" font-weight="700" font-size="${o.fs || 17}" fill="${k}">${o.name || ''}</text>
      <path d="M8 -70 l26 -5 v11 h-27z" fill="#fff3c4"/><rect x="331" y="-74" width="9" height="13" rx="2" fill="${C.red}"/><path d="M104 -86 h-11 q-5 0 -5 5 v5 h16z" fill="${d}"/>
      ${arch(70, 26)}${arch(276, 26)}${wheel(70, 26, o.rot)}${wheel(276, 26, o.rot)}<rect x="1" y="-42" width="18" height="10" rx="4" fill="#2a3536"/><rect x="328" y="-42" width="15" height="10" rx="4" fill="#2a3536"/></g>`;
  }

  // Box truck, 460 long
  function truck(o) {
    o = o || {}; const k = o.ink || '#1f5fa8';
    return `<g class="truck">${shadow(460)}
      <rect x="20" y="-46" width="430" height="14" fill="#2a3536"/>
      <path d="M8 -38 L6 -86 Q7 -96 12 -106 L30 -158 Q33 -166 44 -166 H118 V-38z" fill="#fbfdfc"/><path d="M7 -62 H118 V-38 H8z" fill="#d5dfe0"/>
      <path d="M22 -106 L36 -150 Q38 -156 45 -156 H60 V-102 H26 Q21 -102 22 -106z M66 -156 H106 V-102 H66z" fill="${C.glass}"/><path d="M76 -102 l18 -54 h9 l-18 54z" fill="${C.glass2}" opacity=".6"/><path d="M62 -160 V-42" stroke="#a9b8b9" stroke-width="2"/><rect x="92" y="-92" width="14" height="4" rx="2" fill="#8b9c9c"/>
      <rect x="126" y="-218" width="328" height="172" rx="5" fill="#fff"/><rect x="126" y="-218" width="328" height="9" fill="#cfd9da"/><path d="M126 -88 H454 V-51 Q454 -46 449 -46 H131 Q126 -46 126 -51z" fill="${k}"/><path d="M126 -98 H454 V-92 H126z" fill="${C.bus}"/>
      <text x="290" y="-142" text-anchor="middle" font-family="Readex Pro" font-weight="700" font-size="${o.fs || 44}" fill="${k}">${o.name || ''}</text><text x="290" y="-112" text-anchor="middle" font-family="Readex Pro" font-weight="500" font-size="21" fill="${k}">${o.sub || ''}</text><text x="428" y="-60" text-anchor="middle" font-family="Readex Pro" font-weight="600" font-size="20" fill="#fff">${o.num || ''}</text>
      <rect x="6" y="-80" width="13" height="18" rx="4" fill="#fff3c4"/><path d="M28 -148 h-12 q-5 0 -5 5 v26 q0 4 4 4 h5 q4 0 4 -4 v-24 h8z" fill="${C.ink}"/><rect x="449" y="-70" width="7" height="20" rx="2" fill="${C.red}"/>
      ${arch(72, 30)}${arch(366, 30)}${wheel(72, 30, o.rot)}${wheel(366, 30, o.rot)}<rect x="1" y="-46" width="24" height="14" rx="4" fill="#2a3536"/></g>`;
  }
  // The sample fleet. Names are made up; none was found as a real company (searched 23 Dec 2026)
  const co = {
    pickup: (o) => pickup({ name: 'سدرة وبحر', sub: 'للمقاولات', num: '12', ...o }),
    sedan: (o) => sedan({ name: 'لمعة الساحل', color: '#eef2f3', dark: '#c6d1d3', ink: '#b0341f', ...o }),
    truck: (o) => truck({ name: 'درب الموج', sub: 'للتوزيع', num: '07', ...o }),
    bus: (o) => bus({ name: 'مدارس نورس الشرق', ...o }) };

  // A standing figure about 128 tall, built from joints so it can move. p: armR/armL = [shoulder, elbow] degrees (0 = hanging down, positive = towards the left/front)
  function person(o) {
    o = o || {};
    const skin = o.skin || '#b67c55', tech = o.kind !== 'thobe';
    const limb = (x, y, a, b, l1, l2, w, col, hand) => {
      const r = Math.PI / 180, x1 = x - Math.sin(a * r) * l1, y1 = y + Math.cos(a * r) * l1, x2 = x1 - Math.sin(b * r) * l2, y2 = y1 + Math.cos(b * r) * l2;
      return `<path d="M${x} ${y} L${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` + (hand ? `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="${w * 0.48}" fill="${skin}"/>` + hand(x2, y2) : `<path d="M${(x2 + 5).toFixed(1)} ${(y2 + 6).toFixed(1)} h-15 q-7 0 -7 -7 l12 -3 h10z" fill="#1b2224"/>`);
    };
    const aR = o.armR || [8, 14], aL = o.armL || [-10, 4], lR = o.legR || [5, 2], lL = o.legL || [-7, -4], lean = o.lean || 0;
    const held = o.hold === 'phone' ? (x, y) => `<rect x="${x - 9}" y="${y - 15}" width="10" height="19" rx="2.5" fill="#101a1b" transform="rotate(-14 ${x} ${y})"/>`
      : o.hold === 'filter' ? (x, y) => `<rect x="${x - 14}" y="${y - 14}" width="16" height="20" rx="3" fill="${C.bus}" stroke="${C.ink}" stroke-width="1.5"/><path d="M${x - 11} ${y - 13} v18 M${x - 6} ${y - 13} v18 M${x - 1} ${y - 13} v18" stroke="${C.ink}" stroke-width="1"/>`
      : () => '';
    const top = tech ? C.petrol : '#f7faf9', leg = tech ? C.petrol2 : '#e9efee';
    const head = `<path d="M-5 -104 h10 v10 h-10z" fill="${skin}"/><path d="M-12 -118 q0 -13 13 -13 q12 0 12 13 v5 q0 13 -12 13 q-11 0 -13 -12z" fill="${skin}"/>`;
    const cap = tech ? `<path d="M-13 -119 q1 -16 15 -16 q13 0 12 16z" fill="${C.petrol2}"/><path d="M-12 -119 h-11 q-1 -5 11 -6z" fill="${C.petrol2}"/>`
      : `<path d="M-13 -120 q2 -16 15 -15 q13 1 14 16 l4 30 q-8 5 -14 1 l-3 -28 q-8 -6 -16 -4z" fill="#fff"/><path d="M-13 -121 q14 -7 28 1" stroke="#1b2224" stroke-width="4" fill="none"/><path d="M-10 -106 q3 8 11 7 q6 0 9 -5 q-1 9 -10 10 q-9 0 -10 -12z" fill="#241a14"/>`;
    const legs = tech ? limb(3, -52, lL[0], lL[1], 24, 23, 13, '#082a2b') + limb(-2, -52, lR[0], lR[1], 24, 23, 13, leg)
      : `<path d="M-13 -60 L-15 -5 H14 L13 -60z" fill="${leg}"/><path d="M-12 -4 h11 v4 h-15z M3 -4 h11 v4 h-13z" fill="#5b3b24"/>`;
    const body = tech ? `<path d="M-14 -92 Q-13 -97 -5 -97 H7 Q14 -97 14 -91 L13 -48 H-13z" fill="${top}"/><path d="M-13.5 -84 Q-12 -96 -5 -97 H7 Q13 -96 14 -84 L13 -55 H-13z" fill="${C.vest}"/><path d="M-13 -70 H13.5 M-6 -96 V-56 M8 -96 V-56" stroke="#8d9a96" stroke-width="4"/>`
      : `<path d="M-14 -92 Q-13 -97 -5 -97 H7 Q14 -97 14 -91 L14 -50 H-13z" fill="${top}"/><path d="M-1 -96 v44" stroke="#cfd9d8" stroke-width="1.5"/>`;
    return `<g class="person"><ellipse cx="0" cy="1" rx="22" ry="4" fill="#0d2b2c" opacity=".2"/><g transform="rotate(${-lean} 0 -50)">${limb(8, -88, aL[0], aL[1], 20, 19, 9, tech ? '#0b3d3d' : '#dfe8e7', () => '')}</g>${legs}<g transform="rotate(${-lean} 0 -50)">${body}${head}${cap}${limb(-5, -87, aR[0], aR[1], 20, 19, 9.5, tech ? '#14605d' : '#ffffff', held)}</g></g>`;
  }

  // Yard: sky, skyline, wall, canopy, asphalt with bays. w,h = size; ground = y of the line the vehicles stand on
  function yard(w, h, ground, o) {
    o = o || {};
    const sky = o.sky || ['#cfe6ea', '#f3f6ee'];
    let sk = '', x = -20, i = 0;
    const hs = [60, 96, 72, 130, 84, 64, 108, 76, 92, 58, 118, 70];
    while (x < w + 40) { const bw = 70 + (i * 37) % 60, bh = hs[i % 12]; sk += `<rect x="${x}" y="${ground - 175 - bh}" width="${bw}" height="${bh + 110}" fill="#b4d0d3"/>`; for (let r = 0; r < Math.floor(bh / 26); r++) for (let c = 0; c < 3; c++) if ((i + r + c) % 3) sk += `<rect x="${x + 12 + c * (bw - 24) / 3}" y="${ground - 163 - bh + r * 24}" width="8" height="11" fill="#cfe3e4"/>`; x += bw + 8 + (i % 3) * 14; i++; }
    const palm = (px, s) => `<g transform="translate(${px} ${ground - 60}) scale(${s})"><path d="M0 0 q-6 -90 5 -175" stroke="#87745a" stroke-width="12" fill="none" stroke-linecap="round"/>${[-160, -130, -100, -70, -40, -15, 12, 192].map((a) => `<path d="M5 -175 q36 -26 82 6 q-40 -8 -82 -6z" fill="#3f7f63" transform="rotate(${a} 5 -175)"/>`).join('')}</g>`;
    let bays = '';
    for (let b = -200; b < w + 400; b += 230) bays += `<path d="M${b} ${ground + 14} L${b - 90} ${h}" stroke="#eef2ec" stroke-width="5" opacity=".5"/>`;
    return `<defs><linearGradient id="${o.id || 'yd'}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
      <rect width="${w}" height="${ground}" fill="url(#${o.id || 'yd'}s)"/><circle cx="${w * 0.2}" cy="${ground - 330}" r="46" fill="#ffe08a" opacity=".85"/>
      ${sk}${(o.palms || [0.06, 0.52, 0.93]).map((p, k) => palm(w * p, 1.35 + (k % 2) * 0.25)).join('')}
      <rect y="${ground - 78}" width="${w}" height="80" fill="#e6e3d4"/><rect y="${ground - 84}" width="${w}" height="9" fill="#cdc9b6"/><rect y="${ground - 20}" width="${w}" height="22" fill="#cfccba"/>
      <rect y="${ground - 2}" width="${w}" height="${h - ground + 2}" fill="#5e6d6f"/><rect y="${ground - 2}" width="${w}" height="9" fill="#4d5b5d"/>${bays}`;
  }
  root.ART = { C, bus, van, pickup, sedan, truck, co, person, yard };
})(typeof window !== 'undefined' ? window : globalThis);
