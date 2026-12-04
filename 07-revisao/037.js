const sistemaEmails = new Set();

sistemaEmails.add("luis123@gmail.com");
sistemaEmails.add("pedro523@gmail.com");
sistemaEmails.add("roberta670@gmail.com");

function cadastrarEmail(receberEmail) {
  if(sistemaEmails.has(receberEmail)) {
    return "Email já está cadastrado!"
  } else {
    sistemaEmails.add(receberEmail);
    return "Email cadastrado com sucesso!"
  }
}

console.log(cadastrarEmail("luiza125@gamil.com"));
console.log(cadastrarEmail("pedro523@gmail.com"));
console.log(cadastrarEmail("roberta96@gmail.com"));


console.log("\n",sistemaEmails);
