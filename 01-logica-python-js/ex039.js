const anoAtual = new Date().getFullYear();

let anoNasc = 2006;
let idade = anoAtual - anoNasc;

let saldo;
let ano;

console.log(`Quem nasceu em ${anoNasc} tem ${idade} anos`);

if (idade == 18) {
  console.log('Você tem que se alistar IMEDIATAMENTE!');

} else if (idade < 18) {
  saldo = 18 - idade;
  console.log(`Ainda faltam ${saldo} anos para o alistamento`);
  ano = anoAtual + saldo;
  console.log(`Seu alistamento será em ${ano}`);

} else if (idade > 18) {
  saldo = idade - 18; // 
  console.log(`Você já deveria ter se alistado há ${saldo} anos`);
  ano = anoAtual - saldo;
  console.log(`Seu alistamento foi em ${ano}`);
}
