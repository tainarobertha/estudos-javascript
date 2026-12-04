// Verificar idade
function verificandoIdade(idade) {
  if(idade >= 18) {
    return 'Maior de idade!';
  }
  return 'Menor de idade!';
}
console.log(verificandoIdade(15))