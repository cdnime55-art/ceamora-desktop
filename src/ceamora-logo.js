/* Ceamora : logo vivant.
   <ceamora-logo></ceamora-logo>            le symbole
   <ceamora-logo wordmark></ceamora-logo>   le nom complet, dont le C est le symbole
   <ceamora-waves></ceamora-waves>          le fond de vagues qui bouge (remplit son parent)
   Ceamora.setColor('#ff6a4d')              si ton site connait deja la couleur du film
   Ceamora.fromImage(img)                   sinon, la couleur est lue dans l'image
   La couleur est partagee par toute la page dans la variable CSS --film. */
(() => {
  const C = 'M126 26H219.5Q228 26 223.7 33.3L201.3 71.4Q197 78.7 188.5 78.7H140A49.3 49.3 0 0 0 140 177.3H219.5Q228 177.3 223.7 184.6L201.3 222.7Q197 230 188.5 230H126A102 102 0 0 1 126 26Z';
  const WORD = 'M373.5 229.6Q353.4 229.6 337.7 221Q322.1 212.4 313 197.4Q303.9 182.3 303.9 163Q303.9 143.9 312.7 129Q321.6 114 337 105.2Q352.3 96.3 371.1 96.3Q389.6 96.3 403.8 104.6Q417.9 113 426 127.4Q434.1 141.8 434.1 160.1Q434.1 163.5 433.7 167.1Q433.3 170.6 432.2 175.1L324.8 175.4V149.5L416.1 149.2L402 160.1Q401.5 148.7 397.9 141Q394.4 133.3 387.6 129.2Q380.9 125.1 371.1 125.1Q360.8 125.1 353.1 129.8Q345.4 134.4 341.3 142.7Q337.2 151.1 337.2 162.4Q337.2 174.1 341.6 182.7Q345.9 191.3 354.1 195.9Q362.4 200.5 373.2 200.5Q383 200.5 390.9 197.2Q398.9 193.9 404.7 187.3L425.1 207.7Q415.8 218.5 402.4 224.1Q389.1 229.6 373.5 229.6ZM503.9 229.6Q486.5 229.6 472.4 220.9Q458.4 212.2 450.5 197.1Q442.5 182 442.5 163.2Q442.5 144.2 450.5 129.1Q458.4 114 472.4 105.3Q486.5 96.6 503.9 96.6Q517.7 96.6 528.5 102.1Q539.4 107.7 545.9 117.6Q552.3 127.5 552.9 140V186Q552.3 198.7 545.9 208.5Q539.4 218.3 528.5 224Q517.7 229.6 503.9 229.6ZM510.3 197.6Q524.8 197.6 533.8 188Q542.8 178.3 542.8 163Q542.8 152.9 538.7 145.1Q534.6 137.3 527.3 132.9Q520.1 128.6 510.3 128.6Q500.8 128.6 493.5 132.9Q486.2 137.3 482.1 145.1Q478 152.9 478 163Q478 173.3 482.1 181.1Q486.2 188.9 493.5 193.3Q500.8 197.6 510.3 197.6ZM541 227V192.6L546.5 161.4L541 130.7V99.2H575.4V227ZM601.1 227V99.2H635.7V227ZM684.4 227V151.6Q684.4 140.5 677.4 134.3Q670.4 128 660.1 128Q653.2 128 647.6 130.8Q642.1 133.6 638.9 138.9Q635.7 144.2 635.7 151.6L622.2 145Q622.2 130.2 628.7 119.3Q635.2 108.5 646.3 102.5Q657.4 96.6 671.4 96.6Q684.7 96.6 695.5 102.5Q706.4 108.5 712.7 119.2Q719.1 129.9 719.1 145V227ZM767.7 227V151.6Q767.7 140.5 760.7 134.3Q753.7 128 743.4 128Q736.8 128 731.1 130.8Q725.4 133.6 722.2 138.9Q719.1 144.2 719.1 151.6L699.2 146.8Q700.3 131.5 707.4 120.2Q714.6 109 726.2 102.8Q737.8 96.6 752.1 96.6Q766.4 96.6 777.8 102.5Q789.2 108.5 795.8 119.6Q802.4 130.7 802.4 146V227ZM885.5 229.6Q866.2 229.6 850.7 220.8Q835.2 211.9 826.1 196.7Q817 181.5 817 162.7Q817 143.9 826 129Q835 114 850.6 105.2Q866.2 96.3 885.2 96.3Q904.8 96.3 920.3 105.2Q935.8 114 944.8 129Q953.8 143.9 953.8 162.7Q953.8 181.5 944.8 196.7Q935.8 211.9 920.3 220.8Q904.8 229.6 885.5 229.6ZM885.2 197.4Q895 197.4 902.6 193Q910.1 188.6 914.2 180.8Q918.3 173 918.3 163Q918.3 152.9 914.1 145.2Q909.8 137.6 902.4 133.2Q895 128.8 885.2 128.8Q875.7 128.8 868.3 133.2Q860.9 137.6 856.7 145.2Q852.4 152.9 852.4 163Q852.4 173 856.7 180.8Q860.9 188.6 868.3 193Q875.7 197.4 885.2 197.4ZM971 227V99.2H1005.7V227ZM1005.7 156.4 992.2 147.4Q994.5 123.8 1005.9 110.2Q1017.3 96.6 1038.7 96.6Q1048 96.6 1055.4 99.6Q1062.8 102.6 1068.9 109.5L1047.2 134.4Q1044.3 131.2 1040.2 129.6Q1036.1 128 1030.8 128Q1019.7 128 1012.7 135.1Q1005.7 142.1 1005.7 156.4ZM1134.3 229.6Q1116.8 229.6 1102.8 220.9Q1088.8 212.2 1080.8 197.1Q1072.9 182 1072.9 163.2Q1072.9 144.2 1080.8 129.1Q1088.8 114 1102.8 105.3Q1116.8 96.6 1134.3 96.6Q1148 96.6 1158.9 102.1Q1169.7 107.7 1176.2 117.6Q1182.7 127.5 1183.2 140V186Q1182.7 198.7 1176.2 208.5Q1169.7 218.3 1158.9 224Q1148 229.6 1134.3 229.6ZM1140.6 197.6Q1155.2 197.6 1164.2 188Q1173.2 178.3 1173.2 163Q1173.2 152.9 1169.1 145.1Q1165 137.3 1157.7 132.9Q1150.4 128.6 1140.6 128.6Q1131.1 128.6 1123.8 132.9Q1116.5 137.3 1112.4 145.1Q1108.3 152.9 1108.3 163Q1108.3 173.3 1112.4 181.1Q1116.5 188.9 1123.8 193.3Q1131.1 197.6 1140.6 197.6ZM1171.3 227V192.6L1176.9 161.4L1171.3 130.7V99.2H1205.7V227Z';
  const DOT = 'M1259.2 229.6Q1249.7 229.6 1243.6 223.3Q1237.5 216.9 1237.5 207.7Q1237.5 198.4 1243.6 192.1Q1249.7 185.7 1259.2 185.7Q1268.5 185.7 1274.6 192.1Q1280.6 198.4 1280.6 207.7Q1280.6 216.9 1274.6 223.3Q1268.5 229.6 1259.2 229.6Z';
  const DEFAULT = '#ff6a4d';
  try { CSS.registerProperty({ name: '--film', syntax: '<color>', inherits: true, initialValue: DEFAULT }); } catch {}
  const st = document.createElement('style');
  st.textContent = ':root{transition:--film .9s cubic-bezier(.3,.7,.2,1)}@keyframes ceamora-drift{from{transform:scale(1.04) translate(-1%,-.6%)}to{transform:scale(1.12) translate(1.4%,1%)}}.ceamora-drift{animation:ceamora-drift 16s ease-in-out infinite alternate;will-change:transform}@media(prefers-reduced-motion:reduce){:root{transition:none}.ceamora-drift{animation:none}}';
  document.head.append(st);

  const svg = word => `<svg viewBox="${word ? '20 8 1279 240' : '8 8 280 240'}" part="mark" aria-hidden="true"><defs>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="color-mix(in oklab,var(--film) 62%,#fff)"/><stop offset=".55" stop-color="var(--film)"/><stop offset="1" stop-color="color-mix(in oklab,var(--film) 82%,#000)"/></linearGradient>
<linearGradient id="f" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="color-mix(in oklab,var(--film) 22%,#fff)"/></linearGradient>
<linearGradient id="r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".45" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity=".8"/></linearGradient>
<linearGradient id="s"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>
<clipPath id="k"><path d="${C}"/></clipPath></defs>
<g transform="translate(46 0)"><path d="${C}" fill="url(#g)" fill-opacity=".86"/><g clip-path="url(#k)"><path d="${C}" transform="translate(-38 5)" fill="#000" opacity=".38" filter="url(#b)"/><path class="sweep" d="M-90 0H-30L-110 256H-170Z" fill="url(#s)"/><path class="rim" d="${C}" fill="none" stroke="url(#r)" stroke-width="5"/></g></g>
<path d="${C}" fill="url(#f)"/>${word ? `<path d="${WORD}" fill="#fff"/><path d="${DOT}" fill="var(--film)"/>` : ''}</svg>`;

  customElements.define('ceamora-logo', class extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      this.setAttribute('role', 'img');
      if (!this.hasAttribute('aria-label')) this.setAttribute('aria-label', 'Ceamora');
      this.attachShadow({ mode: 'open' }).innerHTML = `<style>
:host{display:inline-flex;font-size:28px;line-height:1;color:#fff;filter:drop-shadow(0 .04em .16em rgb(0 0 0/.42))}
svg{height:1em;width:auto;display:block;overflow:visible}
.sweep{opacity:0}:host([flash]) .sweep{animation:w .95s cubic-bezier(.3,.6,.2,1)}
@keyframes w{0%{opacity:1;transform:none}100%{opacity:1;transform:translateX(420px)}}
@media(prefers-reduced-motion:reduce){:host([flash]) .sweep{animation:none}}</style>${svg(this.hasAttribute('wordmark'))}`;
    }
  });

  // --- vagues ---------------------------------------------------------------
  // [hauteur, amplitude, vitesse, frequence, phase, opacite]
  const WAVES = [[.50, .11, .55, 1.0, 0, .30], [.66, .10, -.42, 1.25, 2.1, .42], [.83, .085, .68, .9, 4.0, .62]];
  function waves(x, w, h, t, film) {
    x.globalAlpha = 1; x.fillStyle = '#0b0b0f'; x.fillRect(0, 0, w, h); x.fillStyle = film;
    const step = Math.max(1, w / 48), N = Math.min(26, 8 + Math.round(h / 14));
    for (const [y, a, v, f, p, o] of WAVES) {
      x.globalAlpha = 1 - Math.pow(1 - o, 1 / N);
      for (let n = 0; n < N; n++) {            // bord fondu, sans filtre de flou
        const y0 = (y + (n / N - .5) * .13) * h; x.beginPath(); x.moveTo(0, h);
        for (let i = 0; i <= w + step; i += step) { const u = i / w; x.lineTo(i, y0 - a * h * (Math.sin(u * 5.2 * f + t * v + p) + .35 * Math.sin(u * 9 * f - t * v * .7 + p * 2))); }
        x.lineTo(w + step, h); x.fill();
      }
    }
    x.globalAlpha = 1;
  }
  const film = () => getComputedStyle(document.documentElement).getPropertyValue('--film').trim() || DEFAULT;
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const live = new Set();
  customElements.define('ceamora-waves', class extends HTMLElement {
    connectedCallback() {
      if (!this.shadowRoot) this.attachShadow({ mode: 'open' }).innerHTML = '<style>:host{position:absolute;inset:0;overflow:hidden;pointer-events:none}canvas{width:100%;height:100%;display:block}</style><canvas aria-hidden="true"></canvas>';
      this.c = this.shadowRoot.querySelector('canvas'); this.x = this.c.getContext('2d'); this.seen = true;
      this.ro = new ResizeObserver(([e]) => { const { width: w, height: h } = e.contentRect, k = Math.min(1, 480 / Math.max(w, h, 1)) * (w < 300 ? 2 : 1); this.c.width = Math.max(1, w * k); this.c.height = Math.max(1, h * k); this.draw(clock / 1000, film()); });
      this.io = new IntersectionObserver(([e]) => { this.seen = e.isIntersecting; });
      this.ro.observe(this); this.io.observe(this); live.add(this);
    }
    disconnectedCallback() { live.delete(this); this.ro.disconnect(); this.io.disconnect(); }
    draw(t, f) { waves(this.x, this.c.width, this.c.height, t, f); }
  });

  // --- couleur -------------------------------------------------------------
  const hsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, l = (M + m) / 2; let h = 0; if (d) h = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l]; };
  const hex = (h, s, l) => { const a = s * Math.min(l, 1 - l), f = n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };
  const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
  const rgb = c => { cv.width = cv.height = 1; cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); return cx.getImageData(0, 0, 1, 1).data; };
  // garde la teinte du film, mais toujours assez vive et claire pour le logo
  const tune = c => { const [h, s, l] = hsl(...rgb(c)); return s < .1 ? hex(h, s, .72) : hex(h, Math.min(.95, Math.max(.62, s)), Math.min(.66, Math.max(.56, l))); };

  function readImage(img) {
    const w = 64, h = 36; cv.width = w; cv.height = h; cx.drawImage(img, 0, 0, w, h);
    const d = cx.getImageData(0, 0, w, h).data, bins = Array.from({ length: 24 }, () => [0, 0, 0, 0]);
    for (let i = 0; i < d.length; i += 4) { const [H, S, L] = hsl(d[i], d[i + 1], d[i + 2]), k = S * S * (1 - Math.abs(2 * L - 1)) ; if (L < .08 || L > .95) continue; const b = bins[Math.floor(H / 15) % 24]; b[0] += k; for (let j = 0; j < 3; j++) b[j + 1] += d[i + j] * k; }
    const b = bins.reduce((a, x) => x[0] > a[0] ? x : a);
    return b[0] < 6 ? '#b9bdc6' : `rgb(${b.slice(1).map(v => Math.round(v / b[0]))})`;
  }

  // --- favicon qui suit la couleur -----------------------------------------
  const glyph = new Path2D(C);
  function paint(c, color, t) {
    const z = c.width, x = c.getContext('2d'), k = z / 256;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, z, z); x.save();
    x.beginPath(); x.roundRect(0, 0, z, z, z * .23); x.clip(); waves(x, z, z, t, color); x.restore(); x.save();
    x.scale(k, k); x.translate(16, 27); x.scale(.79, .79);
    x.save(); x.translate(50, 0); x.fillStyle = color; x.fill(glyph); x.fillStyle = 'rgb(255 255 255/.22)'; x.fill(glyph); x.restore();
    x.shadowColor = 'rgb(0 0 0/.55)'; x.shadowBlur = z * .07; x.fillStyle = '#fff'; x.fill(glyph); x.restore();
    return c;
  }
  const icon = (color, z = 64, t = 0) => { const c = document.createElement('canvas'); c.width = c.height = z; return paint(c, color, t).toDataURL(); };
  const fav = document.createElement('canvas'); fav.width = fav.height = 32;
  function favicon(t) {
    let l = document.querySelector('link[data-ceamora]');
    if (!l) { document.querySelectorAll('link[rel~=icon]').forEach(e => e.remove()); l = Object.assign(document.createElement('link'), { rel: 'icon', type: 'image/png' }); l.dataset.ceamora = ''; document.head.append(l); }
    l.href = paint(fav, film(), t).toDataURL();
    dispatchEvent(new CustomEvent('ceamora:favicon', { detail: l.href }));
  }

  // une seule horloge : vagues a 30 images/s, favicon a 8 images/s, rien si l'onglet est cache
  let clock = 0, last = 0, lastW = 0, lastF = -1e4;
  function tick(now) {
    requestAnimationFrame(tick);
    const d = Math.min(100, now - last); last = now; if (!calm.matches) clock += d;
    if (now - lastW > 32) { lastW = now; const f = film(); live.forEach(e => e.seen && e.draw(clock / 1000, f)); }
    if (now - lastF > (calm.matches ? 1000 : 125) && Ceamora.animateFavicon) { lastF = now; favicon(clock / 1000 * 1.6); }
  }
  let current;
  function setColor(c) {
    const t = tune(c); if (t === current) return t; current = t;
    document.documentElement.style.setProperty('--film', t);
    document.querySelectorAll('ceamora-logo').forEach(e => { e.removeAttribute('flash'); void e.offsetWidth; e.setAttribute('flash', ''); });
    if (!Ceamora.animateFavicon) favicon(0);
    return t;
  }
  async function fromImage(src) {
    let img = src;
    if (typeof src === 'string' || (src instanceof HTMLImageElement && !src.crossOrigin)) { img = new Image(); img.crossOrigin = 'anonymous'; img.src = typeof src === 'string' ? src : src.currentSrc || src.src; await img.decode(); }
    return setColor(readImage(img));
  }
  const Ceamora = window.Ceamora = { setColor, fromImage, icon, waves, path: C, DEFAULT, animateFavicon: true };
  requestAnimationFrame(tick);
})();
