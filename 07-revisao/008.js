const valores = [10,20,30,40];

const valor = valores.reduce((total, valor)=> {
  return total += valor
}, 0)

console.log(valor);