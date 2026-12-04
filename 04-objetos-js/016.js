const empresa = {
  nome: "Tech Solutios",

  funcionario: [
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

function listarFuncionarios() {
  empresa.funcionario.forEach((funcionario) => {
    console.log("Nome:", funcionario.nome);
    console.log("Cargo:",funcionario.cargo)
    console.log("Salário:", funcionario.salario)
     console.log("----------------------------");
  })
}

 listarFuncionarios()

function mediaSalario() {
  const somatorio = empresa.funcionario.reduce((soma, funcionario)=> {
    return soma + funcionario.salario
  }, 0);

  const media = somatorio / empresa.funcionario.length;
  console.log("Soma dos salários: R$", somatorio);
  console.log("Média salarial: R$", media.toFixed(2))
}

mediaSalario()

function maiorSalario() {
  const maioresSalarios = empresa.funcionario.sort((a,b)=>{
    return b.salario - a.salario;
  });
}