let idadesDigitadas = [25, 30, 17, 22, 19, 35, 16, 28, 21, 24, 20, 33, 18, 26, 23];

let idades = []; 
let soma = 0; 
let maiores = 0; 
let menores = 0; 

for (let i = 0; i < 15; i++) { 
    
    let idade = idadesDigitadas[i]; 
    
    idades.push(idade); 
    soma += idade; 
    
    if (idade >= 18) { 
        maiores++; 
    } else { 
        menores++; 
    } 
} 


console.log("Maior idade: " + Math.max(...idades)); 
console.log("Menor idade: " + Math.min(...idades)); 
console.log("Média das idades: " + (soma / 15).toFixed(2)); 
console.log("Quantidade de maiores de idade: " + maiores); 
console.log("Quantidade de menores de idade: " + menores);

