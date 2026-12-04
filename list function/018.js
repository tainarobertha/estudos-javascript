const usuarios = ['Maria', 'Rita', 'Lima', 'Cleodina', 'Pedro'];

function removerUser(lista, nomeRemover) {
  // O filter() vai olhar cada 'Usuário' da lista.
  // Ele so vai manter na nova lista se o usuário for DIFERENTE (!==) do nomeRemover.
  const listaAtualizada = lista.filter(usuarios => usuarios !== nomeRemover);

  return listaAtualizada;

}

const resultado = removerUser(usuarios, "Maria");
console.log(resultado);