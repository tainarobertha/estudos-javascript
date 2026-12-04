function inverterPalavra(palavra) {
  return palavra.split("").reverse().join("");
}
const resultado = inverterPalavra("taina");
console.log(resultado)
console.log(inverterPalavra("Tainá"))