const usuario = {
  nome: "Cleitin",
  idade: 23,
  email: "Cleitin123@gmail.com"
}

if(Object.keys(usuario).includes("email")) {
  console.log("O usuário possui email");
} else {
  console.log("O usuário não possui email");
}