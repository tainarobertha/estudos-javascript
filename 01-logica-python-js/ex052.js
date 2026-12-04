const prompt = require("prompt-sync")();

let tot = 0;

let num = Number(prompt('Digite um número: '))

for(let i = 1; i < num; i++) {
  if(num % i == 0) {
    tot ++;
    
  }
}
console.log(`O número ${num} foi divisível ${tot} vezes`);

if (tot == 2) {
  console.log(`E por isso ele é PRIMO!`);

} else {
  console.log(`E por isso ele não é PRIMO`)
}