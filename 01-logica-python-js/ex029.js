let velocidade = 200;
let multa = (velocidade - 80) * 7

if (velocidade > 80) {
  console.log('Multado! Você excedeu o limite permitido que é 80Km');
  console.log(`Você deve pagar uma multa de R$${multa.toFixed(2)}!`)
  console.log('Tenha um Bom dia! Dirija com segurança!')
}