const numeros = [10,60,45,90,20,80];

let contador = 0;

for(let i = 1; i < numeros.length; i++) {
  if(numeros[i] > 50) {
    console.log(numeros[i])
    contador++;
  }
}

console.log("Os numeros maiores que 50 são:", contador)