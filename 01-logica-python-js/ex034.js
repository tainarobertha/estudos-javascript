let salario = 1000;
let novo;
if(salario <= 1250) {
   novo = salario + (salario * 15 / 100)
} else {
  novo = salario + (salario * 10 / 100)
}

console.log(`Quem ganhava R$${salario.toFixed(2)} passa a ganhar R$${novo.toFixed(2)} agora`)
