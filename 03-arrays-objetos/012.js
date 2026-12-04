const numeros = [50,10,80,30,90];

let menor = numeros[0];

for(let i = 1; i < numeros.length; i++) {
  if(numeros[i] < menor) {
    menor = numeros[i];
  }
}
console.log("O menor número é:", menor);