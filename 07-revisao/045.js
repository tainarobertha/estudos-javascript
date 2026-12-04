
// 1. Criar um Map para armazenar livros
const biblioteca = new Map();

// 2. Criar um Set para livros emprestados
const livrosEmprestados = new Set();

// 3. Utilizar Array para listas de livros
let listaLivros = [];

// 4 e 5. Cadastrar livros
function cadastrarLivro(titulo, total) {
  if (biblioteca.has(titulo)) {
    return "Livro já cadastrado!";
  }

  if (total <= 0) {
    return "A quantidade deve ser maior que zero!";
  }

  biblioteca.set(titulo, {
    total: total,
    disponiveis: total
  });

  return "Livro cadastrado com sucesso!";
}

// Livros iniciais
console.log(cadastrarLivro("JavaScript", 3));
console.log(cadastrarLivro("HTML", 5));
console.log(cadastrarLivro("Python", 2));

// 6. Consultar livros pelo título
function consultarLivro(titulo) {
  if (biblioteca.has(titulo)) {
    return biblioteca.get(titulo);
  }

  return "Livro não encontrado!";
}

console.log(consultarLivro("JavaScript"));

// 7. Listar todos os livros
function listarLivros() {
  listaLivros = [];

  biblioteca.forEach((dados, titulo) => {
    listaLivros.push({
      titulo: titulo,
      total: dados.total,
      disponiveis: dados.disponiveis
    });
  });

  return listaLivros;
}

console.log(listarLivros());

// 8. Emprestar livros
function emprestarLivro(titulo) {
  if (!biblioteca.has(titulo)) {
    return "Livro não encontrado!";
  }

  let livro = biblioteca.get(titulo);

  if (livro.disponiveis <= 0) {
    return "Não existem exemplares disponíveis!";
  }

  livro.disponiveis--;

  livrosEmprestados.add(titulo);

  return "Livro emprestado com sucesso!";
}

console.log(emprestarLivro("JavaScript"));

// 9. Devolver livros
function devolverLivro(titulo) {
  if (!biblioteca.has(titulo)) {
    return "Livro não encontrado!";
  }

  if (!livrosEmprestados.has(titulo)) {
    return "Este livro não consta como emprestado!";
  }

  let livro = biblioteca.get(titulo);

  livro.disponiveis++;

  livrosEmprestados.delete(titulo);

  return "Livro devolvido com sucesso!";
}

console.log(devolverLivro("JavaScript"));

// 10. Verificar livros emprestados
function verificarEmprestados() {
  return Array.from(livrosEmprestados);
}

console.log(verificarEmprestados());

// 11. Exibir livros disponíveis
function livrosDisponiveis() {
  let disponiveis = [];

  biblioteca.forEach((dados, titulo) => {
    if (dados.disponiveis > 0) {
      disponiveis.push(titulo);
    }
  });

  return disponiveis;
}

console.log(livrosDisponiveis());

// 12. Impedir empréstimos sem exemplares disponíveis
// Essa verificação já está implementada em emprestarLivro().

console.log(emprestarLivro("HTML"));
console.log(emprestarLivro("HTML"));
console.log(emprestarLivro("HTML"));
console.log(emprestarLivro("HTML"));
console.log(emprestarLivro("HTML"));
console.log(emprestarLivro("HTML"));