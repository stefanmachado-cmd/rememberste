
let ano = 2024;

console.log("--- VERIFICAÇÃO DE ANO BISSEXTO ---");


if ((ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0)) {
    console.log("O ano " + ano + " É bissexto (possui 366 dias).");
} else {
    console.log("O ano " + ano + " NÃO é bissexto (possui 365 dias).");
}
