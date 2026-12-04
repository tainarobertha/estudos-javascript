// Projeto: Painel de Hábitos 

const habitos = [
  {
    nome: "Ler a Bíblia",
    categoria: "Espiritual",
    diasRealizados: 7,
    metaSemanal: 7,
    situacao: "Em andamento",
    dificuldade: "Difícil"
  },

  {
    nome: "Treinar",
    categoria: "Saúde",
    diasRealizados: 4,
    metaSemanal: 4,
    situacao: "Concluído",
    dificuldade: "Médio"
  },

  {
    nome: "Estudar JavaScript",
    categoria: "Estudos",
    diasRealizados: 5,
    metaSemanal: 7,
    situacao: "Concluído",
    dificuldade: "Difícil"
  }
]

function listarHabitos() {
   habitos.forEach((habito)=> {

    console.log("Nome:",habito.nome);
    console.log("Categoria:",habito.categoria);
    console.log("Dias Realizados:",habito.diasRealizados);
    console.log("Meta Semanal:",habito.metaSemanal);
    console.log("Sintuação:",habito.sintuacao);
    console.log("Dificuldade:",habito.dificuldade);
    console.log("---------------")
  });
}
listarHabitos();

function habitosConcluidos () {
  const concluidos = habitos.filter((situacao)=> {
    return situacao.situacao === "Concluído";
  });
  console.log(concluidos);
}
habitosConcluidos();

function procurarHabito(nome) {
  const nomeHabito = habitos.find((nomeH)=>{
    return nomeH.nome === nome;
  });

  if(nomeHabito) {
    console.log(`O Hábito ${nome} foi localizado`)
  } else {
    console.log("Hábito não encontrado!")
  }
}
procurarHabito("Treinar");

function habitosCategoria(categoria) {
  const categorias = habitos.filter((cat)=> {
    return cat.categoria === categoria;
  });
 
  if(categorias.length > 0) {
    console.log(`Hábitos da categoria: ${categoria}`);

    categorias.forEach((habito)=> {
      console.log("Nome:",habito.nome);
      console.log("Situação:",habito.situacao);
      console.log("------------")
    });
  } else {
    console.log("Nenhum hábito encontrado nessa categoria!")
  }
}
habitosCategoria("Saúde");


function calcularProgresso() {
  habitos.forEach((habito)=> {
    const progresso = (habito.diasRealizados / habito.metaSemanal) * 100;
    console.log(`${habito.nome} -> ${progresso.toFixed(2)}%`)
  });
}
calcularProgresso();

function maiorProgresso() {
  const habitoMaior = habitos.reduce((maior, habito) => {

  const progressoMaior = (maior.diasRealizados / maior.metaSemanal) * 100;
  const progressoAtual = (habito.diasRealizados / habito.metaSemanal) * 100;

    if (progressoAtual > progressoMaior) {
      return habito;

    } else {
      return maior;
    }

  });

  const progressoFinal =
    (habitoMaior.diasRealizados / habitoMaior.metaSemanal) * 100;

  console.log("Hábito com maior progresso:");
  console.log("Nome:", habitoMaior.nome);
  console.log("Progresso:", progressoFinal + "%");

}

maiorProgresso();

function contarHabitos() {
  const concluidos = habitos.filter((habito)=> {
    return habito.situacao === "Concluído";
  });

  const pendentes = habitos.filter((habito)=> {
    return habito.situacao !== "Concluído";
  });

  console.log("Hábitos concluídos:",concluidos.length);
  console.log("Hábitos pendentes:",pendentes.length);
}

contarHabitos();

function mostrarInformacoes(nome) {

  const habito = habitos.find((habito) => {
    return habito.nome === nome;
  });

  if (habito) {

    const {
      nome,
      categoria,
      diasRealizados,
      metaSemanal,
      situacao,
      dificuldade
    } = habito;

    console.log("Nome:", nome);
    console.log("Categoria:", categoria);
    console.log("Dias realizados:", diasRealizados);
    console.log("Meta semanal:", metaSemanal);
    console.log("Situação:", situacao);
    console.log("Dificuldade:", dificuldade);

  } else {

    console.log("Hábito não encontrado!");

  }

}

mostrarInformacoes("Estudar JavaScript");