const prompt = require('prompt-sync')();

let v = 0
while(true) {
  let jogador = Number(prompt('Diga um valor: '))
  let computador = Math.floor(Math.random() * 11) 
  let total = jogador + computador;
  let tipo = '';

  // Validação: so aceita P ou I
  while(tipo !== 'P' && tipo !== 'I') {
    tipo = prompt('Par ou Ímpar [P/I]: ').trim().toLocaleUpperCase()[0]

    console.log(`Você jogou ${jogador} e o computador ${computador}.`)
  }

  if(tipo === 'P' ) {
    if(total % 2 === 0) {
      console.log('Você venceu!!')
      console.log('------------')
      v++
    } else {
      console.log('Você perdeu..')
      break
    }
  } else if(tipo === 'I') {
    if(total % 2 === 1) {
      console.log('Você perdeu!')
      v++
    } else {
      console.log('Você perdeu!!')
      break
    }
  }

  console.log('Vamos jogar novamente!')
}

console.log(`GAME OVER! Você venceu ${v} vezes!`);
 
