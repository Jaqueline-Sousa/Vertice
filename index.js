/* ELEMENTOS */
const mascote = document.querySelector("#mascote");
const balao = document.querySelector(".balao");
const aviso = document.querySelector("#aviso-senha");
const campoUsuario = document.querySelector(".area-usuario input");
const campoEmail = document.querySelector('input[type="email"]');
const campoSenha = document.querySelector(".campo-senha input");
const olho = document.querySelector(".olho");
const botao = document.querySelector(".area-botao button");
const form = document.querySelector("form");

let timerBalao;

/* BALÃO DE AVISO */
function falar(texto, tempo = 3000) {
  balao.textContent = texto;
  balao.classList.add("visivel");
  clearTimeout(timerBalao);
  timerBalao = setTimeout(() => balao.classList.remove("visivel"), tempo);
}

/* MASCOTE PISCANDO */
setInterval(() => {
  mascote.classList.add("piscando");
  setTimeout(() => mascote.classList.remove("piscando"), 150);
}, 3500);

/* MASCOTE APONTA PARA OS CAMPOS DE TEXTO */
[campoUsuario, campoEmail].forEach((campo) => {
  if (!campo) return;
  campo.addEventListener("focus", () => mascote.classList.add("apontando"));
  campo.addEventListener("blur", () => mascote.classList.remove("apontando"));
});

/* SENHA: fecha os olhos se estiver escondida */
function senhaVisivel() {
  return campoSenha.type === "text";
}

campoSenha.addEventListener("focus", () => {
  if (!senhaVisivel()) {
    mascote.classList.add("forcando");
    falar("Não estou olhando!");
  }
});

campoSenha.addEventListener("blur", () => {
  mascote.classList.remove("forcando");
});

/* OLHINHO: mostrar/esconder senha */
olho.addEventListener("click", (e) => {
  e.preventDefault();

  const mostrar = campoSenha.type === "password";
  campoSenha.type = mostrar ? "text" : "password";
  olho.classList.toggle("ligado", mostrar);

  if (mostrar) {
    mascote.classList.remove("forcando");
    falar("Agora eu vejo a senha 👀");
  } else if (document.activeElement === campoSenha) {
    mascote.classList.add("forcando");
  }
});

/* AVISO DE SENHA FRACA */
campoSenha.addEventListener("input", () => {
  const senha = campoSenha.value;

  if (senha.length === 0) {
    aviso.textContent = "";
  } else if (senha.length < 6) {
    aviso.textContent = "Senha muito curta (mínimo 6 caracteres)";
  } else {
    aviso.textContent = "Senha ok ✔";
  }
});

/* CADASTRAR */
function cadastrar(e) {
  e.preventDefault();

  const usuario = campoUsuario ? campoUsuario.value.trim() : "";
  const email = campoEmail ? campoEmail.value.trim() : "";
  const senha = campoSenha.value;

  if (!usuario || !email || !senha) {
    falar("Preencha todos os campos!");
    return;
  }

  if (!email.includes("@")) {
    falar("Esse e-mail parece inválido.");
    return;
  }

  if (senha.length < 6) {
    falar("A senha precisa ter pelo menos 6 caracteres.");
    return;
  }

  mascote.classList.remove("forcando");
  mascote.classList.add("feliz");
  falar("Cadastro feito! Bem-vindo(a)!", 4000);

  setTimeout(() => mascote.classList.remove("feliz"), 3000);
}

if (form) {
  form.addEventListener("submit", cadastrar);
} else {
  botao.addEventListener("click", cadastrar);
}