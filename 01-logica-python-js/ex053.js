const prompt = require("prompt-sync")();

let frase = prompt('Digite uma frase: ').trim().toUpperCase();
let palavras = frase.split(/\s+/)

let junto = palavras.join('');


let inverso = '';
for(let i = junto.length -1; i>= 0; i--) {
    inverso += junto[i];
}

console.log(`O inverso de ${junto} é ${inverso}`);


if(inverso === junto) {
  console.log('Temos um PALINDROMO');
} else {
  console.log('Não é um PALINDROMO!')
}