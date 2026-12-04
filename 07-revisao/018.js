function somar(...valor) {
  const resultado = valor.reduce((total,num)=> {
    return total + num;
  }, 0);
  return resultado
}

console.log(somar(10,95));
console.log(somar(10,25,75));