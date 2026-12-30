// Por dentro: uma entrada em cada projeto abre a história, as funções, o caminho e com o que foi feito.
(() => {
const P=PROJETOS,D=document.createElement("dialog");D.className="dentro";D.setAttribute("aria-labelledby","pd-t");document.body.append(D);
const motoDaCena=$(".moto"),MOTO=`<svg viewBox="${motoDaCena.getAttribute("viewBox")}" aria-hidden="true">${motoDaCena.innerHTML}</svg>`;
let rel,chave;
/* onde fica cada etapa no desenho: [esquerda %, altura %] */
const LUG={casa:[[13,34],[38,56],[63,40],[87,60]],notas:[[14,42],[38,60],[62,40],[86,58]],fin:[[13.5,0],[38,0],[62,0],[86.5,0]],carro:[[13,22],[38,22],[63,22],[87,22]],promo:[[14,0],[38,0],[62,0],[86,0]],viag:[[11,80],[37,56],[63,62],[88,38]],tri:[[12,76],[38,48],[64,74],[88,46]],treino:[[13,50],[31.500,50],[50,50],[68.5,50],[87,50]],hs:[[17,50],[40,50],[63,50],[87,50]],auto:[[13,0],[38,0],[63,0],[87,0]],rede:[[13,50],[38,50],[63,50],[87,50]],copia:[[13,46],[37,46],[61,46],[84,46]],tele:[[14,34],[38,64],[62,34],[86,64]],est:[[13,34],[38,62],[63,36],[87,64]]};
const F={auto:'<path d="M-10 222H1010M-10 282H1010"/><path class="rolos" d="M-10 252H1010"/>',rede:'<path d="M-10 150H190L212 150 226 70 246 236 262 150H440L462 150 476 60 496 244 512 150H690L712 150 726 70 746 236 762 150H1010"/>',carro:'<path d="M0 270H1000"/>',viag:'<path d="M-20 262C60 262 90 246 110 240S300 160 370 168 540 196 630 186 800 130 880 114 990 60 1030 30"/>',est:'<path d="M175 106C240 96 300 120 335 160M335 160l-22-6M335 160l-4-26M425 190C490 196 550 160 588 124M588 124l-24 6M588 124l-4 26M675 104C740 100 800 130 838 166M838 166l-24-4M838 166l-6-24"/>',
 hs:["casa","treino","notas","fin","carro","promo","viag","tri"].map((c,i)=>`<path style="stroke:rgb(var(--${c}-t))" d="M-10 ${15+i*38}C80 ${15+i*38} 60 150 170 150"/>`).join("")+'<path d="M170 150H1010"/>'};
function camino(k,p){const n=p.cam[1].length;if(p.g==="trab")return`<div class="cam c-trab" role="group" aria-label="Etapas"><i></i><i>A</i><i>B</i><i>C</i><i>D</i><i class="d-ln">1</i>${p.cam[1].map((x,i)=>`<button type="button" aria-label="${i+1}, ${x[0]}">${i+1}</button>`).join("")}</div>`;
 const c=p.g==="est"?"est":k,l=LUG[c],alt=c==="treino"?[44,58,72,86,100]:[92,86,76,48];
 let f=F[c]||"",mov="";if(c==="carro")mov=`<div class="movel">${MOTO}</div>`;if(c==="viag")mov='<div class="movel"><svg viewBox="0 0 40 40"><use href="#i-aviao"/></svg></div>';if(c==="tri")mov='<div class="movel"><svg class="logo" viewBox="60 34 136 188"><use href="#logo"/></svg></div>';
 return`<div class="cam c-${c}" role="group" aria-label="Etapas">${f?`<svg class="fundo" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">${f}</svg>`:c==="tri"?'<svg class="fundo pegs" aria-hidden="true"></svg>':""}${c==="promo"?"<b>seu preço</b>":""}${mov}${p.cam[1].map((x,i)=>`<button type="button" aria-label="${i+1}, ${x[0]}" style="--px:${l[i][0]}%;--py:${l[i][1]}%;--h:${alt[i]}%;--r:${[-5,4,-3,6][i%4]}deg;--n:${p.niv?.[i]??0}"><span>${c==="promo"?"R$ "+p.pr[i]:i+1}</span></button>`).join("")}</div>`}
function pegadas(){const s=$(".pegs",D);if(!s)return;const w=s.clientWidth,h=s.clientHeight,l=LUG.tri.map(([x,y])=>[x*w/100,y*h/100]);let o="";l.slice(0,-1).forEach((a,i)=>{const b=l[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),g=w>900?1:.52,r=w>900?66:36,n=Math.max(1,Math.floor((L-2*r)/(w>900?78:34)));for(let j=0;j<n;j++){const d=(r+(j+.5)*(L-2*r)/n)/L;o+=`<use href="#pegada" transform="translate(${a[0]+(b[0]-a[0])*d} ${a[1]+(b[1]-a[1])*d}) rotate(${Math.atan2(b[1]-a[1],b[0]-a[0])*57.3-90}) scale(${g})"/>`}});s.innerHTML=o}
const TIT={app:["O problema","O que pensei","O que facilita"],trab:["De onde veio","O que pensei","O que facilita"],est:["De onde veio","O que pensei","O que facilita"]};
function monta(k){const p=P[k];chave=k;clearInterval(rel);const app=p.g==="app",[a,b]=[p.antes,p.depois],ORD=Object.keys(P).filter(x=>P[x].g===p.g&&P[x].s===p.s),prox=ORD[(ORD.indexOf(k)+1)%ORD.length];
 D.className=`dentro d-${p.g}${D.classList.contains("d-aberta")?" d-aberta":""}`;D.style.setProperty("--a",app?`var(--${p.cor})`:"");D.style.setProperty("--t",app?`var(--${p.tinta??p.cor+"-t"})`:"");if(!app){D.style.removeProperty("--a");D.style.removeProperty("--t")}
 const faz=app?`<section class="pd faz com-fone"><h2>O que ele faz</h2><div><div class="lista" style="--qtd:${p.faz.length}">${p.faz.map((f,i)=>`<button type="button" aria-pressed="${!i}">${ic(f[0])}${f[1]}<p>${f[2]}</p></button>`).join("")}</div><p class="agora-diz" aria-live="polite">${p.faz[0][2]}</p></div><div class="fone"><div class="st"><b>18:02</b><i></i></div>${p.faz.map((f,i)=>`<div class="tela${i?"":" d-on"}">${f[3]}</div>`).join("")}</div></section>`
 :`<section class="pd faz"><h2>Antes e depois</h2><div class="ad"><div class="ant"><h3>${a[0]}</h3><table class="${p.g==="est"&&a[1][0].length<2||a[1][0].length<2||k==="caixa"?"so":""}">${a[1].map(l=>`<tr>${l.map(c=>`<td${c==="#REF!"?' class="ruim"':""}>${c}</td>`).join("")}</tr>`).join("")}</table><p>${a[2]}</p></div><div class="dep"><h3>${b[0]}</h3><ul>${b[1].map(([x,y])=>`<li><span>${x}</span><b>${y}</b></li>`).join("")}</ul><p>${ic("check")}${b[2]}</p></div></div></section>`;
 D.innerHTML=`<div class="sai"><button type="button" aria-label="Fechar">${ic("x")}</button></div><section class="pd"><h1 id="pd-t" tabindex="-1"><span>${p.nome}</span>${app?'<span class="fina">por dentro</span>':""}</h1><p class="sub">${p.sub}</p></section><section class="pd origem"><ol>${p.hist.map((x,i)=>`<li><h3>${TIT[p.g][i]}</h3><p>${x}</p></li>`).join("")}</ol></section>${faz}<section class="pd rota-d"><h2>${p.cam[0]}</h2>${camino(k,p)}<div class="passo-t"></div></section><section class="pd d-feito"><h2>Feito com</h2><dl>${p.feito.map(([x,y])=>`<div><dt>${x}</dt><dd>${y}</dd></div>`).join("")}</dl>${p.nota?`<p class="nota">${p.nota}</p>`:""}<div class="fim-n"><button type="button" data-fecha>Voltar</button>${prox===k?"":`<button type="button" class="leve-b" data-prox="${prox}">Próximo: ${P[prox].nome}</button>`}</div></section>`;
 $(".sai button").onclick=$("[data-fecha]").onclick=fecha;const px=$("[data-prox]",D);if(px)px.onclick=e=>{const k=e.currentTarget.dataset.prox;if(naPilha)marca("replaceState",{dentro:k});mostra(k)};
 liga(p)}
/* abrir e fechar: o botão voltar do celular também fecha */
let relogio=0;
function mostra(k,b){clearTimeout(relogio);const r=b?.getBoundingClientRect();monta(k);if(r?.width){D.style.setProperty("--x",r.left+r.width/2+"px");D.style.setProperty("--y",r.top+r.height/2+"px")}if(!D.open)D.showModal();D.scrollTop=0;void D.offsetWidth;D.classList.add("d-aberta");$("#pd-t").focus({preventScroll:true});pegadas();relogio=setTimeout(()=>R.classList.add("em-dentro"),anima?900:0)}
/* dentro de uma moldura o navegador pode recusar o histórico: aí a tela abre e fecha sem ele */
let naPilha=false;
const marca=(como,v)=>{try{history[como](v,"");return true}catch{return false}};
/* cada entrada diz como a tela nova é recortada (d) e a borda que vai junto (l) */
const L=document.createElement("div");L.className="camada";L.setAttribute("aria-hidden","true");L.innerHTML="<i></i>";document.body.append(L);
const SUAVE="cubic-bezier(.6,0,.2,1)",DOBRA="cubic-bezier(.5,0,.3,1)";
const JEITO={
 toca(b){const r=$(".buraco i",b).getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,m=Math.hypot(innerWidth,innerHeight)*1.25,e=(p,q)=>`ellipse(${p}px ${q}px at ${x}px ${y}px)`;return{d:[e(r.width/2,r.height/2),e(m,m)],l:[e(r.width/2+4,r.height/2+4),e(m*1.12,m*1.12)],vai:820,volta:640,easing:SUAVE}},
 /* de célula em célula, como quem arrasta a seleção */
 cel(b){const r=b.getBoundingClientRect(),W=innerWidth,H=innerHeight,n=9,q=(f,g)=>`inset(${[r.top,W-r.right,H-r.bottom,r.left].map(v=>Math.max(-g,v*(1-f)-g)+"px").join(" ")})`,f=[...Array(n+1)].map((_,i)=>1-(1-i/n)**1.7),K=g=>f.flatMap((v,i)=>i<n?[{clipPath:q(v,g),offset:i/n},{clipPath:q(f[i+1],g),offset:(i+.55)/n}]:[{clipPath:q(1,g),offset:1}]);return{d:K(0),l:K(4),vai:760,volta:560,easing:"linear"}},
 /* a dobra sobe na diagonal, e o verso da folha vai na frente */
 folha(b){const r=$(".vinco",b).getBoundingClientRect(),W=innerWidth,H=innerHeight,s0=r.width,y0=r.bottom,d=[],l=[],p=(...v)=>`polygon(${v.map(([x,y])=>`${x}px ${y}px`)})`;for(let i=0;i<=14;i++){const u=i/14,y=y0+(H-y0)*Math.min(1,u/.4),s=s0+(W+H-s0)*u**1.25;d.push(p([W,y-s],[W,y],[W-s,y]));l.push(p([W+1,y-s],[W-s,y+1],[W-s*.78,y-s*.78]))}return{d,l,vai:1050,volta:660,easing:DOBRA}}
};
let porta=null;
function corre({tipo,b},abrindo){
 const j=JEITO[tipo](b),o={duration:abrindo?j.vai:j.volta,easing:j.easing,direction:abrindo?"normal":"reverse",fill:"both"},q=v=>typeof v[0]==="string"?{clipPath:v}:v,i=$("i",L);
 [D,i].forEach(e=>e.getAnimations().forEach(x=>x.effect?.getKeyframes&&!x.transitionProperty&&!x.animationName&&x.cancel()));
 L.className=`camada vai l-${tipo}`;L.style.setProperty("--cor",getComputedStyle(b).getPropertyValue("--cor"));
 const a=D.animate(q(j.d),o),c=i.animate(q(j.l),o);
 a.onfinish=()=>{c.cancel();L.className="camada";if(abrindo)return a.cancel();D.addEventListener("close",()=>{a.cancel();delete D.dataset.porta;b.classList.remove("pulou");if(tipo==="toca"){b.classList.add("voltou");setTimeout(()=>b.classList.remove("voltou"),700)}},{once:true})};
}
let indo=false;
function entra(k,b,tipo){if(indo||D.open)return;const vai=()=>{indo=false;R.classList.add("ja-"+tipo);if(anima){porta={tipo,b};D.dataset.porta=tipo}abre(k,b);if(anima)corre(porta,true)};if(!anima||tipo!=="toca")return vai();indo=true;b.classList.add("pulou");setTimeout(vai,430)}
function abre(k,b){naPilha=marca("pushState",{dentro:k});mostra(k,b)}
let socorro=0;
function some(){naPilha=false;clearTimeout(socorro);if(porta){corre(porta,false);porta=null}clearTimeout(relogio);R.classList.remove("em-dentro");D.classList.remove("d-aberta");clearInterval(rel);solta=true;relogio=setTimeout(()=>D.close(),anima?700:0)}
function fecha(){if(!naPilha)return some();history.back();socorro=setTimeout(()=>D.classList.contains("d-aberta")&&naPilha&&some(),400)}
D.addEventListener("cancel",e=>{e.preventDefault();fecha()});
addEventListener("popstate",e=>{const k=e.state?.dentro;if(k&&P[k])mostra(k);else if(D.open)some()});
addEventListener("resize",()=>D.open&&pegadas());

let vaiPasso=()=>{},et=0,solta=true,visto=false,olho;
function liga(p){
 const B=$$(".lista button",D),T=$$(".tela",D);B.forEach((b,i)=>b.onclick=()=>{B.forEach((x,n)=>x.setAttribute("aria-pressed",n===i));T.forEach((t,n)=>t.classList.toggle("d-on",n===i));$(".agora-diz",D).textContent=p.faz[i][2];if(!anima&&$("canvas",T[i]))boneco(.8)});
 $$("[data-marca]",D).forEach(b=>b.onclick=()=>{b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");const t=b.closest(".tela"),L=$$("[data-marca]",t),f=$("[data-falta]",t),q=$("[data-prontas]",t),ok=x=>x.getAttribute("aria-pressed")==="true",n=L.filter(ok).length;if(f)f.textContent="R$ "+L.filter(x=>!ok(x)).reduce((s,x)=>s+ +$("small",x).textContent.split("R$ ")[1].replace(".",""),0).toLocaleString("pt-BR");if(q){q.textContent=`${n} de ${L.length}`;$(".bl .regua i",t).style.transform=`scaleX(${n/L.length})`}});
 const S=$$("[data-serie]",D);S.forEach((b,i)=>b.onclick=()=>{const ja=b.getAttribute("aria-pressed")==="true",n=ja?i:i+1,d=$("#desc");S.forEach((x,k)=>x.setAttribute("aria-pressed",k<n));$("#n").textContent=n;$("#reg").style.transform=`scaleX(${n/4})`;clearInterval(rel);if(n===4)return d.textContent="Exercício completo";if(ja)return d.textContent="Toque na próxima série";let s=60;const f=()=>d.textContent=s?`Descanso: ${s} s`:"Pode ir para a próxima";f();rel=setInterval(()=>{s--;f();if(!s)clearInterval(rel)},1000)});
 const CE={ler:["Abajur em 80%","Luz do teto e TV apagadas"],filme:["TV ligada, abajur em 10%","Persiana fechada"],dormir:["Tudo apagado, ar em 23 graus","Persiana fechada"]};$$("[data-cena]",D).forEach(b=>b.onclick=()=>{const c=b.dataset.cena;$("[data-quarto]",D).dataset.quarto=c;$$("[data-cena]",D).forEach(x=>x.setAttribute("aria-pressed",x===b));const l=$("[data-diz-cena]",D);$("b",l).textContent=CE[c][0];$("small",l).textContent=CE[c][1]});
 const sp=$("[data-separar]",D);if(sp)sp.onclick=()=>{const w=$("[data-separa]",D),v=w.dataset.separa==="1";w.dataset.separa=v?0:1;sp.textContent=v?"Separar em 3 notas":"Juntar de novo"};
 const g=$("#gasto");if(g)g.oninput=()=>{const v=+g.value;$("#gv").textContent=v;const r=Math.round((1000-v)/10);$("#lv").textContent=r;$("#lvr").style.transform=`scaleX(${r/100})`;$("#lvp").textContent=v?`por dia, se gastar R$ ${v}`:"por dia, nos próximos 10 dias"};
 const al=$("#alvo");if(al)al.oninput=()=>{$("#alv").textContent=al.value;$("#alp").textContent=+al.value>=289?"Chegou no seu preço":`Faltam R$ ${289-al.value} para o seu preço`};
 const cv=$("canvas",D);if(cv)ligaBoneco(cv);
 const H=$$(".cam button",D),X=$(".passo-t",D),mv=$(".movel",D);solta=!anima;
 vaiPasso=i=>{et=i;H.forEach((b,n)=>{b.classList.toggle("d-foi",n<i);n===i?b.setAttribute("aria-current","step"):b.removeAttribute("aria-current")});if(mv){mv.style.setProperty("--px",H[i].style.getPropertyValue("--px"));mv.style.setProperty("--py",H[i].style.getPropertyValue("--py"))}const[a,b,c]=p.cam[1][i];X.innerHTML=`<div><h3>${a}</h3><p>${b}</p></div><div class="dado">${c}</div>`;if(anima){X.classList.remove("novo");void X.offsetWidth;X.classList.add("novo")}};
 H.forEach((b,i)=>b.onclick=()=>{solta=true;X.setAttribute("aria-live","polite");vaiPasso(i)});vaiPasso(0);
 olho?.disconnect();visto=false;olho=new IntersectionObserver(e=>visto=e.at(-1).isIntersecting,{root:D,threshold:.6});olho.observe($(".cam",D));if(p.cor==="tri")requestAnimationFrame(pegadas)}
setInterval(()=>{if(!solta&&!Tela.parado&&visto&&D.classList.contains("d-aberta")){vaiPasso(et+1);if(et===P[chave].cam[1].length-1)solta=true}},3600);

/* boneco: juntas em 3D projetadas à mão, só para o mockup */
let C,x,giro=.7,pega=null,t0=0;
function ligaBoneco(c){C=c;x=c.getContext("2d");c.onpointerdown=e=>{pega=e.clientX;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(pega!=null){giro+=(e.clientX-pega)/90;pega=e.clientX;if(!anima)boneco(.8)}};c.onpointerup=c.onpointercancel=()=>pega=null}
function boneco(s){const w=C.clientWidth,h=C.clientHeight,k=Math.min(2,devicePixelRatio||1);if(!w)return;if(C.width!==w*k||C.height!==h*k){C.width=w*k;C.height=h*k}x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,w,h);
 const a=.5*s,b=1.42*s,c=.62*s,q=1.45*s,esc=h*.49,P=p=>{const X=p[0]*Math.cos(giro)+p[2]*Math.sin(giro),Z=-p[0]*Math.sin(giro)+p[2]*Math.cos(giro),f=4/(4-Z);return[w/2+X*esc*f,h*.92-p[1]*esc*f+Z*13,Z,f]};
 const L=[],o=(p,r,g,v)=>L.push([p,r,g,v]),hy=.1+.44*Math.cos(a)+.44*Math.cos(b),hz=.44*Math.sin(a)-.44*Math.sin(b),ch=[0,hy+.46*Math.cos(c),hz+.46*Math.sin(c)];
 for(const l of[-1,1]){const an=[.15*l,.08,0],jo=[.18*l,.1+.44*Math.cos(a),.44*Math.sin(a)],qu=[.11*l,hy,hz],om=[.21*l,ch[1],ch[2]],co=[.24*l,om[1]-.27*Math.cos(q),om[2]+.27*Math.sin(q)],ma=[.2*l,co[1]-.25*Math.cos(q),co[2]+.25*Math.sin(q)];
  o(an,[.16*l,.04,.19],.075);o(an,jo,.1);o(jo,qu,.155,1);o([.09*l,hy+.01,hz-.05],[.1*l,hy+.06,hz-.04],.17,1);o(om,co,.085);o(co,ma,.07);o([.08*l,hy+.1,hz+.02],[.1*l,ch[1]-.04,ch[2]],.2)}
 o([0,ch[1],ch[2]],[0,ch[1]+.12,ch[2]+.03],.09);o([0,ch[1]+.22,ch[2]+.05],[0,ch[1]+.27,ch[2]+.06],.17);
 x.fillStyle="rgb(165 227 59/.16)";x.beginPath();x.ellipse(w/2,h*.92,esc*.46,esc*.1,0,0,7);x.fill();x.lineCap="round";
 L.map(([p,r,g,v])=>[P(p),P(r),g,v]).sort((m,n)=>m[0][2]+m[1][2]-n[0][2]-n[1][2]).forEach(([m,n,g,v])=>{const z=(m[2]+n[2])/2,l=Math.max(0,Math.min(1,.62+z*.7));for(const[d,cor]of[[3,"rgb(20 29 9)"],[0,v?`rgb(${120+60*l} ${175+65*l} ${36+40*l})`:`rgb(${150+80*l} ${156+80*l} ${138+82*l})`]]){x.strokeStyle=cor;x.lineWidth=g*esc*(m[3]+n[3])/2+d;x.beginPath();x.moveTo(m[0],m[1]);x.lineTo(n[0],n[1]+.01);x.stroke()}})}
function anda(t){if(!Tela.parado&&C?.isConnected&&C.clientWidth&&D.classList.contains("d-aberta")){const dt=Math.min(50,t-t0);if(pega==null)giro+=dt/3800;boneco(.5-.5*Math.cos(t/900))}t0=t;requestAnimationFrame(anda)}if(anima)requestAnimationFrame(anda);

/* a entrada de cada projeto: a toca nos pessoais, a célula no trabalho, a folha nos estudos */
const dica=t=>`<span class="convite" aria-hidden="true">${t}</span>`,DESENHO={toca:()=>'<span class="buraco"><i></i><span class="espreita"><svg class="logo guarda" viewBox="60 34 136 188" aria-hidden="true"><use href="#logo-c"/></svg></span></span>'+dica("espia aqui"),cel:x=>`<span>${x}</span><i class="cur"></i>${dica("abre aqui")}`,folha:()=>'<span class="vinco"></span>'+dica("vira a folha")};
const poePorta=(onde,k,tipo="toca")=>{const b=document.createElement("button"),f=tipo==="cel"&&$(".formula",onde),x=f?f.textContent.trim():"";f&&f.remove();b.type="button";b.className=`por-dentro p-${tipo}${x.length>26?" longa":""}`;b.dataset.abre=k;b.setAttribute("aria-label",`Ver por dentro: ${P[k].nome}${x?`, feito com ${x.slice(1).trim()}`:""}`);b.innerHTML=DESENHO[tipo](x);b.onclick=()=>entra(k,b,tipo);onde.append(b)};
[["casa","casa"],["treino","treino"],["notas","notas"],["fin","fin"],["carro","carro"],["promo","promo"],["viag","viag"],["tri","tri"]].forEach(([c,k])=>poePorta($(`.m-${c} .dito`),k));
/* no celular, a toca sai do texto e fica embaixo da cena */
const larga=matchMedia("(min-width:900px)"),ajeita=()=>$$(".mundo").forEach(m=>(larga.matches?$(".dito",m):m).append($(".por-dentro",m)));
larga.addEventListener("change",ajeita);
["auto","rede","copia","tele"].forEach((k,i)=>poePorta($$(".ditos .dito")[i+1],k));
poePorta($(".junta .dito"),"hs");
["equip","hist","agente","caixa","painel"].forEach((k,i)=>poePorta($$(".obra-t")[i],k,"cel"));
poePorta($(".depois"),"barb","folha");
ajeita();
if(history.state?.dentro)marca("replaceState",null);
})();
