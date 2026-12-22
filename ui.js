// Phone, chat and photo thumbnails shared by the site and the film (sizes in em, so one font-size scales it all)
(function (root) {
  const thumb = (k) => {
    const A = root.ART, b = { bus: `<rect width="120" height="84" fill="#cfe6ea"/><rect y="62" width="120" height="22" fill="#5e6d6f"/><g transform="translate(6 70) scale(.178)">${A.bus({ num: '12' })}</g>`,
      odo: `<rect width="120" height="84" fill="#14201f"/><circle cx="60" cy="50" r="34" fill="none" stroke="#3c5553" stroke-width="5"/><path d="M60 50 L40 32" stroke="#f6b913" stroke-width="3.5" stroke-linecap="round"/><rect x="28" y="56" width="64" height="18" rx="3" fill="#0a1110" stroke="#3c5553"/><text x="60" y="69.500" text-anchor="middle" font-family="Readex Pro" font-weight="600" font-size="12.500" fill="#bfe3d8" direction="ltr">84,960</text>`,
      filter: `<rect width="120" height="84" fill="#e3ddcf"/><g transform="translate(16 14)"><rect width="36" height="56" rx="5" fill="#4a4038"/><path d="M7 6v44M14 6v44M21 6v44M28 6v44" stroke="#2c251f" stroke-width="3"/></g><g transform="translate(68 14)"><rect width="36" height="56" rx="5" fill="#f6b913"/><path d="M7 6v44M14 6v44M21 6v44M28 6v44" stroke="#dc9a06" stroke-width="3"/></g>`,
      tyre: `<rect width="120" height="84" fill="#d9e1df"/><rect y="66" width="120" height="18" fill="#5e6d6f"/><circle cx="60" cy="42" r="32" fill="#1b2224"/><circle cx="60" cy="42" r="18" fill="#c9d2d3"/><circle cx="60" cy="42" r="5" fill="#5d6b6d"/>` }[k];
    return `<svg class="th" viewBox="0 0 120 84" aria-hidden="true">${b}</svg>`;
  };
  const tick = '<svg class="tk" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const drop = '<svg class="dr" viewBox="0 0 40 48" aria-hidden="true"><path d="M20 1C30 17 38 25 38 34A18 14 0 0 1 2 34C2 25 10 17 20 1z" fill="#f6b913"/><path d="M12 33l6 6 11-13" fill="none" stroke="#0a3536" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const phone = (name, sub, body, foot) => `<div class="ph"><div class="ph-s"><div class="ph-h"><span class="ph-a">${drop}</span><span><b>${name}</b><small>${sub}</small></span></div><div class="ph-b">${body}</div>${foot || ''}</div></div>`;
  const msg = (html, o) => { o = o || {}; return `<div class="m ${o.me ? 'me' : ''} ${o.cls || ''}" style="${o.style || ''}">${html}<time>${o.time || '6:42'}</time></div>`; };
  const bdi = (s) => `<bdi dir="ltr">${s}</bdi>`;
  root.UI = { thumb, tick, drop, phone, msg, bdi };
})(window);
