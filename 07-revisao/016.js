const usuario = {
  nome: "Tainá",
  idade: 22
};

const atualizarUser = {
  ...usuario,
  cidade: "Aracaju"
};

console.log(atualizarUser);