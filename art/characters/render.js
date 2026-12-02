/* Glean character renderer, in the style of the approved reference sheet (flat chibi, big glossy eyes, soft shading,
   belted robes, small brown feet, props held in front or in the right hand). Pure function: spec -> SVG string.
   viewBox 0 0 120 200; head centre (60,60); ground at y=186. Works in the browser and in Node. */
(function (root) {
  const SKIN = { light: '#F3CBA5', olive: '#E0AD80', tan: '#C98E60', brown: '#A06A44', deep: '#74472C' };
  const HAIR = { black: '#2B2228', dark: '#3E2C24', brown: '#6E4428', auburn: '#8E3E22', blond: '#E2B65A', gray: '#B9B2B8', white: '#F2EFEA' };
  const hex = h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)) };
  const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => toHex(hex(a).map((v, i) => v + (hex(b)[i] - v) * t));
  const dk = (c, t = .18) => mix(c, '#2A1E24', t), lt = (c, t = .25) => mix(c, '#FFFFFF', t);
  const col = (c, d) => (c && (SKIN[c] || HAIR[c] || c)) || d;

  function draw(s) {
    const sk = col(s.skin, SKIN.olive), hr = col(s.hair, HAIR.dark), robe = s.robe || '#4A7FC1', trim = s.trim || dk(robe, .25);
    const mantle = s.mantle, pose = s.pose || poseFor(s.prop), age = s.age || 'adult', kid = age === 'child', elder = age === 'old';
    const skS = dk(sk, .14), robeS = dk(robe, .16), cover = ['hood', 'scarf', 'veil'].includes(s.head);
    let back = '', body = '', arms = '', headBack = '', head = '', front = '', top = '';
    // ---------- behind everything
    if (s.wings) back += `<path d="M44 100C18 92 4 70 10 46c10 12 22 18 36 22zM76 100c26-8 40-30 34-54-10 12-22 18-36 22z" fill="${s.wings === true ? '#FFFFFF' : s.wings}" opacity=".95"/><path d="M40 92C22 86 14 72 14 58M80 92c18-6 26-20 26-34" stroke="#E8E1D6" stroke-width="2" fill="none"/>`;
    if (s.cape) back += `<path d="M38 92Q60 84 82 92L92 178Q60 186 28 178Z" fill="${s.cape}"/>`;
    // ---------- feet + robe
    const hem = s.short ? 160 : 177;
    if (s.short) body += `<rect x="47" y="156" width="9" height="24" rx="3" fill="${s.legs || sk}"/><rect x="64" y="156" width="9" height="24" rx="3" fill="${s.legs || sk}"/>`;
    body += `<ellipse cx="50.5" cy="181" rx="7.5" ry="4.6" fill="${s.shoes || '#6B4528'}"/><ellipse cx="69.5" cy="181" rx="7.5" ry="4.6" fill="${s.shoes || '#6B4528'}"/>`;
    const robeD = `M43 89Q60 84 77 89L${s.short ? 84 : 87} ${hem}Q60 ${hem + 6} ${s.short ? 36 : 33} ${hem}Z`;
    body += `<path d="${robeD}" fill="${robe}"/>`;
    body += `<path d="M68 88Q76 89 77 89L${s.short ? 84 : 87} ${hem}Q80 ${hem + 3} 72 ${hem + 4}Q76 130 68 88Z" fill="${robeS}"/>`;
    if (s.stripes) body += `<path d="M50 90L46 ${hem + 3}M70 90L74 ${hem + 3}" stroke="${s.stripes}" stroke-width="3"/>`;
    if (s.coat) { const cid = 'cl' + Math.random().toString(36).slice(2, 8); body += `<clipPath id="${cid}"><path d="${robeD}"/></clipPath><g clip-path="url(#${cid})">${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="20" y="${92 + i * 13}" width="80" height="7" fill="${s.coat[i % s.coat.length]}"/>`).join('')}</g>`; }
    if (s.hemTrim !== false) body += `<path d="M${s.short ? 36.5 : 33.5} ${hem - 2}Q60 ${hem + 4} ${s.short ? 83.5 : 86.5} ${hem - 2}" stroke="${trim}" stroke-width="3" fill="none"/>`;
    if (s.fur) body += `<path d="M36 ${hem - 2}l4 6 3-6 4 6 3-6 4 6 3-6 4 6 3-6 4 6 3-6 4 6 3-6 4 6 3-6" stroke="${dk(robe, .3)}" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M44 100l3 4M70 108l3 3M50 140l3 4M66 150l2 4M42 120l3 3" stroke="${dk(robe, .3)}" stroke-width="1.6"/>`;
    // overlays: collar, mantle, ephod, armor, toga, sash
    if (s.collar) body += `<path d="M44 90Q60 104 76 90Q74 99 60 104Q46 99 44 90Z" fill="${s.collar}"/><path d="M47 94Q60 104 73 94" stroke="${dk(s.collar, .25)}" stroke-width="1.5" fill="none"/>`;
    else body += `<path d="M54 88Q60 95 66 88" stroke="${trim}" stroke-width="2.4" fill="none"/>`;
    if (mantle) body += `<path d="M43 89Q36 92 33 ${hem}Q39 ${hem + 3} 46 ${hem + 4}Q44 124 52 92Z" fill="${mantle}"/><path d="M77 89Q84 92 87 ${hem}Q81 ${hem + 3} 74 ${hem + 4}Q76 124 68 92Z" fill="${dk(mantle, .14)}"/>`;
    if (s.toga) body += `<path d="M46 90Q66 100 82 150L84 ${hem}Q74 ${hem + 4} 70 ${hem + 4}Q72 130 46 98Z" fill="${s.toga}"/><path d="M48 92Q68 104 80 146" stroke="${s.togaStripe || '#8E2A3A'}" stroke-width="3" fill="none"/>`;
    if (s.ephod) body += `<path d="M46 96H74L72 150H48Z" fill="${s.ephod}"/><rect x="51" y="104" width="18" height="20" rx="2" fill="#E3B341"/>${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<circle cx="${55 + c * 5}" cy="${108 + r * 4.4}" r="1.7" fill="${['#C0392B', '#2E86C1', '#27AE60', '#8E44AD', '#F1C40F', '#16A085'][(r * 3 + c) % 6]}"/>`).join('')).join('')}`;
    if (s.armor) body += `<path d="M44 92H76L78 140H42Z" fill="${s.armor}"/>${[104, 114, 124, 134].map(y => `<path d="M43 ${y}H77" stroke="${dk(s.armor, .25)}" stroke-width="1.6"/>`).join('')}<path d="M42 140h36v14l-4-2v-10h-28v10l-4 2z" fill="${dk(s.armor, .1)}"/>${[46, 52, 58, 64, 70].map(x => `<rect x="${x}" y="140" width="4" height="16" rx="1.5" fill="${dk(s.armor, .2)}"/>`).join('')}`;
    if (s.sash) body += `<path d="M46 92L78 140L72 144L42 98Z" fill="${s.sash}"/>`;
    if (s.belt !== false && !s.armor) body += `<rect x="38" y="126" width="44" height="6.5" rx="2.5" fill="${s.belt || '#7A4E2A'}"/><rect x="57" y="125" width="6" height="8.5" rx="1.5" fill="${s.buckle || '#E3B341'}"/>`;
    if (s.satchel) body += `<path d="M47 90L82 134" stroke="${dk(s.satchel, .2)}" stroke-width="3.4"/><path d="M75 128h16v13q0 5-5 5h-6q-5 0-5-5z" fill="${s.satchel}"/><path d="M75 128h16v6q-8 4-16 0z" fill="${dk(s.satchel, .18)}"/>`;
    if (s.firewood) back += `<g transform="rotate(-28 86 92)"><rect x="66" y="78" width="44" height="6" rx="3" fill="#8A5A30"/><rect x="66" y="86" width="44" height="6" rx="3" fill="#7A4E2A"/><rect x="66" y="94" width="44" height="6" rx="3" fill="#94643A"/></g>`;
    // ---------- arms + props
    const sleeve = mantle || robe, sleeveS = dk(sleeve, .1);
    const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="5.2" fill="${sk}"/>`;
    const armDown = side => side < 0 ? `<path d="M44 92Q34 100 33 138L44 140Q45 110 51 99Z" fill="${sleeve}"/>${hand(38.5, 142)}` : `<path d="M76 92Q86 100 87 138L76 140Q75 110 69 99Z" fill="${sleeveS}"/>${hand(81.5, 142)}`;
    const armFront = side => side < 0 ? `<path d="M44 92Q34 104 44 130L55 125Q47 112 51 99Z" fill="${sleeve}"/>${hand(53, 128)}` : `<path d="M76 92Q86 104 76 130L65 125Q73 112 69 99Z" fill="${sleeveS}"/>${hand(67, 128)}`;
    const armSide = `<path d="M76 92Q90 100 89 126L79 129Q79 110 69 99Z" fill="${sleeveS}"/>`;
    const P = PROPS(s, dk, lt);
    const pr = s.prop && P[s.prop];
    if (pose === 'front') arms = armDown(-1).replace(/.*/, '') + armFront(-1) + armFront(1) + (pr ? pr : '') + hand(53, 128) + hand(67, 128);
    else if (pose === 'side') arms = (pr || '') + armDown(-1) + armSide + hand(86, 128);
    else if (pose === 'up') arms = `<path d="M44 92Q30 84 26 62L36 58Q40 78 51 99Z" fill="${sleeve}"/><path d="M76 92Q90 84 94 62L84 58Q80 78 69 99Z" fill="${sleeveS}"/>${hand(30, 58)}${hand(90, 58)}${pr || ''}`;
    else arms = armDown(-1) + armDown(1) + (pr || '');
    if (s.prop2 && P[s.prop2]) arms += P[s.prop2];
    // ---------- head
    const hc = s.headC || '#7B4FA0';
    if (cover) {
      headBack += `<path d="M24 60Q24 22 60 22Q96 22 96 60Q98 84 90 102Q60 96 30 102Q22 84 24 60Z" fill="${hc}"/><path d="M74 26Q98 36 92 100L84 99Q90 52 70 30Z" fill="${dk(hc, .14)}"/>`;
    } else if (s.head === 'headcloth') {
      headBack += `<path d="M27 52Q27 24 60 24Q93 24 93 52L95 100Q86 104 80 96L78 66H42L40 96Q34 104 25 100Z" fill="${hc}"/><path d="M80 66L80 96Q86 103 95 100L93 56Z" fill="${dk(hc, .12)}"/>`;
    }
    if (!cover && ['long', 'wavy', 'curlylong'].includes(s.hairStyle)) headBack += `<path d="M30 58Q28 30 60 28Q92 30 90 58Q92 86 84 100Q72 94 60 94Q48 94 36 100Q28 86 30 58Z" fill="${hr}"/>`;
    // neck, ears, face
    head += `<rect x="54" y="80" width="12" height="12" rx="4" fill="${skS}"/>`;
    if (!cover && s.head !== 'headcloth' && s.head !== 'nemes') head += `<ellipse cx="31.5" cy="64" rx="4.5" ry="5.5" fill="${sk}"/><ellipse cx="88.5" cy="64" rx="4.5" ry="5.5" fill="${sk}"/>`;
    head += `<ellipse cx="60" cy="60" rx="28" ry="27.5" fill="${sk}"/><path d="M76 38Q90 52 84 76Q78 84 70 86Q84 62 76 38Z" fill="${skS}" opacity=".45"/>`;
    // hair on top
    const hs = s.hairStyle || 'short', hrS = dk(hr, .18), hrL = lt(hr, .18);
    if (!cover && s.head !== 'headcloth' && s.head !== 'nemes' && s.head !== 'turban' && s.head !== 'mitre' && s.head !== 'helmet' && s.head !== 'cap') {
      if (hs === 'short' || hs === 'long' || hs === 'wavy') head += `<path d="M32 58Q30 30 60 30Q90 30 88 58Q84 44 74 42Q66 48 52 44Q40 44 32 58Z" fill="${hr}"/><path d="M44 38Q56 33 70 36" stroke="${hrL}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/>`;
      if (hs === 'curly' || hs === 'curlylong') head += `<g fill="${hr}">${[[33, 54, 7], [36, 43, 8], [44, 35, 8.5], [55, 31, 9], [66, 32, 8.5], [76, 37, 8], [84, 46, 7.5], [87, 56, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><g fill="${hrL}" opacity=".45">${[[44, 33], [57, 29], [70, 31]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>`;
      if (hs === 'wild') head += `<path d="M30 58l-4-14 9 3-2-13 10 6 3-12 8 9 6-11 5 11 8-9 3 12 10-6-2 13 9-3-4 14Q76 40 60 42Q44 40 30 58Z" fill="${hr}"/>`;
      if (hs === 'bald') head += `<path d="M33 66Q31 50 37 44M87 66Q89 50 83 44" stroke="${hr}" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="40" rx="7" ry="3.5" fill="#FFFFFF" opacity=".35" transform="rotate(-20 50 40)"/>`;
      if (hs === 'bun') head += `<circle cx="60" cy="27" r="9" fill="${hr}"/><path d="M32 58Q30 30 60 30Q90 30 88 58Q80 40 60 40Q40 40 32 58Z" fill="${hr}"/>`;
      if (hs === 'receding') head += `<path d="M32 60Q32 40 40 36Q50 42 60 38Q70 42 80 36Q88 40 88 60Q84 48 78 46Q60 50 42 46Q36 48 32 60Z" fill="${hr}"/>`;
    }
    if (cover && s.head === 'scarf') head += `<path d="M38 52Q40 38 60 38Q80 38 82 52Q72 44 60 46Q48 44 38 52Z" fill="${hr}"/>`;
    // beard
    const bd = s.beard;
    if (bd) {
      const bc = s.beardC ? col(s.beardC) : hr;
      const shape = { short: 'M34 64Q36 88 60 89Q84 88 86 64Q80 76 60 77Q40 76 34 64Z', full: 'M33 62Q33 94 60 96Q87 94 87 62Q80 77 60 77Q40 77 33 62Z', long: 'M33 62Q32 96 60 116Q88 96 87 62Q80 77 60 77Q40 77 33 62Z', goatee: 'M50 78Q52 92 60 93Q68 92 70 78Q65 82 60 82Q55 82 50 78Z', stubble: 'M35 66Q38 87 60 88Q82 87 85 66Q78 78 60 78Q42 78 35 66Z' }[bd];
      head += `<path d="${shape}" fill="${bc}" ${bd === 'stubble' ? 'opacity=".35"' : ''}/>`;
      if (bd !== 'stubble' && bd !== 'goatee') head += `<path d="M48 77Q60 72 72 77Q66 80 60 79Q54 80 48 77Z" fill="${bc}"/>`;
    }
    // face
    const ey = 64, ex = 12;
    if (!bd || bd === 'stubble') head += `<ellipse cx="${60 - ex - 5}" cy="${ey + 9}" rx="4.5" ry="2.6" fill="#E98A8A" opacity=".35"/><ellipse cx="${60 + ex + 5}" cy="${ey + 9}" rx="4.5" ry="2.6" fill="#E98A8A" opacity=".35"/>`;
    for (const x of [60 - ex, 60 + ex]) head += `<ellipse cx="${x}" cy="${ey}" rx="5.9" ry="7.2" fill="#24191F"/><circle cx="${x + 1.8}" cy="${ey - 2.6}" r="2.1" fill="#fff"/><circle cx="${x - 1.6}" cy="${ey + 2.4}" r=".95" fill="#fff"/>`;
    const browC = (bd && s.beardC) ? col(s.beardC) : (elder ? HAIR.white : dk(hr, 0));
    if (s.brows !== false) head += `<path d="M${60 - ex - 5} ${ey - 11}Q${60 - ex} ${ey - 13.5} ${60 - ex + 5} ${ey - 11.5}M${60 + ex - 5} ${ey - 11.5}Q${60 + ex} ${ey - 13.5} ${60 + ex + 5} ${ey - 11}" stroke="${cover ? dk(sk, .45) : browC}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    head += `<path d="M55 ${ey + 13}Q60 ${ey + 17} 65 ${ey + 13}" stroke="${bd && bd !== 'stubble' ? '#5A2E2E' : '#7A3B3B'}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    if (elder && !bd) head += `<path d="M38 70q3 2 6 1M82 70q-3 2-6 1" stroke="${skS}" stroke-width="1.4" fill="none"/>`;
    // headwear in front
    if (cover) {
      const hole = s.head === 'scarf' ? 'M36 66Q34 38 60 36Q86 38 84 66Q84 88 60 89Q36 88 36 66Z' : 'M37 66Q36 42 60 40Q84 42 83 66Q83 88 60 89Q37 88 37 66Z';
      head += `<path fill-rule="evenodd" d="M24 60Q24 22 60 22Q96 22 96 60Q98 84 90 102Q60 96 30 102Q22 84 24 60Z${hole}" fill="${hc}"/><path fill-rule="evenodd" d="M70 26Q98 34 92 100L86 100Q88 70 82 50Q78 36 66 30Z" fill="${dk(hc, .12)}" opacity=".8"/>`;
      if (s.band) head += `<path d="M36 50Q60 40 84 50" stroke="${s.band}" stroke-width="3.4" fill="none"/>`;
    }
    if (s.head === 'headcloth') head += `<path d="M30 54Q30 26 60 26Q90 26 90 54Q78 44 60 44Q42 44 30 54Z" fill="${hc}"/><path d="M31 50Q60 38 89 50" stroke="${s.band || dk(hc, .3)}" stroke-width="4" fill="none"/>${s.band2 ? `<path d="M31 46Q60 34 89 46" stroke="${s.band2}" stroke-width="2" fill="none"/>` : ''}`;
    if (s.head === 'turban') head += `<path d="M30 52Q28 24 60 22Q92 24 90 52Q78 42 60 42Q42 42 30 52Z" fill="${hc}"/><path d="M33 44Q60 26 87 42M31 50Q58 32 86 30" stroke="${dk(hc, .18)}" stroke-width="2.2" fill="none"/>${s.jewel ? `<circle cx="60" cy="38" r="3.6" fill="${s.jewel}"/>` : ''}`;
    if (s.head === 'mitre') head += `<path d="M32 52Q30 16 60 14Q90 16 88 52Q76 44 60 44Q44 44 32 52Z" fill="#F4F1EA"/><path d="M34 36Q60 26 86 36M33 44Q60 34 87 44" stroke="#D9D2C2" stroke-width="2" fill="none"/><rect x="50" y="40" width="20" height="6" rx="2" fill="#E3B341"/><path d="M50 43H38M70 43H82" stroke="#3B6FB6" stroke-width="2"/>`;
    if (s.head === 'cap') head += `<path d="M32 54Q30 28 60 28Q90 28 88 54Q80 44 60 44Q40 44 32 54Z" fill="${hc}"/><path d="M33 52Q60 40 87 52" stroke="${dk(hc, .22)}" stroke-width="2.5" fill="none"/>`;
    if (s.head === 'helmet') { const hm = s.headC || '#B0B6BE'; head += `<path d="M30 58Q28 24 60 24Q92 24 90 58L86 56Q82 46 60 46Q38 46 34 56Z" fill="${hm}"/><path d="M30 56L32 74L38 72L36 56ZM90 56L88 74L82 72L84 56Z" fill="${dk(hm, .1)}"/><path d="M33 50Q60 40 87 50" stroke="${dk(hm, .25)}" stroke-width="2.4" fill="none"/>${s.plume ? `<path d="M42 26Q60 6 78 26Q60 18 42 26Z" fill="${s.plume}"/>` : ''}`; }
    if (s.head === 'feathers') head += `<rect x="32" y="40" width="56" height="8" rx="3" fill="${hc}"/>${[36, 44, 52, 60, 68, 76, 84].map((x, i) => `<path d="M${x} 42Q${x - 2} 24 ${x + 1} 14Q${x + 5} 26 ${x + 4} 42Z" fill="${i % 2 ? '#E8E0D0' : '#D7CDB8'}"/>`).join('')}`;
    if (s.head === 'nemes') { const st = (y0, y1) => [28, 34, 40, 46, 74, 80, 86, 92].map(x => `<path d="M${x} ${y0}V${y1}" stroke="#2E5FA8" stroke-width="2.6"/>`).join('');
      headBack += `<path d="M26 56Q26 24 60 24Q94 24 94 56L98 106Q88 108 84 100L82 64H38L36 100Q32 108 22 106Z" fill="#E7C24A"/>${st(50, 106)}`;
      head += `<path d="M30 54Q30 24 60 24Q90 24 90 54Q78 44 60 44Q42 44 30 54Z" fill="#E7C24A"/>${[38, 46, 54, 62, 70, 78].map(x => `<path d="M${x} 28Q${x + 2} 38 ${x + 1} 46" stroke="#2E5FA8" stroke-width="2.6" fill="none"/>`).join('')}<path d="M31 50Q60 40 89 50" stroke="#2E5FA8" stroke-width="4" fill="none"/><path d="M57 26q3-7 6 0v9h-6z" fill="#E3B341"/>`; }
    if (s.crown) { const cc = s.crown === true ? '#F2C230' : s.crown; top += s.crownStyle === 'tall' ? `<path d="M40 40L42 16H78L80 40Q60 34 40 40Z" fill="${cc}"/><path d="M42 22H78M42 30H78" stroke="${dk(cc, .2)}" stroke-width="2"/><circle cx="60" cy="26" r="3" fill="#C0392B"/>` : `<path d="M38 40L36 20L46 30L53 15L60 28L67 15L74 30L84 20L82 40Q60 34 38 40Z" fill="${cc}"/><path d="M38 38Q60 32 82 38" stroke="${dk(cc, .2)}" stroke-width="3" fill="none"/><circle cx="60" cy="31" r="3" fill="${s.jewel || '#C0392B'}"/><circle cx="46" cy="33" r="2" fill="#2E86C1"/><circle cx="74" cy="33" r="2" fill="#2E86C1"/>`; }
    if (s.flowers) top += `${[[38, 40], [46, 33], [55, 30], [65, 30], [74, 33], [82, 40]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="${['#C9A2E6', '#E8A0C0', '#B38BE0'][i % 3]}"/><circle cx="${x}" cy="${y}" r="1.8" fill="#F6D36B"/>`).join('')}`;
    if (s.halo) top += `<ellipse cx="60" cy="22" rx="20" ry="5.5" fill="none" stroke="#F5C842" stroke-width="3.6"/>`;
    if (s.glow) back = `<circle cx="60" cy="90" r="58" fill="#FFF1B8" opacity=".55"/>` + back;
    // ---------- assemble
    const scale = kid ? .88 : (s.big ? 1.12 : 1), tf = scale === 1 ? '' : ` transform="translate(60 186) scale(${scale}) translate(-60 -186)"`;
    const wide = 'transform="translate(60 0) scale(1.1 1) translate(-60 0)"', bigHead = 'transform="translate(60 92) scale(1.14) translate(-60 -92)"';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 200" class="gc"><ellipse cx="60" cy="186" rx="36" ry="5" fill="#2E5A3A" opacity=".12"/><g${tf}>${back}<g ${wide}>${body}</g><g ${bigHead}>${headBack}${head}${top}</g><g ${wide}>${arms}</g>${front}</g></svg>`;
  }
  function poseFor(p) { return !p ? 'down' : SIDE.has(p) ? 'side' : FRONT.has(p) ? 'front' : 'down' }
  const SIDE = new Set(['crook', 'staff', 'starstaff', 'scepter', 'spear', 'palm', 'sword', 'sling', 'torch', 'trumpet', 'reed', 'rod', 'serpentstaff', 'cross', 'sickle', 'whip', 'harpoon', 'pitchfork', 'oar']);
  const FRONT = new Set(['jar', 'scroll', 'chest', 'basket', 'gift', 'tablets', 'harp', 'lamp', 'bread', 'cup', 'pouch', 'letter', 'fish', 'net', 'loaves', 'fleece', 'cloth', 'sheaf', 'lamb', 'tambourine', 'shofar', 'keys', 'flask', 'stones', 'hammer', 'book', 'coin', 'oil', 'perfume', 'plate', 'shield', 'wax', 'tools', 'bowl', 'needle', 'figs', 'chains', 'dove', 'tent', 'reedbasket', 'grain', 'water']);
  function PROPS(s, dk, lt) {
    const wd = '#7A4E2A', g = '#E3B341', C = 'center';
    return {
      crook: `<path d="M91 186V54q0-10 8-10t8 10v4" stroke="${wd}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
      staff: `<path d="M91 186V44" stroke="${wd}" stroke-width="5" stroke-linecap="round"/><path d="M91 46q-2-6 2-10" stroke="${wd}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
      rod: `<path d="M91 186V60" stroke="#5E3A1E" stroke-width="4.5" stroke-linecap="round"/><path d="M91 70q6-4 8-12M91 82q-6-3-8-10" stroke="#5E8A3A" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="99" cy="57" r="3" fill="#F2B8C6"/>`,
      serpentstaff: `<path d="M91 186V50" stroke="#8A6A3A" stroke-width="4" stroke-linecap="round"/><path d="M84 60q14 6 0 14t0 16q14 6 0 14" stroke="#C08A2E" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M91 50h-10" stroke="#8A6A3A" stroke-width="4" stroke-linecap="round"/>`,
      starstaff: `<path d="M91 186V54" stroke="${wd}" stroke-width="4" stroke-linecap="round"/><path d="M91 30l4 9 10 1-7.5 6.5 2.3 9.8L91 51l-8.8 5.3 2.3-9.8L77 40l10-1z" fill="#F6C93E"/>`,
      scepter: `<path d="M91 186V58" stroke="${g}" stroke-width="4.2" stroke-linecap="round"/><circle cx="91" cy="52" r="7" fill="${g}"/><circle cx="91" cy="52" r="3" fill="#C0392B"/>`,
      spear: `<path d="M91 186V40" stroke="${wd}" stroke-width="3.6" stroke-linecap="round"/><path d="M91 22l6 18h-12z" fill="#A9B1BA"/>`,
      palm: `<path d="M88 132Q92 100 102 76" stroke="#3E7A34" stroke-width="2.6" fill="none"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${92 + i * 1.6} ${118 - i * 7}q${-12 + i} ${-4} ${-14 + i} ${-14}M${92 + i * 1.6} ${118 - i * 7}q${10 - i} ${-6} ${16 - i} ${-14}" stroke="#4E9A3E" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}`,
      sword: `<path d="M91 150V92" stroke="#B8C0C8" stroke-width="5" stroke-linecap="round"/><path d="M84 132h14" stroke="${g}" stroke-width="4" stroke-linecap="round"/><path d="M91 132v12" stroke="${wd}" stroke-width="4.5"/>`,
      sling: `<path d="M88 128Q96 150 90 168" stroke="#8A6A3A" stroke-width="2" fill="none"/><path d="M88 128Q82 150 90 168" stroke="#8A6A3A" stroke-width="2" fill="none"/><ellipse cx="90" cy="170" rx="6" ry="4" fill="#9A7A4E"/><circle cx="90" cy="168" r="3" fill="#B8B4AC"/>`,
      torch: `<path d="M91 150V96" stroke="${wd}" stroke-width="5" stroke-linecap="round"/><path d="M91 96c-8-8-6-18 0-24 0 8 8 10 6 18-1 4-3 6-6 6z" fill="#F08A24"/><path d="M91 94c-3-4-2-9 1-12 0 4 3 6 2 9z" fill="#FFD25A"/>`,
      trumpet: `<path d="M88 130L104 60" stroke="${g}" stroke-width="4" stroke-linecap="round"/><path d="M98 58l12-10 4 18z" fill="${g}"/>`,
      reed: `<path d="M91 186V52" stroke="#9AA84E" stroke-width="3" stroke-linecap="round"/><path d="M91 52q-6-12 0-24q6 12 0 24" fill="#8A6A3A"/>`,
      cross: `<path d="M98 186V40M84 60h28" stroke="#8A5A30" stroke-width="8" stroke-linecap="round"/>`,
      sickle: `<path d="M91 150V118" stroke="${wd}" stroke-width="4" stroke-linecap="round"/><path d="M91 118q20-6 14-28q-2 18-14 22z" fill="#B8C0C8"/>`,
      jar: `<path d="M53 112h14v4q6 4 6 12 0 10-13 10t-13-10q0-8 6-12z" fill="#C9874A"/><rect x="54" y="108" width="12" height="5" rx="2" fill="#A8693A"/><path d="M50 126q10 4 20 0" stroke="#A8693A" stroke-width="1.6" fill="none"/>`,
      water: `<path d="M53 112h14v4q6 4 6 12 0 10-13 10t-13-10q0-8 6-12z" fill="#B8C7CF"/><rect x="54" y="108" width="12" height="5" rx="2" fill="#8FA3AE"/><path d="M60 102q3 4 0 6q-3-2 0-6" fill="#4AAEF0"/>`,
      perfume: `<path d="M55 110h10v4q5 3 5 10 0 8-10 8t-10-8q0-7 5-10z" fill="#F0E6F4"/><rect x="56" y="104" width="8" height="7" rx="2" fill="#C9A2E6"/>`,
      oil: `<path d="M56 112h8v3q5 3 5 9 0 8-9 8t-9-8q0-6 5-9z" fill="#D9B26A"/><rect x="57" y="107" width="6" height="6" rx="1.5" fill="#8A6A3A"/>`,
      flask: `<path d="M57 108h6v6q6 4 6 11a9 9 0 0 1-18 0q0-7 6-11z" fill="#3E7FD1"/><rect x="56.5" y="104" width="7" height="5" rx="1.5" fill="#8A6A3A"/><ellipse cx="56" cy="122" rx="2" ry="3.5" fill="#fff" opacity=".45"/>`,
      scroll: `<rect x="44" y="118" width="32" height="16" rx="3" fill="#F3E7C8"/><rect x="41" y="115" width="6" height="22" rx="3" fill="#B98A50"/><rect x="73" y="115" width="6" height="22" rx="3" fill="#B98A50"/><path d="M50 123h20M50 128h14" stroke="#B8A07A" stroke-width="1.6"/>`,
      book: `<rect x="45" y="114" width="30" height="22" rx="2" fill="#6B3E26"/><rect x="47" y="116" width="26" height="18" rx="1.5" fill="#8A5234"/><path d="M60 116v18" stroke="#5A321E" stroke-width="1.5"/>`,
      tablets: `<path d="M42 110q0-8 8-8t8 8v26H42zM62 110q0-8 8-8t8 8v26H62z" fill="#C9C2B4"/><path d="M45 114h10M45 119h10M45 124h10M45 129h8M65 114h10M65 119h10M65 124h10M65 129h8" stroke="#8E877A" stroke-width="1.4"/>`,
      chest: `<rect x="43" y="116" width="34" height="20" rx="2" fill="#E3B341"/><path d="M43 122q17-8 34 0" fill="#C99A2E"/><rect x="43" y="120" width="34" height="3" fill="#B07E1E"/><rect x="57" y="124" width="6" height="6" rx="1" fill="#8A5A1E"/>`,
      gift: `<rect x="47" y="116" width="26" height="20" rx="2" fill="#F2C230"/><path d="M60 116v20M47 125h26" stroke="#C0392B" stroke-width="3"/><path d="M60 116q-6-8-9-2q3 4 9 2q6-8 9-2q-3 4-9 2" fill="#C0392B"/>`,
      basket: `<path d="M44 118h32l-4 18H48z" fill="#C49352"/><path d="M46 124h28M47 130h26" stroke="#9A6A34" stroke-width="1.5"/><path d="M48 118q12-16 24 0" stroke="#9A6A34" stroke-width="2.4" fill="none"/>${s.basketOf === 'fruit' ? '<circle cx="54" cy="115" r="4" fill="#C0392B"/><circle cx="62" cy="114" r="4" fill="#E67E22"/>' : ''}`,
      reedbasket: `<path d="M42 122q18 16 36 0v-4H42z" fill="#C9A86A"/><path d="M44 124l32 0M46 128h28" stroke="#9A7A3E" stroke-width="1.4"/><path d="M42 118q18-6 36 0" stroke="#9A7A3E" stroke-width="2" fill="none"/>`,
      loaves: `<path d="M44 120h32l-4 16H48z" fill="#C49352"/>${[48, 56, 64].map(x => `<ellipse cx="${x + 4}" cy="117" rx="5" ry="3.4" fill="#E0A85E"/>`).join('')}<path d="M66 113q8-4 12 2q-6 4-12-2" fill="#8FB8D6"/>`,
      bread: `<ellipse cx="60" cy="126" rx="13" ry="7" fill="#E0A85E"/><path d="M52 124q2-3 4 0M58 123q2-3 4 0M64 124q2-3 4 0" stroke="#B07A3A" stroke-width="1.4" fill="none"/>`,
      cup: `<path d="M51 114h18q0 12-9 14v6h5v3H55v-3h5v-6q-9-2-9-14z" fill="#E3B341"/>`,
      bowl: `<path d="M46 120h28q-2 14-14 14t-14-14z" fill="#B8763A"/>`,
      pouch: `<path d="M52 116q8-4 16 0l3 14q-11 8-22 0z" fill="#8A5A30"/><path d="M53 118q7 3 14 0" stroke="${g}" stroke-width="2" fill="none"/>`,
      coin: `<circle cx="60" cy="124" r="9" fill="#F2C230"/><circle cx="60" cy="124" r="6" fill="none" stroke="#C99A1E" stroke-width="1.6"/>`,
      letter: `<rect x="46" y="116" width="28" height="18" rx="2" fill="#F6EEDC"/><path d="M46 116l14 10 14-10" stroke="#C9B48A" stroke-width="1.6" fill="none"/><circle cx="60" cy="126" r="3.4" fill="#C0392B"/>`,
      fish: `<path d="M44 126q14-12 28 0q-14 12-28 0z" fill="#8FB8D6"/><path d="M72 126l8-7v14z" fill="#8FB8D6"/><circle cx="50" cy="124.5" r="1.6" fill="#24191F"/>`,
      net: `<path d="M42 112l36 2-4 26-28-2z" fill="none" stroke="#C9A46B" stroke-width="2"/><path d="M50 113l-3 26M58 113l-2 27M66 114l-2 26M44 120l34 2M43 128l33 2" stroke="#C9A46B" stroke-width="1.4"/>`,
      fleece: `<path d="M44 116q4-6 8 0q4-6 8 0q4-6 8 0q4-6 8 0v18q-4 6-8 0q-4 6-8 0q-4 6-8 0q-4 6-8 0z" fill="#F4F0E6"/>`,
      cloth: `<path d="M44 114h32v20q-8 6-16 0q-8 6-16 0z" fill="#7B3FA0"/><path d="M44 120h32" stroke="#5E2E80" stroke-width="2"/>`,
      sheaf: `<path d="M60 136V104M60 136l-8-28M60 136l8-28M60 136l-14-22M60 136l14-22" stroke="#C99A3A" stroke-width="2.4"/>${[[60, 100], [52, 105], [68, 105], [46, 112], [74, 112]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="6" fill="#E8B84A"/>`).join('')}<path d="M52 126h16" stroke="#8A6A3A" stroke-width="3"/>`,
      grain: `<path d="M46 120h28l-2 16H48z" fill="#D6C29A"/><ellipse cx="60" cy="119" rx="14" ry="4" fill="#E8C86A"/>`,
      lamb: `<ellipse cx="60" cy="124" rx="16" ry="10" fill="#F6F2EA"/>${[48, 54, 60, 66, 72].map(x => `<circle cx="${x}" cy="117" r="4" fill="#F6F2EA"/>`).join('')}<ellipse cx="44" cy="118" rx="6" ry="5" fill="#EDE6D8"/><circle cx="42" cy="117" r="1.2" fill="#24191F"/>`,
      dove: `<path d="M48 124q10-10 22-2q6-6 10-2q-4 2-6 6q-6 10-20 6z" fill="#FFFFFF"/><circle cx="74" cy="121" r="1.2" fill="#24191F"/>`,
      tambourine: `<circle cx="60" cy="124" r="12" fill="#E8C88A"/><circle cx="60" cy="124" r="12" fill="none" stroke="#9A6A34" stroke-width="3"/>${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="${60 + 12 * Math.cos(a * Math.PI / 180)}" cy="${124 + 12 * Math.sin(a * Math.PI / 180)}" r="2.2" fill="${g}"/>`).join('')}`,
      shofar: `<path d="M44 132q10-2 22-14q8-8 14-6l-2 6q-6 0-10 6q-10 12-24 12z" fill="#D9C29A"/>`,
      harp: `<path d="M46 138V104q14-6 26 10l4 24z" fill="none" stroke="#B07E2E" stroke-width="4"/>${[52, 58, 64, 70].map(x => `<path d="M${x} ${106 + (x - 46) / 2}V137" stroke="#E8D9A8" stroke-width="1.2"/>`).join('')}`,
      lamp: `<path d="M46 126c0-5 8-7 16-7h10l-4 7c-2 2-8 4-13 4-6 0-9-1-9-4z" fill="#C98A2E"/><path d="M72 118c-3-4-1-8 2-10 0 4 4 5 3 9-.6 1.5-3 2-5 1z" fill="#F08A24"/>`,
      keys: `<circle cx="56" cy="120" r="5" fill="none" stroke="#8A8F96" stroke-width="2.4"/><path d="M60 123l12 10M68 130l3-3M70 132l3-3" stroke="#8A8F96" stroke-width="2.4"/>`,
      stones: `<path d="M50 118q10-4 20 0l2 14q-12 6-24 0z" fill="#8A6A3A"/>${[[52, 116], [58, 114], [64, 115]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#B8B4AC"/>`).join('')}`,
      hammer: `<path d="M60 138V112" stroke="${wd}" stroke-width="4" stroke-linecap="round"/><rect x="51" y="106" width="18" height="8" rx="2" fill="#8A8F96"/>`,
      tools: `<path d="M52 138l14-26M68 138l-14-26" stroke="${wd}" stroke-width="3.4"/><path d="M62 108l8 2-2 6zM58 108l-8 2 2 6z" fill="#8A8F96"/>`,
      shield: `<path d="M44 108h32v16q0 14-16 20q-16-6-16-20z" fill="${s.shieldC || '#B23A3A'}"/><path d="M60 110v32M46 122h28" stroke="${g}" stroke-width="2.4"/>`,
      plate: `<ellipse cx="60" cy="126" rx="15" ry="6" fill="#D9D2C2"/><ellipse cx="60" cy="124" rx="10" ry="3.5" fill="#E8B84A"/>`,
      wax: `<rect x="46" y="114" width="28" height="20" rx="2" fill="#8A5A30"/><rect x="49" y="117" width="22" height="14" rx="1" fill="#D9B26A"/><path d="M52 121h14M52 126h10" stroke="#8A6A3A" stroke-width="1.2"/>`,
      needle: `<path d="M44 116h32v18H44z" fill="${s.clothC || '#C9874A'}"/><path d="M48 120h24M48 126h24" stroke="#fff" stroke-width="1.2" stroke-dasharray="2 2"/>`,
      figs: `<path d="M46 120h28q-2 14-14 14t-14-14z" fill="#B8763A"/>${[52, 60, 68].map(x => `<circle cx="${x}" cy="118" r="4.5" fill="#6B3A6B"/>`).join('')}`,
      chains: `<path d="M44 128h32" stroke="#8A8F96" stroke-width="3" stroke-dasharray="5 2"/><rect x="47" y="122" width="10" height="10" rx="2" fill="none" stroke="#8A8F96" stroke-width="3"/><rect x="63" y="122" width="10" height="10" rx="2" fill="none" stroke="#8A8F96" stroke-width="3"/>`,
      tent: `<path d="M44 136l16-26 16 26z" fill="#9A7A5A"/><path d="M60 110v26" stroke="#6B4A2A" stroke-width="2"/>`,
      none: ''
    };
  }
  root.GleanCharacters = { draw, SKIN, HAIR, PROPS: [...SIDE, ...FRONT] };
  if (typeof module !== 'undefined') module.exports = root.GleanCharacters;
})(typeof window !== 'undefined' ? window : globalThis);
