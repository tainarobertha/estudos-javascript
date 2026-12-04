const habitos = [
  
  {
   nome: "Ler a Bíblia",
   categoria: "Espiritual",
   diasRealizado: 5,
   metaSemanal: 7
  },
  {
    nome:"Treinar",
    categoria: "Saúde",
    diasRealizado: 3,
    metaSemanal: 4
  },

  {
    nome: "Estudar JavaScript",
    categoria: "Estudos",
    diasRealizado: 6,
    metaSemanal: 5
  }
];

// - Map
const situacaoHabitos = habitos.map((habito)=> {
  if(habito.diasRealizado >= habito.metaSemanal) {
    return{
      ...habito,
      situacao: "Concluído"
    };
  } else {
    return {
      ...habito,
      situacao: "Em andamento"
    };
  }
});
console.log("Situação de hábitos:");
console.log(situacaoHabitos);

// Filter
const habitosEstudos = habitos.filter((habito)=> {
  return habito.categoria === "Estudos";
});

console.log("Hábitos de Estudos:");
console.log(habitosEstudos);

// Find
function categoriasEstudos(nome) {
  const estudo = habitos.find((estudo)=> {
    return estudo.nome === nome;
  });
  console.log(estudo);
}
categoriasEstudos("Treinar");

// Reduce
 const quantidade = habitos.reduce((total, valor)=> {
    return total + valor.diasRealizado;
  }, 0)
  console.log(quantidade);

// Spread
const habitoOriginal = habitos[1];

const atualizando = {
  ...habitoOriginal,
  metaSemanal: 7
};
console.log(habitoOriginal);
console.log(atualizando);

function mostrarHabitos(...habitosRecebitos) {
  habitosRecebitos.forEach((habito)=> {
    console.log(habito.nome);
  });
}
mostrarHabitos(...habitos);