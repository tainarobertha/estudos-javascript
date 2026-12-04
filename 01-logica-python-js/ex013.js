// Programa que diz qual vai ser o salário atual do funcionário com 15% a mais

let salario = 1550;
let novoS = salario + (salario * 15 / 100);
console.log(`O funcionário que recebia o salário com o total de R$${salario} irá passar a receber o valor de R$${novoS.toFixed(2)} com 15% a mais!`);