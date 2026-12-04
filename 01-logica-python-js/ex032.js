let ano = 2025;

if ( ano % 4 == 0 && ano % 100 != 0 || ano % 400 == 0 ) {
  console.log(`O Ano de ${ano} é BISSEXTO`);
} else {
  console.log(`O Ano de ${ano} não é BISSEXTO`)
}