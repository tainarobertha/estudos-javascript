  const aluno = {
    nome: "Jão",
    nota: 7,

    mostrarAluno: function() {
      console.log("Nome:", this.nome);
      console.log("Nota:", this.nota);
    }
  }
  aluno.mostrarAluno();