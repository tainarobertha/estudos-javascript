const livro = {
  titulo: "O Hobbit",
  autor: "J. R. R. Tolkien",
  ano: 1937,
  categoria: "Fantasia"
};

function mostrarLivro ({titulo, autor, ano}) {
  console.log("Título:",titulo);
  console.log("Autor:",autor);
  console.log("Ano:",ano);
}

mostrarLivro(livro);