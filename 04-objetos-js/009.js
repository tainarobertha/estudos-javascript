const contaBancaria = {
  titular: "Tainá",
  saldo: 1000,

  sacar(valor) {
    this.saldo -= valor;

    console.log("Saque realizado com sucesso!");
    console.log(`Novo saldo: R$${this.saldo}`)
  }
}
contaBancaria.sacar(300);