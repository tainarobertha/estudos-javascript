const usuarios = 
[
  {nome: "Maria", idade: 20},
  {nome: "João", idade: 18},
  {nome: "Pedro", idade: 30}
];

const encontrarUser = usuarios.find((usuario) => {
  return usuario.nome === "Pedro";
});

console.log(encontrarUser);