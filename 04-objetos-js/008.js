const contaBancaria = {
  titular: "Jão",
  saldo: 1000,

  depositar(valor) {
    this.saldo += valor;

    console.log(`Depósito realizado com sucesso!`)
    console.log(`Novo saldo: R$${this.saldo}`)
  }

}

contaBancaria.depositar(500);