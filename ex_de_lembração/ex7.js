
let peso = 75.5;
let altura = 1.75;


let imc = peso / (altura * altura);

console.log("--- CALCULADORA DE IMC ---");
console.log("Peso: " + peso + " kg");
console.log("Altura: " + altura + " m");
console.log("IMC Calculado: " + imc.toFixed(2));
console.log("--------------------------");


if (imc < 18.5) {
    console.log("Classificação: Abaixo do peso");
} 
else if (imc >= 18.5 && imc < 25) {
    console.log("Classificação: Peso normal (saudável)");
} 
else if (imc >= 25 && imc < 30) {
    console.log("Classificação: Sobrepeso");
} 
else {
    console.log("Classificação: Obesidade");
}
