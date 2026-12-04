// const usuarios = [];

// function cadastrarUsuarios(nome) {
//  usuarios.push(nome);

// }
// cadastrarUsuarios("Maria");
// cadastrarUsuarios("Pedro");
// cadastrarUsuarios("João");
// cadastrarUsuarios("Joselina");
// console.log(usuarios);


// function listarUsuarios () {
//  for(let i = 0; i < usuarios.length; i++) {
//    console.log(usuarios[i])
//  }
// }
// listarUsuarios();

// function buscarUsuarios(nome) {
//  if(usuarios.includes(nome)) {
//   console.log("Usuário encontrado");
//  } else {
//   console.log("Usuário não encontrado")
//  }
// }

// function removerUsuarios(nome) {

// }

const usuarios = [];

function cadastroUsuarios(nome) {
  usuarios.push(nome);
}
cadastroUsuarios("TAINÁ")
cadastroUsuarios("LIMA")
console.log(usuarios)

console.log("--- LISTA DE USUARIOS ---")

function listarUsuarios(nome) {
  for(let i = 0; i < usuarios.length; i++) {
    console.log(usuarios[i])
  }
}
listarUsuarios();


function buscarUsuarios(nome) {
  if(usuarios.includes(nome)) {
    console.log("Usuario Encontrado!")
  } else {
    console.log("Usuário não encontrado!")
  }
}
buscarUsuarios("Márcia")