let meuArray = []; 

function cadastro (nome, idade) {
  const novoUser = {nome: nome, idade: idade}
  meuArray.push(novoUser);
}

function listaUser() {
  for(let novoUser of meuArray) {
    console.log(`Nome: ${novoUser.nome}, Idade: ${novoUser.idade}`)
  }
}

cadastro("Lucas", 20);
cadastro("Maria", 35);
cadastro("Tainá", 20)

listaUser();

function buscarUsuario(nome) {
  const usuarioEncontrado = meuArray.find(novoUser => novoUser.nome === nome);
  
  if(usuarioEncontrado) {
    console.log(`Usuário encontrado: Nome: ${usuarioEncontrado.nome}, Idade: ${usuarioEncontrado.idade}`);
  } else {
    console.log("Usuario não encontrado.")
  }
}

function removerUsuarios(nome) {
  // 2. Corrigido aqui: novoUser.nome !== nome
  meuArray = meuArray.filter(novoUser => novoUser.nome !== nome); 

  console.log(`\nUsuário "${nome}" foi removido do sistema.`)
}

// Testando o sistema completo
cadastro("Matheus", 20);
cadastro("Ana", 25);
cadastro("Lucas", 19);

console.log("\n--- LISTA ANTES DE REMOVER ---");
listaUser();

buscarUsuario("Ana");
buscarUsuario("Pedro");

removerUsuarios("Matheus");

console.log("\n--- LISTA DEPOIS DE REMOVER ---");
listaUser();