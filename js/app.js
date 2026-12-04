const KEY="infra-metro-v3",$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let S={o:{},d:{}},ls="pagar",ev="carnaval",qi=0,sc=0,ans=0,ok=0;
try{const r=JSON.parse(localStorage.getItem(KEY)||"{}");S.o=r.o||{};S.d=r.d||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const ic=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const brl=n=>n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});

const OPTS=[["big","Letra grande","Aumenta todos os textos","type"],["hc","Alto contraste","Preto com amarelo, mais fácil de ler","contrast"],["sp","Mais espaço no texto","Linhas e palavras mais afastadas","justify"],["rm","Menos movimento","Desliga animações e efeitos","pause"],["tts","Leitura em voz alta","Toque num passo para ouvi-lo","vol"]];

const L={
pagar:{n:"Pagar na catraca",t:"Pagar com cartão ou celular",i:"A aproximação é o jeito mais rápido de entrar. A tarifa de 2026 é de R$ 7,90 por trecho.",s:[
["card","Confira o meio de pagamento","Veja se o cartão de crédito ou débito tem o símbolo de aproximação (ondas), ou ative a carteira digital no celular."],
["wallet","Deixe só um cartão à mostra","Com dois cartões juntos, o leitor pode se confundir. Tire o cartão da carteira."],
["nfc","Aproxime do leitor","Encoste o cartão ou o celular no leitor, sem pressa, e espere a luz verde ou a mensagem de liberação."],
["call","Peça ajuda se precisar","Fale com um funcionário da estação ou ligue para o SAC, 0800 595 1111."]]},
recarga:{n:"Recarregar o Giro",t:"Recarregar o cartão Giro pelo celular",i:"Dá para colocar créditos pelo aplicativo ou pelo site do MetrôRio, sem entrar na fila.",s:[
["phone","Instale o aplicativo oficial","Procure “MetrôRio” na loja do celular (Android ou iOS) ou abra o site oficial."],
["access","Entre ou crie a sua conta","Preencha os dados pedidos e anote a senha em lugar seguro."],
["wallet","Escolha inserir créditos","Informe o valor, escolha a forma de pagamento e siga as orientações finais do aplicativo."],
["nfc","Use o cartão na catraca","Na viagem, aproxime o cartão Giro do leitor, como na outra lição."]]}};

const E={
carnaval:{n:"Carnaval",i:"cal",m:["Horário estendido, que pode chegar a 24 horas em dias de desfile e blocos.","A Linha 2 pode circular em trecho diferente do habitual.","Estações perto dos blocos recebem bilheteria e sinalização extras."],f:["Veja os horários no aplicativo antes de sair.","Escolha a estação mais próxima do bloco indicada pelo MetrôRio.","Recarregue o cartão ou pague por aproximação para evitar filas."]},
jogo:{n:"Jogo no Maracanã",i:"pin",m:["Linhas podem operar em trechos diferentes, como a Linha 2 entre Pavuna e Botafogo.","O embarque nas estações Maracanã e São Cristóvão pode ser estendido após a partida.","Demais estações podem aceitar só desembarque depois do horário normal."],f:["Planeje também a volta, antes de a partida terminar.","Consulte o “Planeje sua viagem” no site do MetrôRio.","Chegue com o pagamento resolvido para não parar na catraca."]},
show:{n:"Show ou festival",i:"vol",m:["Estações próximas ao evento podem funcionar 24 horas.","Pode haver venda de pulseira de retorno para voltar depois do show.","Reforço de trens em horários de pico do evento."],f:["Compre a pulseira de retorno, quando houver, no início do evento.","Veja onde fazer a transferência entre as linhas 1 e 2 naquele dia.","Use o aplicativo para acompanhar a operação em tempo real."]}};

const Q=[
["O que fazer na catraca ao pagar por aproximação?",["Aproximar o cartão ou celular do leitor e esperar a liberação","Inserir o cartão numa fenda","Digitar uma senha na catraca"],0],
["Onde posso colocar créditos no cartão Giro sem ir à bilheteria?",["Só em lojas de rua","No aplicativo ou no site do MetrôRio","Não é possível"],1],
["O que pode mudar em dias de grande evento?",["Nada muda","O valor da tarifa sobe sempre","Horários e trajetos das linhas"],2],
["Ficou com dúvida na estação. O que fazer?",["Desistir da viagem","Pedir ajuda a um funcionário ou ligar para o SAC","Esperar sem perguntar"],1]];

const T={card:["ok","Liberado. Pode passar pela catraca."],phone:["ok","Liberado. Pode passar pela catraca."],two:["er","Leitura confusa: dois meios de pagamento juntos. Deixe só um e tente de novo."],far:["er","Nada aconteceu: aproxime mais, a poucos centímetros do leitor."]};

const CF=[["tar","Tarifa do metrô (R$ por trecho)",7.9],["tr","Trechos por dia",2],["di","Dias de uso por mês",22],["km","Distância por trecho (km)",12],["cs","Consumo do carro (km por litro)",10],["pl","Preço do litro (R$)",6.2],["ex","Estacionamento e pedágio por dia (R$)",0]];

function ap(){const c=document.documentElement.classList;OPTS.forEach(o=>c.toggle(o[0],!!S.o[o[0]]))}
function rSw(){$("#sw").innerHTML=OPTS.map(o=>{const on=!!S.o[o[0]];return `<div class="row">${ic(o[3])}<div><b>${o[1]}</b><br><small>${o[2]}. <span>${on?"Ligado":"Desligado"}</span></small></div><button class="sw" role="switch" aria-checked="${on}" aria-label="${o[1]}" data-o="${o[0]}"></button></div>`}).join("")}
function say(t){if(!("speechSynthesis" in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="pt-BR";u.rate=.9;speechSynthesis.speak(u)}

function prog(){let tot=0,done=0;Object.keys(L).forEach(k=>L[k].s.forEach((_,i)=>{tot++;if(S.d[k+"-"+i])done++}));
$("#mb").style.width=Math.round(done/tot*100)+"%";$("#mt").textContent=`Seu progresso: ${done} de ${tot} passos entendidos`}
function rA(){const l=L[ls];$("#aprender").innerHTML=`<h2>${l.t}</h2><p class="lead">${l.i}</p><div class="tabs" role="tablist">`+Object.keys(L).map(k=>`<button class="tab" role="tab" aria-selected="${k===ls}" data-ls="${k}">${L[k].n}</button>`).join("")+`<button class="bt s say" data-say="1">${ic("vol")}Ouvir a lição</button></div><ol class="st">`+
l.s.map((s,i)=>`<li data-r="${ls}-${i}"><span class="ib">${ic(s[0])}</span><div><h3>Passo ${i+1}: ${s[1]}</h3><p>${s[2]}</p><label class="ck"><input type="checkbox" data-k="${ls}-${i}" ${S.d[ls+"-"+i]?"checked":""}> Entendi este passo</label></div></li>`).join("")+`</ol>`}
function rE(){const e=E[ev],li=a=>a.map(x=>`<li>${ic("check")}<span>${x}</span></li>`).join("");
$("#eventos").innerHTML=`<h2>Guia para dias de evento</h2><p class="lead">Escolha o tipo de evento para ver o que costuma mudar e como se preparar.</p><div class="tabs" role="tablist">`+Object.keys(E).map(k=>`<button class="tab" role="tab" aria-selected="${k===ev}" data-ev="${k}">${ic(E[k].i)}${E[k].n}</button>`).join("")+`</div><div class="cols"><div class="gl"><h3>O que pode mudar</h3><ul>${li(e.m)}</ul></div><div class="gl"><h3>O que fazer</h3><ul>${li(e.f)}</ul></div></div><div class="note">${ic("swap")}<span>A transferência entre as linhas 1 e 2 pode acontecer em trechos diferentes a cada evento. Confira no aplicativo.</span></div>`}
function calc(){const v={};CF.forEach(c=>v[c[0]]=Math.max(0,parseFloat($("#c-"+c[0]).value)||0));
const n=v.tr*v.di,m=n*v.tar,km=n*v.km,c=(v.cs?km/v.cs*v.pl:0)+v.ex*v.di,mx=Math.max(m,c,1),d=c-m,co=Math.round(km*.17);
$("#cr").innerHTML=`<div class="br">${ic("train")}<span>Metrô por mês</span><b>${brl(m)}</b><div class="bar" style="grid-column:1/3"><i style="width:${m/mx*100}%"></i></div></div><div class="br">${ic("car")}<span>Carro por mês (combustível e extras)</span><b>${brl(c)}</b><div class="bar" style="grid-column:1/3"><i style="width:${c/mx*100}%"></i></div></div>`+
`<p class="big-n">${ic("wallet")}${d>0?`Diferença: ${brl(d)} a menos por mês no metrô`:"Com esses valores, o carro sai mais barato. Some estacionamento e pedágio para comparar melhor"}</p><p class="big-n">${ic("leaf")}Cerca de ${co.toLocaleString("pt-BR")} kg de CO₂ do carro evitados por mês, se o metrô substituir esses km</p>`}
function rQ(){const e=$("#quiz");if(qi>=Q.length){e.innerHTML=`<h2>Resultado do quiz</h2><p class="lead">Você acertou ${sc} de ${Q.length} perguntas. ${sc>=3?"Muito bem! Você já pode usar o metrô com mais segurança.":"Releia as lições com calma e tente de novo."}</p><div class="acts"><button class="bt" id="qr">Refazer o quiz</button></div>`;return}
const q=Q[qi];ans=0;e.innerHTML=`<h2>Quiz: pergunta ${qi+1} de ${Q.length}</h2><p class="lead">${q[0]}</p>`+q[1].map((o,i)=>`<button class="op" data-i="${i}">${o}</button>`).join("")+`<div class="fb" id="fb" role="status" aria-live="polite"></div>`}
function nav(){const h=(location.hash||"#inicio").slice(1),k=["inicio","aprender","eventos","calculadora","praticar"].includes(h)?h:"inicio";
$$("main>section").forEach(s=>s.classList.toggle("on",s.id===k));
$$("#nv a").forEach(a=>{a.getAttribute("href")==="#"+k?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")})}
function panel(o){$("#ap").hidden=!o;$("#apb").setAttribute("aria-expanded",o)}

document.addEventListener("click",e=>{const t=e.target.closest("button,li[data-r],a")||e.target;
if(t.id==="apb"){panel($("#ap").hidden);return}
if(!t.closest("#ap")&&!$("#ap").hidden)panel(false);
const d=t.dataset||{};
if(d.o){S.o[d.o]=!S.o[d.o];t.setAttribute("aria-checked",!!S.o[d.o]);t.parentElement.querySelector("small span").textContent=S.o[d.o]?"Ligado":"Desligado";save();ap();return}
if(d.ls){ls=d.ls;rA();return}
if(d.ev){ev=d.ev;rE();return}
if(d.say){const l=L[ls];say(l.t+". "+l.s.map((s,i)=>`Passo ${i+1}. ${s[1]}. ${s[2]}`).join(" "));return}
if(d.r&&S.o.tts&&e.target.type!=="checkbox"){const[k,i]=d.r.split("-"),s=L[k].s[i];say(`${s[1]}. ${s[2]}`)}
if(d.t){const r=T[d.t];$("#lt").className="lt "+r[0];$("#vm").textContent=r[1];if(r[0]==="ok")ok++;$("#tc").textContent=`Entradas liberadas no treino: ${ok}`}
if(t.classList.contains("op")&&!ans){ans=1;const q=Q[qi],c=+d.i===q[2];if(c)sc++;t.classList.add(c?"ok":"no");$$(".op")[q[2]].classList.add("ok");
$("#fb").innerHTML=(c?"Certo! ":"Quase. A resposta certa está em verde. ")+`<br><br><button class="bt" id="qn">${qi+1<Q.length?"Próxima pergunta":"Ver resultado"}</button>`}
if(t.id==="qn"){qi++;rQ()}
if(t.id==="qr"){qi=0;sc=0;rQ()}});
document.addEventListener("change",e=>{const k=e.target.dataset.k;if(!k)return;S.d[k]=e.target.checked?1:0;save();prog()});
document.addEventListener("input",e=>{if(e.target.id&&e.target.id.startsWith("c-"))calc()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#ap").hidden){panel(false);$("#apb").focus()}});
addEventListener("hashchange",nav);
$("#cf").innerHTML=CF.map(c=>`<div><label for="c-${c[0]}">${c[1]}</label><input id="c-${c[0]}" type="number" inputmode="decimal" min="0" step="any" value="${c[2]}"></div>`).join("");
rSw();rA();rE();calc();rQ();ap();prog();nav();
