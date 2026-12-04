// Número par ou ímpar
function parImpar(num) {
  if(num % 2 === 0) {
    return 'Par!';
  } else {
    return 'Ímpar!'
  }
}
console.log(parImpar(8))