const prompt = require("prompt-sync")();

let preco = Number(prompt('Preço das compras: R$'))
console.log(`FORMAS DE PAGAMENTO
[1] À vista dinheiro/cheque
[2] À vista cartão
[3] 2x no cartão
[4] 3x ou mais no cartão `
);

let opcao = Number(prompt('Qual é a opção: '))

let total;
let parcela;
let totalPacr;

if(opcao == 1) {
  total = preco - (preco * 10 / 100);
} else if(opcao == 2) {
  total = preco - (preco * 5 / 100)
} else if (opcao == 3) {
  total = preco
  parcela = total / 2
  console.log(`Sua compra será parcelada em 2x de R$${parcela} SEM JUROS.`)
} else if(opcao == 4) {
  total = preco + (preco * 20 / 100);
  totalPacr = Number(prompt('Quantas parcelas? '))
  parcela = total / totalPacr
  console.log(`Sua compra será parcelada em ${parcela}x com juros`);
} else {
  total = preco
  console.log('OPÇÃO INVÁLIDA DE PAGAMENTO, TENTE NOVAMENTE!');
console.log(`Sua compra de R$${preco} vai custar ${total} no final!`)
}