const idades = [12,18,25,15,30,10];

const maiorOuIgual = idades.filter((idade) => {
  return idade >= 18;
});

console.log(maiorOuIgual);