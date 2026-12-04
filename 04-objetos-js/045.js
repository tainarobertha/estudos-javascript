const livros = [
  {
  nome: "Os Segredos da mente milionária",
  autor: "Robson xl",
  ano: 1957
  },

  {
    nome: "1984",
    autor: "Geoge Orwell",
    ano: 1949
  },

  {
    nome: "Dom Casmurro",
    autor: "Machado de Assis",
    ano: 1899
  }
]

const [primeiroLivro] = livros;

const {titulo, autor} = primeiroLivro;

console.log("Título:",titulo);
console.log("Autor:",autor);