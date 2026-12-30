// O menu troca de tela pela toca: abre um buraco no toque, o coelho da logo pula e a outra página aparece por dentro.
(() => {
  const barra = $(".topo"), menu = $(".menu"), abre = $(".abre"), metaCor = $("meta[name=theme-color]"), pulo = $(".pulo"), beira = $(".beira"), logoDoTopo = $(".nome .logo", barra);
  const noTopo = $$(".nome,.fora a,.para,.abre,.hora,.paginas a", barra).map((el) => ({ el, x: 0, id: "" })), links = $$(".paginas a,.menu nav a:not(.liso)");
  const nomeDe = (h) => { const n = h.replace("#", ""); return PAGINAS[n] ? n : ""; };
  let ativa = nomeDe(location.hash) || "inicio", indo = null, toque = null, suave = 0, antes = 0, alto = 32, viagens = 0, chao = "", cor = "";

  // sem o id na página, o navegador não rola sozinho quando o endereço muda
  for (const p of Object.values(PAGINAS)) { p.raiz.removeAttribute("id"); p.raiz.dataset.pagina = p.nome; p.raiz.hidden = p.nome !== ativa; $("h1", p.raiz).tabIndex = -1; }
  try { history.scrollRestoration = "manual"; } catch {}

  function anuncia() {
    const p = PAGINAS[ativa]; R.dataset.em = ativa; document.title = p.titulo;
    links.forEach((a) => (a.hash === `#${ativa}` ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  }

  function medeTopo() { alto = barra.offsetHeight / 2; noTopo.forEach((t) => { const b = t.el.getBoundingClientRect(); t.x = b.left + b.width / 2; }); }
  function mede() {
    Tela.W = R.clientWidth; Tela.H = innerHeight; Tela.grande = innerWidth >= 900;
    if (Tela.grande && menu.open) menu.close();
    medeTopo(); const p = PAGINAS[ativa]; p.mede(); p.alto = p.raiz.scrollHeight;
  }

  /* ---- a viagem ---- */
  const ABRE = 210, VOA = 430, CRESCE = 330, FIM = 860;
  function sorteiaPartida(ponto) {
    const guarda = toque?.closest(".tocas,.proxima")?.querySelector(".tem .guarda"), b = (guarda ?? logoDoTopo).getBoundingClientRect(), vale = b.width && b.bottom > 0 && b.top < innerHeight;
    return vale ? { x: b.left + b.width / 2, y: b.top + b.height / 2, s: b.height / 94 } : { x: ponto.x - 120, y: ponto.y - 40, s: .7 };
  }
  function viaja(nome, pos = 0) {
    if (indo) indo.chega();
    if (nome === ativa) return;
    const de = PAGINAS[ativa], para = PAGINAS[nome], b = toque?.getBoundingClientRect(), buraco = toque && $(".buraco", toque)?.getBoundingClientRect();
    const ponto = buraco ? { x: buraco.left + buraco.width / 2, y: buraco.top + buraco.height * .55 } : b?.width ? { x: b.left + b.width / 2, y: b.top + b.height / 2 } : { x: Tela.W / 2, y: Tela.H * .55 };
    if (!buraco) ponto.y = prende(ponto.y, alto * 2 + Math.min(110, Tela.H * .16), Tela.H - 60);
    de.pos = scrollY; ativa = nome;
    const troca = () => { de.raiz.hidden = true; de.desliga(); desligaTudo(de.raiz); para.raiz.hidden = false; para.raiz.classList.remove("chegando"); para.raiz.style.clipPath = ""; scrollTo({ top: pos, behavior: "instant" }); suave = pos; };
    const chegou = () => { $("h1", para.raiz).focus({ preventScroll: true }); toque = null; };
    if (!anima) { troca(); anuncia(); mede(); chegou(); return; }
    const partida = sorteiaPartida(ponto), rx0 = buraco ? buraco.width / 2 : Tela.grande ? 92 : 70, ry0 = buraco ? buraco.height / 2 : rx0 * .36, rMax = Math.hypot(Math.max(ponto.x, Tela.W - ponto.x), Math.max(ponto.y, Tela.H - ponto.y)) * 1.03, pressa = viagens++ ? .8 : 1;
    beira.style.setProperty("--beira", de.tinta(ponto.x, alto)[0]); pulo.style.color = `rgb(${de.tinta(partida.x, alto)[0]})`; pulo.style.setProperty("--sinal", de.tinta(partida.x, alto)[2]); pulo.style.setProperty("--pele", de.tinta(partida.x, alto)[1]);
    para.raiz.hidden = false; para.raiz.classList.add("chegando"); para.raiz.scrollTop = pos; R.classList.add("pulando"); anuncia(); medeTopo(); para.mede(); para.alto = para.raiz.scrollHeight;
    let t0 = 0;
    indo = {
      pos, de, raio: 0, ponto,
      quadro(t) {
        t0 ||= t; const ms = (t - t0) / pressa, a = sai(parte(ms, 0, ABRE)), c = vai(parte(ms, CRESCE, FIM)), v = parte(ms, 0, VOA), rx = mix(rx0 * a, rMax, c), ry = mix(ry0 * a, rMax, c);
        indo.raio = c > 0 ? ry : 0;
        para.raiz.style.clipPath = `ellipse(${rx.toFixed(1)}px ${ry.toFixed(1)}px at ${ponto.x.toFixed(1)}px ${ponto.y.toFixed(1)}px)`;
        beira.style.visibility = "visible"; beira.style.opacity = 1 - parte(c, .25, .8); beira.style.transform = `translate(${ponto.x.toFixed(1)}px,${ponto.y.toFixed(1)}px) scale(${(rx / 97).toFixed(4)},${(ry / 97).toFixed(4)})`;
        // sai de onde a logo está, sobe em arco e some dentro do buraco
        const x = mix(partida.x, ponto.x, sai(v) * .5 + v * .5), topo = Math.max(12, Math.min(partida.y, ponto.y) - 78), y = (1 - v) ** 2 * partida.y + 2 * (1 - v) * v * topo + v ** 2 * (ponto.y + ry0 * .2), s = mix(Math.max(partida.s, .5), 1, parte(v, 0, .35)) * (1 - .62 * parte(v, .62, 1));
        pulo.style.visibility = v < 1 ? "visible" : "hidden"; pulo.style.opacity = 1 - parte(v, .86, 1); pulo.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(Math.sign(ponto.x - partida.x || 1) * Math.sin(v * Math.PI) * 14).toFixed(1)}deg) scale(${s.toFixed(3)})`;
        if (ms >= FIM) indo.chega();
      },
      chega() { indo = null; pulo.style.visibility = beira.style.visibility = "hidden"; R.classList.remove("pulando"); troca(); chegou(); },
    };
  }

  /* o clique só guarda de onde veio; quem muda a tela é o endereço, igual ao botão de voltar */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    if (a.classList.contains("pula")) { e.preventDefault(); $("h1", PAGINAS[ativa].raiz).focus(); return; }
    const nome = nomeDe(a.hash); if (!nome) return;
    if (menu.contains(a)) { const b = a.getBoundingClientRect(); toque = { getBoundingClientRect: () => b, closest: () => null, querySelector: () => null }; menu.close(); } else toque = a;
    if (nome === ativa) { e.preventDefault(); toque = null; scrollTo({ top: 0, behavior: anima ? "smooth" : "instant" }); return; }
    setTimeout(() => ativa !== nome && viaja(nome), 90); // dentro de uma moldura o endereço pode não mudar
  });
  addEventListener("hashchange", () => { const nome = nomeDe(location.hash) || "inicio"; viaja(nome, toque ? 0 : PAGINAS[nome].pos); });

  abre.addEventListener("click", () => menu.showModal());
  menu.addEventListener("click", (e) => { if (e.target.closest("button,a.liso")) menu.close(); });
  $(".para").addEventListener("click", (e) => { Tela.parado = !Tela.parado; R.classList.toggle("parado", Tela.parado); e.currentTarget.setAttribute("aria-pressed", Tela.parado); $("use", e.currentTarget).setAttribute("href", Tela.parado ? "#i-play" : "#i-pause"); });

  /* cada palavra do topo toma a cor de quem está passando por baixo dela */
  function pinta() {
    const p = PAGINAS[ativa];
    for (const t of noTopo) {
      const dono = indo && Math.hypot(t.x - indo.ponto.x, alto - indo.ponto.y) > indo.raio ? indo.de : p, [tinta, fundo, sinal = tinta] = dono.tinta(t.x, alto), id = tinta + fundo + sinal; if (t.id === id) continue; t.id = id;
      t.el.style.setProperty("--tinta", tinta); t.el.style.setProperty("--fundo", fundo); t.el.style.setProperty("--sinal", sinal);
    }
    const c = indo ? "" : p.chao ?? ""; if (c !== chao) { chao = c; barra.classList.toggle("chao", !!c); if (c) barra.style.setProperty("--chao", c); }
    const n = p.cor ?? tom("azul"); if (n !== cor) { cor = n; metaCor.content = `rgb(${n.split(" ").join(",")})`; }
  }

  function quadro(t) {
    const dt = Math.min(60, t - antes); antes = t;
    if (R.classList.contains("em-dentro")) return void requestAnimationFrame(quadro); // a tela "por dentro" cobre tudo
    const alvo = indo ? indo.pos : scrollY, falta = alvo - suave; suave = Math.abs(falta) < .4 || Math.abs(falta) > Tela.H * 2.5 ? alvo : suave + falta * (1 - Math.exp(-dt / 85));
    const p = PAGINAS[ativa]; p.quadro(suave, t, dt); if (indo) indo.quadro(t); pinta();
    const fim = p.alto - Tela.H, k = indo || fim <= 0 ? 0 : prende(scrollY / fim); if (Math.abs(k - (quadro.k ?? -1)) > .002) { quadro.k = k; links.forEach((a) => a.hasAttribute("aria-current") && a.style.setProperty("--p", k.toFixed(3))); }
    requestAnimationFrame(quadro);
  }

  anuncia(); if (anima) $$("[data-olha]").forEach((el) => olho.observe(el));
  let espera = 0; addEventListener("resize", () => { clearTimeout(espera); espera = setTimeout(mede, 120); });
  document.fonts.ready.then(() => { mede(); if (!anima) return; R.classList.add("pronto"); suave = scrollY; requestAnimationFrame(quadro); });
  // para conferir por fora: em que página está e se já chegou
  window.toca = { get em() { return ativa; }, get indo() { return !!indo; } };
})();
