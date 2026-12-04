const empresa = {
  nome: "Tech Solution",

  funcionarios: [
    {
      nome: "José",
      cargo: "Operador",
      salario: 2500
    },

    {
      nome: "Pedro",
      cargo: "Pedreiro", 
      salario: 2800
    },

    {
      nome:"Carlos",
      cargo: "Gerente",
      salario: 3000
    }
  ]
};

function listarFuncionarios() {
  empresa.funcionarios.forEach((funcionario)=> {
    console.log("Nome:", funcionario.nome);
    console.log("Cargo:", funcionario.cargo);
    console.log("-------------------")
  })
}

listarFuncionarios();

// Média salarial
function mediaSalarial() {
  const somatorio = empresa.funcionarios.reduce((soma, funcionario)=> {
    return soma + funcionario.salario;
  },0);

  const media = somatorio / empresa.funcionarios.length;
  console.log("Soma dos salários:",somatorio);
  console.log("Média Salárial", media.toFixed(2))
};

mediaSalarial();