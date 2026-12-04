const usuario = {
  nome: "Tainá",
  idade: 20,
  idade: "Aracaju"
};

const atualizarUser = {
  ...usuario,
  idade: 21
 
};

console.log(usuario)
console.log(atualizarUser);