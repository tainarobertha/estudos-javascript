// Valor da casa
// # Salário do comprador
// # Quantidade de anos para pagar
// # A prestação mensal precisa ser ≤ 30% do salário

let valorCasa = 1800
let salario = 2500
let anos = 7

let prestacao = valorCasa / (anos * 12)
let limite = salario * 30 / 100

console.log(`Para pagar uma casa no valor de R$ ${valorCasa.toFixed(2)} em anos ${anos}`)

console.log(`A Prestação será de R$${prestacao.toFixed(2)}`)

if(prestacao <= limite) {
  console.log('Empréstimo aprovado!')
}else {
  console.log('Empréstimo Negado!');
}