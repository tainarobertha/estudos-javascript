function saudacao () {
  console.log('Olá, João!')
}
saudacao()


function soma(a, b) {
  return a * b
}
console.log(soma(5,2))


function Dobro(cc) {
  return cc * 2
}
console.log(Dobro(2))


function numeroPar(num) {

  if(num % 2 === 0) {
    return 'É par'
  } else {
    return 'É ímpar'
  }
}
console.log(numeroPar(2))


function maiorNum (c,d) {
 if(c > d) {
  return `O número maior é ${c}`
 } else if (d > c) {
  return `O número maior é ${d}`
 } else {
  return 'Os números são iguais!'
 }
}
console.log(maiorNum(15,50))


function contadorLetras (frase) {
 return frase.length;
}
console.log(contadorLetras('Banana'))


// Calculadora
function calculadora(num1, num2, operacao){
  if(operacao === "+") {
    return num1 + num2;

  } else if (operacao === "-") {
    return num1 - num2;

  } else if(operacao === "*") {
    return num1 * num2;

  } else if (operacao === "/") {
    return num1 / num2;

  } else {
    return "Operação Inválida!"
  }
}
console.log(calculadora(10,5, "+"))
console.log(calculadora(10,5, "*"))
console.log(calculadora(10,5, "/"))

// Verificador de Idade
function verificadorIdade(idade) {
  if(idade >= 18) {
    return 'Maior de idade!'
  } else {
    return 'Menor de idade!'
  }
}
console.log(verificadorIdade(35))


// Média do Aluno
function mediaAluno(n1, n2, n3) {

  const media = (n1 + n2 + n3 ) / 3

  if(media >= 7) {
    return 'Aprovado'
  } else {
    return 'Reprovado'
  }
}
console.log(mediaAluno(8,7,9))


function ConverterPalavra(nome) {
  return nome.toUpperCase();
}
console.log(ConverterPalavra("tainá"))


function CalcularDesconto(preco, desconto) {
  let valorDesconto = (preco * desconto) / 100;
  let valorFinal = preco - valorDesconto;

  return valorFinal;
}
console.log(CalcularDesconto(100, 10))