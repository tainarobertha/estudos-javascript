const usuarios = [];

function cadastrarUsuario(nome) {
  usuarios.push(nome);
}

cadastrarUsuario("Maria");
cadastrarUsuario("Pedro");
cadastrarUsuario("Luna");
cadastrarUsuario("Lima");

console.log(usuarios)