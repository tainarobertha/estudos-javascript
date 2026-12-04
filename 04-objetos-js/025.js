// Exercício 5 — Cadastro de aluno

const aluno = {
    nome: "Carlos",
    idade: 22,
    curso: "JavaScript",
    nivel: "Iniciante",
    situacao: "Ativo"
};

// 1. Mostrar todas as chaves

console.log("CHAVES DO OBJETO:");

const chaves = Object.keys(aluno);

for (let chave of chaves) {
    console.log(chave);
}


// 2. Mostrar a quantidade de propriedades

console.log("\nQUANTIDADE DE PROPRIEDADES:");

console.log(Object.keys(aluno).length);


// 3. Verificar se existe a propriedade "curso"

console.log("\nVERIFICANDO CURSO:");

if (Object.keys(aluno).includes("curso")) {
    console.log("O aluno possui a propriedade curso.");
} else {
    console.log("O aluno não possui a propriedade curso.");
}


// 4. Mostrar cada chave junto com seu valor

console.log("\nCHAVE E VALOR:");

for (let chave of Object.keys(aluno)) {
    console.log(chave + ": " + aluno[chave]);
}