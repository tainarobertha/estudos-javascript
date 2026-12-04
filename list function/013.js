function somarArray(numeros) {
  let total = 0;
  for(let i = 0; i < numeros.length; i++) {
    total = total + numeros[i];
  }
  return total;
}
let resultado = somarArray([1,2,4,5])
console.log(resultado);