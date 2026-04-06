// ===== MODAL =====
function abrirModal(tipo) {
  const modal = document.getElementById("modal");
  const conteudo = document.getElementById("modal-content");

  modal.style.display = "flex";

  if (tipo === "picanha") {
    conteudo.innerHTML = `
      <img src="./img/picanha-1.jpg">
      <img src="./img/picanha-2.jpg">
    `;
  }

  else if (tipo === "costela") {
    conteudo.innerHTML = `
      <img src="./img/costela.jpg">
      <img src="./img/costela2.jpg">
    `;
  }

  else if (tipo === "alcatra") {
    conteudo.innerHTML = `
      <img src="./img/alcatra.jpg">
      <img src="./img/alcatra2.jpg">
    `;
  }
}

// ===== FECHAR MODAL (X) =====
document.querySelector(".fechar").onclick = function () {
  document.getElementById("modal").style.display = "none";
};

// ===== FECHAR CLICANDO FORA =====
window.onclick = function (event) {
  const modal = document.getElementById("modal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};

// ===== ANIMAÇÃO AO ROLAR (EFEITO PROFISSIONAL) =====
const elementos = document.querySelectorAll("section, .card");

function animarScroll() {
  const alturaTela = window.innerHeight;

  elementos.forEach((el) => {
    const posicao = el.getBoundingClientRect().top;

    if (posicao < alturaTela - 100) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
}

// estado inicial (escondido)
elementos.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(40px)";
  el.style.transition = "0.6s";
});

window.addEventListener("scroll", animarScroll);

// dispara ao carregar
animarScroll();
