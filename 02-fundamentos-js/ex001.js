// Função simples
function ola() {
  console.log('Hello, Word!');
}
ola();

// Função com parâmetro
function saudacao(nome) {
  console.log(`Olá, ${nome}`)
}
saudacao('Tainá');


function parOuImpar(numero) {
  if (numero % 2 === 0) {
    console.log("Par");
  } else {
    console.log("Ímpar");
  }
}

parOuImpar(4); // Par
parOuImpar(3); // Ímpar