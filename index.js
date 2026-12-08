/* DADOS DA TRILHA */
const MODULOS = [
  { tipo: "Aula",      titulo: "Primeiros passos",        texto: "O que é investir e por que o dinheiro parado perde valor." },
  { tipo: "Simulação", titulo: "Juros compostos",         texto: "Veja o dinheiro crescendo mês a mês num gráfico." },
  { tipo: "Simulação", titulo: "Poupança vs. renda fixa", texto: "Compare onde o seu dinheiro rende mais." },
  { tipo: "Simulação", titulo: "Ações na bolsa",          texto: "Compre e venda ações de empresas fictícias." },
  { tipo: "Simulação", titulo: "Diversificação",          texto: "Monte uma carteira e entenda por que não pôr tudo num só lugar." },
  { tipo: "Cenário",   titulo: "Crises e inflação",       texto: "Reaja a uma crise e veja o resultado da sua decisão." },
  { tipo: "Desafio",   titulo: "Desafio final",           texto: "Dobre o saldo sem perder mais de 10%." }
];

const SALDO_INICIAL = 10000;
const XP_POR_MODULO = 50;
const XP_POR_NIVEL = 100;
const CHAVE = "investv";
const DICA_PADRAO = "Aqui você treina com dinheiro de mentira. Errar não custa nada!";

/* ELEMENTOS */
const elOla = document.querySelector("#ola");
const elSaldo = document.querySelector("#saldo");
const elNivel = document.querySelector("#nivel");
const elTitulo = document.querySelector("#proximoTitulo");
const elTexto = document.querySelector("#proximoTexto");
const elBarra = document.querySelector("#barra");
const elBarraTexto = document.querySelector("#barraTexto");
const elDica = document.querySelector("#dica");
const elTrilha = document.querySelector("#trilha");
const btnContinuar = document.querySelector("#continuarBtn");
const btnReiniciar = document.querySelector("#reiniciar");
const btnSair = document.querySelector("#sair");
const linksMenu = document.querySelectorAll(".menu nav a");

/* ESTADO (fica salvo no navegador) */
function estadoPadrao() {
  return { concluidos: 0, saldo: SALDO_INICIAL };
}

function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    if (salvo && typeof salvo.concluidos === "number") return salvo;
  } catch (e) {}
  return estadoPadrao();
}

function salvar() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(estado));
  } catch (e) {}
}

let estado = carregar();

/* FORMATAR DINHEIRO */
function moeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/* EFEITO: saldo contando de 0 até o valor */
function animarSaldo(valor) {
  const inicio = performance.now();
  const duracao = 800;

  function passo(agora) {
    const t = Math.min((agora - inicio) / duracao, 1);
    elSaldo.textContent = moeda(valor * t);
    if (t < 1) requestAnimationFrame(passo);
  }

  requestAnimationFrame(passo);
}

/* EFEITO: mascote fala uma frase e depois volta ao normal */
let timerDica;

function falar(mensagem) {
  elDica.textContent = mensagem;
  elDica.classList.remove("trocando");
  void elDica.offsetWidth; /* reinicia a animação */
  elDica.classList.add("trocando");

  clearTimeout(timerDica);
  timerDica = setTimeout(() => {
    elDica.textContent = DICA_PADRAO;
  }, 3000);
}

/* EFEITO: card balança quando está bloqueado */
function tremer(card) {
  card.classList.remove("tremendo");
  void card.offsetWidth;
  card.classList.add("tremendo");
}

/* EFEITO: confete caindo pela tela */
function confete() {
  const cores = ["#8d099e", "#c36ad6", "#2ecc8f", "#ffffff", "#a020f0"];
  const caixa = document.createElement("div");
  caixa.className = "confete-caixa";

  for (let i = 0; i < 120; i++) {
    const pedaco = document.createElement("i");
    pedaco.style.left = Math.random() * 100 + "vw";
    pedaco.style.background = cores[Math.floor(Math.random() * cores.length)];
    pedaco.style.animationDuration = 2 + Math.random() * 2 + "s";
    pedaco.style.animationDelay = Math.random() * 0.8 + "s";
    pedaco.style.setProperty("--giro", Math.random() * 720 - 360 + "deg");
    pedaco.style.setProperty("--lado", Math.random() * 160 - 80 + "px");
    caixa.appendChild(pedaco);
  }

  document.body.appendChild(caixa);

  /* remove o confete depois que termina */
  setTimeout(() => caixa.remove(), 5000);
}

/* DESENHA A TELA */
function desenhar(animar) {
  const total = MODULOS.length;
  const feitos = Math.min(estado.concluidos, total);
  const percentual = Math.round((feitos / total) * 100);
  const xp = feitos * XP_POR_MODULO;
  const nivel = Math.floor(xp / XP_POR_NIVEL) + 1;

  /* topo */
  let nome = "";
  try {
    nome = localStorage.getItem("usuario") || "";
  } catch (e) {}

  elOla.textContent = nome ? "Olá, " + nome + "!" : "Olá!";
  elNivel.textContent = "Nível " + nivel + " · " + xp + " XP";

  if (animar) {
    animarSaldo(estado.saldo);
  } else {
    elSaldo.textContent = moeda(estado.saldo);
  }

  /* card "continue de onde parou" */
  const proximo = MODULOS[feitos];

  if (proximo) {
    elTitulo.textContent = proximo.titulo;
    elTexto.textContent = proximo.texto;
    btnContinuar.disabled = false;
    btnContinuar.textContent = "Continuar";
  } else {
    elTitulo.textContent = "Trilha concluída!";
    elTexto.textContent = "Você terminou todos os módulos. Parabéns!";
    btnContinuar.disabled = true;
    btnContinuar.textContent = "Concluído";
  }

  elBarraTexto.textContent = feitos + " de " + total + " módulos concluídos (" + percentual + "%)";

  /* barra: na primeira vez enche do zero, depois só ajusta */
  if (animar) {
    elBarra.style.width = "0%";
    setTimeout(() => {
      elBarra.style.width = percentual + "%";
    }, 50);
  } else {
    elBarra.style.width = percentual + "%";
  }

  /* trilha */
  elTrilha.innerHTML = "";

  MODULOS.forEach((modulo, i) => {
    const card = document.createElement("div");
    card.className = "card";

    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta";
    etiqueta.textContent = modulo.tipo;

    const titulo = document.createElement("h3");
    titulo.textContent = modulo.titulo;

    const texto = document.createElement("p");
    texto.textContent = modulo.texto;

    card.append(etiqueta, titulo, texto);

    /* efeito: cards aparecendo um depois do outro */
    if (animar) {
      card.classList.add("entrando");
      card.style.animationDelay = i * 80 + "ms";
    }

    if (i < feitos) {
      card.classList.add("concluido");
      card.addEventListener("click", () => falar("Esse módulo você já concluiu!"));
    } else if (i > feitos) {
      card.classList.add("bloqueado");
      card.addEventListener("click", () => {
        tremer(card);
        falar("Conclua o módulo anterior para liberar este.");
      });
    } else {
      card.tabIndex = 0;
      card.addEventListener("click", concluirModulo);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          concluirModulo();
        }
      });
    }

    elTrilha.appendChild(card);
  });
}

/* BOTÕES */
function concluirModulo() {
  if (estado.concluidos >= MODULOS.length) return;

  estado.concluidos++;
  salvar();
  desenhar(false);

  if (estado.concluidos >= MODULOS.length) {
    falar("Parabéns! Você terminou a trilha toda! 🎉");
    confete();
  } else {
    falar("Módulo concluído! +" + XP_POR_MODULO + " XP 🎉");
  }

  /* Quando tiver as páginas dos módulos, troque por:
     window.location.href = "modulo" + (estado.concluidos + 1) + ".html"; */
}

btnContinuar.addEventListener("click", concluirModulo);

btnReiniciar.addEventListener("click", () => {
  if (confirm("Reiniciar saldo e progresso?")) {
    estado = estadoPadrao();
    salvar();
    desenhar(true);
    falar("Tudo zerado! Vamos recomeçar 🚀");
  }
});

btnSair.addEventListener("click", () => {
  if (confirm("Deseja sair?")) {
    window.location.href = "login.html";
  }
});

/* MENU: links sem página ainda avisam o mascote */
linksMenu.forEach((link) => {
  if (link.getAttribute("href") === "#") {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      falar("Essa área ainda está em construção!");
    });
  }
});

/* COMEÇA */
desenhar(true);