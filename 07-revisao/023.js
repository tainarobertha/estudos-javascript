const carro = {
  marca: "Toyota",
  modelo: "Corolla",
  ano: 2020
};

const carroNovo = {
  ...carro,
  ano: 2024,
  cor: "Preto"
};

console.log(carroNovo)