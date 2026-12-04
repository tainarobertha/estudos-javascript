const prompt = require("prompt-sync")();
let num = Number(prompt('Digite um número inteiro: '))

console.log(`
Escolha uma das bases para conversão:
[ 1 ] Converter para BINÁRIO
[ 2 ] Converter para OCTAL
[ 3 ] Converter para HEXADECIMAL
  `)

let opcao = Number(prompt('Sua opção: '))

if(opcao == 1) {
  console.log(`${num} convertido para BINÁRIO é igual a ${num.toString(2)}`);
} else if(opcao == 2) {
  console.log(`${num} convertido para OCTAL é igual a ${num.toString(8)}`)
} else if( opcao == 3) {
  console.log(`${num} convertido para HEXADECIMAL é igual a ${num.toString(16)}`)
}