const prompt = require("prompt-sync")();

let num = Number(prompt("Digite um número inteiro: "));

console.log(`
Escolha uma das bases para conversão:
[ 1 ] Converter para BINÁRIO
[ 2 ] Converter para OCTAL
[ 3 ] Converter para HEXADECIMAL
`);