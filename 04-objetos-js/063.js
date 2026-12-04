const habitosFuturos = ["Fazer Devocional","Andar de bike","Dormir cedo"];

const habitosArquivados = ["Acordar cedo", "Ver amigos", "Passear com o pet"];

const todosHabitos = [
  ...habitosFuturos,
  ...habitosArquivados
];

console.log(todosHabitos);