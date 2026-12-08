const usuario = {
  nome: "Carlos",
  idade: 25,
  endereco: {
    cidade: "Aracaju",
    estado: "Sergipe",
  },
};

console.log(usuario.nome);
console.log(usuario.endereco.cidade);

// Optional Chaining / resultará erro e o programa para
// console.log(usuario.telefone.numero);

console.log(usuario.telefone?.numero);

console.log("\n-- Em Arrays");

const usuarios = ["Pedro", "Jão", "Carlos"];

console.log(usuarios?.[0]);
console.log(usuarios?.[1]);
console.log(usuarios?.[5]);
