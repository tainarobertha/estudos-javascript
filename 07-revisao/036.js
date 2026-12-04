
// 1. Criar um Map com produtos e preços
const produtos = new Map();

produtos.set("Arroz", 25);
produtos.set("Feijão", 8);
produtos.set("Macarrão", 5);
produtos.set("Leite", 6);
produtos.set("Café", 15);

// 2. Criar um Array com os produtos desejados
const compras = [
    "Arroz",
    "Feijão",
    "Macarrão",
    "Leite",
    "Café",
    "Açúcar"
];

// 3. Criar variável para armazenar o valor total
let total = 0;

// 4. Percorrer o Array e consultar os preços no Map
compras.forEach((produto) => {

    if (produtos.has(produto)) {

        const preco = produtos.get(produto);

        console.log(`${produto}: R$ ${preco.toFixed(2)}`);

        // 5. Somar os preços
        total += preco;

    } else {

        // 6. Informar produtos não cadastrados
        console.log(`${produto}: Produto não cadastrado!`);

    }

});

// 7. Exibir o valor total
console.log("--------------------------");
console.log(`Valor total da compra: R$ ${total.toFixed(2)}`);