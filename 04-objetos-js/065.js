const habitosSaude = ["Treinar", "Beber água"];
const habitosEstudos = ["Estudar Js", "Fazer projetos"];

const todosHabitos = [
  ...habitosEstudos,
  ...habitosSaude
];

console.log(todosHabitos)
console.log("Total de Hábitos:",todosHabitos.length);