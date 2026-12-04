const funcionarios = new Map(); 

const funcionario1 = {
  nome: "Lucas",
  idade: 25,
  cargo: "Desenvolvedor",
  salario: 3500
};

const funcionario2 = {
  nome: "Mariana",
  idade: 28,
  cargo: "Analista",
  salario: 4200
};

const funcionario3 = {
  nome: "Pedro",
  idade: 32,
  cargo: "Gerente",
  salario: 6000
};

funcionario1.set(1, funcionario1);
funcionario2.set(2, funcionario2);
funcionario2.set(3, funcionario3);

function exibirFuncionario(id) {
  if(funcionario.has(id)) {
    return funcionarios.get(id);
  } else {
    return "Funcionário não encontrado!"
  }
}

console.log(" --- DADOS DO FUNCIONÁRIO ---");
console.log(exibirFuncionario(1));

function atualizaSalario(id, novoSalario) {
  if(funcionario.has(id)) {
    const funcionario = funcionarios.get(id);
    funcionario.salario = novoSalario;

    return "Salário atualizado com sucesso!";
  } else {
    return "Funcionário não encontrado!";
  }
}

 console.log("\n --- ATUALIZAÇÃO SALARIAL ---");
 console.log(atualizaSalario(2, 5000));

 console.log("\n --- LISTA DE FUNCIONÁRIOS ---");

 for(const [id, funcionario] of funcionarios) {
  console.log(`Nome: ${funcionario.nome}`);
  console.log(`Cargo: ${funcionario.cargo}`);
  console.log("--------------------");
 }



  