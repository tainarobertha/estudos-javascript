const sistemaFuncionario = [
  { nome: "Ana", salario: 3000 },
  { nome: "Carlos", salario: 5000 },
  { nome: "Maria", salario: 2500 }
];

// Mostrar nomes
const nomes = sistemaFuncionario.map((sistema) => {
  return sistema.nome;
});

// Maior salário
const funcionarios = sistemaFuncionario.sort((a, b) => {
  return b.salario - a.salario;
});

// Comparação de valores
const valorAlto = sistemaFuncionario.some((sistema) => {
  return sistema.salario > 4000;
});

// Soma dos salários
const mediaSalarial = sistemaFuncionario.reduce((acumulador, salarioAtual) => {
  return acumulador + salarioAtual.salario;
}, 0);

// Média salarial
const media = mediaSalarial / sistemaFuncionario.length;

console.log("---- FUNCIONÁRIOS ----");
console.log(nomes);

console.log("\n---- MAIOR SALÁRIO ----");
console.log(funcionarios[0]);

console.log("\n---- QUEM GANHA MAIS DE 4K ----");
console.log("Tem alguém que ganha mais de 4K:", valorAlto);

console.log("\n---- SOMA TOTAL DOS SALÁRIOS ----");
console.log("Valor total: R$", mediaSalarial);

console.log("\n---- MÉDIA SALARIAL ----");
console.log("Média salarial: R$", media);