const compras = [
  {produto: "Arroz", valor: 20},
  {produto: "Feijão", valor: 10},
  {produto: "Carne", valor: 40}
];

const total = compras.reduce((cont,compra) => {
  return compra.valor + cont;
}, 0);

console.log(total);