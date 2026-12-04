const nomes = ["João", "Wesley", "Marina", "Joca"];

const nomeEncontrado = nomes.find((nomee)=> {
  return nomee === "João";
});

console.log(nomeEncontrado);

const nomeNaoEncontrado = nomes.find((nomee)=> {
  return nomee === "Tainá";
});

console.log(nomeNaoEncontrado);