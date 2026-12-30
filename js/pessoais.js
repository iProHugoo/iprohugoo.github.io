// Projetos pessoais. A rolagem é o relógio: cada cena recebe a sua parte do caminho e desenha a hora que chegou.
(() => {
  const raiz = $("#pessoais"), COR = Object.fromEntries(["azul", "luz", "ciano", "casa", "casa-t"].map((n) => [n, tom(n)]));
  const ROTA_CEL = "M-60 600C20 460 60 262 330 262L1080 262C1290 262 1390 236 1530 140";
  $(".dias").innerHTML = [["19", "1.284"], ["20", "1.190"], ["21", "1.052"], ["22", "1.340"], ["23", "1.402"], ["26", "1.218"], ["27", "1.164"], ["28", "1.176"], ["29", "1.290"], ["30", "1.455"]].map(([d, v]) => `<span class="${d === "21" ? "bom" : ""}">${d}<small>${v}</small></span>`).join("");

  /* ---- a agenda da noite, na abertura ---- */
  const PULOS = [.36, .62, .44, .8, .5, .3, .66, .92, .48, .7, .4, .56], ROLOS = $$(".rolo").map((el) => ({ el, agulha: $(".agulha span", el), faixas: [], porMin: 2 }));
  let minuto = 140; // comeca as 02:20
  function montaRolo(r) {
    r.porMin = (Tela.grande ? 120 : 84) / 60; r.larg = r.el.clientWidth;
    const h = $(".faixa", r.el).clientHeight, larg = r.larg, m = (n) => n * r.porMin;
    r.faixas = $$(".faixa", r.el).map((f) => {
      const tipo = f.dataset.faixa; let periodo = 60, corpo = "";
      const cada = (n, fn) => { let s = ""; for (let x = -periodo; x < larg / r.porMin + periodo * 2; x += n) s += fn(x); return s; };
      if (tipo === "tarefas") corpo = cada(10, (x) => `<rect x="${m(x)}" y="${h * .3}" width="${m(10) - 3.5}" height="${h * .4}" rx="4" stroke="none"/>`);
      if (tipo === "voos") { periodo = 25; corpo = cada(25, (x) => `<use href="#i-aviao" x="${m(x) - h * .28}" y="${h * .22}" width="${h * .56}" height="${h * .56}" stroke="none"/>`); }
      if (tipo === "rede") corpo = cada(5, (x) => { const a = PULOS[(((x / 5) % 12) + 12) % 12] * h * .74; return `<rect x="${m(x)}" y="${(h - a) / 2}" width="${Math.max(3, m(5) * .42)}" height="${a}" rx="2" stroke="none"/>`; });
      if (tipo === "copias") { periodo = 600; corpo = [180, 210, 270, 285, 340].flatMap((t) => [t - 600, t, t + 600]).map((t) => { const l = h * .4, x = m(t); return `<rect x="${x}" y="${h * .2}" width="${l}" height="${l}" rx="5" fill="none" stroke-width="3.4"/><rect x="${x + l * .42}" y="${h * .2 + l * .42}" width="${l}" height="${l}" rx="5" stroke="none"/>`; }).join(""); }
      if (tipo === "pulso") { periodo = 15; const c = h / 2, a = h * .3; corpo = `<path fill="none" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" d="${cada(15, (x) => `${x === -15 ? "M" : "L"}${m(x)} ${c}L${m(x + 7)} ${c}L${m(x + 8.4)} ${c - a}L${m(x + 10.4)} ${c + a}L${m(x + 11.8)} ${c}`)}"/>`; }
      $$("div", f).forEach((d) => d.remove());
      f.insertAdjacentHTML("beforeend", `<div class="vem"><svg width="${larg}" height="${h}">${corpo}</svg></div><div class="foi"><svg width="${larg}" height="${h}">${corpo}</svg></div>`);
      return { svgs: $$("div>svg", f), periodo };
    });
  }
  function giraRolo(r, min) {
    const ag = r.larg * (r.el.classList.contains("noturno") ? .5 : Tela.grande ? .7 : .64), v = (((min + 210) % 600) + 600) % 600 - 210;
    for (const { svgs, periodo } of r.faixas) {
      let x;
      if (periodo === 600) x = ag - v * r.porMin; else { x = (ag - min * r.porMin) % (periodo * r.porMin); if (x > 0) x -= periodo * r.porMin; }
      for (const s of svgs) s.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    }
    const h = hhmm(Math.floor(v / 5) * 5); if (r.agulha.textContent !== h) r.agulha.textContent = h; return h;
  }
  const rolos = () => ROLOS.forEach((r, i) => { montaRolo(r); giraRolo(r, i ? 320 : minuto); });

  /* ---- os telefones que se mexem sozinhos ---- */
  Object.assign(CICLOS, {
    casa: { t: [700, 900, 2300, 2100, 2100, 1500] },
    treino: { t: [800, 1700, 1700, 1700, 2900], faz: (c, p) => poe(c.el, "serie", p) },
    notas: { t: [3000, 850, 900, 4300], faz: (c, p) => { if (!p) digita(c, 42); } },
    fin: { t: [1500, 850, 3400, 900], faz: (c, p) => { if (!p) poe(c.el, "livre", "111,80"); if (p === 2) conta(c, "livre", 111.8, 47.8, 1100, reais); } },
    carro: { t: [1900, 500, 2000, 3000], faz: (c, p) => { if (!p) conta(c, "km", 18720, 18764, 2300, milhar, (k) => k); } },
    promo: { t: [900, 2600, 3200, 600], faz: (c, p) => { if (!p) poe(c.el, "preco", "388"); if (p === 1) [[0, 388], [560, 399], [900, 372], [1250, 340], [1600, 362], [1900, 318], [2300, 289]].forEach(([ms, v]) => { const id = c.vez; setTimeout(() => c.vez === id && poe(c.el, "preco", v), ms); }); } },
    viag: { t: [400, 2300, 3300, 900], faz: (c, p) => { const d = $$(".dias span", c.el); if (!p) poe(c.el, "voo", "1.284"); if (p === 1) { const id = c.vez; let i = 0; const passa = () => { d.forEach((x, n) => x.classList.toggle("olha", c.vez === id && n === i && c.p === 1)); if (c.vez === id && c.p === 1 && ++i < 11) setTimeout(passa, 205); }; passa(); } else d.forEach((x) => x.classList.remove("olha")); if (p === 2) conta(c, "voo", 1284, 1052, 900, milhar); } },
    tri: { t: [1300, 900, 3600, 900], faz: (c, p) => { if (!p) poe(c.el, "tri", "50"); if (p === 2) conta(c, "tri", 50, 60, 800, milhar); } },
    bia: { t: [1500, 900, 1300, 1150, 4400], faz: (c, p) => { $(".junta", raiz).dataset.r = p; } },
  });

  /* a folha rasga sempre no mesmo lugar: a borda de baixo de uma tira casa com a de cima da outra */
  {
    const DENTE = [2, 5, 1, 4, 6, 2, 3, 6, 1, 5, 3, 0, 4, 2, 5, 1, 3], x = (i) => `${((i * 100) / (DENTE.length - 1)).toFixed(2)}%`;
    $$(".tr").forEach((t, n) => { const borda = (rasga) => { const cima = DENTE.map((d, i) => `${x(i)} ${rasga && n ? DENTE[(i + n * 5) % 17] : 0}px`), baixo = DENTE.map((d, i) => `${x(i)} calc(100% + ${rasga && n < 2 ? DENTE[(i + (n + 1) * 5) % 17] - 6 : .5}px)`).reverse(); return `polygon(${[...cima, ...baixo].join(",")})`; }; t.style.setProperty("--reto", borda(false)); t.style.setProperty("--rasgado", borda(true)); });
  }

  /* no caderno, o texto senta em cima das linhas */
  function pauta() {
    const n = $(".m-notas"), p = $(".dito p", n), e = getComputedStyle(p), alt = parseFloat(e.lineHeight), y = p.getBoundingClientRect().top - n.getBoundingClientRect().top + alt / 2 + parseFloat(e.fontSize) * .36 + 5;
    n.style.setProperty("--pauta", `${alt}px`); n.style.setProperty("--fase", `${(y % alt).toFixed(1)}px`);
  }

  /* em Trilhas, o coelho deixa pegadas: atravessa a tela no computador, vai e volta atrás do telefone no celular */
  const rastro = $(".tri-rastro"); let pegadas = [];
  function pisa() {
    const L = rastro.clientWidth, A = rastro.clientHeight, g = Tela.grande, n = g ? 13 : 17, lado = g ? Math.max(44, L * .042) : 30;
    const onde = g ? (k) => [L * (1.06 * k - .03), A * (.8 + .1 * Math.sin(k * 8.5))] : (k) => [L * (.5 + .45 * Math.sin(k * 15)), A * (1 - .62 * k)];
    rastro.innerHTML = Array.from({ length: n }, (_, i) => { const k = (i + .5) / n, [x, y] = onde(k), [x2, y2] = onde(k + .01), r = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI - 90; return `<use href="#pegada" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${(lado / 40).toFixed(2)})"/>`; }).join("");
    pegadas = $$("use", rastro);
  }

  const relogios = $$(".rel").map((r) => $$("i", r)), poeRel = (h) => relogios.forEach((r) => r.forEach((d, i) => { if (d.textContent !== h[i]) d.textContent = h[i]; }));
  const titulo = "Projetos pessoais, Hugo Coelho";

  if (!anima) {
    $$("[data-hora]", raiz).forEach((x) => { x.textContent = "09:41"; }); poeRel("06:00");
    return pagina("pessoais", { titulo, mede() { if (!Tela.grande) $("#trajeto").setAttribute("d", ROTA_CEL); rolos(); pauta(); pisa(); } });
  }

  /* ==== com movimento ==== */
  const casa = $(".casa", raiz), palco = $(".palco", casa), mundos = $$(".mundo", casa), base = $(".base", casa), junta = $(".junta", casa), noite = $(".noite", raiz), fim = $(".saida", raiz);
  const abre = $(".dito.abre"), lampBase = $(".lampada", base), iconesI = $$(".icones i"), hh = $(".h"), ha = $(".ha"), hb = $(".hb"), hojeTela = $(".hoje"), linhasHoje = $$(".hoje .li"), caio = $(".fone.caio"), bia = $(".fone.bia"), ditoJ = $(".junta .dito");
  const moto = $(".moto"), rodas = $$(".m-roda"), aviao = $(".aviao"), trajeto = $("#trajeto"), agua = $(".agua"), gota = $(".gota"), folhas = $$(".fl"), anilhas = $$(".an"), colunas = $$(".colunas i");
  const ditosN = $$(".ditos .dito"), avisos = $$(".av"), alarme = $(".alarme"), trava = $(".trava"), acende = ["pulso", "tarefas", "rede", "copias", "voos"].map((n) => $(`.noturno [data-faixa="${n}"]`)), aurora = $(".aurora");
  const horas = $$("[data-hora]", raiz).map((x) => [x, x.closest(".mundo,.junta")]), CORES = mundos.map((x) => getComputedStyle(x).getPropertyValue("--a").trim()), TINTAS = mundos.map((x) => getComputedStyle(x).getPropertyValue("--t").trim()), noMenu = $(".paginas a"), botaoMenu = $(".abre"), dosMundos = mundos.map((x) => doEl($("[data-ciclo]", x)));

  let W = 0, H = 0, grande = false;
  // o caminho da casa, em centésimos de tela: a luz, os mundos e a junção
  const ABRE = 42, ENTRA = 42, FICA = 50, MUNDO = ENTRA + FICA, ULT = mundos.length - 1, FIM_MUNDOS = ABRE + mundos.length * MUNDO, TOTAL = FIM_MUNDOS + 335;
  let m = {}, PH = H, ultimaLargura = 0, ultimaAltura = 0;
  const relativo = (el) => { const a = el.getBoundingClientRect(), b = palco.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height }; };
  function mede() {
    W = Tela.W; H = Tela.H; const mudou = W !== ultimaLargura || Math.abs(H - ultimaAltura) >= 140 || grande !== Tela.grande; grande = Tela.grande;
    const gancho = (grande ? noMenu : botaoMenu).getBoundingClientRect(); raiz.style.setProperty("--lx", `${Math.round(gancho.left + gancho.width / 2)}px`);
    if (!mudou) return;
    ultimaLargura = W; ultimaAltura = H;
    if (grande) { const f = prende((H - 150) / 660, .5, 1.22); raiz.style.setProperty("--f", f.toFixed(3)); raiz.style.setProperty("--fy", `${Math.round(Math.max($(".topo").offsetHeight + 6, (H - 660 * f) / 2 + 22))}px`); }
    else { const f = prende((W - 84) / 320, .78, 1.12), fy = H < 741 ? 264 : prende(H * .345, 276, 300); raiz.style.setProperty("--f", f.toFixed(3)); raiz.style.setProperty("--fy", `${Math.round(fy)}px`); }
    PH = palco.offsetHeight; const topo = (e) => alturaEm(raiz, e);
    m = { casa: topo(casa), casaD: casa.offsetHeight - PH, noite: topo(noite), noiteD: noite.offsetHeight - PH, fim: topo(fim), alto: $(".topo").offsetHeight / 2, sobe: 0 };
    m.fator = parseFloat(raiz.style.getPropertyValue("--f"));
    m.bulbo = (() => { const b = relativo($(".m-casa .bulbo")); return { x: b.x + b.w / 2, y: b.y + b.h / 2 }; })();
    junta.style.setProperty("--cx", "0px"); caio.style.setProperty("--cf", 1); caio.style.setProperty("--cy", "0px");
    m.vagas = $$(".grade i").map(relativo); m.fone = relativo(caio); m.marca = relativo($(".hoje .marca"));
    { const f = trava.getBoundingClientRect(), p = $(".palco", noite).getBoundingClientRect(); m.sol = { x: f.left - p.left + f.width / 2, y: Math.min(PH - 60, f.top - p.top + f.height - 46 * m.fator) }; }
    m.moto = moto.getBoundingClientRect().width;
    trajeto.setAttribute("d", grande ? ROTA : ROTA_CEL); m.rota = trajeto.getTotalLength();
    m.sobe = grande ? 0 : Math.max(0, ditoJ.offsetTop + ditoJ.offsetHeight + 26 - parseFloat(raiz.style.getPropertyValue("--fy")));
    rolos(); pauta(); pisa();
  }

  const ROTA = trajeto.getAttribute("d");
  const poli = (pts) => `polygon(${pts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(",")})`;
  /* a trilha sobe em curva e alarga até tomar a tela */
  const trilho = (e) => { const A = W * .16; return { topo: PH * (1 - sai(prende(e * 1.9))), meia: mix(W * .05, W / 2 + A + 2, vai(prende(e * 1.45 - .45))), meio: (y) => W / 2 + A * Math.sin((y / PH) * 6.6) }; };
  /* cada mundo chega do jeito do material dele */
  const CHEGA = [
    (e) => { const { x, y } = m.bulbo, r = Math.hypot(Math.max(x, W - x), Math.max(y, PH - y)) * vai(e) * 1.02; return `circle(${r.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`; },
    (e) => { const a = (W / 2) * vai(e) + 1; return poli([[0, 0], [a, 0], [a, PH], [W - a, PH], [W - a, 0], [W, 0], [W, PH], [0, PH]]); },
    (e) => { const k = vai(e), y1 = PH * (1 - prende(k * 1.5)), y2 = PH * (1 - prende(k * 1.5 - .5)); return poli([[0, y1], [W, y2], [W, PH], [0, PH]]); },
    (e, t) => { const y = PH * (1 - vai(e)), a = Math.sin(Math.PI * e) * (grande ? 34 : 20), p = [], n = grande ? 76 : 46; for (let i = 0; i <= n; i++) { const q = (i / n) * (grande ? 15 : 8); p.push([(W * i) / n, y + a * Math.sin(q + t / 260) + a * .4 * Math.sin(q * 2.1 - t / 340)]); } return poli([...p, [W, PH + 40], [0, PH + 40]]); },
    (e) => { const x = vai(e) * (W + 260) - 130; return poli([[0, 0], [x + 120, 0], [x - 120, PH], [0, PH]]); },
    (e) => { const p = [[0, 0]], n = grande ? 9 : 6; for (let i = 0; i < n; i++) { const h = PH * vai(prende(e * 1.75 - i * (.75 / n))); p.push([(W * i) / n, h], [(W * (i + 1)) / n, h]); } return poli([...p, [W, 0]]); },
    (e) => { const c = .78, s = .62, d = vai(e) * (W * c + PH * s) * 1.01, dentro = ([x, y]) => d - (x * c + (PH - y) * s), q = [[0, 0], [W, 0], [W, PH], [0, PH]], r = []; q.forEach((a, i) => { const b = q[(i + 1) % 4], da = dentro(a), db = dentro(b); if (da >= 0) r.push(a); if (da * db < 0) { const k = da / (da - db); r.push([mix(a[0], b[0], k), mix(a[1], b[1], k)]); } }); return r.length > 2 ? poli(r) : "circle(0)"; },
    (e) => { const { topo, meia, meio } = trilho(e), n = 40, a = [], b = []; for (let i = 0; i <= n; i++) { const y = mix(topo, PH, i / n); a.push([meio(y) - meia, y]); b.unshift([meio(y) + meia, y]); } return poli([...a, ...b]); },
  ];
  /* e o material segue a rolagem enquanto o mundo está na tela */
  const VIVE = [
    null,
    (w, e) => anilhas.forEach((a, i) => { const k = 1 - vai(parte(w, .18 + (i % 3) * .1, .42 + (i % 3) * .1)); a.style.transform = `translateX(${(i < 3 ? -1 : 1) * k * (grande ? 420 : 130)}px)`; }),
    (w) => folhas.forEach((f, i) => { const k = 1 - sai(parte(w, .14 + i * .11, .44 + i * .11)); f.style.transform = `translate(${(i % 2 ? 1 : -1) * k * 40}vw,${k * 70}vh) rotate(${k * (i % 2 ? 30 : -30)}deg)`; }),
    (w) => { const n = mix(.3, .56, vai(parte(w, .5, .82))); agua.style.transform = `translateY(${n * 100}%)`; const q = parte(w, .36, .55); gota.style.opacity = q > 0 && q < 1 ? 1 : 0; gota.style.transform = `translateY(${mix(-90, PH * n, q * q)}px)`; },
    (w, e) => { const x = grande ? mix(-W * 1.02, 0, vai(e)) + parte(w, .3, 1) * W * .055 : mix(-W * .95, -m.moto / 2 - 8, vai(e)) + parte(w, .3, 1) * 22, g = x / (m.moto / 580) / 78 * 57.3; moto.style.transform = `translate3d(${x.toFixed(1)}px,${0}px,0)`; rodas.forEach((r) => (r.style.transform = `rotate(${g.toFixed(1)}deg)`)); },
    (w) => colunas.forEach((c, i) => { const f = [.86, .8, .83, .68, .6, .64, .46, .34, .2][i]; c.style.transform = `scaleY(${mix(1, f, vai(parte(w, .3 + i * .025, .62 + i * .025))).toFixed(3)})`; }),
    (w) => { const k = parte(w, .06, .98), a = trajeto.getPointAtLength(m.rota * k), b = trajeto.getPointAtLength(m.rota * Math.min(1, k + .012)), sx = W / 1440, sy = PH / 900; aviao.style.transform = `translate(${(a.x * sx).toFixed(1)}px,${(a.y * sy).toFixed(1)}px) rotate(${((Math.atan2((b.y - a.y) * sy, (b.x - a.x) * sx) * 180) / Math.PI).toFixed(1)}deg)`; },
    (w) => { const k = parte(w, .16, .86) * pegadas.length; pegadas.forEach((p, i) => (p.style.opacity = prende(k - i))); },
  ];

  /* no topo, cada palavra toma a cor de quem está passando por baixo dela */
  const COBRE = [
    (e, x, y) => Math.hypot(x - m.bulbo.x, y - m.bulbo.y) <= Math.hypot(Math.max(m.bulbo.x, W - m.bulbo.x), Math.max(m.bulbo.y, PH - m.bulbo.y)) * vai(e) * 1.02,
    (e, x) => { const a = (W / 2) * vai(e); return x <= a || x >= W - a; },
    (e, x, y) => { const k = vai(e); return y >= PH * (1 - mix(prende(k * 1.5), prende(k * 1.5 - .5), x / W)); },
    (e, x, y) => y >= PH * (1 - vai(e)),
    (e, x, y) => x <= vai(e) * (W + 260) - 10 - (240 * y) / PH,
    (e, x, y) => { const n = grande ? 9 : 6; return y <= PH * vai(prende(e * 1.75 - Math.min(n - 1, Math.floor((x / W) * n)) * (.75 / n))); },
    (e, x, y) => x * .78 + (PH - y) * .62 <= vai(e) * (W * .78 + PH * .62) * 1.01,
    (e, x, y) => { const { topo, meia, meio } = trilho(e); return y >= topo && Math.abs(x - meio(y)) <= meia; },
  ];
  const DE_NOITE = [COR.luz, COR.azul, COR.ciano], NA_LUZ = [COR["casa-t"], COR.casa, COR["casa-t"]];
  function mundoNoTopo(x) {
    for (let i = ULT; i >= 0; i--) { const c = m.cobre?.[i]; if (c && (c.length ? x > c[0] && x < c[1] && m.alto > c[2] : COBRE[i](c.e, x, m.alto))) return [TINTAS[i], CORES[i], TINTAS[i]]; }
    return DE_NOITE;
  }

  function cenaCasa(y, t) {
    const u = prende((y - m.casa) / m.casaD) * TOTAL, dentro = y > m.casa - H && y < m.casa + m.casaD + H;
    m.cobre = [];
    if (!dentro) { mundos.forEach((x) => x.classList.remove("vivo")); [...dosMundos, daBia].forEach((c) => liga(c, false)); return u; }
    const desce = vai(parte(u, 0, ABRE * .85)); lampBase.style.transform = `translateY(${(1 - desce) * -112}%) rotate(${Math.sin(t / 900) * (1 - parte(u, ABRE, ABRE + 20)) * 1.1}deg)`; lampBase.style.transformOrigin = "50% 0";
    abre.style.opacity = 1 - parte(u, ABRE + 6, ABRE + 24);
    const j = parte(u, FIM_MUNDOS, TOTAL), encolhe = j > 0; junta.classList.toggle("vivo", u > FIM_MUNDOS - MUNDO);
    mundos.forEach((el, i) => {
      const ini = ABRE + i * MUNDO, e = parte(u, ini, ini + ENTRA), w = parte(u, ini, ini + MUNDO + ENTRA), coberto = !encolhe && i < ULT && u >= ini + MUNDO + ENTRA, vivo = e > 0 && !coberto && j < .21;
      el.classList.toggle("vivo", vivo); el.classList.toggle("encolhe", encolhe);
      liga(dosMundos[i], vivo && e > .45 && !encolhe);
      if (!vivo) return;
      if (!encolhe) { m.cobre[i] = { e }; el.style.clipPath = e >= 1 ? "none" : CHEGA[i](e, t); VIVE[i]?.(w, e); return; }
      // a tela vira bloco: a de cima encolhe primeiro e deixa ver a de baixo
      const k = vai(parte(j, (ULT - i) * .011, .125 + (ULT - i) * .011)), v = m.vagas[i], raio = 16 * m.fator;
      el.style.clipPath = `inset(${mix(0, v.y, k).toFixed(1)}px ${mix(0, W - v.x - v.w, k).toFixed(1)}px ${mix(0, PH - v.y - v.h, k).toFixed(1)}px ${mix(0, v.x, k).toFixed(1)}px round ${mix(0, raio, Math.min(1, k * 1.6)).toFixed(1)}px)`;
      m.cobre[i] = [mix(0, v.x, k), mix(W, v.x + v.w, k), mix(0, v.y, k)]; el.style.setProperty("--o", (1 - parte(k, .02, .3)).toFixed(2));
    });
    if (encolhe) cenaJunta(j); else { iconesI.forEach((x) => (x.style.opacity = 0)); hh.style.visibility = "hidden"; }
    return u;
  }

  function cenaJunta(j) {
    const cx = m.fone.x + m.fone.w / 2, cy = grande ? PH / 2 : m.fone.y + Math.min(m.fone.h, H - m.fone.y) / 2, S = grande ? Math.min(H * .74, W * .5) : W * .74, hx = grande ? W / 2 : W / 2, hy = grande ? H / 2 : H * .5;
    iconesI.forEach((el, i) => {
      const v = m.vagas[i], k = vai(parte(j, .3 + i * .006, .4 + i * .006)), f = m.fator * mix(1, .1, k);
      el.style.opacity = j < .45 ? parte(j, .1 + (ULT - i) * .009, .13 + (ULT - i) * .009) : 0; el.style.transformOrigin = "0 0";
      el.style.transform = `translate(${mix(v.x, hx - 31 * f, k).toFixed(1)}px,${mix(v.y, hy - 31 * f, k).toFixed(1)}px) scale(${f.toFixed(3)})`;
    });
    const chega = parte(j, .31, .44), bate = parte(j, .44, .49), desce = vai(parte(j, .52, .65)), s = mix(S * (1 + .035 * Math.sin(Math.PI * bate)), m.marca.w, desce), x = mix(hx, m.marca.x + m.marca.w / 2, desce), y = mix(hy, m.marca.y + m.marca.h / 2 + (grande ? 0 : m.sobe), desce), longe = (1 - sai(chega)) * (560 * (W / S) * .78 + 80);
    hh.style.visibility = chega > 0 && desce < 1 ? "visible" : "hidden"; hh.style.transform = `translate(${(x - s / 2).toFixed(1)}px,${(y - s / 2).toFixed(1)}px) scale(${(s / 100).toFixed(4)})`;
    ha.style.transform = `translateX(${-longe}px)`; hb.style.transform = `translateX(${longe}px)`;
    const volta = vai(parte(j, .53, .65)); hojeTela.classList.toggle("vivo", j > .48);
    caio.style.opacity = j < .48 ? 1 - parte(j, .32, .4) : parte(j, .56, .64); $(".hoje .marca").style.opacity = desce >= 1 ? 1 : 0;
    const surge = j < .48 ? 1 : mix(.86, 1, volta);
    linhasHoje.forEach((l, i) => l.classList.toggle("veio", j > .62 + i * .012));
    const txt = parte(j, .6, .68); ditoJ.style.opacity = txt; ditoJ.style.transform = `translateY(${(1 - sai(txt)) * 30}px)`;
    const par = vai(parte(j, .77, .88));
    if (grande) { junta.style.setProperty("--cx", `${-W * .115 * par}px`); junta.style.setProperty("--bx", `${mix(W * .5, W * .146, par)}px`); bia.style.setProperty("--bf", .9); caio.style.setProperty("--cf", surge); }
    else { const d = vai(parte(j, .4, .5)); junta.style.setProperty("--cx", `${-76 * par}px`); caio.style.setProperty("--cf", mix(surge, .74, par)); caio.style.translate = bia.style.translate = `0 ${d * m.sobe}px`; junta.style.setProperty("--bx", `${mix(W * 1.1, 84, par)}px`); bia.style.setProperty("--bf", .7); }
    liga(daBia, j > .85);
  }

  let ultimoAviso = -1;
  function cenaNoite(y) {
    const p = prende((y - m.noite) / m.noiteD), dentro = y > m.noite - H && y < m.noite + m.noiteD + H; if (!dentro) return p;
    const i = p < .13 ? 0 : p < .33 ? 1 : p < .51 ? 2 : p < .68 ? 3 : 4;
    ditosN.forEach((d, n) => { d.classList.toggle("agora-sim", n === i); d.classList.toggle("passou", n < i); });
    giraRolo(ROLOS[1], 360 * parte(p, 0, .9));
    acende.forEach((f, n) => f.classList.toggle("acesa", n <= i && (n || p > .02)));
    avisos.forEach((a, n) => { a.classList.toggle("veio", i > n); a.style.setProperty("--n", Math.max(0, i - 1 - n)); });
    if (i !== ultimoAviso) { if (i > ultimoAviso && i > 0) { trava.classList.remove("vibra"); void trava.offsetWidth; trava.classList.add("vibra"); } ultimoAviso = i; }
    alarme.classList.toggle("veio", p > .86);
    const k = vai(parte(p, .9, .99)), a = m.sol, r = k * Math.hypot(W, PH) * 1.05; aurora.style.clipPath = `circle(${r.toFixed(1)}px at ${a.x.toFixed(0)}px ${a.y.toFixed(0)}px)`;
    m.aurora = r; m.acorda = p > .86; return p;
  }

  /* pelo teclado, chegar ao botão de um aplicativo leva até a cena dele */
  const levaAte = (el, u, naTela) => $(".por-dentro", el)?.addEventListener("focus", (e) => { if (e.target.matches(":focus-visible") && !naTela()) scrollTo({ top: m.casa + (u / TOTAL) * m.casaD, behavior: "instant" }); });
  mundos.forEach((el, i) => levaAte(el, ABRE + i * MUNDO + ENTRA + 14, () => mundos.findLast((x) => x.classList.contains("vivo")) === el && !el.classList.contains("encolhe")));
  levaAte(junta, FIM_MUNDOS + 335 * .74, () => Math.abs(scrollY - m.casa - ((FIM_MUNDOS + 335 * .8) / TOTAL) * m.casaD) < H * .4);

  ditosN.forEach((d, i) => { const la = () => m.noite + [.06, .24, .43, .6, .77][i] * m.noiteD; $(".por-dentro", d)?.addEventListener("focus", (e) => { if (e.target.matches(":focus-visible") && Math.abs(scrollY - la()) > H * .2) scrollTo({ top: la(), behavior: "instant" }); }); });

  let horaV = "";
  const daBia = doEl(bia), eu = {
    titulo, mede, cor: COR.azul, chao: "", pinta: () => DE_NOITE, tinta: (x) => eu.pinta(x), desliga() { dosMundos.forEach((c) => liga(c, false)); },
    quadro(y, t, dt) {
      let h = "06:00"; const topo = y + 40;
      if (y < H) { if (!Tela.parado) minuto += dt / 100; h = giraRolo(ROLOS[0], minuto); }
      const u = cenaCasa(y, t), pn = cenaNoite(y), j = parte(u, FIM_MUNDOS, TOTAL);
      if (topo < m.casa) eu.pinta = () => DE_NOITE;
      else if (topo < m.noite) { h = hhmm(360 + 720 * prende(u / FIM_MUNDOS) + 359 * j); eu.pinta = mundoNoTopo; }
      else if (topo < m.fim) { h = hhmm(Math.floor((360 * parte(pn, 0, .9)) / 5) * 5); eu.pinta = (x) => (m.aurora > Math.hypot(m.sol.x - x, m.sol.y - m.alto) ? NA_LUZ : DE_NOITE); }
      else { h = "06:00"; eu.pinta = () => NA_LUZ; }
      eu.chao = y >= m.fim ? COR.casa : y > m.casa + m.casaD + 6 && y < m.noite ? COR.azul : "";
      const vivo = topo >= m.casa && topo < m.noite && mundos.findLast((x) => x.classList.contains("vivo")); eu.cor = y >= m.fim ? COR.casa : vivo && !vivo.classList.contains("encolhe") ? CORES[mundos.indexOf(vivo)] : COR.azul;
      if (h !== horaV) { horaV = h; poeRel(h); for (const [x] of horas) x.textContent = h; }
    },
  };
  pagina("pessoais", eu);
})();
