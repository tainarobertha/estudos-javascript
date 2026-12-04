function calcularMedia(...notas) {
  const soma = notas.reduce((total,nota)=> {
    return total + nota
  }, 0)

  const media = soma / notas.length;

  console.log("Notas:",notas);
  console.log("Soma:",soma);
  console.log("Média:",media);
}

calcularMedia(7,8,9);

console.log("-------");

console.log(6,8,10,7);

console.log("---------");

calcularMedia(10,9,8,7,6);