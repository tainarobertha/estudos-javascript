const fraseVogais = function (palavra) {
  let cont = 0;
  palavra = palavra.toLowerCase();
  for(let i = 0; i < palavra.length; i++) {
    let letra = palavra[i];

    if('aeiou'.includes(letra)) {
      cont++
    }
  }
  return cont;
}
let resultado = fraseVogais('Melao');
console.log(resultado);