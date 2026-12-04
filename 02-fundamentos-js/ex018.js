const maioridade = function(idade) {
  if(idade >= 18) {
    return 'MAIOR DE IDADE';
  } else {
    return 'MENOR DE IDADE';
  }
}
let resultado = maioridade(19);
console.log(resultado)