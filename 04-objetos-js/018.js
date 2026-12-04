const empresa = {
  nome: "Tech Solutions",

  funcionarios: [
    {
      nome: "José",
      cargo: "Operador",
      salario: 2500
    },

    {
      nome: "Pedro",
      cargo: "Pedreiro",
      salario: 3800
    },

    {
      nome: "Carlos",
      cargo: "Gerente",
      salario: 1000
    }
  ]
}

function maiorSalario() {
  empresa.funcionarios.sort((a,b)=> {
    return b.salario - a.salario;
  });

  console.log("Nome:",empresa.funcionarios[0].nome);
  console.log("Cargo:", empresa.funcionarios[0].cargo)
  console.log("Salário:", empresa.funcionarios[0].salario);
}

maiorSalario()