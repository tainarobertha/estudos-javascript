const soma = function(num) {
  let total = 0;
  for(let i = 0; i < num; i++) {
    if (i % 2 === 0) {
      total += i
    }
  }
  return total;
 
}
let resultado = soma(10)
 console.log(`A soma total dos valores é de ${resultado}`)