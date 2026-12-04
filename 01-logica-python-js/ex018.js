let angulo = 45;

let rad = angulo * Math.PI / 180;

let seno = Math.sin(rad);
let cosseno = Math.cos(rad);
let tangente = Math.tan(rad);

console.log(`O ângulo de ${angulo}° tem o SENO de ${seno.toFixed(2)}`);
console.log(`O ângulo de ${angulo}° tem o COSSENO de ${cosseno.toFixed(2)}`);
console.log(`O ângulo de ${angulo}° tem o TANGENTE de ${tangente.toFixed(2)}`);
