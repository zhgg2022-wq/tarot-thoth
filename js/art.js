// Bespoke Hermetic / Alchemy Geometric SVG Art Engine for Thoth Tarot
// 100% original vector sacred geometry (zero copyrighted scans, infinite resolution, offline-ready!)
(function (global) {
  'use strict';

  const SUIT_META = {
    major: { c1: '#e6c687', c2: '#b87cd6', bgA: '#1d132b', bgB: '#0c0b16', glyph: '✡', tri: '' },
    wands: { c1: '#ff9d5c', c2: '#d9483b', bgA: '#2a1212', bgB: '#120b11', glyph: '🜂', tri: 'M50 18 L76 64 L24 64 Z' },
    cups:  { c1: '#6ee7d8', c2: '#3b82f6', bgA: '#0d2033', bgB: '#08101f', glyph: '🜄', tri: 'M24 32 L76 32 L50 78 Z' },
    swords:{ c1: '#f5d97c', c2: '#5cb4e6', bgA: '#141f2d', bgB: '#090f1a', glyph: '🜁', tri: 'M50 18 L76 64 L24 64 Z' },
    disks: { c1: '#8ae2a0', c2: '#c9a255', bgA: '#11241c', bgB: '#091412', glyph: '🜃', tri: 'M24 32 L76 32 L50 78 Z' }
  };

  function getMajorEmblem(id, c1, c2) {
    const idx = parseInt(String(id).replace('ar', ''), 10) || 0;
    const rings = [
      // 0 Fool: airy spiral circle
      `<circle cx="50" cy="48" r="24" fill="none" stroke="${c1}" stroke-width="1.6" stroke-dasharray="4 3"/>
       <path d="M50 24 C66 32 66 56 50 64 C38 70 30 56 40 44 C46 37 56 40 54 48" fill="none" stroke="${c2}" stroke-width="2" stroke-linecap="round"/>
       <circle cx="50" cy="48" r="3.5" fill="${c1}"/>`,
      // I Magus: infinity + vertical wand
      `<path d="M26 44 C26 32 42 32 50 44 C58 56 74 56 74 44 C74 32 58 32 50 44 C42 56 26 56 26 44 Z" fill="none" stroke="${c1}" stroke-width="2"/>
       <line x1="50" y1="16" x2="50" y2="76" stroke="${c2}" stroke-width="2" stroke-linecap="round"/>
       <polygon points="50,12 55,22 45,22" fill="${c1}"/>`,
      // II Priestess: crescent + pillars + net
      `<path d="M26 20 L26 74 M74 20 L74 74" stroke="${c1}" stroke-width="2" opacity="0.65"/>
       <path d="M56 25 A20 20 0 1 0 56 69 A15 15 0 1 1 56 25 Z" fill="${c2}" fill-opacity="0.3" stroke="${c1}" stroke-width="2"/>
       <path d="M36 47 L50 33 L64 47 L50 61 Z" fill="none" stroke="${c1}" stroke-width="1.4" stroke-dasharray="2 2"/>`,
      // III Empress: lotus + Venus
      `<circle cx="50" cy="36" r="14" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="2"/>
       <path d="M50 50 L50 74 M39 63 L61 63" stroke="${c1}" stroke-width="2.2" stroke-linecap="round"/>
       <path d="M30 48 Q50 22 70 48 Q50 60 30 48 Z" fill="none" stroke="${c2}" stroke-width="1.5"/>`,
      // IV Emperor: Aries crown & orb
      `<path d="M28 66 L50 20 L72 66 Z" fill="${c2}" fill-opacity="0.18" stroke="${c1}" stroke-width="2"/>
       <path d="M34 40 C34 26 46 26 50 42 C54 26 66 26 66 40" fill="none" stroke="${c1}" stroke-width="2"/>
       <circle cx="50" cy="60" r="8" fill="none" stroke="${c2}" stroke-width="1.8"/>`,
      // V Hierophant: pentagram inside circle
      `<circle cx="50" cy="46" r="24" fill="none" stroke="${c1}" stroke-width="1.8"/>
       <polygon points="50,22 57,41 77,41 61,52 67,71 50,59 33,71 39,52 23,41 43,41" fill="${c1}" fill-opacity="0.14" stroke="${c2}" stroke-width="1.6" stroke-linejoin="round"/>`,
      // VI Lovers: vesica piscis / twin rings
      `<circle cx="40" cy="46" r="19" fill="${c1}" fill-opacity="0.14" stroke="${c1}" stroke-width="1.9"/>
       <circle cx="60" cy="46" r="19" fill="${c2}" fill-opacity="0.14" stroke="${c2}" stroke-width="1.9"/>
       <path d="M50 20 L54 28 L50 36 L46 28 Z" fill="${c1}"/>`,
      // VII Chariot: armored square + grail
      `<rect x="27" y="24" width="46" height="46" rx="3" fill="${c2}" fill-opacity="0.12" stroke="${c1}" stroke-width="1.8"/>
       <circle cx="50" cy="47" r="14" fill="none" stroke="${c2}" stroke-width="1.9"/>
       <path d="M27 70 L50 24 L73 70" fill="none" stroke="${c1}" stroke-width="1.5"/>`,
      // VIII Adjustment: balanced sword & scales
      `<line x1="50" y1="14" x2="50" y2="78" stroke="${c1}" stroke-width="2.2"/>
       <polygon points="50,14 55,25 45,25" fill="${c1}"/>
       <line x1="22" y1="36" x2="78" y2="36" stroke="${c2}" stroke-width="2"/>
       <path d="M22 36 L16 52 L28 52 Z M78 36 L72 52 L84 52 Z" fill="none" stroke="${c1}" stroke-width="1.5"/>
       <path d="M32 66 L50 26 L68 66 Z" fill="none" stroke="${c2}" stroke-width="1.2" opacity="0.6"/>`,
      // IX Hermit: lantern star
      `<path d="M50 18 L72 52 L50 76 L28 52 Z" fill="${c1}" fill-opacity="0.1" stroke="${c1}" stroke-width="1.7"/>
       <circle cx="50" cy="46" r="9" fill="${c1}" fill-opacity="0.32" stroke="${c1}" stroke-width="1.8"/>
       <path d="M50 28 L53 43 L68 46 L53 49 L50 64 L47 49 L32 46 L47 43 Z" fill="${c2}"/>`,
      // X Fortune: 10-spoke cosmic wheel
      `<circle cx="50" cy="46" r="25" fill="none" stroke="${c1}" stroke-width="2"/>
       <circle cx="50" cy="46" r="14" fill="none" stroke="${c2}" stroke-width="1.5" stroke-dasharray="3 2"/>
       <g stroke="${c1}" stroke-width="1.4" opacity="0.85"><line x1="50" y1="21" x2="50" y2="71"/><line x1="25" y1="46" x2="75" y2="46"/><line x1="32" y1="28" x2="68" y2="64"/><line x1="68" y1="28" x2="32" y2="64"/></g>
       <circle cx="50" cy="46" r="4" fill="${c2}"/>`,
      // XI Lust: solar radiating flame chalice
      `<circle cx="50" cy="44" r="19" fill="${c2}" fill-opacity="0.22" stroke="${c1}" stroke-width="2"/>
       <path d="M50 18 C62 34 64 52 50 68 C36 52 38 34 50 18 Z" fill="${c1}" fill-opacity="0.28" stroke="${c1}" stroke-width="1.9"/>
       <circle cx="50" cy="46" r="6" fill="${c1}"/>`,
      // XII Hanged Man: inverted triangle over cross
      `<path d="M50 74 L24 32 L76 32 Z" fill="${c2}" fill-opacity="0.14" stroke="${c2}" stroke-width="2"/>
       <line x1="50" y1="14" x2="50" y2="76" stroke="${c1}" stroke-width="2"/>
       <line x1="32" y1="54" x2="68" y2="54" stroke="${c1}" stroke-width="2"/>`,
      // XIII Death: scythe + lotus renewal
      `<path d="M26 30 Q54 14 74 36 Q52 32 34 46" fill="${c2}" fill-opacity="0.2" stroke="${c1}" stroke-width="2"/>
       <line x1="34" y1="26" x2="64" y2="76" stroke="${c1}" stroke-width="2.1"/>
       <circle cx="46" cy="60" r="8" fill="none" stroke="${c2}" stroke-width="1.6"/>`,
      // XIV Art: alchemical hexagram union
      `<polygon points="50,18 76,62 24,62" fill="${c2}" fill-opacity="0.14" stroke="${c1}" stroke-width="1.9"/>
       <polygon points="50,74 76,30 24,30" fill="${c1}" fill-opacity="0.14" stroke="${c2}" stroke-width="1.9"/>
       <circle cx="50" cy="46" r="8" fill="none" stroke="${c1}" stroke-width="1.8"/>`,
      // XV Devil: mountain peak & third eye
      `<path d="M22 72 L50 20 L78 72 Z" fill="none" stroke="${c1}" stroke-width="2"/>
       <circle cx="50" cy="44" r="10" fill="${c2}" fill-opacity="0.26" stroke="${c1}" stroke-width="1.8"/>
       <circle cx="50" cy="44" r="3.5" fill="${c1}"/>
       <path d="M36 22 Q50 32 64 22" fill="none" stroke="${c2}" stroke-width="2"/>`,
      // XVI Tower: jagged lightning bolt
      `<path d="M34 74 L34 32 L66 32 L66 74 Z" fill="${c2}" fill-opacity="0.12" stroke="${c1}" stroke-width="1.8"/>
       <path d="M58 12 L42 36 L55 38 L38 68" fill="none" stroke="${c1}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>`,
      // XVII Star: 7-pointed star radiating
      `<polygon points="50,18 57,36 77,31 64,46 77,61 57,56 50,74 43,56 23,61 36,46 23,31 43,36" fill="${c2}" fill-opacity="0.18" stroke="${c1}" stroke-width="1.8" stroke-linejoin="round"/>
       <circle cx="50" cy="46" r="6" fill="${c1}"/>`,
      // XVIII Moon: twin crescent & horizon waves
      `<path d="M50 18 A22 22 0 1 1 50 62 A16 16 0 1 0 50 18 Z" fill="${c2}" fill-opacity="0.32" stroke="${c1}" stroke-width="1.8"/>
       <path d="M20 66 Q35 58 50 66 T80 66" fill="none" stroke="${c1}" stroke-width="1.8"/>
       <path d="M20 74 Q35 66 50 74 T80 74" fill="none" stroke="${c2}" stroke-width="1.5"/>`,
      // XIX Sun: radiant 12-ray sun
      `<circle cx="50" cy="46" r="14" fill="${c1}" fill-opacity="0.34" stroke="${c1}" stroke-width="2"/>
       <g stroke="${c1}" stroke-width="2" stroke-linecap="round">
         <line x1="50" y1="16" x2="50" y2="26"/><line x1="50" y1="66" x2="50" y2="76"/>
         <line x1="20" y1="46" x2="30" y2="46"/><line x1="70" y1="46" x2="80" y2="46"/>
         <line x1="29" y1="25" x2="36" y2="32"/><line x1="64" y1="60" x2="71" y2="67"/>
         <line x1="71" y1="25" x2="64" y2="32"/><line x1="36" y1="60" x2="29" y2="67"/>
       </g>`,
      // XX Aeon: winged solar disk & fire pyramid
      `<path d="M16 32 Q36 22 50 32 Q64 22 84 32 Q66 44 50 38 Q34 44 16 32 Z" fill="${c1}" fill-opacity="0.22" stroke="${c1}" stroke-width="1.7"/>
       <circle cx="50" cy="34" r="7" fill="${c1}"/>
       <polygon points="50,42 74,74 26,74" fill="${c2}" fill-opacity="0.18" stroke="${c2}" stroke-width="1.9"/>`,
      // XXI Universe: laurel ellipse & cosmic cross
      `<ellipse cx="50" cy="46" rx="23" ry="30" fill="none" stroke="${c1}" stroke-width="2"/>
       <ellipse cx="50" cy="46" rx="29" ry="18" transform="rotate(-35 50 46)" fill="none" stroke="${c2}" stroke-width="1.4" opacity="0.8"/>
       <ellipse cx="50" cy="46" rx="29" ry="18" transform="rotate(35 50 46)" fill="none" stroke="${c2}" stroke-width="1.4" opacity="0.8"/>
       <circle cx="50" cy="46" r="5" fill="${c1}"/>`
    ];
    return rings[idx % rings.length];
  }

  function getPipPositions(count) {
    const map = {
      1: [[50,46]],
      2: [[50,28],[50,64]],
      3: [[50,24],[34,62],[66,62]],
      4: [[34,30],[66,30],[34,62],[66,62]],
      5: [[32,28],[68,28],[50,46],[32,64],[68,64]],
      6: [[34,24],[66,24],[34,46],[66,46],[34,68],[66,68]],
      7: [[34,22],[66,22],[50,36],[34,50],[66,50],[34,68],[66,68]],
      8: [[34,20],[66,20],[50,34],[34,46],[66,46],[50,58],[34,70],[66,70]],
      9: [[30,22],[50,22],[70,22],[30,46],[50,46],[70,46],[30,70],[50,70],[70,70]],
      10:[[30,20],[70,20],[50,31],[30,44],[70,44],[50,46],[30,58],[70,58],[50,69],[30,72],[70,72]].slice(0,10)
    };
    return map[count] || [[50,46]];
  }

  function getMinorEmblem(card, c1, c2) {
    const num = card.numeral;
    const isCourt = ['Knight', 'Queen', 'Prince', 'Princess'].includes(num);
    if (isCourt) {
      const rankSym = {
        Knight: `<polygon points="50,18 68,46 50,74 32,46" fill="${c1}" fill-opacity="0.22" stroke="${c1}" stroke-width="2"/><polygon points="50,26 60,46 50,66 40,46" fill="none" stroke="${c2}" stroke-width="1.6"/>`,
        Queen:  `<circle cx="50" cy="46" r="21" fill="${c2}" fill-opacity="0.2" stroke="${c1}" stroke-width="2"/><path d="M32 38 L50 20 L68 38 L58 64 L42 64 Z" fill="${c1}" fill-opacity="0.22" stroke="${c1}" stroke-width="1.7"/>`,
        Prince: `<polygon points="50,18 76,66 24,66" fill="${c1}" fill-opacity="0.18" stroke="${c1}" stroke-width="2"/><circle cx="50" cy="48" r="10" fill="${c2}" fill-opacity="0.3" stroke="${c2}" stroke-width="1.8"/>`,
        Princess:`<path d="M50 18 L66 36 L60 72 L40 72 L34 36 Z" fill="${c1}" fill-opacity="0.18" stroke="${c1}" stroke-width="1.9"/><circle cx="50" cy="46" r="7" fill="${c2}"/>`
      }[num];
      return `<g>${rankSym}<circle cx="50" cy="46" r="29" fill="none" stroke="${c1}" stroke-width="0.9" stroke-dasharray="2 3" opacity="0.55"/></g>`;
    }
    const count = num === 'A' ? 1 : parseInt(num, 10) || 1;
    const pts = getPipPositions(count);
    const meta = SUIT_META[card.suit];
    const bar = (card.suit === 'swords' || card.suit === 'disks');
    const bgTri = `<path d="${meta.tri}" fill="${c2}" fill-opacity="0.11" stroke="${c1}" stroke-width="1.3" opacity="0.55"/>`
      + (bar ? `<line x1="30" y1="${card.suit === 'swords' ? 35 : 59}" x2="70" y2="${card.suit === 'swords' ? 35 : 59}" stroke="${c1}" stroke-width="1.2" opacity="0.5"/>` : '');
    const pips = pts.map(([x, y]) => {
      if (card.suit === 'wands') return `<circle cx="${x}" cy="${y}" r="5.2" fill="${c2}" fill-opacity="0.45" stroke="${c1}" stroke-width="1.5"/><line x1="${x}" y1="${y-7}" x2="${x}" y2="${y+7}" stroke="${c1}" stroke-width="1.4"/>`;
      if (card.suit === 'cups')  return `<path d="M${x-5.5} ${y-4.5} L${x+5.5} ${y-4.5} L${x+3.5} ${y+3} Q${x} ${y+6.5} ${x-3.5} ${y+3} Z" fill="${c1}" fill-opacity="0.32" stroke="${c1}" stroke-width="1.4"/>`;
      if (card.suit === 'swords')return `<path d="M${x} ${y-7} L${x+4} ${y} L${x} ${y+7} L${x-4} ${y} Z" fill="${c2}" fill-opacity="0.35" stroke="${c1}" stroke-width="1.4"/>`;
      return `<circle cx="${x}" cy="${y}" r="6" fill="${c2}" fill-opacity="0.26" stroke="${c1}" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="2.2" fill="${c1}"/>`;
    }).join('');
    return bgTri + pips;
  }

  global.THOTH_ART = {
    meta(suit) { return SUIT_META[suit] || SUIT_META.major; },
    renderCardSvg(card) {
      const m = SUIT_META[card.suit] || SUIT_META.major;
      const body = card.arcana === 'major'
        ? getMajorEmblem(card.id, m.c1, m.c2)
        : getMinorEmblem(card, m.c1, m.c2);
      const topRight = card.hebrew ? card.hebrew : (card.sephirah ? card.sephirah.split('·')[1].trim() : '');
      const subTitle = card.arcana === 'major' ? card.en : card.title;
      return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="88" height="88" rx="6" fill="none" stroke="${m.c1}" stroke-width="0.9" opacity="0.36"/>
        <circle cx="50" cy="46" r="35" fill="none" stroke="${m.c2}" stroke-width="0.7" opacity="0.28" stroke-dasharray="2 3"/>
        ${body}
        ${topRight ? `<text x="86" y="18" text-anchor="end" font-size="8.5" fill="${m.c1}" opacity="0.88" font-family="serif">${topRight}</text>` : ''}
        <text x="50" y="90" text-anchor="middle" font-size="7" fill="${m.c1}" opacity="0.78" letter-spacing="0.4" font-family="serif">${subTitle.toUpperCase()}</text>
      </svg>`;
    },
    backSvg: `<svg viewBox="0 0 120 180" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block;">
      <defs>
        <linearGradient id="thBackG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#221633"/><stop offset="100%" stop-color="#0d1324"/>
        </linearGradient>
      </defs>
      <rect width="120" height="180" rx="8" fill="url(#thBackG)"/>
      <rect x="6" y="6" width="108" height="168" rx="5" fill="none" stroke="#d8b46d" stroke-width="1.2" opacity="0.7"/>
      <rect x="12" y="12" width="96" height="156" rx="3" fill="none" stroke="#d8b46d" stroke-width="0.6" stroke-dasharray="3 3" opacity="0.5"/>
      <line x1="20" y1="20" x2="100" y2="160" stroke="#9b72cf" stroke-width="0.8" opacity="0.4"/>
      <line x1="100" y1="20" x2="20" y2="160" stroke="#9b72cf" stroke-width="0.8" opacity="0.4"/>
      <circle cx="60" cy="90" r="28" fill="none" stroke="#e6c687" stroke-width="1.3" opacity="0.85"/>
      <polygon points="60,58 84,104 36,104" fill="none" stroke="#e6c687" stroke-width="1.1" opacity="0.8"/>
      <polygon points="60,122 84,76 36,76" fill="none" stroke="#a67de0" stroke-width="1.1" opacity="0.8"/>
      <circle cx="60" cy="90" r="8" fill="#e6c687" fill-opacity="0.22" stroke="#e6c687" stroke-width="1.2"/>
      <circle cx="60" cy="90" r="2.6" fill="#e6c687"/>
    </svg>`
  };
})(window);
