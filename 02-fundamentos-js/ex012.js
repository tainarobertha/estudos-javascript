function contarVogais(palavra) {
  let contador = 0

  for (let i = 0; i < palavra.length; i++) {
    let letra = palavra[i]

    if (
      letra === 'a' ||
      letra === 'e' ||
      letra === 'i' ||
      letra === 'o' ||
      letra === 'u'
    ) {
      contador++
    }
  }

  console.log(`Quantidade de vogais: ${contador}`)
}

contarVogais('banana')