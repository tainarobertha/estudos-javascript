const prompt = require('prompt-sync')();

let n1 = Number(prompt('Digite o primeiro valor: '))
let n2 = Number(prompt('Digite o segundo valor: '))
let opcao = 0
let soma , mult , maior;
while (opcao != 5) {
  console.log(`
   [1] Somar
   [2] Multiplicar
   [3] Maior
   [4] Novos números
   [5] Sair do programa
   `
    )

  opcao = Number(prompt('Escolha uma opção: '))

  if(opcao == 1) {
    soma = n1 + n2;
    console.log(`${n1} + ${n2} = ${soma}`)

  } else if (opcao == 2) {
    mult = n1 * n2
    console.log(`${n1} x ${n2} = ${mult}`)

  } else if (opcao == 3){
    if(n1 > n2) {
      maior = n1
    } else {
      maior = n2
    }
    console.log(`Entre ${n1} e ${n2} o maior valor é ${maior}`)
  } else if (opcao == 4) {
    n1 = Number(prompt('Digite o primeiro valor: '))
    n2 = Number(prompt('Digite o segundo valor: '))
  } else if (opcao == 5) {
    console.log('Saindo do programa..')
  } else {
    console.log('Tente novamente, opção inválida!')
  }
}