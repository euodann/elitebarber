const botao = document.querySelector(".botao-menu");
const menuLateral = document.querySelector(".menu-hamburguer");
const background = document.querySelector(".background");
const overlayTitle = document.querySelector(".overlay-title");

botao.addEventListener("click", () => {
  menuLateral.classList.toggle("ativo");
  botao.classList.toggle("ativo");
  background.classList.toggle("ativo");
  overlayTitle.classList.toggle("ativo");
});

background.addEventListener("click", () => {
  menuLateral.classList.toggle("ativo");
  botao.classList.toggle("ativo");
  background.classList.toggle("ativo");
  overlayTitle.classList.toggle("ativo");
});
