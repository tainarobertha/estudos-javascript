// Spread com arrays
const habitosManha = ["Ler a Bíblia", "Beber água"];
const habitosNoite = ["Estudar JavaScript", "Treinar"];

const todosHabitos = [
  ...habitosManha,
  ...habitosNoite
];

console.log("Todos os Hábitos:");
console.log(todosHabitos);

console.log("-------------");

console.log("Hábitos da Manhã:");
console.log(habitosManha);

console.log("----------");

console.log("Hábitos da Noite:");
console.log(habitosNoite);

const nomes = ["Tainá", "João","Pedro"];

const novosNome = [...nomes, "Maria"];

console.log(novosNome);