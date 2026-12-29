// Estudos: o rascunho a caneta passa pelos agentes e vira o site de barbearia.
(() => {
  const raiz = $("#estudos"), COR = { escuro: tom("escuro"), papel: tom("papel"), sinal: tom("ciano-e") }, titulo = "Estudos, Hugo Coelho";
  $(".data", raiz).textContent = `Uberlândia, ${new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" }).format(new Date())}`;

  // o sumário rola dentro do caderno, sem mexer no endereço
  $(".sumario").addEventListener("click", (e) => { const a = e.target.closest("a"); if (!a) return; e.preventDefault(); const s = $(a.hash, raiz); scrollTo({ top: alturaEm(raiz, s) - (s.classList.contains("agentes") ? 0 : 60), behavior: anima ? "smooth" : "instant" }); s.focus({ preventScroll: true }); });

  const ag = $(".agentes"), mesa = $(".mesa"), site = $(".site"), noAr = $(".no-ar"), passos = $$(".passos li", ag), risco = $(".risco");
  let publicado = false, avisoOk = 0, s = -1, vez = 0;
  function publica(v, porMim) { if (publicado === v) return; publicado = v; mesa.classList.toggle("publicado", v); noAr.textContent = v ? (porMim ? "No ar. Foi você quem deu o ok." : "No ar.") : ""; }
  $(".ok").addEventListener("click", () => {
    if (anima && s < 5) { noAr.textContent = "Ainda não. O trabalho não terminou."; clearTimeout(avisoOk); avisoOk = setTimeout(() => { if (!publicado) noAr.textContent = ""; }, 2400); return; }
    publica(false); requestAnimationFrame(() => publica(true, true));
  });
  if (!anima) return pagina("estudos", { titulo });

  // o rascunho se desenha quando aparece
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { risco.classList.add("feito"); o.disconnect(); } }, { threshold: .3 }).observe(site);

  const testa = (t) => { mesa.dataset.t = site.dataset.t = t; };
  function muda(n) {
    s = n; mesa.dataset.s = site.dataset.s = n; const id = ++vez;
    passos.forEach((li, i) => { li.classList.toggle("ativo", i === n); li.classList.toggle("foi", i < n); });
    mesa.classList.toggle("espera", n === 5); if (n < 5) publica(false);
    testa(n > 4 ? 4 : 0); if (n === 4) [500, 1250, 2000, 2750].forEach((ms, i) => setTimeout(() => vez === id && testa(i + 1), ms));
  }
  const CORTES = [0, .12, .27, .56, .7, .87];
  let m = {}, W = 0, H = 0;
  function mede() {
    if (W === Tela.W && Math.abs(H - Tela.H) < 140) return; W = Tela.W; H = Tela.H;
    const topo = $(".topo").offsetHeight, bt = $(".ok").offsetWidth, mx = parseFloat(getComputedStyle(ag.firstElementChild).paddingLeft);
    let f, sx, sy, ox, oy;
    if (Tela.grande) { f = prende((H - topo - (H < 600 ? 34 : 60)) / 640, .5, 1.24); sx = W * .7 - 160 * f; sy = topo + (H - topo - 640 * f) / 2 - 4; ox = Math.min(sx + 320 * f + 44, W - mx * .5 - bt); oy = sy + 640 * f - bt - 70; }
    else { const t = $(".ag-t"), alto = t.offsetTop + t.offsetHeight + 12; f = Math.min((H - alto - 18) / 640, (W - mx * 2 - bt - 14) / 320); sx = mx; sy = alto + Math.max(0, (H - alto - 18 - 640 * f) / 2); ox = W - mx - bt; oy = sy + 640 * f - bt - 52; }
    for (const [k, v] of Object.entries({ sx, sy, ox, oy })) mesa.style.setProperty(`--${k}`, `${v.toFixed(1)}px`); mesa.style.setProperty("--f", f.toFixed(4));
    m = { ag: alturaEm(raiz, ag), agD: ag.offsetHeight - H };
  }
  let w = -1;
  const eu = {
    titulo, mede, cor: COR.papel, chao: "", tinta: () => [COR.escuro, COR.papel, COR.sinal], desliga() { vez++; s = -1; },
    quadro(y) {
      eu.chao = y > 6 ? COR.papel : ""; if (y < m.ag - H || y > m.ag + m.agD + H) return;
      const p = prende((y - m.ag) / m.agD), n = CORTES.findLastIndex((c) => p >= c); if (n !== s) muda(n);
      const k = n < 2 ? 0 : n > 2 ? 1 : parte(p, .285, .54); if (k !== w) { w = k; mesa.style.setProperty("--w", k.toFixed(4)); }
      if (p > .99 && !publicado) publica(true, false);
    },
  };
  pagina("estudos", eu);
})();
