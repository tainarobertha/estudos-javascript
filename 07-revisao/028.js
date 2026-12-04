const numeros = new Map();

numeros.set(10);
numeros.set(20);
numeros.set(30)
numeros.set(10)
numeros.set(40)
numeros.set(20)
numeros.set(50)

console.log("O número 30 existe: ", numeros.has(30))
console.log("Quantos números existem:", numeros.size);