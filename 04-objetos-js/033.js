const usuario = {
  nome: "Lucas",
  idade: 25,
  email: "lucas125@gmail.com",
  curso: "Administração",
  duracao: 1.5
}

for (let [chave, valor] of Object.entries(usuario)) {
  if(chave === "idade") {
    console.log("A idade do usuário é: " + valor);
  } 
  if(chave === "email") {
    console.log("O email do usuário é: " + valor);
  }
}