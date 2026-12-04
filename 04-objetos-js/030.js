const vendas = {
  seg: 200,
  ter: 100,
  qua: 50,
  qui: 150,
  sex: 300
}

console.log("1. -- valores das vendas --")
const valores = Object.values(vendas);
console.log(valores)

console.log("\n2. -- QUANTIDADE DIAS REGISTRADOS --");
const dias = Object.values(vendas).length;
console.log(`${dias} dias registrados!`);

console.log("\nVERIFICANDO VENDAS:");

if(Object.values(vendas).includes(0)) {
  console.log("Existe um dia sem vendas");
}else {
  console.log("Todos os dias tiveram vendas!");
}

console.log("\nVENDAS POR DIA:");

for (let valor of Object.values(vendas)) {
    console.log(valor);
}

let total = 0;

for (let valor of Object.values(vendas)) {
    total += valor;
}

console.log("\nTOTAL DAS VENDAS:");
console.log(total);
