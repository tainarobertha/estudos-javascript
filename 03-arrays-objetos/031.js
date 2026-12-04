const maiorMenor = [20,50,80,150,30];

const maior = maiorMenor.some((num) => {
  return num > 100;
});

console.log(maior);