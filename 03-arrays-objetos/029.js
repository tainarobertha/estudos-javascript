const numeros = [10,20,30,40];

const somar = numeros.reduce((cont,numero) => {
  return cont + numero;
}, 0)

console.log(somar);