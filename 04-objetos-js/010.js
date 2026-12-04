const produto = {
  nome: "Caderno",
  preco: 65,
  estoque: 10,

  mostrarProduto: function() {
    console.log(`Nome:${this.nome}`);
    console.log(`Preço: R$${this.preco}`);
    console.log(`Estoque: ${this.estoque}`);
  }
}

produto.mostrarProduto();