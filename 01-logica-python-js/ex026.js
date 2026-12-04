let frase = "Deus está conosco";
let letra = "a";

// deixando tudo minúsculo para funcionar sempre
let fraseMin = frase.toLowerCase();
let letraMin = letra.toLowerCase();

let quantidade = fraseMin.split(letraMin).length - 1;

console.log(`A letra "${letra}" aparece ${quantidade} vezes.`);
