const produtos = new Map();

produtos.set("Máquina de lavar", 300);
produtos.set("Bike", 800);
produtos.set("Notebook", 1200);
produtos.set("MousePad", 50);

// Remover produtos específico
console.log(produtos.delete("Máquina de lavar"));

// Verificar se o produto foi removido
console.log(produtos.has("Máquina de lavar"));

console.log(produtos)