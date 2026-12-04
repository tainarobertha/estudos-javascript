// Exemplo 1
function somar(...numeros) {
  return numeros.reduce((total, n)=> total + n, 0)
}

console.log(somar(5,10,15));
// reduce - percorre tudo

// Exemplo 2
function maiorNumero(...num) {
  return Math.max(...num);
}
console.log(maiorNumero(10,50,3,99,20));

// Exemplo 3
function criarFrase(...palavras) {
  return palavras.join(" ");
}
console.log(criarFrase("ESTUDAR", "JAVASCRIPT", "ESTÁ SENDO", "DESAFIADOR"));

// Exemplo 4
function separar(primeiro, ...resto) {
  return {
    primeiro,
    resto
  };
}
console.log(separar(1,2,3,4,5));


// Exemplo 5 
function mediaNotas (...notas) {
  let soma = 0;
  
  for(let nota of notas) {
    soma += nota;
  }

  return soma / notas.length;
}
console.log(mediaNotas(10,8,7));

function comida(...pera) {
  console.log(pera)
}
comida('Lasenha', 'Maça')