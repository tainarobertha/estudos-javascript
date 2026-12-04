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
      cargo: "Gerente",
      salario: 5000
    },

    {
      nome: "João",
      cargo: "Atendente",
      salario: 2200
    }
  ]
};

function ordenarSalarios() {
  empresa.funcionarios.sort((a, b) => {
    return b.salario - a.salario;
  });

  empresa.funcionarios.forEach((funcionario) => {
    console.log("Nome:", funcionario.nome);
    console.log("Cargo:", funcionario.cargo);
    console.log("Salário: R$", funcionario.salario);
    console.log("----------------------");
  });
}

ordenarSalarios();