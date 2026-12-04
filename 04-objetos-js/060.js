const atualizacaoHabitos = {
  nome: "Ler livro",
  categoria: "Desenvolvimento pessoal",
  dias: 5,
  metaSemanal: 15
}

const atualizado = {
  ...atualizacaoHabitos,
  dias: 10

};

console.log("Hábito Original:");
console.log(atualizacaoHabitos);

console.log("Hábito Atualizado:");
console.log(atualizado);