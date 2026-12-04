const usuario = {
  nome: "Cleitin",
  idade: 25,
  casado: false,
  adm: false

}

if(Object.values(usuario).includes(true)) {
  console.log("O usuário é administrador.")
} else {
    console.log("O usuário não é administrador")
}