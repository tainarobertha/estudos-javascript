const prompt = require('prompt-sync')();
let tot18 = 0;
let totH = 0;
let totM20 = 0;

while (true) {
  let idade = Number(prompt('Idade:'));

  let sexo = '';
  while (sexo !== 'M' && sexo !== 'F') {
    sexo = prompt('Sexo [M/F]:').trim().toUpperCase()[0];
  }

  if (idade >= 18) {
    tot18++;
  }

  if (sexo === 'M') {
    totH++;
  }

  if (sexo === 'F' && idade < 20) {
    totM20++;
  }

  let resp = '';
  while (resp !== 'S' && resp !== 'N') {
    resp = prompt('Quer continuar [S/N]:').trim().toUpperCase()[0];
  }

  if (resp === 'N') {
    break;
  }
}

console.log(`Total de pessoas com 18 anos ou mais: ${tot18}`);
console.log(`Ao todo temos ${totH} homens cadastrados.`);
console.log(`E temos ${totM20} mulheres com menos de 20 anos.`);
