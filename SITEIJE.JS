const botao = document.querySelector(".botao-sanduiche");
const menu = document.querySelector(".menu");

botao.addEventListener("click", function () {
    menu.classList.toggle("ativo");
    botao.classList.toggle("ativo");
});