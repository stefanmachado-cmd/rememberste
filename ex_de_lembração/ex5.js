
let ladoA = 5;
let ladoB = 5;
let ladoC = 5;

console.log("--- CLASSIFICAÇÃO DE TRIÂNGULOS ---");
console.log("Lados informados: " + ladoA + ", " + ladoB + ", " + ladoC);


if ((ladoA < ladoB + ladoC) && (ladoB < ladoA + ladoC) && (ladoC < ladoA + ladoB)) {
    
    
    if (ladoA === ladoB && ladoB === ladoC) {
        console.log("Resultado: É um Triângulo Equilátero (3 lados iguais).");
    } 
    else if (ladoA === ladoB || ladoA === ladoC || ladoB === ladoC) {
        console.log("Resultado: É um Triângulo Isósceles (2 lados iguais).");
    } 
    else {
        console.log("Resultado: É um Triângulo Escaleno (todos os lados diferentes).");
    }

} else {
    console.log("Resultado: Os valores informados NÃO formam um triângulo válido.");
}
