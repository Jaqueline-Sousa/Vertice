document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("modalAula");
    const fecharBtn = document.getElementById("fecharModal");
    const concluirBtn = document.getElementById("concluirAulaBtn");
    const reiniciarBtn = document.getElementById("reiniciar");
    const modalEtiqueta = document.getElementById("modalEtiqueta");
    const modalTitulo = document.getElementById("modalTitulo");
    const modalDescricao = document.getElementById("modalDescricao");
    const modalConteudo = document.getElementById("modalConteudo");
  
    const saldoEl = document.getElementById("saldo");
    const barraEl = document.getElementById("barra");
    const barraTextoEl = document.getElementById("barraTexto");
    const cards = Array.from(document.querySelectorAll("#trilha .card"));
  
    if (!modal || !concluirBtn || cards.length === 0) return;
  
    const conteudosAulas = {
      "Primeiros passos": "A inflação reduz o poder de compra do dinheiro parado na conta. Investir ajuda seu patrimônio a acompanhar e superar esse efeito no longo prazo.",
      "Juros compostos": "Juros compostos incidem sobre o valor inicial mais os juros acumulados dos períodos anteriores, gerando crescimento exponencial com o tempo.",
      "Renda fixa e Tesouro": "Títulos públicos e CDBs seguem regras claras de remuneração e costumam oferecer maior previsibilidade e segurança para reservas e metas.",
      "Ações e dividendos": "Ao comprar uma ação, você se torna sócio de uma parte da empresa e pode participar da valorização do negócio e da distribuição de lucros.",
      "Diversificação e risco": "Espalhar recursos entre diferentes classes de ativos reduz o impacto de uma queda isolada em um único setor ou investimento."
    };
  
    function parseMoeda(texto) {
      const limpo = (texto || "").replace(/[^\d,.-]/g, "").replace(/\./g, "").replace(",", ".");
      const num = Number(limpo);
      return Number.isNaN(num) ? 10000 : num;
    }
  
    function formatarMoeda(valor) {
      return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    }
  
    const saldoInicial = saldoEl ? parseMoeda(saldoEl.textContent) : 10000;
    let saldoAtual = saldoInicial;
    let cardAtivo = null;
  
    function atualizarBarra() {
      if (!barraEl || !barraTextoEl) return;
      const concluidos = cards.filter((c) => c.classList.contains("concluido")).length;
      const total = cards.length;
      const pct = Math.round((concluidos / total) * 100);
      barraEl.style.width = `${pct}%`;
      barraTextoEl.textContent = `${concluidos} de ${total} aulas concluídas (${pct}%)`;
    }
  
    function abrirModal(card) {
      cardAtivo = card;
      const etiqueta = card.querySelector(".etiqueta")?.textContent || "Aula";
      const titulo = card.querySelector("h3")?.textContent || "Aula";
      const descricao = card.querySelector("p")?.textContent || "";
      const custo = Number(card.dataset.custo) || 0;
  
      modalEtiqueta.textContent = etiqueta;
      modalTitulo.textContent = titulo;
      modalDescricao.textContent = descricao;
      modalConteudo.textContent = conteudosAulas[titulo] || "Conteúdo da aula em preparação.";
  
      const jaConcluida = card.classList.contains("concluido");
      concluirBtn.disabled = jaConcluida;
      concluirBtn.textContent = jaConcluida
        ? "Aula já concluída"
        : `Concluir aula (-${formatarMoeda(custo)})`;
  
      modal.classList.add("aberto");
      modal.setAttribute("aria-hidden", "false");
    }
  
    function fecharModal() {
      modal.classList.remove("aberto");
      modal.setAttribute("aria-hidden", "true");
      cardAtivo = null;
    }
  
    function reiniciarProgresso() {
      saldoAtual = saldoInicial;
      if (saldoEl) saldoEl.textContent = formatarMoeda(saldoAtual);
  
      cards.forEach((card) => {
        card.classList.remove("concluido", "bloqueado", "tremendo");
      });
  
      fecharModal();
      atualizarBarra();
    }
    
  
    cards.forEach((card) => {
      card.addEventListener("click", () => abrirModal(card));
    });
  
    concluirBtn.addEventListener("click", () => {
      if (!cardAtivo || cardAtivo.classList.contains("concluido")) return;
  
      const custo = Number(cardAtivo.dataset.custo) || 0;
      if (saldoAtual < custo) {
        modalConteudo.textContent = "Saldo virtual insuficiente para concluir esta aula.";
        return;
      }
  
      saldoAtual -= custo;
      if (saldoEl) saldoEl.textContent = formatarMoeda(saldoAtual);
      cardAtivo.classList.add("concluido");
      cardAtivo.classList.remove("bloqueado");
  
      atualizarBarra();
      fecharModal();
    });
  
    if (reiniciarBtn) {
      reiniciarBtn.addEventListener("click", reiniciarProgresso);
    }
  
    fecharBtn?.addEventListener("click", fecharModal);
  
    modal.addEventListener("click", (e) => {
      if (e.target === modal) fecharModal();
    });
  
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("aberto")) {
        fecharModal();
      }
    });
  
    atualizarBarra();
  });