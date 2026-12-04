const biblioteca = [

{
  titulo: "O Hobbit",
  autor: "J. R. R. Tolkien",
  ano: 1937,
  categoria: "Fantasia",
  disponivel: true
},

{
  titulo: "Harry Potter e a Pedra Filosofal",
  autor: "J. K. Rowling",
  ano: 1997,
  categoria: "Fantasia",
  disponivel: false
},

{
  titulo: "O Pequeno Príncipe",
  autor: "Antoine de Saint-Exupéry",
  ano: 1943,
  categoria: "Infantil",
  disponivel: true
},

{
  titulo: "Dom Casmurro",
  autor: "Machado de Assis",
  ano: 1899,
  categoria: "Romance",
  disponivel: false
},

{
  titulo: "1984",
  autor: "George Orwell",
  ano: 1949,
  categoria: "Ficção",
  disponivel: true
}

];


// - LISTAR LIVROS

function mostrarLivros() {

  biblioteca.forEach((livro) => {

  console.log("Título:", livro.titulo);
  console.log("Autor:", livro.autor);
  console.log("Ano:", livro.ano);
  console.log("Categoria:", livro.categoria);
  console.log("Disponível:", livro.disponivel);
  console.log("--------------");

  });

}

console.log("-- Livros cadastrados --");

mostrarLivros();


// - BUSCAR LIVRO
function buscarLivro(nome) {

  const livros = biblioteca.find((livro) => {
    return livro.titulo === nome;
  });

  if (livros) {
    console.log(`O livro ${livros.titulo} foi localizado!`);

  } else {
    console.log("Livro não localizado!");
  }
}

console.log("\n-- Localização de livro --");
buscarLivro("Dom Casmurro");


// - ADICIONAR LIVRO
function adicionarLivro() {

  biblioteca.push({

    titulo: "As 48 leis do poder",
    autor: "Robert Greene",
    ano: 1998,
    categoria: "Desenvolvimento pessoal",
    disponivel: false

  });

}
console.log("\n-- Novo livro adicionado --");
adicionarLivro();
console.log(biblioteca[biblioteca.length - 1]);


// - ALTERAR DISPONIBILIDADE
function alterarDisponibilidade(nome) {
  const disponibilidadeLivro = biblioteca.find((livro) => {
    return livro.titulo === nome;
  });

  if(disponibilidadeLivro) {
    disponibilidadeLivro.disponivel = !disponibilidadeLivro.disponivel;

    console.log(`A disponibilidade de "${disponibilidadeLivro.titulo}" foi alterada!`);

  } else {
    console.log("Livro não encontrado!");
  }

}
console.log("\n-- Alteração da disponibilidade --");
alterarDisponibilidade("O Hobbit");


// - EXIBIR VALORES
function exibirValores(livro) {

  const valores = Object.values(livro);

  valores.forEach((valor) => {
    console.log(valor);
  });

}

const livro = biblioteca.find((livro) => {
  return livro.titulo === "O Hobbit";
});

console.log("\n-- Valores do livro --");
exibirValores(livro);


// - EXIBIR INFORMAÇÕES
function exibirInformacoes(livro) {

  const informacoes = Object.entries(livro);

  informacoes.forEach((info) => {

    console.log(`${info[0]}: ${info[1]}`);

  });

}

const livrop = biblioteca.find((livro) => {
  return livro.titulo === "O Hobbit";
});

console.log("\n-- Informações do livro --");

exibirInformacoes(livrop);