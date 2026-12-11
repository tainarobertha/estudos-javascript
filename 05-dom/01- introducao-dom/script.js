// EXERCÍCIO 01 — Selecionando elementos
const titulo1 = document.querySelectorAll("h1");
const titulo2 = document.getElementById("title2");
const paragrafos = document.getElementsByClassName("paragrafo");

console.log(titulo1);
console.log(titulo2);
console.log(paragrafos);

// EXERCÍCIO 02 — Alterando textos
titulo1[0].textContent = "Meu primeiro projeto com DOM";
titulo2.textContent = "Aprendendo JavaScript na prática!";
paragrafos[0].textContent = "Estou evoluindo a cada dia!";

// EXERCÍCIO 03 — Trabalhando com índices
console.log(paragrafos[0].textContent);
console.log(paragrafos[1].textContent);
paragrafos[1].textContent = "Constância leva ao sucesso!";
console.log(paragrafos.length);

// EXERCÍCIO 04 — Manipulando links
const link = document.getElementById("link");

console.log(link.href);

link.href = "https://www.youtube.com";
link.textContent = "Acessar YouTube";
