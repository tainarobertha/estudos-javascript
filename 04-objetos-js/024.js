const carro = {
  nome: "Onix",
  modelo: "Hatch",
  marca: "Chevrolet",
  ano: 2023
}

const chaves = Object.keys(carro);

for(let chave of chaves) {
  console.log(chave + ": " + carro[chave]);
}