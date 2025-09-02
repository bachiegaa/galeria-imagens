// Seleciona elementos principais
const imgDestaque = document.querySelector(".destaque img");
const btnVoltar = document.getElementById("voltar");
const btnAvancar = document.getElementById("avancar");
const miniaturas = document.querySelectorAll(".miniaturas img");

// Array de imagens (puxado das miniaturas)
const imagens = Array.from(miniaturas).map(img => img.src);
let indiceAtual = 0;


// Função para atualizar a imagem de destaque
function mostrarImagem(indice) {
  indiceAtual = indice;
  imgDestaque.src = imagens[indiceAtual];
  imgDestaque.alt = miniaturas[indiceAtual].alt;

  // Atualiza estilo das miniaturas (destaque)
  miniaturas.forEach((thumb, i) => {
    thumb.classList.toggle("ativa", i === indiceAtual);
  });
}

// Avançar
btnAvancar.addEventListener("click", () => {
  let novoIndice = (indiceAtual + 1) % imagens.length;
  mostrarImagem(novoIndice);
});

// Voltar
btnVoltar.addEventListener("click", () => {
  let novoIndice = (indiceAtual - 1 + imagens.length) % imagens.length;
  mostrarImagem(novoIndice);
});

// Clique nas miniaturas
miniaturas.forEach((thumb, i) => {
  thumb.addEventListener("click", () => {
    mostrarImagem(i);
  });
});

// Inicializa com a primeira imagem
mostrarImagem(0);
