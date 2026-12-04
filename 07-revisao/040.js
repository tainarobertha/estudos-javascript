const jogadores = new Map();

jogadores.set("Lucas", 100);
jogadores.set("Pedro", 200);

function cadastroJogador(cadastrarJgr,ponto) {
  if(jogadores.has(cadastrarJgr)) {
    
    return "Jogador ja está cadatrado!";
  } else {
    jogadores.set(cadastrarJgr,ponto);
   
    return "Novo jogador adicionado!"
  }
}

console.log(cadastroJogador("João",300))
console.log(cadastroJogador("Matheus", 70));
console.log(cadastroJogador("Lucas"))

console.log(jogadores);

function adicionarPontos(nomeJgd, acrescimoPonto) {
  if(!jogadores.has(nomeJgd)) {
   return "Jogador não encontrado!";
  } else {
    const pontosAtual = jogadores.get(nomeJgd);
    const novosPontos = pontosAtual + acrescimoPonto;
    jogadores.set(nomeJgd, novosPontos);

    return "Pontuação atualizada com sucesso!";
  }
}

console.log(adicionarPontos("Lucas", 50));
console.log(adicionarPontos("Pedro", 30));

console.log(jogadores);

function consultarPontuacao(nomeJgd) {
  if(!jogadores.has(nomeJgd)) {
    return "Jogador não encontrado!";
  } else {
    const pontuacao = jogadores.get(nomeJgd);
    return `O jogador ${nomeJgd} possui ${pontuacao} pontos.`
  }
}

console.log(consultarPontuacao("Lucas"));
console.log(consultarPontuacao("Pedro"));
console.log(consultarPontuacao("Roberto"));

function exibirJogadores() {
  console.log("\n --- LISTA DE JOGADORES ---");

  for(const [nome, pontuacao] of jogadores) {
    console.log(`Jogador: ${nome}`);
    console.log(`Pontuação: ${pontuacao}`);
    console.log("----------------")
  }
}

exibirJogadores();

