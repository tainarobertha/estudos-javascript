const ano = new Date().getFullYear(); // pega o ano atual
let nascimento = 2006;
let idade = ano - nascimento

console.log(`O atleta tem ${idade} anos!`)

if(idade <= 9) {
  console.log('CLASSIFICAÇÃO: MIRIM')
}else if (idade <= 14) {
  console.log('CLASSIFICAÇÃO: INFANTIL')
} else if(idade <= 19) {
  console.log('CLASSIFICAÇÃO: JUNIOR')
} else if( idade <= 25) {
  console.log('CLASSIFICAÇAÕ: SÊNIOR')
} else {
  console.log('CLASSIFICAÇÃO: MASTER')
}