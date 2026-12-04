let texto = "JavaScript é mais fácil e mais legal do que JAVA";

// Separar as palavras
let palavras = texto.split(" ");

console.log("Array de palavras:");
console.log(palavras);

// Encontrar palavras únicas com Set
const palavrasUnicas = new Set(palavras);
console.log("Palavras únicas:");
console.log(palavrasUnicas);

// Criar um Map para contar as ocorrências
let frequencias = new Map();

for (let palavra of palavras) {

  // 4. Verificar se a palavra já existe
  if (frequencias.has(palavra)) {

    // Se existir, pegar a quantidade atual e somar 1
    let quantidade = frequencias.get(palavra);
    frequencias.set(palavra, quantidade + 1);

  } else {

    // Se não existir, cadastrar com quantidade 1
    frequencias.set(palavra, 1);

  }
}

// 5. Exibir palavras e frequências
console.log("Frequência das palavras:");

frequencias.forEach((quantidade, palavra) => {
  console.log(`${palavra}: ${quantidade} vez(es)`);
});
