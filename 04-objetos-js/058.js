const habito = {
  nome: "Estudar JavaScript",
  categoria: "Estudos",
  diasRealizados: 5,
  metaSemanal: 7
};

const habitoAtualizado = {
  ...habito,
  diasRealizados: 6
};

console.log("Hábitos Original:");
console.log(habito);

console.log("------------");

console.log("Hábitos Atualizado:");
console.log(habitoAtualizado);
