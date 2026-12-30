// Projetos de trabalho: a planilha vira aplicativo, e cada arraste da seleção revela a próxima ferramenta.
(() => {
  const raiz = $("#trabalho"), COR = { escuro: tom("escuro"), claro: tom("claro"), sinal: tom("ciano-e") };
  $(".sem").innerHTML = Array.from({ length: 40 }, (_, i) => `<i class="${i >= 20 && i < 30 ? "x" : ""}"></i>`).join("");
  separa($(".rasc", raiz));

  /* ---- a caixa: cada compartimento com as suas ferramentas ---- */
  const LUGAR = { corpo: [116, 158, 29.6, 26], e1: [5, -11, 24.4, 22], d1: [5, -11, 24.4, 22], e2: [22, -13, 40, 25], d2: [44, -13, 40, 25] };
  $$(".itens").forEach((g) => { const [x, y, passo, t] = LUGAR[g.parentElement.className.baseVal.match(/corpo|e1|d1|e2|d2/)[0]]; g.innerHTML = g.dataset.itens.split(",").map((n, i) => `<svg x="${x + i * passo}" y="${y}" width="${t}" height="${t}" data-i="${n}" viewBox="0 0 24 24"><use href="#i-${n}"/></svg>`).join(""); });
  const TAREFAS = [["trash", "Limpar temporários", "Procurando arquivos", "1,8 GB liberados"], ["stethoscope", "Diagnóstico físico", "Lendo bateria, disco e memória", "Tudo em ordem, bateria em 91%"], ["network", "Testar a rede", "Conferindo cabo e internet", "Respondendo em 12 ms"], ["printer", "Destravar a impressora", "Limpando a fila", "Pronta para imprimir"]];
  const caixa = $(".j-caixa"), servico = $(".servico");
  function tarefa(n, pronta) { const [i, nome, faz, feito] = TAREFAS[n]; $("use", servico).setAttribute("href", `#i-${pronta ? "check" : i}`); $("b", servico).textContent = nome; $("small", servico).textContent = pronta ? feito : faz; $$(".itens svg").forEach((s) => s.classList.toggle("usa", s.dataset.i === i)); }

  Object.assign(CICLOS, {
    planilha: { t: [1300, 700, 1900, 2600, 600], espera: true, faz: (c, p) => linhas[0]?.fundo.classList.toggle("marcada", p > 0 && p < 4) },
    semanas: { t: [1900, 700, 3800, 700], faz: (c, p) => { if (!p) digita(c, 130); } },
    docs: { t: [2300, 1100, 1000, 900, 2700] },
    // 0 fechada, 1 abre, e depois cada tarefa trabalha e termina
    caixa: { t: [450, 700, 1300, 1500, 1300, 1500, 1300, 1500, 1300, 1900], faz: (c, p) => { c.el.classList.toggle("aberta", p > 0); if (p < 2) { tarefa(0, false); caixa.style.setProperty("--k", 0); return; } const n = (p - 2) >> 1, pronta = p % 2 === 1; tarefa(n, pronta); const id = c.vez; if (pronta) caixa.style.setProperty("--k", 1); else [.12, .38, .55, .8, .93].forEach((k, i) => setTimeout(() => c.vez === id && c.p === p && caixa.style.setProperty("--k", k), i * 240)); } },
    painel: { t: [1500, 1300, 3600, 2000, 500], faz: (c, p) => { const chegou = p === 2 || p === 3; poe(c.el, "abertos", chegou ? 19 : 18); poe(c.el, "prazo", chegou ? 95 : 94); poe(c.el, "rede", chegou ? 3 : 2); $(".cresce", c.el).style.setProperty("--v", chegou ? 3 : 2); } },
  });

  /* ---- a planilha que vira aplicativo ---- */
  let F = {};
  const plan = $(".plan"), linhas = [];
  {
    const D = [["Notebook 14", "NB-20418", "Marina", "Em uso", "laptop"], ["Notebook 15", "NB-20977", "Estoque", "Livre", "laptop"], ["Celular 08", "CL-3381", "Rui", "Em uso", "smartphone"], ["Monitor 27", "MN-1120", "Sala 2", "Em uso", "monitor"], ["Celular 11", "CL-3402", "Ana", "Em uso", "smartphone"], ["Notebook 21", "NB-19002", "Estoque", "Livre", "laptop"], ["Monitor 30", "MN-1164", "Sala 4", "Em uso", "monitor"], ["Celular 19", "CL-3420", "Estoque", "Livre", "smartphone"], ["Notebook 33", "NB-21150", "Paulo", "Em uso", "laptop"], ["Notebook 34", "NB-21151", "Lia", "Em uso", "laptop"]];
    plan.innerHTML = `<div class="rotulos"><b>Item</b><b>Código</b><b>Com quem</b><b>Situação</b></div>` + D.map((l) => `<span class="ln"></span><span class="ca md">${ic(l[4])}</span>${l.slice(0, 4).map((x, n) => `<span class="ca k${n}${n === 3 && x === "Livre" ? " livre" : ""}">${x}</span>`).join("")}`).join("");
    const f = $$(".ln", plan), md = $$(".md", plan), cs = [0, 1, 2, 3].map((n) => $$(`.k${n}`, plan));
    D.forEach((_, i) => linhas.push({ fundo: f[i], md: md[i], c: cs.map((x) => x[i]) }));
  }
  function viraApp(k0) {
    const jan = plan.parentElement, u = (F.jw || jan.clientWidth) / 440, rh = 400 / 11, letra = Math.max(11.4 / u, 13), meio = (rh - letra * 1.3) / 2; jan.style.setProperty("--k", k0.toFixed(3));
    linhas.forEach((l, i) => {
      const k = vai(prende(k0 * 1.35 - i * .05)), y0 = (i + 1) * rh, y1 = i < 4 ? 20 + i * 76 : 420, y = mix(y0, y1, k), some = i < 4 ? 1 : 1 - k;
      const poeEm = (el, x, dy, s = 1, o = 1) => { el.style.transform = `translate(${(x * u).toFixed(1)}px,${((y + dy) * u).toFixed(1)}px) scale(${s.toFixed(3)})`; el.style.opacity = o; };
      l.fundo.style.cssText = `transform:translate(${mix(0, 18, k) * u}px,${y * u}px);width:${mix(440, 404, k) * u}px;height:${mix(rh, 68, k) * u}px;border-radius:${mix(0, 13, k) * u}px;opacity:${k * some}`;
      poeEm(l.md, mix(14, 32, k), mix(6, 23.5, k), mix(.5, 1, k), k * some);
      poeEm(l.c[0], mix(10, 82, k), mix(meio, 11, k), mix(1, 1.3, k), some); poeEm(l.c[1], mix(120, 82, k), mix(meio, 37, k), mix(1, 1.05, k), some);
      poeEm(l.c[2], mix(230, 176, k), mix(meio, 37, k), mix(1, 1.05, k), some); poeEm(l.c[3], mix(340, 340, k), mix(meio, 34 - letra * .65, k), 1, some);
    });
    $(".rotulos", plan).style.opacity = 1 - k0 * 3; $(".acoes").style.cssText = `opacity:${parte(k0, .75, 1)};transform:translateY(${(1 - vai(parte(k0, .7, 1))) * 40}px)`;
    doEl(jan).pronto = k0 > .98;
  }
  const titulo = "Projetos de trabalho, Hugo Coelho";
  if (!anima) { tarefa(0, true); return pagina("trabalho", { titulo, mede: () => viraApp(1) }); }

  const trab = $(".trab"), folha = $(".folha"), fusao = $(".fusao"), sel = $(".sel"), jans = $$(".jan", trab), falas = [$(".intro"), ...$$(".obra-t")], dasJans = jans.map(doEl), fim = $(".saida", raiz), barra = $(".topo");
  let W = 0, H = 0, grande = false, m = {};
  function mede() {
    if (W === Tela.W && Math.abs(H - Tela.H) < 140 && grande === Tela.grande) return;
    W = Tela.W; H = Tela.H; grande = Tela.grande; m = { trab: alturaEm(raiz, trab), trabD: trab.offsetHeight - H, fim: alturaEm(raiz, fim) }; medeFolha();
  }

  /* ---- a folha de calculo: tudo se alinha as celulas ---- */
  function medeFolha() {
    const topo = barra.offsetHeight, margem = $(".nome").getBoundingClientRect().left;
    const jw = grande ? Math.min(W * .46, (H - 176) * 1.1) : Math.min(W - margem * 2, H * .484), jh = jw / 1.1, cw = jw / 4, rh = jh / 11, jx = grande ? W - margem - jw : (W - jw) / 2, jy = grande ? (H - jh) / 2 + 30 : H - jh - (H < 741 ? 14 : 22);
    const faixa = grande ? 44 : 0, ini = jy - Math.floor((jy - topo - 24) / rh) * rh, x0 = grande ? faixa : jx, y0 = grande ? jy : ini;
    F = { jx, jy, jw, jh, cw, rh, ini, cel: { x: x0, y: y0, w: jx + (grande ? 0 : jw) - x0, h: grande ? jh : jy - ini } };
    const s = trab.style; for (const [k, n] of Object.entries({ jx, jy, jw, cw, rh, tx: grande ? margem : jx + 13, ty: grande ? jy + rh * .7 : ini + 12, tw: grande ? jx - margem - 34 : jw - 26 })) s.setProperty(`--${k}`, `${n.toFixed(2)}px`);
    let html = `<s style="height:${ini - 26}px"></s>`, n = 0;
    for (let x = jx - Math.ceil((jx - faixa) / cw) * cw; x < W; x += cw) { const a = Math.max(x, faixa); if (x + cw - a > 1) html += `<b data-a="${a}" data-b="${x + cw}" style="left:${a}px;top:${ini - 26}px;width:${x + cw - a}px;height:26px">${"ABCDEFGHIJKLMNOP"[n++]}</b>`; }
    if (grande) for (let y = ini, i = 1; y < folha.offsetHeight; y += rh) html += `<u data-a="${y}" data-b="${y + rh}" style="left:0;top:${y}px;width:${faixa}px;height:${rh}px">${i++}</u>`;
    folha.innerHTML = html; F.b = $$("b", folha); F.u = $$("u", folha); F.sel = "";
    const c = F.cel; fusao.style.cssText = `left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px`; m.kPlan = -1;
  }
  function seleciona(x, y, w, h, v) {
    const id = [x, y, w, h, v].join(); if (id === F.sel) return; F.sel = id;
    sel.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:${v ? 1 : 0}`;
    const marca = (l, a, b) => l.forEach((e) => e.classList.toggle("on", v && +e.dataset.a < b - 2 && +e.dataset.b > a + 2)); marca(F.b, x, x + w); marca(F.u, y, y + h);
  }
  // em centésimos de tela: lê o título, seleciona a tabela, vira aplicativo; depois cada arraste revela o próximo
  const T_SEL = 42, T_VIRA = 74, T_FIM1 = 190, T_ARR = 44, T_FICA = 70, T_TOTAL = T_FIM1 + (jans.length - 1) * (T_ARR + T_FICA);
  function cenaTrab(y) {
    const u = prende((y - m.trab) / m.trabD) * T_TOTAL, dentro = y > m.trab - H && y < m.trab + m.trabD + H;
    if (!dentro) { jans.forEach((j) => liga(dasJans[jans.indexOf(j)], false)); return; }
    const k = parte(u, T_VIRA, T_VIRA + 48); if (k !== m.kPlan) { m.kPlan = k; viraApp(k); }
    let fala = u < T_VIRA + 6 ? 0 : 1, atual = 0;
    const arrasta = (e) => ({ c: Math.max(1, Math.ceil(e * 4)), l: Math.max(1, Math.ceil(e * 11)) });
    let s = [F.cel.x, F.cel.y, F.cel.w, F.cel.h, true];
    if (u > T_SEL) { const a = arrasta(parte(u, T_SEL, T_VIRA - 6)); s = [F.jx, F.jy, a.c * F.cw, a.l * F.rh, k < .12]; }
    jans.forEach((j, i) => {
      const ini = T_FIM1 + (i - 1) * (T_ARR + T_FICA), e = i ? parte(u, ini, ini + T_ARR) : 1, vivo = e > 0 && u < ini + T_ARR + T_FICA + T_ARR;
      j.classList.toggle("vivo", vivo); if (!vivo) return liga(dasJans[jans.indexOf(j)], false);
      if (i) { const a = arrasta(e); j.style.clipPath = e >= 1 ? "none" : `inset(0 ${100 - a.c * 25}% ${(100 - (a.l * 100) / 11).toFixed(2)}% 0 round ${a.c > 3 ? 20 : 0}px)`; if (e > .25) fala = i + 1; s = [F.jx, F.jy, a.c * F.cw, a.l * F.rh, e < 1]; }
      if (e > .6) atual = i;
    });
    jans.forEach((j, i) => liga(dasJans[i], i === atual && u > T_SEL)); falas.forEach((f, i) => f.classList.toggle("agora-sim", i === fala)); seleciona(...s);
  }

  /* pelo teclado, chegar ao botão de uma ferramenta leva até ela */
  falas.slice(1).forEach((f, i) => $(".por-dentro", f)?.addEventListener("focus", (e) => { if (e.target.matches(":focus-visible") && !f.classList.contains("agora-sim")) scrollTo({ top: m.trab + ((i ? T_FIM1 + (i - 1) * (T_ARR + T_FICA) + T_ARR + 20 : T_VIRA + 50) / T_TOTAL) * m.trabD, behavior: "instant" }); }));
  const eu = { titulo, mede, cor: COR.claro, chao: "", tinta: () => [COR.escuro, COR.claro, COR.sinal], quadro(y) { cenaTrab(y); eu.chao = y > m.trab + m.trabD + 6 ? COR.claro : ""; } };
  pagina("trabalho", eu);
})();
