let n1 = parseInt(prompt("Digite o valor 1: "));
let n2 = parseInt(prompt("Digite o valor 2: "));
let resposta = n1*n2;

document.getElemeentById("saida").innerHTML =`
A multiplicação dos números: ${n1} X ${n2} = ${resposta}

`;

