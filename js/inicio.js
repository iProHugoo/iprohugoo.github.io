// Início: a logo sai do ninho, pula de ano em ano e deixa pegadas. A rolagem diz até onde; o pulo é dela.
(() => {
  const raiz = $("#inicio"), ninho = $(".ninho"), logo = $(".saltador"), caminho = $(".caminho"), trilha = $(".trilha"), etapas = $$(".etapa"), marcos = $$(".marco");

  /* ---- as quatro demonstrações do caminho ---- */
  const ate = (l, n, classe) => l.forEach((x, i) => x.classList.toggle(classe, i < n));
  Object.assign(CICLOS, {
    ola: { t: [1500, 1500, 1500, 3200], faz: (c, p) => ate($$("p", c.el), p + 1, "vez") },
    imp: { t: [700, 760, 760, 760, 760, 2300, 620], faz: (c, p) => { const l = $$(".monte i", c.el); $(".monte", c.el).classList.toggle("leva", p === 6); if (p < 6) ate(l, p, "ja"); c.el.classList.remove("imprime"); if (p > 0 && p < 6) { void c.el.offsetWidth; c.el.classList.add("imprime"); } } },
    auto: { t: [500, 1100, 95, 95, 95, 95, 3600], faz: (c, p) => { c.el.classList.toggle("digitou", p > 0); ate($$("li", c.el), p - 1, "ja"); } },
    ia: { t: [2500, 5200, 500], faz: (c, p) => { if (!p) digita(c, 52); } },
  });
  $$(".d-ia li").forEach((l, i) => (l.style.transitionDelay = `${[0, .05, .09, .13, .16, .19, .21, .23][i]}s`));

  /* ---- oito rainhas: os mesmos passos do código em Java ---- */
  const tab = $(".tabuleiro"), ataques = $(".ataques"), placar = $(".placar b"), legenda = $(".placar span"), sorte = () => Math.floor(Math.random() * 8);
  const rainhas = Array.from({ length: 8 }, (_, c) => { const q = document.createElement("i"); q.style.left = `${c * 12.5}%`; q.innerHTML = '<svg viewBox="0 0 24 24"><path d="M2.500 7.500l4.800 4.200L12 3.500l4.700 8.200 4.800-4.200-2.200 10H4.700z"/><rect x="4.700" y="18.800" width="14.600" height="2.700" rx=".8"/></svg>'; tab.append(q); return q; });
  function seAtacam(e) { // pares que se enxergam, sem ninguém no meio
    const l = []; for (let a = 0; a < 8; a++) for (const d of [0, 1, -1]) for (let b = a + 1; b < 8; b++) if (e[b] === e[a] + d * (b - a)) { l.push([a, b]); break; }
    return l;
  }
  function melhorVizinho(e) { let bom = [...e], v = seAtacam(e).length; for (let c = 0; c < 8; c++) for (let l = 0; l < 8; l++) { if (l === e[c]) continue; const x = [...e]; x[c] = l; const n = seAtacam(x).length; if (n <= v) { v = n; bom = x; } } return bom; }
  function resolve() { // tenta de novo até achar uma partida curta o bastante para assistir
    for (;;) { let e = Array.from({ length: 8 }, sorte); const passos = [e]; if (seAtacam(e).length < 4) continue; while (passos.length < 9 && seAtacam(e).length) { const v = melhorVizinho(e); if (seAtacam(v).length === seAtacam(e).length) v[sorte()] = sorte(); passos.push(v); e = v; } if (!seAtacam(e).length && passos.length > 3) return passos; }
  }
  let partida = 0, jogando = false;
  function mostra(e, fim, n) {
    e.forEach((l, c) => (rainhas[c].style.transform = `translateY(${l * 100}%)`)); const l = seAtacam(e);
    ataques.innerHTML = l.map(([a, b]) => `<line x1="${a + .5}" y1="${e[a] + .5}" x2="${b + .5}" y2="${e[b] + .5}"/>`).join("");
    placar.textContent = l.length; legenda.textContent = fim ? `pares se atacando. Resolvido em ${n} jogadas.` : l.length === 1 ? "par se atacando" : "pares se atacando";
  }
  function joga() {
    const id = ++partida, passos = resolve(); if (!anima) return mostra(passos.at(-1), true, passos.length - 1);
    let i = 0; jogando = true;
    const anda = () => { if (partida !== id) return; if (Tela.parado) return void setTimeout(anda, 250); const fim = i === passos.length - 1; mostra(passos[i], fim, i); i++; if (fim) { jogando = false; return; } setTimeout(anda, i === 1 ? 1100 : 720); }; anda();
  }
  $(".sorteia").addEventListener("click", joga);
  if (anima) { mostra([0, 1, 2, 3, 4, 5, 6, 7], false); new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); joga(); } }, { threshold: .5 }).observe(tab); } else joga();

  /* ---- nomes que pesam quando chegam ---- */
  if (anima) { const pesa = new IntersectionObserver((l) => l.forEach((e) => e.isIntersecting && e.target.classList.add("visto")), { rootMargin: "0px 0px -24% 0px", threshold: 1 }); $$(".tecnicas b").forEach((b) => { b.dataset.t = b.textContent; pesa.observe(b); }); }

  /* ---- o coelho espia por uma toca de cada vez ---- */
  const tocas = $(".tocas"), portas = $$(".toca-porta", tocas); let onde = 0;
  const espia = (n) => { onde = n; portas.forEach((p, i) => p.classList.toggle("tem", i === n)); }; espia(0);
  portas.forEach((p, i) => { p.addEventListener("pointerenter", () => espia(i)); p.addEventListener("focus", () => espia(i)); });
  if (anima) setInterval(() => { if (!Tela.parado && tocas.classList.contains("na-tela") && !tocas.matches(":hover,:focus-within")) espia((onde + 1) % 3); }, 2600);

  const agora = $(".agora"), marcaAgora = () => { agora.textContent = `Hugo Coelho. Agora são ${new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" }).format(new Date())} em Uberlândia.`; };
  marcaAgora(); setInterval(marcaAgora, 15000);

  /* ---- a trilha, e o rastro que segue no fim da página ---- */
  const rastro = $(".rastro");
  let pegadas = [], paradas = [], nin = null, alto = 60, faixas = [], i = -1, voo = null, feito = "";
  const solto = () => (i < 0 ? { x: nin.x + nin.w / 2, y: nin.y + nin.h / 2, s: 1 } : { x: pegadas[i].x, y: pegadas[i].y - alto * .36, s: alto / nin.h });
  function mede() {
    const { W, grande } = Tela, r = raiz.getBoundingClientRect(), em = (el) => { const b = el.getBoundingClientRect(); return { x: b.left - r.left, y: b.top - r.top + raiz.scrollTop, w: b.width, h: b.height }; };
    faixas = [[".abertura", "azul", "luz", "ciano"], [".provas", "gelo", "azul", "ciano-e"], [".tecnicas", "azul", "luz", "ciano"], [".contato", "ciano", "azul", "azul"]].map(([s, f, t, g]) => ({ y: em($(s, raiz)).y, fundo: tom(f), tinta: tom(t), sinal: tom(g) }));
    nin = em(ninho); alto = grande ? 106 : 68; logo.style.width = `${nin.w}px`;
    const c = em(caminho), alvos = marcos.map(em), pts = [grande ? { x: W * .7, y: c.y + 30 } : { x: alvos[0].x, y: c.y + 34 }]; paradas = [];
    alvos.forEach((a, n) => { const b = pts.at(-1), lado = n % 2 ? 1 : -1; if (grande) { if (n) pts.push({ x: W / 2 + lado * W * .055, y: b.y + (a.y - b.y) * .5 }); } else { const m = 3; for (let q = 1; q < m; q++) pts.push({ x: a.x + (q % 2 ? 7 : -7), y: b.y + ((a.y - b.y) * q) / m }); } pts.push({ x: a.x, y: a.y, para: n }); });
    const fio = document.createElementNS("http://www.w3.org/2000/svg", "path"), passo = grande ? 82 : 54; pegadas = [];
    for (let q = 1; q < pts.length; q++) {
      const a = pts[q - 1], b = pts[q], ym = (a.y + b.y) / 2; fio.setAttribute("d", `M${a.x} ${a.y}C${a.x} ${ym} ${b.x} ${ym} ${b.x} ${b.y}`);
      const L = fio.getTotalLength(), n = Math.max(1, Math.round(L / passo));
      for (let k = q === 1 ? 0 : 1; k <= n; k++) { const p = fio.getPointAtLength((L * k) / n), z = fio.getPointAtLength(Math.max(0, (L * k) / n - 3)), w = fio.getPointAtLength(Math.min(L, (L * k) / n + 3)); pegadas.push({ x: p.x, y: p.y, g: (Math.atan2(w.y - z.y, w.x - z.x) * 180) / Math.PI - 90 }); }
      if (b.para != null) paradas[b.para] = pegadas.length - 1;
    }
    trilha.innerHTML = pegadas.map((p, n) => `<g${n <= i ? ' class="on"' : ""}><use href="#pegada" transform="translate(${(p.x - c.x).toFixed(1)} ${(p.y - c.y).toFixed(1)}) rotate(${p.g.toFixed(1)}) scale(${grande ? 1 : .74})"/></g>`).join("");
    rastro.innerHTML = Array.from({ length: Math.ceil(W / passo) }, (_, n) => `<g style="--n:${n}"><use href="#pegada" transform="translate(${n * passo + 22} ${n % 2 ? 35 : 25}) rotate(-90) scale(${grande ? 1 : .74})"/></g>`).join("");
    i = Math.min(i, pegadas.length - 1); voo = null; feito = "";
  }
  const pisa = () => [...trilha.children].forEach((g, n) => g.classList.toggle("on", n <= i));
  function desenha(x, y, s, g, e) { const id = `translate(${(x - nin.w / 2).toFixed(1)}px,${(y - nin.h / 2).toFixed(1)}px) rotate(${g.toFixed(1)}deg) scale(${(s * (2 - e)).toFixed(4)},${(s * e).toFixed(4)})`; if (id !== feito) logo.style.transform = feito = id; }

  if (anima) { raiz.append(logo); logo.classList.add("solto"); }
  const eu = {
    titulo: "Hugo Coelho",
    mede,
    tinta: (x, y) => { const f = eu.faixa(y); return [f.tinta, f.fundo, f.sinal]; },
    faixa(y = 30) { let f = faixas[0]; for (const q of faixas) if (eu.y + y >= q.y) f = q; return f; },
    y: 0,
    quadro(y, t) {
      eu.y = y; const { H, grande } = Tela, f = eu.faixa(Tela.grande ? 40 : 32); eu.cor = f.fundo; eu.chao = y > 6 ? f.fundo : "";
      if (y > nin.y + H * 9) return;
      const linha = y + H * (grande ? .6 : .56); let alvo = -1; if (y > H * .1) { alvo = 0; while (alvo + 1 < pegadas.length && pegadas[alvo + 1].y <= linha) alvo++; }
      etapas.forEach((e, n) => e.classList.toggle("passou", alvo >= paradas[n]));
      if (Tela.parado) { if (i !== alvo) { i = alvo; voo = null; pisa(); } const p = solto(); return desenha(p.x, p.y, p.s, 0, 1); }
      if (!voo && i !== alvo) { const d = alvo - i, longe = Math.abs(d), salto = i < 0 || alvo < 0; const de = solto(), vaiPara = salto ? (alvo < 0 ? -1 : longe > 6 ? alvo : 0) : i + Math.sign(d) * (longe > 14 ? longe - 3 : longe > 5 ? 2 : 1); i = vaiPara; const ate = solto(); voo = { de, ate, t0: t, dur: salto ? 620 : longe > 5 ? 150 : longe > 2 ? 190 : 270, h: salto ? 110 : grande ? 40 : 24, pisa: d < 0 }; if (voo.pisa) pisa(); }
      if (!voo) { const p = solto(); return desenha(p.x, p.y, p.s, 0, 1); }
      const k = prende((t - voo.t0) / voo.dur), { de, ate } = voo, meio = 4 * k * (1 - k);
      desenha(mix(de.x, ate.x, k), mix(de.y, ate.y, k) - meio * voo.h, mix(de.s, ate.s, sai(k)), prende((ate.x - de.x) / 9, -9, 9) * meio, 1 + .07 * meio);
      if (k >= 1) { voo = null; pisa(); }
    },
  };
  pagina("inicio", eu);
})();
