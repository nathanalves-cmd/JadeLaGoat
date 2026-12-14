
/* =================== LA GALAXIE : fond animé, étoiles filantes, hyperespace, sons et stickers =================== */
/* Le fond est fait de couches pré-calculées une fois : le ciel et ses nébuleuses (une image fixe), deux galaxies
   (des images que le navigateur fait tourner tout seul, en CSS, sans JavaScript à chaque image), et un canvas
   transparent pour les étoiles qui scintillent, les étoiles filantes et l’hyperespace. 30 i/s au calme, 60 pendant
   un effet, rien quand l’onglet est caché, une image fixe si « réduire les animations » est activé. */
let gxRoot = null, gxBgC = null, gxG1 = null, gxG2 = null, gxFl = null, gxCv = null, gxCtx = null;
let gxW = 0, gxH = 0, gxVH = 0, gxDpr = 1, gxRaf = 0, gxPrev = 0, gxLastT = 0, gxSpr = [], gxCols = [], gxPal = null, gxGalCss = 0;
let gxStars = [], gxShooters = [], gxWarpV = 0, gxNextShoot = 0, gxLastShoot = 0, gxTf = ['', '', ''];
let gxStillMode = false, gxPX = 0, gxPY = 0, gxTX = 0, gxTY = 0, gxRT = 0;

function gxPalette(){
  return curTheme() === 'dark' ? {
    dark:true, bg:['#0A1030', '#040818', '#010206'], comp:'lighter', sharp:1, bloom:1,
    neb:[[34, 84, 220, .15], [24, 150, 196, .085], [196, 56, 150, .07], [36, 110, 255, .1], [255, 140, 90, .03], [80, 76, 220, .06]],
    halo:['rgba(110,140,255,.15)', 'rgba(50,70,190,.05)'],
    arm:[[255, 236, 206], [255, 150, 206], [150, 172, 255], [104, 132, 255]],
    core:['rgba(255,248,232,.92)', 'rgba(255,210,160,.6)', 'rgba(255,130,190,.2)', 'rgba(110,120,255,0)'],
    knot:'255,110,180', dust:'rgba(4,4,14,.14)', stars:['#FFFFFF', '#CFE0FF', '#FFE7C9', '#E2D4FF'], shoot:'255,255,255', ring:'190,170,255'
  } : {
    dark:false, bg:['#FFFFFF', '#F2F4FD', '#E2E7F8'], comp:'source-over', sharp:.4, bloom:.8,
    neb:[[120, 150, 255, .15], [255, 150, 200, .11], [100, 170, 255, .13], [110, 214, 226, .1], [255, 190, 130, .07], [170, 150, 255, .09]],
    halo:['rgba(162,131,255,.14)', 'rgba(162,131,255,.05)'],
    arm:[[230, 150, 110], [206, 96, 176], [110, 120, 230], [120, 80, 236]],
    core:['rgba(255,255,255,1)', 'rgba(255,230,206,.8)', 'rgba(230,170,255,.3)', 'rgba(162,131,255,0)'],
    knot:'214,80,170', dust:null, stars:['#7C4DFF', '#5A28DA', '#A283FF', '#3D1494'], shoot:'107,59,234', ring:'107,59,234'
  };
}

/* ---------- les couches pré-calculées ---------- */
function gxMakeGalaxy(size, P, seed, arms, n, twist){
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  const rnd = seeded(seed), R = size / 2, u = size / 900;
  const gauss = () => { let a = 0, b = 0; while (!a) a = rnd(); while (!b) b = rnd(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(6.2832 * b); };
  const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const colAt = k => k < .25 ? mix(P.arm[0], P.arm[1], k / .25) : k < .6 ? mix(P.arm[1], P.arm[2], (k - .25) / .35) : mix(P.arm[2], P.arm[3], (k - .6) / .4);
  const armAt = (arm, k) => arm * 6.2832 / arms + Math.log(1 + k * 9) * twist;
  /* les points : bras spiraux denses + un disque diffus */
  const pts = [];
  for (let i = 0; i < n; i++){
    const disk = rnd() < .3, k = disk ? Math.pow(rnd(), .8) * .95 : .03 + Math.pow(rnd(), .9) * .92;
    const th = disk ? rnd() * 6.2832 : armAt(i % arms, k) + gauss() * (.17 + .2 * (1 - k));
    const r = k * R * (1 + gauss() * .045);
    pts.push([R + Math.cos(th) * r, R + Math.sin(th) * r, k, disk]);
  }
  /* 1. le halo */
  let gr = g.createRadialGradient(R, R, 0, R, R, R);
  gr.addColorStop(0, P.halo[0]); gr.addColorStop(.45, P.halo[1]); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, size, size);
  /* 2. la lueur des bras : les points dessinés en petit, puis agrandis (flou doux) */
  [[8, .9], [4, .55]].forEach(([q, al]) => {
    const sc = document.createElement('canvas'), w = Math.max(32, Math.round(size / q)); sc.width = sc.height = w; const sg = sc.getContext('2d');
    sg.globalCompositeOperation = 'lighter';
    pts.forEach(([x, y, k, disk]) => { if (disk && rnd() < .7) return; const c3 = colAt(k); sg.fillStyle = `rgba(${c3[0] | 0},${c3[1] | 0},${c3[2] | 0},${(.09 * (1 - k * .55)).toFixed(3)})`; sg.fillRect(x / q, y / q, 1, 1); });
    g.globalCompositeOperation = P.comp; g.globalAlpha = al * P.bloom; g.imageSmoothingEnabled = true; g.drawImage(sc, 0, 0, size, size); g.globalAlpha = 1;
  });
  /* 3. les bandes de poussière, juste à l’intérieur des bras */
  if (P.dust){
    g.globalCompositeOperation = 'source-over'; g.fillStyle = P.dust;
    for (let arm = 0; arm < arms; arm++) for (let j = 0; j < 150; j++){
      const k = .12 + j / 150 * .62, th = armAt(arm, k) - .19 + gauss() * .03, r = k * R * (1 + gauss() * .02);
      g.globalAlpha = Math.sin(Math.PI * (k - .12) / .62) * .9; g.beginPath(); g.arc(R + Math.cos(th) * r, R + Math.sin(th) * r, (2.5 + 6 * k) * u * (.6 + rnd() * .6), 0, 6.2832); g.fill();
    }
    g.globalAlpha = 1;
  }
  /* 4. les étoiles nettes */
  g.globalCompositeOperation = P.comp;
  pts.forEach(([x, y, k, disk]) => {
    const c3 = colAt(k), a = P.sharp * .85 * (1 - k * .45) * (.35 + rnd() * .65) * (disk ? .5 : 1);
    const s = (rnd() < .04 ? 2.6 : rnd() < .3 ? 1.6 : 1.05) * u;
    g.fillStyle = `rgba(${c3[0] | 0},${c3[1] | 0},${c3[2] | 0},${a.toFixed(3)})`; g.fillRect(x, y, s, s);
  });
  /* 5. quelques nœuds roses (pouponnières d’étoiles) */
  for (let i = 0; i < 22; i++){
    const k = .22 + rnd() * .6, th = armAt(i % arms, k) + gauss() * .05, r = k * R;
    const x = R + Math.cos(th) * r, y = R + Math.sin(th) * r, rr = (3 + rnd() * 6) * u;
    gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, `rgba(${P.knot},${P.dark ? .55 : .22})`); gr.addColorStop(1, `rgba(${P.knot},0)`);
    g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  /* 6. le bulbe */
  gr = g.createRadialGradient(R, R, 0, R, R, R * .24);
  [0, .2, .55, 1].forEach((o, i) => gr.addColorStop(o, P.core[i]));
  g.fillStyle = gr; g.beginPath(); g.arc(R, R, R * .24, 0, 6.2832); g.fill();
  return c;
}
function gxNebula(g, w, h, P, seed){
  const rnd = seeded(seed), M = Math.max(w, Math.min(h, w * 1.4));
  g.globalCompositeOperation = P.dark ? 'lighter' : 'source-over';
  for (let i = 0; i < 16; i++){
    const col = P.neb[i % P.neb.length], t = rnd();
    const x = w * (1.08 - t * 1.16) + (rnd() - .5) * w * .3, y = h * (t * .9 + .02) + (rnd() - .5) * h * .22;
    const r = (.14 + rnd() * .3) * M, x0 = Math.max(0, x - r), y0 = Math.max(0, y - r);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${col[3]})`); gr.addColorStop(.45, `rgba(${col[0]},${col[1]},${col[2]},${(col[3] * .42).toFixed(3)})`); gr.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`);
    g.fillStyle = gr; g.fillRect(x0, y0, Math.min(w, x + r) - x0, Math.min(h, y + r) - y0);
  }
  g.globalCompositeOperation = 'source-over';
}
function gxMakeSprites(P){
  return P.stars.map(col => {
    const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d');
    const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, col); gr.addColorStop(.18, col); gr.addColorStop(.45, P.dark ? 'rgba(200,180,255,.22)' : 'rgba(107,59,234,.14)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 32, 32);
    g.globalAlpha = P.dark ? .55 : .35; g.fillStyle = col; g.fillRect(15.4, 3, 1.2, 26); g.fillRect(3, 15.4, 26, 1.2);
    return c;
  });
}
function gxMakeStars(){
  const area = gxW * gxH; gxStars = [];
  const L = [{n:Math.min(440, area / 3000), s:[.6, 1.2], a:[.25, .7], f:.012}, {n:Math.min(170, area / 8500), s:[1.1, 1.8], a:[.4, .9], f:.035}, {n:Math.min(42, area / 26000), s:[2.2, 3.6], a:[.6, 1], f:.07, spr:true}];
  L.forEach(l => { for (let i = 0; i < l.n; i++) gxStars.push({x:Math.random() * gxW, y:Math.random() * gxVH, s:l.s[0] + Math.random() * (l.s[1] - l.s[0]), a:l.a[0] + Math.random() * (l.a[1] - l.a[0]), f:l.f, tw:.5 + Math.random() * 1.8, ph:Math.random() * 6.2832, c:Math.floor(Math.random() * 4), spr:!!l.spr}); });
  gxStars.sort((p, q) => (p.spr - q.spr) || (p.c - q.c));
}
const gxMob = () => gxW < 700;
const gxCenter = () => [gxW * (gxMob() ? .7 : .74), gxH * (gxMob() ? .14 : .3)];
function gxRenderBg(){
  const P = gxPal, W = gxW + 120, Hh = gxVH + 80, q = 1, g = gxBgC.getContext('2d');
  gxBgC.width = Math.round(W * q); gxBgC.height = Math.round(Hh * q); gxBgC.style.width = W + 'px'; gxBgC.style.height = Hh + 'px';
  g.setTransform(q, 0, 0, q, 0, 0);
  const [cx, cy] = gxCenter(), gr = g.createRadialGradient(cx + 60, cy + 40, 0, cx + 60, cy + 40, Math.hypot(gxW, gxH) * .95);
  gr.addColorStop(0, P.bg[0]); gr.addColorStop(.5, P.bg[1]); gr.addColorStop(1, P.bg[2]);
  g.fillStyle = gr; g.fillRect(0, 0, W, Hh);
  gxNebula(g, W, Hh, P, 3);
}
function gxRenderGal(){
  const q = Math.min(1.5, gxDpr);
  gxGalCss = Math.round(clamp(Math.max(gxW, gxH) * .95, 560, 1150));
  const put = (wrap, src, css, delay) => {
    let cv = wrap.querySelector('.gx-gimg');
    if (!cv){ cv = document.createElement('canvas'); cv.className = 'gx-gimg'; cv.style.animationDelay = delay; wrap.prepend(cv); }
    cv.width = cv.height = src.width; cv.style.width = cv.style.height = css + 'px'; cv.getContext('2d').drawImage(src, 0, 0);
  };
  put(gxG1, gxMakeGalaxy(Math.round(gxGalCss * q), gxPal, 7, 2, gxMob() ? 8000 : 12500, 3.1), gxGalCss, '-75s');
  put(gxG2, gxMakeGalaxy(Math.round(240 * q), gxPal, 21, 2, 1800, 3.4), 240, '-40s');
  if (gxFl.parentNode !== gxG1) gxG1.append(gxFl);
}
function gxLayers(){
  gxPal = gxPalette(); gxCols = gxPal.stars; gxSpr = gxMakeSprites(gxPal);
  gxRoot.dataset.dark = gxPal.dark ? '1' : '0';
  gxRenderBg(); gxRenderGal();
}
function gxSize(force){
  if (!gxCv) return;
  const W = gxRoot.clientWidth || innerWidth, H = gxRoot.clientHeight || innerHeight;
  if (!force && W === gxW && Math.abs(H - gxH) < 2) return;
  const onlyH = !force && W === gxW && Math.abs(H - gxH) < 180;
  gxW = W; gxH = H; gxDpr = Math.min(1.5, devicePixelRatio || 1);
  gxCv.width = Math.round(W * gxDpr); gxCv.height = Math.round(H * gxDpr);
  if (!onlyH){ gxVH = H * 1.6; gxMakeStars(); gxLayers(); }
  gxDraw(performance.now(), true);
}
const gxSet = (i, el, v) => { if (gxTf[i] !== v){ gxTf[i] = v; el.style.transform = v; } };

/* ---------- une image : les étoiles, et la position des couches ---------- */
function gxDraw(now, force){
  const c = gxCtx, P = gxPal; if (!c || !P) return;
  const t = now / 1000, dt = gxLastT ? Math.min(.05, (now - gxLastT) / 1000) : .016; gxLastT = now;
  if (gxWarpV > 0) gxWarpV = Math.max(0, gxWarpV - dt * 1.9);
  gxPX += (gxTX - gxPX) * .05; gxPY += (gxTY - gxPY) * .05;
  const sy = gxStillMode ? 0 : (window.scrollY || 0), W = gxW, H = gxH, w = gxWarpV, still = gxStillMode;
  /* les couches fixes glissent un peu (parallaxe) : ce sont de simples transformations CSS */
  const nx = still ? 0 : Math.sin(t * .021) * 22 - gxPX * 12, ny = still ? 0 : -Math.min(sy * .025, gxVH - H) + Math.cos(t * .017) * 10 - gxPY * 8;
  gxSet(0, gxBgC, `translate3d(${nx.toFixed(1)}px,${ny.toFixed(1)}px,0) scale(${(1 + w * .04).toFixed(3)})`);
  const [cx0, cy0] = gxCenter(), k = 1 + w * .12;
  gxSet(1, gxG1, `translate3d(${(cx0 - gxPX * 26).toFixed(1)}px,${(cy0 - Math.min(sy * .05, H * .22) - gxPY * 18).toFixed(1)}px,0) scale(${k.toFixed(3)},${(k * .56).toFixed(3)})`);
  gxSet(2, gxG2, `translate3d(${(W * (gxMob() ? .16 : .12) - gxPX * 10).toFixed(1)}px,${(H * .8 - Math.min(sy * .03, H * .1)).toFixed(1)}px,0) scale(1,.46)`);
  /* les étoiles (3 profondeurs, scintillement, traînées en hyperespace) */
  c.setTransform(gxDpr, 0, 0, gxDpr, 0, 0); c.clearRect(0, 0, W, H);
  c.globalCompositeOperation = P.dark ? 'lighter' : 'source-over';
  const vx = W / 2, vy = H * .45; let cur = -1;
  for (let i = 0; i < gxStars.length; i++){
    const s = gxStars[i];
    let y = (s.y - sy * s.f * 6) % gxVH; if (y < 0) y += gxVH; if (y > H + 6) continue;
    const x = s.x - gxPX * s.f * 160; y -= gxPY * s.f * 110;
    const a = still ? s.a * .8 : s.a * (.58 + .42 * Math.sin(t * s.tw + s.ph));
    if (w > .02){
      const dx = x - vx, dy = y - vy, L = w * .5;
      c.globalAlpha = Math.min(1, a + w * .25); c.strokeStyle = gxCols[s.c]; c.lineWidth = Math.max(.8, s.s * .8);
      c.beginPath(); c.moveTo(x + dx * L * .15, y + dy * L * .15); c.lineTo(x + dx * L, y + dy * L); c.stroke(); continue;
    }
    c.globalAlpha = a;
    if (s.spr){ const z = s.s * 4.2; c.drawImage(gxSpr[s.c], x - z, y - z, z * 2, z * 2); }
    else { if (cur !== s.c){ c.fillStyle = gxCols[s.c]; cur = s.c; } c.fillRect(x, y, s.s, s.s); }
  }
  /* étoiles filantes */
  if (!still && now > gxNextShoot){ gxNextShoot = now + 6500 + Math.random() * 9000; gxSpawn(); }
  for (let i = gxShooters.length - 1; i >= 0; i--){
    const p = gxShooters[i]; p.life -= dt * p.decay; p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.life <= 0 || p.x < -300 || p.x > W + 300 || p.y > H + 300){ gxShooters.splice(i, 1); continue; }
    const sp = Math.hypot(p.vx, p.vy), ux = p.vx / sp, uy = p.vy / sp, L = p.len * Math.min(1, p.life * 1.6);
    const gr = c.createLinearGradient(p.x, p.y, p.x - ux * L, p.y - uy * L);
    gr.addColorStop(0, `rgba(${P.shoot},${(.95 * Math.min(1, p.life * 2)).toFixed(3)})`); gr.addColorStop(1, `rgba(${P.shoot},0)`);
    c.globalAlpha = 1; c.strokeStyle = gr; c.lineWidth = p.wd; c.lineCap = 'round';
    c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - ux * L, p.y - uy * L); c.stroke();
    c.globalAlpha = Math.min(1, p.life * 2); c.drawImage(gxSpr[0], p.x - 9, p.y - 9, 18, 18);
  }
  c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
}
function gxSpawn(o = {}){
  const left = o.left != null ? o.left : Math.random() < .5, ang = .22 + Math.random() * .38, sp = 760 + Math.random() * 520;
  gxShooters.push({x:o.x != null ? o.x : (left ? -30 + Math.random() * gxW * .55 : gxW * .45 + Math.random() * gxW * .55 + 30), y:o.y != null ? o.y : Math.random() * gxH * .42,
    vx:(left ? 1 : -1) * Math.cos(ang) * sp, vy:Math.sin(ang) * sp, life:1, decay:.9 + Math.random() * .5, len:110 + Math.random() * 130, wd:1.4 + Math.random() * 1.2});
}

/* ---------- boucle ---------- */
function gxLoop(now){
  gxRaf = 0; if (!gxCv || document.hidden || gxStillMode) return;
  const busy = gxWarpV > 0 || gxShooters.length;
  if (now - gxPrev >= (busy ? 0 : 32)){ gxPrev = now; gxDraw(now); }
  gxRaf = requestAnimationFrame(gxLoop);
}
function gxWake(){ if (gxCv && !gxRaf && !document.hidden && !gxStillMode) gxRaf = requestAnimationFrame(gxLoop); }
function gxSetStill(v){
  gxStillMode = !!v || reduced(); if (!gxRoot) return;
  gxRoot.classList.toggle('still', gxStillMode);
  if (gxStillMode){ if (gxRaf){ cancelAnimationFrame(gxRaf); gxRaf = 0; } gxWarpV = 0; gxShooters = []; gxDraw(performance.now(), true); }
  else gxWake();
}

/* ---------- ce que le reste du site appelle ---------- */
function gxShoot(n = 1){
  if (!gxCv || gxStillMode) return; const now = performance.now(); if (now - gxLastShoot < 260) return; gxLastShoot = now;
  for (let i = 0; i < n; i++) gxSpawn(); gxWake();
}
function gxWarp(v = .8){ if (!gxCv || gxStillMode) return; gxWarpV = Math.max(gxWarpV, v); gxWake(); }
function gxFlare(){
  if (!gxCv || gxStillMode) return;
  gxFl.classList.remove('go'); void gxFl.offsetWidth; gxFl.classList.add('go');
  gxSpawn({left:true}); gxSpawn({left:false}); gxWake();
}
function gxTheme(){ if (!gxCv || !gxPal || gxPal.dark === (curTheme() === 'dark')) return; gxLayers(); gxDraw(performance.now(), true); }
function gxInit(){
  if (gxRoot) return;
  try {
    const root = document.createElement('div'); root.className = 'gx-root'; root.setAttribute('aria-hidden', 'true');
    root.innerHTML = '<canvas class="gx-bg"></canvas><div class="gx-gw gx-g2"></div><div class="gx-gw gx-g1"></div><canvas class="gx-cv"></canvas>';
    document.body.insertBefore(root, document.body.firstChild);
    const cv = $('.gx-cv', root), ctx = cv.getContext('2d'); if (!ctx){ root.remove(); return; }
    gxRoot = root; gxBgC = $('.gx-bg', root); gxG1 = $('.gx-g1', root); gxG2 = $('.gx-g2', root); gxCv = cv; gxCtx = ctx;
    gxFl = document.createElement('div'); gxFl.className = 'gx-flare'; gxFl.innerHTML = '<i></i><b></b>';
  } catch(e){ return; }
  document.documentElement.classList.add('gx');
  gxStillMode = !!S.gxStill || reduced(); gxRoot.classList.toggle('still', gxStillMode);
  gxWarpV = gxStillMode ? 0 : 1.05; gxNextShoot = performance.now() + 3200;
  gxSize(true);
  requestAnimationFrame(() => gxRoot.classList.add('on'));
  addEventListener('resize', () => { clearTimeout(gxRT); gxRT = setTimeout(() => gxSize(false), 140); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden){ gxLastT = 0; gxWake(); } });
  try { if (matchMedia('(pointer: fine)').matches) addEventListener('mousemove', e => { gxTX = e.clientX / gxW - .5; gxTY = e.clientY / gxH - .5; }, {passive:true}); } catch(e){}
  try { matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => gxSetStill(S.gxStill)); } catch(e){}
  gxWake();
}
JLG.gx = {shoot:gxShoot, warp:gxWarp, flare:gxFlare, bench(n = 30){ if (!gxCtx) return -1; const t = performance.now(); for (let i = 0; i < n; i++){ gxDraw(t + i * 16); gxCtx.getImageData(0, 0, 1, 1); } return (performance.now() - t) / n; }};
const gxKey = r => String(r || 'home').split('-').slice(0, 2).join('-');

/* ---------- nouveaux sons (WebAudio, synthétisés : aucun fichier) ---------- */
Object.assign(SFX, {
  ok(k = 0){ const f = 659.25 * Math.pow(1.0595, Math.min(10, k) * 2); tone(f, 0, .16, 'triangle', .045); tone(f * 1.5, .065, .3, 'sine', .04); },
  ko(){ tone(220, 0, .2, 'triangle', .05, .8); tone(155.56, .09, .3, 'sine', .045, .88); },
  soft(){ tone(392, 0, .16, 'sine', .03, .85); },
  flip(){ noise(0, .13, .028, 2400); tone(880, 0, .06, 'sine', .012, 1.4); },
  star(){ [1567.98, 2093, 2637].forEach((f, i) => tone(f, i * .05, .32, 'sine', .016)); },
  win(){ [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * .085, .5, 'triangle', .05)); tone(2093, .34, .5, 'sine', .015); },
  perfect(){ [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98, 2093].forEach((f, i) => tone(f, i * .07, .65, 'sine', .045)); noise(.4, .55, .028, 5200); },
  pop(){ tone(740, 0, .09, 'sine', .04, 1.7); },
  tick(){ tone(1400, 0, .035, 'square', .01); },
  gong(){ tone(98, 0, 1.2, 'sine', .09, .97); tone(196, 0, .9, 'triangle', .03); }
});

/* ---------- le bouton « son » de la barre du haut ---------- */
function sndSync(){ const b = $('#soundBtn'); if (!b) return; b.innerHTML = icon(S.sound ? 'volume' : 'mute'); b.setAttribute('aria-pressed', String(!!S.sound)); const l = S.sound ? 'Couper le son' : 'Activer le son'; b.setAttribute('aria-label', l); b.title = l; }
function sndInit(){
  const b = $('#soundBtn'); if (!b) return; sndSync();
  b.addEventListener('click', () => { S.sound = !S.sound; save(); sndSync(); if (S.sound) sfx('pop'); toast(S.sound ? 'Son activé' : 'Son coupé'); });
}

/* ---------- stickers animés (comme des gifs, mais en SVG : nets et légers) ---------- */
let stkN = 0;
function stickerSVG(name){
  const u = 's' + (++stkN), star = (x, y, r, d) => `<circle class="stk-tw" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`;
  const sky = `<circle cx="60" cy="60" r="57" fill="#fff"/><circle cx="60" cy="60" r="53" fill="url(#b${u})"/>`;
  const defs = `<radialGradient id="b${u}" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#3A2A7A"/><stop offset=".6" stop-color="#160F38"/><stop offset="1" stop-color="#07061A"/></radialGradient><clipPath id="c${u}"><circle cx="60" cy="60" r="53"/></clipPath>`;
  const stars = star(24, 30, 1.6, 0) + star(97, 38, 1.3, .6) + star(88, 94, 1.5, 1.1) + star(28, 86, 1.2, .3) + star(70, 16, 1.1, .9) + star(14, 60, 1, 1.4);
  const art = {
    rocket:`<defs>${defs}<linearGradient id="f${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6C8"/><stop offset=".45" stop-color="#FFB347"/><stop offset="1" stop-color="#FF5A8A" stop-opacity="0"/></linearGradient><linearGradient id="d${u}" x1="0" x2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D8CCF6"/></linearGradient></defs>${sky}
      <g clip-path="url(#c${u})">${stars}<g class="stk-lines" stroke="#A283FF" stroke-linecap="round" stroke-width="2.2" opacity=".75"><path d="M30 6v16M86 0v20M38 66v14M92 58v16M20 40v10M100 82v12"/></g>
      <g class="stk-rocket"><path class="stk-flame" d="M51 80 Q60 113 69 80 Z" fill="url(#f${u})"/><path d="M60 16 C75 29 77 53 72 80 H48 C43 53 45 29 60 16 Z" fill="url(#d${u})" stroke="#2A2140" stroke-width="2.2"/><circle cx="60" cy="45" r="8.5" fill="#6FA8FF" stroke="#2A2140" stroke-width="2.2"/><circle cx="57" cy="42" r="2.6" fill="#fff" opacity=".85"/><path d="M48 62 L35 82 H48 Z M72 62 L85 82 H72 Z" fill="#7C4DFF" stroke="#2A2140" stroke-width="2.2" stroke-linejoin="round"/><path d="M55 80 h10 v6 h-10 z" fill="#A283FF" stroke="#2A2140" stroke-width="1.6"/></g></g>`,
    planet:`<defs>${defs}<linearGradient id="p${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C9B6FF"/><stop offset=".55" stop-color="#8A5CFF"/><stop offset="1" stop-color="#FF6FAE"/></linearGradient></defs>${sky}
      <g clip-path="url(#c${u})">${stars}<path d="M17.3 70.6 A44 12 -14 0 1 102.7 49.4" fill="none" stroke="#FFD27A" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <g class="stk-wob"><circle cx="60" cy="60" r="25" fill="url(#p${u})" stroke="#2A2140" stroke-width="2.2"/><path d="M38 54 q22 -8 44 0 M37 64 q23 7 46 -1" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/><circle cx="51" cy="50" r="5" fill="#fff" opacity=".35"/></g>
      <path d="M17.3 70.6 A44 12 -14 0 0 102.7 49.4" fill="none" stroke="#FFE18F" stroke-width="5" stroke-linecap="round"/>
      <g class="stk-orbit"><circle cx="60" cy="13" r="5" fill="#FFF4C2" stroke="#2A2140" stroke-width="1.6"/></g>
      <path class="stk-spark" d="M95 20 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4z" fill="#FFF4C2"/><path class="stk-spark d2" d="M24 96 l1.8 4.4 4.4 1.8 -4.4 1.8 -1.8 4.4 -1.8 -4.4 -4.4 -1.8 4.4 -1.8z" fill="#fff"/></g>`,
    comet:`<defs>${defs}<linearGradient id="t${u}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".3" stop-color="#9FD3FF"/><stop offset="1" stop-color="#A283FF" stop-opacity="0"/></linearGradient><radialGradient id="h${u}"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#CFE6FF"/><stop offset="1" stop-color="#7FB8FF" stop-opacity="0"/></radialGradient></defs>${sky}
      <g clip-path="url(#c${u})">${stars}<g class="stk-comet"><path d="M14 106 L76 44" stroke="url(#t${u})" stroke-width="11" stroke-linecap="round"/><path d="M24 104 L74 54" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/><circle cx="79" cy="41" r="12" fill="url(#h${u})"/><circle cx="79" cy="41" r="5" fill="#fff"/></g></g>`,
    astro:`<defs>${defs}<linearGradient id="v${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7C4DFF"/><stop offset="1" stop-color="#1B1240"/></linearGradient></defs>${sky}
      <g clip-path="url(#c${u})">${stars}<g class="stk-astro"><rect x="35" y="60" width="11" height="25" rx="5.5" fill="#E9E2F7" stroke="#2A2140" stroke-width="2"/><g class="stk-wave"><rect x="74" y="58" width="11" height="25" rx="5.5" fill="#F4F0FB" stroke="#2A2140" stroke-width="2"/></g><rect x="42" y="58" width="36" height="34" rx="12" fill="#F4F0FB" stroke="#2A2140" stroke-width="2"/><rect x="45" y="88" width="11" height="15" rx="5" fill="#F4F0FB" stroke="#2A2140" stroke-width="2"/><rect x="64" y="88" width="11" height="15" rx="5" fill="#F4F0FB" stroke="#2A2140" stroke-width="2"/><rect x="53" y="70" width="14" height="9" rx="3" fill="#A283FF"/><circle cx="57" cy="74.5" r="1.4" fill="#FFE18F"/><circle cx="63" cy="74.5" r="1.4" fill="#62D6A6"/><circle cx="60" cy="40" r="20" fill="#F4F0FB" stroke="#2A2140" stroke-width="2"/><rect x="45" y="30" width="30" height="21" rx="10.5" fill="url(#v${u})" stroke="#2A2140" stroke-width="2"/><path d="M50 35 q5 -4 11 -3" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="2.2" stroke-linecap="round"/></g></g>`
  };
  return `<svg class="stk-svg stk-${name}" viewBox="0 0 120 120" aria-hidden="true">${art[name] || art.planet}</svg>`;
}
const stickerHTML = (name, caption) => `<div class="stk" role="img" aria-label="${esc(caption)}">${stickerSVG(name)}<b>${esc(caption)}</b></div>`;
function stickerFor(p){ return p >= 1 ? stickerHTML('planet', 'Score parfait !') : p >= .8 ? stickerHTML('rocket', 'Décollage !') : ''; }
function celebrate(p){ $$('.stk-pop').forEach(x => x.remove()); if (p >= 1){ sfx('perfect'); gxFlare(); } else if (p >= .8){ sfx('win'); gxShoot(2); } }
function stickerPop(name, caption){
  if (reduced()) { toast(caption); return; }
  $$('.stk-pop').forEach(x => x.remove());
  const el = document.createElement('div'); el.className = 'stk-pop'; el.setAttribute('role', 'status'); el.innerHTML = stickerHTML(name, caption);
  document.body.appendChild(el); setTimeout(() => el.classList.add('out'), 2100); setTimeout(() => el.remove(), 2600);
}
