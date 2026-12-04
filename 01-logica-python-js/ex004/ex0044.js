let a = "Thai";
console.log("É um número?", typeof a === 'number');
// console.log("Tem espaços?", a.trim() !== a);
console.log("Tem letras?", /[A-Za-z]/.test(a))
console.log("Ta em maiúsculas?", a === a.toUpperCase())