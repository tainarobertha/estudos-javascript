const lista = [];

function adicionarTarefa(nome) {
  lista.push(nome);
}
adicionarTarefa("Limpar casa");
adicionarTarefa("Fazer compras")
console.log(lista);

function listarTarefa() {
  for(let i = 0; i < lista.length; i++) {
    console.log(lista[i])
  }
}
listarTarefa();

function buscarTarefa(nome) {
  if(lista.includes(nome)) {
    console.log('Foi encontrado');
  } else {
    console.log('Não foi encontrado!')
  }
}
buscarTarefa("Lavar carro");

function removerTarefa(nome) {
  const indice = lista.indexOf(nome)

  if(indice !== -1) {
    lista.splice(indice, 1)
    console.log(`${nome} removido com sucesso!`)
  } else {
    console.log('Tarefa não encontrada!')
  }
}

removerTarefa('Varrer casa');

function quantidadeTarefa() {
  console.log('Total de tarefas:', lista.length);
}
quantidadeTarefa();


