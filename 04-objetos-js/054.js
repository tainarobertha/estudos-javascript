const usuarios = [
  {
    nome: "Luis",
    idade: 25,
    email: "luismelo@gmail.com"
  },

  {
    nome:"Pedro",
    idade: 32,
    email: "pedrolima@gmail.com"
  },

  {
    nome: "Felipe",
    idade: 26,
    email: "felipeluis@gmail.com"
  }
]

const user = usuarios.map(({nome})=> {
 return nome;
});

console.log(user);