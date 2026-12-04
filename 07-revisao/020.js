function maioresIdade(...idade) {
  const valor = idade.filter((idadee)=> {
    return idadee >= 18;
  })
  console.log(valor);
}
maioresIdade(12,18,25,15,30,17);