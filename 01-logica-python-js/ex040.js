let nota1 = 3;
let nota2 = 10;
let media = (nota1 + nota2) / 2

console.log(`Nota ${nota1} e nota ${nota2} a média será de ${media}`)


if(media <= 5) {
  console.log('REPROVADO')
}else if (media >= 5 && media < 7) {
  console.log('RECUPERAÇÃO')
} else if (media >= 7) {
  console.log('APROVADO! PARABÉNS')
}