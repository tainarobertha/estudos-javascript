const maior = function(a,b,c) {
  if(a > b && a > c) {
    return `${a} é o número maior`;
  } else if (b > a && b > c) {
     return `${b}  é o número maior`;
  } else {
    return `${c} é o número maior`;
  }
}
let resultado = maior(2,7,10);
console.log(resultado)