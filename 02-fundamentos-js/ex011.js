function soma (cont) {
  let somatorio = 0;

  for(let i = 0; i <= cont; i++) {
    if(i % 2 === 0) {
      somatorio += i
      console.log(i);
    }
  }
  console.log(`A soma total é: ${somatorio}`)
}
// Cont vai de zero até o número desejado oq n for PAR será descartado (NÚMERO PAR SOMA)..
soma(25);