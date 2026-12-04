// TABUADA
const prompt = require('prompt-sync')();

while(true) {
  let num = Number(prompt('Qual tabuada gostaria de ver: '))

  if (num < 0) {
    break
  }

  for(let i = 1; i < 11; i++) {
    console.log(`${num} x ${i} = ${num*i}`)
  }
}

