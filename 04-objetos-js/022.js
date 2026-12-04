const pessoa = {
  nome: "Cleiton",
  idade: 22,
  Estado: "SE",
  estadoCivil: "Solteiro"
}

const chaves = Object.keys(pessoa).length;
console.log(`Contém ${chaves} propriedade!`);