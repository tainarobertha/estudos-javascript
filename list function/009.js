// Maior número
function maiorNum(n1,n2) {
  if(n1 > n2 ) {
    return `${n1} é o número maior`;
  } else if (n2 > n1) {
    return `${n2} é o número maior`;
  } else {
    return 'Os números são iguais!'
  }
}
console.log(maiorNum(10,10))