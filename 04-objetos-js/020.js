// Sistema de Biblioteca
const biblioteca =  [];

function cadastrarLivros() {
  biblioteca.push({
    titulo: "Hobbi",
    autor:  "J. R. R. Tolkien",
    ano: 1937,
    disponivel: true
  }),

  biblioteca.push({
    titulo: "Clean Code",
    autor: "Robert C. Martin",
    ano: 2008,
    disponivel: false
  }),

  biblioteca.push({
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    ano: 1899,
    disponivel: true
  })
}

cadastrarLivros()
console.log(biblioteca);


console.log("\n === LIVROS DISPONÍVEIS ===");
function listarLivros() {
  biblioteca.forEach((livro)=> {
   console.log("Título:",livro.titulo);
   console.log("Autor:", livro.autor);
   console.log("Ano:", livro.ano);
   console.log("Disponível:",livro.disponivel);
   console.log("------------------------")
  });
};
listarLivros();

console.log("\n=== Buscador de livros ===")
function buscarLivro(titulo) {
  const livro = biblioteca.find((livro)=> {
    return livro.titulo === titulo;
  });


  if(livro) {
    console.log("Livro encontrado!");
    console.log("Título:",livro.titulo);
    console.log("Autor:", livro.autor);
    console.log("Ano:", livro.ano);
    console.log("Disponível:",livro.disponivel);
  } else {
    console.log(`${titulo} não foi localizado!`)
  }
}

buscarLivro("Hobbi");

// Remover Livros
function removerLivros(titulo) {
  const indice = biblioteca.findIndex((livro)=> {
    return livro.titulo === titulo;
  });

  if(indice !== -1) {
    biblioteca.splice(indice, 1);
    console.log(`${titulo} foi removido com sucesso!`);
  } else{
    console.log(`${titulo} não foi removido!`)
  }
}
removerLivros("Clean Code");

console.log("\n === BIBLIOTECA ATUALIZADA ===");

biblioteca.forEach((livro)=> {
  console.log("Título:", livro.titulo);
  console.log("Autor:", livro.autor);
  console.log("Ano:", livro.ano);
  console.log("Disponível:", livro.disponivel);
  console.log("----------------------------");
})

function livrosDisponivel() {
  const disponiveis = biblioteca.filter((livro)=> {
    return livro.disponivel === true;
  });
  console.log(disponiveis);
}
livrosDisponivel();


function livrosEmprestados() {
  const emprestados = biblioteca.filter((emprestado)=> {
    return emprestado.disponivel === false;
  });
  console.log(emprestados);
}
livrosEmprestados();


console.log("=== ORDEM DE LIVROS ===")
function ordenacao() {
  const ordenando = biblioteca.sort((a,b)=> {
    return b.ano - a.ano;
  });
  console.log(ordenando);
}
ordenacao();


function quantidadeLivros() {
 const quantidade = biblioteca.length;

  console.log("=== QUANTIDADE DE LIVROS ===");
  console.log(`Total de livros: ${quantidade}`);
}

quantidadeLivros()