
let valorSaque = 387;


let resto = valorSaque;


let notas100 = Math.floor(resto / 100);
resto = resto % 100;

let notas50 = Math.floor(resto / 50);
resto = resto % 50;

let notas20 = Math.floor(resto / 20);
resto = resto % 20;

let notas10 = Math.floor(resto / 10);
resto = resto % 10;

let notas5 = Math.floor(resto / 5);
resto = resto % 5;

let notas2 = Math.floor(resto / 2);
resto = resto % 2;


console.log("--- SIMULAÇÃO DE SAQUE ---");
console.log("Valor do Saque: R$ " + valorSaque + ",00\n");
console.log("Notas entregues:");

if (notas100 > 0) console.log(notas100 + " nota(s) de R$ 100");
if (notas50 > 0)  console.log(notas50 + " nota(s) de R$ 50");
if (notas20 > 0)  console.log(notas20 + " nota(s) de R$ 20");
if (notas10 > 0)  console.log(notas10 + " nota(s) de R$ 10");
if (notas5 > 0)   console.log(notas5 + " nota(s) de R$ 5");
if (notas2 > 0)   console.log(notas2 + " nota(s) de R$ 2");


if (resto > 0) {
    console.log(" Atenção: Sobrou R$ " + resto + " que não pode ser entregue em notas.");
}

