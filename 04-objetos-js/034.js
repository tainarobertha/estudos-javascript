const notas = {
    por: 5.5,
    mat: 8,
    his: 7.5,
    geo: 5,
    soc: 8
};

for (let [materia, nota] of Object.entries(notas)) {
    if (nota >= 7) {
        console.log(materia + ": " + nota);
    }
}