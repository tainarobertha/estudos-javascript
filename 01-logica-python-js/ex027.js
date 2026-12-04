let nome = "Tainá Roberta dos Santos".trim(); // remmover espaços
let primeiroNome = nome.split(" ")[0];
console.log(`Seu primeiro nome é ${primeiroNome}`);

let partes = nome.split(" ");       // divide o nome pelos espaços
let ultimoNome = partes[partes.length - 1];  // pega o último

console.log(`Seu último nome é ${ultimoNome}`);