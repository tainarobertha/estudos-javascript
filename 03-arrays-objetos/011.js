const numeros = [50,10,80,30,90];

let maior = numeros[0];

for(let i = 1; i < numeros.length; i++) {
  if(numeros[i] > maior) {
    maior = numeros[i];
  }
}

console.log("O maior números é:", maior)