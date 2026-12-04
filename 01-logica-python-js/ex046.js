// Representando estouro de fogoss em Js

for (let i = 10; i >= 0; i--) {
  setTimeout(() => {
    console.log(i);
    if (i === 0) {
      console.log("BOM BOM BUUUM!");
    }
  }, (10 - i) * 500); // tempo cresce a cada loop
}
