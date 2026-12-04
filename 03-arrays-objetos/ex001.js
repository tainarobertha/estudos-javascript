// 1. Exemplo (Entendendo chave e valor)

const livro = {
  titulo: "A coragem de ser imperfeito",
  autor: 'Indefinido',
  paginas: 350
}
console.log(livro);
console.log(livro.paginas);

// 2. Exemplo (Alterar e adicionar)
const carro = {
  marca: "TOYOTA",
  ano: 2026
}

carro.ano = 2027;
console.log(carro);

// 3. Exemplo (Método - função dentro do objeto)
const pessoa = {
  nome: 'Tainá',
  idade: 22,

  mostraDado() {
    console.log('Opa')
  }
}
pessoa.mostraDado();

// 4. Exemplo (this)
const cidade = {
  habitantes: 7000,
  estado: 'Maranhão',

  exibir() {
    console.log(`Aqui no estado do ${this.estado} tem ${this.habitantes} habitantes`)
  }
}
cidade.exibir();



