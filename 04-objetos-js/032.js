// Exercício 2 — Percorrer chave e valor

const aluno = {
    nome: "Carlos",
    idade: 22,
    curso: "JavaScript",
    nota: 8.5
};

for (let [chave, valor] of Object.entries(aluno)) {
    console.log(chave + ": " + valor);
}