const parImpar = function(num) {
  if(num % 2 === 0) {
    return 'PAR';
  } else {
    return 'ÍMPAR';
  }
}
let resultado = parImpar(12);
console.log(resultado);