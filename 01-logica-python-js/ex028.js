// Jogo de adivinhação aonde o usuário tem que adivinha em qual número o computador pensou de 0 a 5

// let sorteioNum;
// let numAleatorio = Math.floor(Math.random() * 6)
// console.log(numAleatorio);

console.log('---- Vamos Jogar ----');
let jogador = 2;
let computador = Math.floor(Math.random() * 6);

if (jogador == computador) {
  console.log('Parabéns Você acertou!')
} else {
  console.log('Vixxe perdeu feio!!')
}

console.log('Jogador:', jogador);
console.log('Computador:', computador);
