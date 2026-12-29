// O que todas as páginas usam: contas, peças que se mexem sozinhas e o registro das páginas.
const R = document.documentElement, anima = R.classList.contains("anima"), daRaiz = getComputedStyle(R), tom = (n) => daRaiz.getPropertyValue(`--${n}`).trim();
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const prende = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k;
const parte = (v, a, b) => prende((v - a) / (b - a)), sai = (k) => 1 - (1 - k) ** 3, vai = (k) => (k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
const dois = (n) => String(n).padStart(2, "0"), hhmm = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; return `${dois(Math.floor(m / 60))}:${dois(m % 60)}`; };
const ic = (n) => `<svg class="ic"><use href="#i-${n}"/></svg>`;
const Tela = { W: innerWidth, H: innerHeight, grande: innerWidth >= 900, parado: false };

/* cada página entra aqui: mede() quando o tamanho muda, quadro(y, t, dt) a cada quadro, desliga() quando sai de cena */
const PAGINAS = {};
const pagina = (nome, p) => { PAGINAS[nome] = Object.assign(p, { nome, raiz: document.getElementById(nome), pos: 0, mede() {}, quadro() {}, desliga() {}, tinta: () => [tom("luz"), tom("azul"), tom("ciano")], ...p }); };
/* onde um pedaço começa, contado do alto da página dele: vale também quando ela está entrando pela toca */
const alturaEm = (raiz, el) => el.getBoundingClientRect().top - raiz.getBoundingClientRect().top + raiz.scrollTop;

/* ---- peças que se mexem sozinhas: um número de passo em data-p, o desenho fica no CSS ---- */
const poe = (el, n, v) => { const x = $(`[data-n="${n}"]`, el); if (x) x.textContent = v; };
const milhar = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, "."), reais = (v) => v.toFixed(2).replace(".", ",");
function conta(c, n, de, ate, ms, jeito, curva = sai) {
  const t0 = performance.now(), id = c.vez;
  const anda = (t) => { if (c.vez !== id) return; if (Tela.parado) return void requestAnimationFrame(anda); const k = prende((t - t0) / ms); poe(c.el, n, jeito(mix(de, ate, curva(k)))); if (k < 1) requestAnimationFrame(anda); };
  requestAnimationFrame(anda);
}
function digita(c, ms) {
  const el = $(".digita", c.el), txt = (el.dataset.texto ??= el.textContent), id = c.vez; let i = 0; el.textContent = "";
  const mais = () => { if (c.vez !== id) return; if (!Tela.parado) el.textContent = txt.slice(0, ++i); if (i < txt.length) setTimeout(mais, ms); }; mais();
}
const CICLOS = {}, ciclos = $$("[data-ciclo]").map((el) => ({ el, get d() { return CICLOS[el.dataset.ciclo]; }, p: 0, vez: 0, vivo: false }));
function passo(c, p) {
  c.p = p; c.el.dataset.p = p; c.d.faz?.(c, p);
  const id = c.vez, segue = () => { if (c.vez !== id) return; if (Tela.parado || (c.d.espera && !c.pronto && p === 0)) return void setTimeout(segue, 250); if ((p + 1) % c.d.t.length === 0 && c.d.t.length > 1) c.vez++; passo(c, (p + 1) % c.d.t.length); };
  setTimeout(segue, c.d.t[p]);
}
const liga = (c, v) => { if (!c || c.vivo === v) return; c.vivo = v; c.vez++; if (v) passo(c, 0); };
const doEl = (el) => ciclos.find((c) => c.el === el), desligaTudo = (raiz) => ciclos.forEach((c) => raiz.contains(c.el) && liga(c, false));

/* quem anda sozinho só trabalha enquanto está na tela */
const olho = anima && new IntersectionObserver((l) => l.forEach((e) => { const ve = e.intersectionRatio >= .35 || e.intersectionRect.height > innerHeight * .28; e.target.classList.toggle("na-tela", ve); if (ve) e.target.classList.add("visto"); const c = doEl(e.target); if (c) liga(c, ve); }), { threshold: [0, .1, .2, .3, .35, .5] });
const separa = (p) => { let n = 0; p.innerHTML = p.innerHTML.replace(/<br>/g, " <br> ").split(/\s+/).map((x) => (x === "<br>" || !x ? x : `<span class="palavra" style="--n:${n++}">${x}</span>`)).join(" "); };
