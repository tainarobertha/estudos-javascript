const listaPessoas = ['Tainá', 'luna', 'Maria', 'Pedro'];

function buscarUsuarios(nomeBuscado) {
  if(listaPessoas.includes(nomeBuscado)) {
    console.log('Usuário encontrado!')
  } else {
    console.log('Usuário não encontrado!')
  }
}
buscarUsuarios('Lima');
buscarUsuarios('Tainá');