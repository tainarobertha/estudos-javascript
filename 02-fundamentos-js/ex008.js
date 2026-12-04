function contador (cont) {
 let totalPares = 0;

 for(let i = 0; i <= cont; i++) {
  if(i % 2 === 0) {
    console.log(i)
    totalPares++
  }
 }
 console.log(`Total: ${totalPares}`)
}