// OBJETIVO DO PROGRAMA = PEDIR AO USUARIO PARA DIGITAR SEU SEXO [M/F]
// ENQUANTO ELE N DIGITAR O SEXO CORRETO , IRÁ PEDIR PRA DIGITAR CORRETAMENTE

const prompt = require("prompt-sync")();

let sexo = '';
sexo = prompt('Digite seu sexo [M/F]: ');

while (sexo.toLocaleUpperCase() !== 'M' && sexo.toLocaleUpperCase() !== 'F') {
  sexo = prompt('Dados inválidos! Digite os dados corretamente: ');
}

console.log('SEXO VÁLIDO:', sexo.toLocaleUpperCase());