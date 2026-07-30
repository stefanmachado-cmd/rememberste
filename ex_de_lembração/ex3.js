
let salarioMensal = 3000.00;
let horasTrabalhadas = 160;


let valorHora = salarioMensal / horasTrabalhadas;
let valorMinuto = valorHora / 60;
let valorSegundo = valorMinuto / 60;


console.log("--- CONVERSOR DE SALÁRIO ---");
console.log("Salário Mensal: R$ " + salarioMensal.toFixed(2));
console.log("Horas Trabalhadas: " + horasTrabalhadas + "h");
console.log("----------------------------");
console.log("Valor ganho por Hora:    R$ " + valorHora.toFixed(2));
console.log("Valor ganho por Minuto:  R$ " + valorMinuto.toFixed(4));
console.log("Valor ganho por Segundo: R$ " + valorSegundo.toFixed(4));
