// const usuarios = [];

// function cadastrarUsuario(nome) {
//   usuarios.push(nome)
// }
// cadastrarUsuario("Maria");
// cadastrarUsuario("Luna");
// cadastrarUsuario("João");
// cadastrarUsuario("Cleitin");
// cadastrarUsuario("Pedro");
// console.log(usuarios)

// function listarUsuarios(nome) {
//   for(let i = 0; i < usuarios.length; i++) {
//     console.log(usuarios[i])
//   }
// }
// listarUsuarios()

// function removerUsuarios(nome) {
//   const indice = usuarios.indexOf(nome);

//   if(indice !== -1) {
//     usuarios.splice(indice, 1)
//     console.log(`${nome} foi removido com sucesso!`)
//   } else {
//     console.log(`${nome} não foi encontrado!`)
//   }
// }
// removerUsuarios("Maria")

// function buscarUsuario(nome) {

// }

const usuarios = [];

function cadastrarUsuario(nome) {
  usuarios.push(nome);
}

function listarUsuarios() {
  console.log("Lista de usuários:");

  for (let i = 0; i < usuarios.length; i++) {
    console.log(usuarios[i]);
  }
}

function removerUsuario(nome) {
  const indice = usuarios.indexOf(nome);

  if (indice !== -1) {
    usuarios.splice(indice, 1);
    console.log(`${nome} foi removido com sucesso!`);
  } else {
    console.log(`${nome} não foi encontrado.`);
  }
}

cadastrarUsuario("Maria");
cadastrarUsuario("Luna");
cadastrarUsuario("João");
cadastrarUsuario("Cleitin");
cadastrarUsuario("Pedro");

listarUsuarios();

removerUsuario("Maria");

listarUsuarios();