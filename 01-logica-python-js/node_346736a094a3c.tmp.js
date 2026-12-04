const prompt = require("prompt-sync")();

let preco = Number(prompt('Preço das compras: R$'))
console.log(`FORMAS DE PAGAMENTO
[1] À vista dinheiro/cheque
[2] À vista cartão
[3] 2x no cartão
[4] 3x ou mais no cartão `
);

let opcao = Number(prompt('Qual é a opção: '))