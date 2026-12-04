const prompt = require('prompt-sync')();

console.log('--- LOJÃO SUPER BARATO ---');

let total = 0;
let totMil = 0;
let menor = 0;
let cont = 0;
let barato = '';

while (true) {
  let produto = prompt('Nome do produto: ');
  let preco = Number(prompt('Preço R$: '));

  cont++;
  total += preco;

  if (preco > 1000) {
    totMil++;
  }

  if (cont === 1 || preco < menor) {
    menor = preco;
    barato = produto;
  }

  let resp = '';
  while (resp !== 'S' && resp !== 'N') {
    resp = prompt('Quer continuar [S/N]: ')
      .trim()
      .toUpperCase()
      .charAt(0);
  }

  if (resp === 'N') {
    break;
  }
}

console.log('---------- Fim do programa! ----------');
console.log(`O total da compra foi de R$${total.toFixed(2)}`);
console.log(`Temos ${totMil} produtos custando mais de R$1000.00`);
console.log(`O produto mais barato foi ${barato} que custa R$${menor.toFixed(2)}`);
