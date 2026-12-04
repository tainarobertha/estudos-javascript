function somadorNumeros (...numeros) {
  const soma = numeros.reduce((total,numero)=> {
    return total + numero
  },0)

  console.log("Números:",numeros);
  console.log("Soma:",soma);
}
somadorNumeros(10,20);