//Script para mudar a imagem ao passar o mouse
const img = document.getElementById("img");

const imagemOriginal = "assets/ovopascoa2.png"; //Variável para a imagem original
const imagemHover = "assets/ovopascoa1.png"; //Variável para a imagem ao passar o mouse

img.addEventListener("mouseenter", () => {
  img.src = imagemHover; //Comando que procura a imagem de hover
});
// Passando o mouse por cima, a imagem muda para a imagem de hover
img.addEventListener("mouseleave", () => {
  img.src = imagemOriginal; //Comando que procura a imagem original
});
// Retornando a imagem original ao tirar o mouse de cima
