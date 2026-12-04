const usuarios = new Set();

usuarios.add("Ravi");
usuarios.add("Carlos");
usuarios.add("Maria");

function user(nome) {
  if(usuarios.has(nome)) {
    return "O Usuário está cadastrado!"
  } else {
    return "Usuário não encontrado!"
  }
}

console.log(user("Ravi"));
console.log(user("Pedro"));