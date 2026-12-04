// Destructuring de Objetos
const usuario = {
  nome: "Robson",
  idade: 25,
  profissao: "Atendente de restaurante",
  cidade: "Aracaju"
};

const {nome, idade, profissao} = usuario;

console.log("Nome:", nome);
console.log("Idade:", idade);
console.log("Profissão:",profissao);