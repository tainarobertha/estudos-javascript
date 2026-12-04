function gerarSenha(tamanho) {
  let aleatoria = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let senha = "";
  
  for(let i = 1; i < tamanho; i++) {
    const indiceAleatorio = Math.floor(Math.random() * aleatoria.length)

    senha += aleatoria[indiceAleatorio];
  }
 return senha;
}
console.log(gerarSenha(8))
console.log(gerarSenha(12))
