// Verificar palíndromo
function verificarPalindromo(palavra) {
  const palavraInvertida = palavra.split("").reverse().join("");

  const palavraPadrao = palavra.toLowerCase();

  if(palavra === palavraInvertida.toLowerCase()) {
    return "Palíndromo";
  } else {
    return "Não é um palíndromo";
  }
}

console.log(verificarPalindromo("Ovo"))
