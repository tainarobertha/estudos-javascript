const aprovados = [8,7,9,10];

const verificando = aprovados.every((aprovado)=> {
  return aprovado >= 7 
});

console.log(verificando);