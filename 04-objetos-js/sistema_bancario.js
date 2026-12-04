const banco = [];

// Cadastro de contas
function cadastroContas() {
  banco.push({
    nome: "Gabriel Melo",
    agencia: 15687,
    saldo: 1500,
    ativa: true
  }),

  banco.push({
    nome: "Cleiton Pereira",
    agencia: 56874,
    saldo: 5000,
    ativa: true
  }),

  banco.push({
    nome: "João",
    agencia: 79461,
    saldo: 3000,
    ativa: false
  }),

  banco.push({
    nome: "Gabriel Jh",
    agencia: 47835,
    saldo: 6000,
    ativa: false
  });
};
console.log("=== Contas Cadastradas ===")
cadastroContas()
console.log(banco);

function listaContas() {
  for(let i = 0; i < banco.length; i++) {
    console.log("Nome",banco[i].nome);
    console.log("Agência:",banco[i].agencia);
    console.log("Saldo:",banco[i].saldo);
    console.log("Ativa:",banco[i].ativa);
    console.log("------------------------");
  }
}
console.log("\n -- Listagem de usuários cadastrados --")
listaContas();

console.log("\n--- Localizar Usuário ---");

function buscarConta(nome) {
  const usuarioBancario = banco.find((usuario)=> {
    return usuario.nome === nome;
  });
  
  if(usuarioBancario) {
    console.log("Usuário encontrado!");
    console.log("Nome:", usuarioBancario.nome);
    console.log("Agência:",usuarioBancario.agencia);
    console.log("Saldo:",usuarioBancario.saldo);
    console.log("Ativa:",usuarioBancario.ativa);
    } else {
      console.log("Usuário não encotrado!")
    }
}
buscarConta("Gabriel Melo");


function depositarDinheiro(agencia, valor) {
  const conta = banco.find((conta) => {
    return conta.agencia === agencia;
  });

  if (conta) {
    conta.saldo += valor;
    console.log("\n=== DEPÓSITO REALIZADO ===");
    console.log("Titular:", conta.nome);
    console.log("Agência:", conta.agencia);
    console.log("Valor depositado: R$",valor);
    console.log("Novo saldo: R$",conta.saldo);
  } else {
    console.log("Conta não encontrada!");
  }
}
depositarDinheiro(15687, 500);

function sacarDinheiro(agencia, valor) {
  const conta = banco.find((conta) => {
    return conta.agencia === agencia;
  });

  if (conta) {
    if (conta.saldo >= valor) {
      conta.saldo -= valor;
      console.log("\n=== SAQUE REALIZADO ===");
      console.log("Titular:", conta.nome);
      console.log("Agência:", conta.agencia);
      console.log("Valor sacado: R$", valor);
      console.log("Novo saldo: R$", conta.saldo);
  } else {
      console.log("Saldo insuficiente!");
      console.log("Saldo atual: R$", conta.saldo);
    }
  } else {
    console.log("Conta não encontrada!");
  }
}
sacarDinheiro(79461, 100);


function transferirDinheiro(agenciaOrigem, agenciaDestino, valor) {

  // Procura a conta de origem
  const origem = banco.find((conta) => {
    return conta.agencia === agenciaOrigem;
  });

  // Procura a conta de destino
  const destino = banco.find((conta) => {
    return conta.agencia === agenciaDestino;
  });

  // Verifica se as duas contas existem
  if (origem && destino) {

    // Verifica se há saldo suficiente
    if (origem.saldo >= valor) {

      // Retira da conta de origem
      origem.saldo -= valor;

      // Adiciona na conta de destino
      destino.saldo += valor;

      console.log("\n=== TRANSFERÊNCIA REALIZADA ===");

      console.log("\nConta de Origem");
      console.log("Titular:", origem.nome);
      console.log("Agência:", origem.agencia);
      console.log("Novo saldo: R$", origem.saldo);

      console.log("\nConta de Destino");
      console.log("Titular:", destino.nome);
      console.log("Agência:", destino.agencia);
      console.log("Novo saldo: R$", destino.saldo);

    } else {

      console.log("Saldo insuficiente para realizar a transferência.");

    }

  } else {

    console.log("Conta de origem ou destino não encontrada.");

  }

}

transferirDinheiro(15687, 56874, 500);

function removerConta(agencia) {
  const indice = banco.findIndex((conta) => {
  return conta.agencia === agencia;
  });

  if (indice !== -1) {
    banco.splice(indice, 1);
    console.log("Conta removida com sucesso!");
  } else {
    console.log("Conta não encontrada!");
  }
}
removerConta(56874);

console.log("\n >> CONSULTAR CONTAS <<");
function contasStatus(status) {
  const contas = banco.filter((contas)=> {
    return contas.ativa === status;
  });

  if(status) {
    console.log("=== CONTAS ATIVAS ===");
  } else {
    console.log("=== CONTAS INATIVAS ===");
  }

  contas.forEach((conta)=> {
    console.log("Nome:",conta.nome);
    console.log("Agência:", conta.agencia);
    console.log("Saldo:",conta.saldo);
    console.log("Ativa:", conta.ativa);
    console.log("----------------")
  });
}
contasStatus(true);
contasStatus(false);

console.log("--- SALDO MAIORES SEGUINDO ORDEM ---")
function SaldoAlto () {
  const saldoMaior = banco.sort((a,b)=>{
    return b.saldo - a.saldo;
  });
  console.log(saldoMaior);
}
SaldoAlto();


function mediaSaldo() {
  const mediaSaldos = banco.reduce((soma,conta)=> {
   return soma + conta.saldo;
  }, 0);
  const media = mediaSaldos / banco.length;
  
  console.log("Total dos saldos:",mediaSaldos);
  console.log("Quantidade de contas:", banco.length);
  console.log("Média dos saldos:", media.toFixed(2));
}
mediaSaldo()