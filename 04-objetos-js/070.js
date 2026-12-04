const verificarIdade = (idade) => {
  if(idade >= 18) {
    return "Maior de idade";
  } else {
    return "Menor da idade";
  }
}
console.log(verificarIdade(17))