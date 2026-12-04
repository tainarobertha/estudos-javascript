const prompt = require("prompt-sync")()

// Entrada - receber dados 
let local = prompt('Para onde deseja ir viajar: ')
let pessoas = Number(prompt('Quantas pessoas irão: '))
let passagem = Number(prompt('Qual é o preço da passagem: '))
let valorEntregue = Number(prompt('Qual valor foi entregue para pagar a passagem: '))

console.log(`Você irá para ${local} com ${pessoas} pessoas!`)
console.log('--------- === --------')
// Processamento
// const passagem = 8.50;
let gasto = pessoas * passagem * 2 // Ida e volta
let troco = valorEntregue - gasto;
let passagemPorPess = gasto / pessoas;

console.log(`Cada pessoa deverá pagar o valor de R$${passagemPorPess.toFixed(2)} incluido ida e volta`)

  // Validação e saída
  if(valorEntregue >= gasto) {
    console.log(`O seu gasto total foi de R$${gasto.toFixed(2)} reais!`)
     console.log(`Seu troco é de R$ ${troco.toFixed(2)}.`)
  } else {
    console.log(`Valor insuficiente! Faltam R$ ${(gasto - valorEntregue).toFixed(2)} para pagar a passagem.`)
  }



