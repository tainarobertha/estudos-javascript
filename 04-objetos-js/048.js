const pessoa = {
  nome: "Jão",
  idade: 17,
  cidade: "Alagoas"
};

function mostrarPessoa({nome, idade}) {
  console.log("Nome:",nome);
  console.log("Idade:",idade);
}

mostrarPessoa(pessoa);