// CADASTRO DE SISTEMA DE CONTROLE
const produtos = [];

// Cadastro de produtos
function cadastroProdutos(nome, preco, estoque) {
  produtos.push({
    nome: nome,
    preco: preco,
    estoque: estoque
  });
}

// console.log("--- CADASTRO DE PRODUTOS ---");
cadastroProdutos("Notebook", 1500, 15);
cadastroProdutos("Monitor", 400, 15);
cadastroProdutos("Televisão", 3000, 0);
cadastroProdutos("Mouse", 40, 10);
cadastroProdutos("Painel", 350, 5);

// Listar produtos
function listarProdutos() {
  produtos.forEach((produto) => {
    console.log(produto);
  });
}
console.log("\n--- LISTAGEM DE PRODUTOS ---");
listarProdutos();

// Buscar produto pelo nome
function exibirNome(nome) {
  const produto = produtos.find((produto) => {
    return produto.nome === nome;
  });

  if (produto) {
    console.log(`${nome} foi encontrado!`);
    console.log(produto);
  } else {
    console.log(`${nome} não foi localizado!`);
  }
}

console.log("\n--- BUSCANDO PRODUTO ---");
exibirNome("Notebook");

function removerProduto(nome) {
  const indice = produtos.findIndex((produto) => {
    return produto.nome === nome;
  });

  if(indice !== -1) {
    produtos.splice(indice, 1);
    console.log(`${nome} foi removido com sucesso`)
  } else {
    console.log(`${nome} não foi encontrado!`)
  }
}

console.log("\n --- PRODUTOS APÓS REMOVER ---")
removerProduto("Monitor");


// Produtos sem estoque
function produtosSemEstoque() {
  const semEstoque = produtos.filter((produto) => {
    return produto.estoque === 0;
  });

  console.log(semEstoque);
}
produtosSemEstoque();

// Produtos com estoque
function comEstoque () {
  const comEstoques = produtos.filter((produto) => {
    return produto.estoque > 0;
  });
  console.log(comEstoques)
}
console.log("\n--- PRODUTOS COM ESTOQUE ---")
comEstoque();

// PRODUTOS ACIMA DE R$100
function produtosAcima100 () {
  const acima100 = produtos.filter((produto) => {
    return produto.preco > 100;
  });
  console.log(acima100)
}
console.log("--- PRODUTOS ACIMA DE R$100 ---")
produtosAcima100();

// Verificando estoque
function verificandoEstoque() {
  const verificando = produtos.some((produto) => {
    return produto.estoque !== 0;
  })
  console.log(verificando)
}
verificandoEstoque();

// VERIFICANDO SE TODOS TEM ESTOQUE
function possuiEstoque () {
  const verificacaoEstoque = produtos.every((produto) => {
    return produto.estoque;
  })
  console.log(verificacaoEstoque)
}
console.log("--- VERIFICAÇÃO SE TODOS POSSUIR ESTOQUE ---")
possuiEstoque();

// Nomes à mostra
function exibicaoNomes() {
  const nomesAexibir = produtos.map((nome) => {
    return nome.nome;
  })
  console.log(nomesAexibir);
}
console.log("--- PRODUTOS ABAIXO ↓ ---")
exibicaoNomes();

function ordenacao() {
  const ordenando = produtos.sort((a,b) => {
    return b.preco - a.preco;
  }, 0);
  console.log(ordenando)
}
ordenacao();

function ordenacao2() {
  const ordenando2 = produtos.sort((a,b) => {
    return a.preco - b.preco ;
  }, 0);
  console.log(ordenando2)
}
ordenacao2();

function valorEstoque() {
  const valoresEstoque = produtos.reduce((acumulador, produto) =>{
    return acumulador + (produto.preco * produto.estoque)
  }, 0);
  console.log(valoresEstoque)
}
valorEstoque()

function mediaPreco () {
  const soma = produtos.reduce((acumulador, produto) => {
    return acumulador + produto.preco;
  }, 0);
  const media = soma / produtos.length;
  console.log("Média dos preços: R$",media);
}
mediaPreco();

function produtoMaiscaro() {
  const maior = produtos.reduce((maior,produto)=> {
    if(produto.preco > maior.preco) {
      return produto;
    } else {
      return maior;
    }
  });
  console.log(maior);
}
produtoMaiscaro()

function produtoBararo () {
  const menor = produtos.reduce((menor, produto)=> {
    if(produto.preco < menor) {
      return produto;
    } else {
      return menor
    }
  })
  console.log(menor)
}
produtoBararo()
