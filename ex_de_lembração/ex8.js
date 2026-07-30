
let nota = 8.5;

console.log("--- CONVERSOR DE NOTAS EM CONCEITO ---");
console.log("Nota informada: " + nota);


if (nota < 0 || nota > 10) {
    console.log("Erro: Nota inválida! Digite um valor entre 0 e 10.");
} 
else if (nota >= 9.0) {
    console.log("Conceito: A (Excelente)");
} 
else if (nota >= 8.0) {
    console.log("Conceito: B (Muito Bom)");
} 
else if (nota >= 7.0) {
    console.log("Conceito: C (Bom / Regular)");
} 
else if (nota >= 5.0) {
    console.log("Conceito: D (Insuficiente)");
} 
else {
    console.log("Conceito: F (Reprovado)");
}
