const usuario = {
  nome: "Luis",
  idade: 26,
  endereco: {
    cidade: "Máceio"
  }
}

console.log(usuario.nome);
console.log(usuario.endereco?.cidade);
console.log(usuario.telefone?.numero);