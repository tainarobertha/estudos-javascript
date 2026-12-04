let peso = 43.50;
let altura = 1.53;
let imc = peso / (altura ** 2)
console.log(`O IMC dessa pessoa é de ${imc.toFixed(2)}`);

if(imc < 18.5) {
  console.log('Você está abaixo do peso!')
} else if( imc >= 18.5 && imc < 25) {
  console.log('Você está no seu peso ideal!')
} else if(imc <= 25 && imc < 30) {
  console.log('Você está em sobrepeso!')
} else if(imc <= 30 && imc < 40) {
  console.log('Você está em obesidade!')
} else if(imc >= 40) {
  console.log('Você está em obesidade mórbida, CUIDADO!!')
}