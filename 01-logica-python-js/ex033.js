let n1 = 5;
let n2 = 9;
let n3 = 3;

// # Verificando quem é menor
let menor = n1;
if (n2 < menor && n2 < n3 ) 
  menor = n2;

if (n3 < n1 && n3 < n2)
  menor = n3


let maior = n1
if (n2 > n1 && n2 > n3)
   maior = n2

if(n3 > n1 && n3 > n2)
  maior = n3

console.log(`O menor valor digitado foi ${menor}`);
console.log(`O maior valor digitado foi ${maior}`);


