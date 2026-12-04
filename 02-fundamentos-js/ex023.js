const dobro = (num) => num * 2

console.log(dobro(5))

// PAR OU ÍMPAR
const parOuImpar = (num) => {
  if(num % 2 === 0) {
    return 'PAR';
  } else {
    return 'ÍMPAR'
  }
}
console.log(parOuImpar(7));


const saudacao = (nome) => `Olá, ${nome}`
console.log(saudacao('Tainá'))