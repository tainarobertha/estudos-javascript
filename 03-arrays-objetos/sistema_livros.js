const livros = [];

function cadastrarLivro(nome) {
  livros.push(nome);
}
cadastrarLivro("Hobbi");
cadastrarLivro("Dom Casmurro");
cadastrarLivro("Clean Code");
cadastrarLivro("Harry Potter")
cadastrarLivro("Os segredos da mente milionária");
console.log(livros)

console.log(" ==== LIVROS ====")

function listarLivros() {
  for(let i = 0; i < livros.length; i++) {
    console.log(livros[i]);
    
  }
}
listarLivros();

console.log("\n=== Buscando... ===")

function buscaLivro(nome) {
  if(livros.includes(nome)) {
    console.log("Livro encontrado!")
  } else {
    console.log("Livro não encontrado!")
  }
}
buscaLivro("Hobbi");

function removerLivro(nome) {
  const indice = livros.indexOf(nome);

  if(indice !== -1) {
    livros.splice(indice, 1)
    console.log(`${nome} foi removido com sucesso!`)
  } else {
    console.log("Livro não encontrado!")
  }
}
removerLivro("Hobbi")
listarLivros();

console.log("\n === Quantidade de livros ===")

function quantidadeLivros() {
 console.log("Total de livros:", livros.length)
}
quantidadeLivros();