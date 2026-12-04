const nomes = [
    "Ana",
    "Carlos",
    "Ana",
    "Maria",
    "Carlos",
    "Pedro",
    "Maria"
];

// Transformar o array em Set
const nomesUnicos = new Set(nomes);

// Transformar o Set novamente em Array
const novoArray = [...nomesUnicos];

console.log(novoArray);

console.log("Quantidade de nomes:", nomesUnicos.size);