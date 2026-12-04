const contatos = [];
// Cadastro de contatos
function cadastrarContatos() {
  contatos.push({
    nome: "Pedro",
    telefone: 7899854125,
    email: "pedro55@gmail.com",
    favorito: false
  }),

  contatos.push({
    nome: "Gabriel",
    telefone: 79999853358,
    email: "gabrielsilva@gmail.com",
    favorito: true
  }),

  contatos.push({
    nome: "João",
    telefone: 79999851023,
    email: "joãosilva@gmail.com",
    favorito: true
  })
};
cadastrarContatos();
console.log(contatos);

// Listar contatos
console.log("\n 👩🏻‍💻--- Lista de contatos ---");
function listarContatos() {
  const nomesCtt = contatos.forEach((contato)=> {
    console.log("Nome:",contato.nome);
    console.log("Telefone",contato.telefone);
    console.log("Email:",contato.email);
    console.log("Favorito:",contato.favorito);
    console.log("--------------")
  });
}
listarContatos();

// Buscar pelo nome
function buscandoNome(nome) {
  const contato = contatos.find((contato)=> {
    return contato.nome === nome;
  });

  if(contato) {
    console.log("== CONTATO ENCONTRADO ==")
    console.log("Nome:",contato.nome);
    console.log("Telefone:",contato.telefone);
    console.log("Email:",contato.email);
    console.log("Favorito:",contato.favorito);
  } else {
    console.log("Contato não encontrato!");
  }
}
buscandoNome("João");

// Remoover Contato 
console.log("\n-- Remoção de Contato! --");
function removerCtt(nome) {
  const indice = contatos.findIndex((contato)=> {
    return contato.nome === nome;
  });
  if(indice !== -1) {
    contatos.splice(indice,1)
    console.log("Contato removido com sucesso!");
  } else {
    console.log("Contato não encontrado!")
  }
}
removerCtt("João");

console.log("\n-- FAVORITOS --");
function favoritos() {
  const favoritos = contatos.filter((contato)=> {
    return contato.favorito === true;
  });

  if(favoritos.length === 0){
    console.log("Nenhum contato favorito encontrado.");
    return;
  }
  favoritos.forEach((contato)=> {
    console.log("Nome:",contato.nome);
    console.log("Telefone:",contato.telefone);
    console.log("Email:",contato.email);
    console.log("Favorito:",contato.favorito);
    console.log("-----------");
  })
}
favoritos();
