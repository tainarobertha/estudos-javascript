function maiorNum (a,b,c) {
  if(a > b && a > c) {
    console.log(`${a} é o maior número`)
  } else if (b > a && b > c) {
    console.log(`${b} é o maior número`)
  } else {
    console.log(`${c} é o maior número`)
  }
}
maiorNum(20, 5, 12);
