
let numero = 7; 


let ePrimo = true;
let divisoes = 0;


if (numero <= 1) {
    ePrimo = false;
} else {
    
    for (let i = 2; i < numero; i++) {
        divisoes++; 
        
        if (numero % i === 0) {
            ePrimo = false; 
            break;          
        }
    }
}


if (ePrimo) {
    console.log(`O número ${numero} é PRIMO.`);
} else {
    console.log(`O número ${numero} NÃO é primo.`);
}


console.log(`Quantidade de divisões realizadas: ${divisoes}`);
