const contaBancaria = {
  titular: "Mathias",
  saldo: 1500,

  exibirSaldo: function() {
    console.log("Titular:",this.titular);
    console.log("Saldo:", this.saldo)
  }
}

contaBancaria.exibirSaldo();