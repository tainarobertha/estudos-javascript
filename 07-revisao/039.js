const listaA = ["Leticia", "Pedro", "Lucas", "Maria", "João"];
const listaB = ["Lucas", "Maria","Carlos","Julia","Pedro"];

const nomesEmAmbas = new Set();
const somenteListaA = new Set();
const somenteListaB = new Set();

listaA.forEach((nome)=> {
  if(listaA.includes(nome)) {
    nomesEmAmbas.add(nome);
  }
});

listaA.forEach((nome)=> {
  if(!listaB.includes(nome)) {
    somenteListaA.add(nome);
  }
});

listaB.forEach((nome)=> {
  if(listaA.includes(nome)) {
    somenteListaB.add(nome)
  }
});

console.log("--- Nomes presentes nas duas listas ---");
console.log([...nomesEmAmbas]);

console.log("\n --- Nomes somente na Lista B --- ");
console.log([...listaA]);

console.log("\n --- Nomes somente na lista B ---");
console.log([...somenteListaB]);