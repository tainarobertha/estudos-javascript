const produto = {
  nome: 'Guarda Roupa',
  preco: 2500,

  mostrarProduto() {
    console.log(`Produto: ${this.nome} custa R$${this.preco}`)
  }
}
produto.mostrarProduto();