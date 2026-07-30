
let valorCompra = 250.00;

let percentualDesconto = 0;


if (valorCompra >= 500) {
    percentualDesconto = 15; 
} 
else if (valorCompra >= 200) {
    percentualDesconto = 10; 
} 
else if (valorCompra >= 100) {
    percentualDesconto = 5;  
} 
else {
    percentualDesconto = 0; 
}


let valorDesconto = (valorCompra * percentualDesconto) / 100;
let valorFinal = valorCompra - valorDesconto;


console.log("--- SIMULADOR DE DESCONTO ---");
console.log("Valor original da compra: R$ " + valorCompra.toFixed(2));
console.log("Desconto aplicado:        " + percentualDesconto + "%");
console.log("Valor do desconto:        R$ " + valorDesconto.toFixed(2));
console.log("-----------------------------");
console.log("VALOR TOTAL A PAGAR:      R$ " + valorFinal.toFixed(2));
