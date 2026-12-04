// 1.Escopo Global - variável criada fora de qualquer função ou bloco - pode ser acessada de qualquer lugar.

let nome = "Tainá";
function mostrar() {
   console.log(nome);
}
mostrar();

// 2. Escopo local - Variável criada dentro de uma função - so existe dentro da função

function teste() {
  let idade = 20;
  console.log(idade);
}
teste()

// 3. Escopo de Bloco ({}) - Variável criada dentro de if,for,while, etc. Só funciona dentro das {}, só dentro das {} (com let e const)

if(true) {
  let msg = 'Olá';
  console.log(msg)
}