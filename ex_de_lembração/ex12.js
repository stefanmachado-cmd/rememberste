// Simulando os preços que o usuário digitaria (o 0 no final para sair)
let entradas = [15.50, 42.00, 8.90, 23.00, 0]; 
let indice = 0;

let preco; 
let quantidade = 0; 
let total = 0; 
let maisCaro = 0; 
let maisBarato = 0; 

// Pega o primeiro preço da nossa lista simulada
preco = entradas[indice]; 
indice++;

while (preco != 0) { 
    quantidade++; 
    total = total + preco; 
    
    if (quantidade == 1) { 
        maisCaro = preco; 
        maisBarato = preco; 
    } 
    if (preco > maisCaro) { 
        maisCaro = preco; 
    } 
    if (preco < maisBarato) { 
        maisBarato = preco; 
    } 
    
    // Pega o próximo preço da lista simulada
    preco = entradas[indice]; 
    indice++;
} 

if (quantidade > 0) { 
    console.log("Quantidade:", quantidade); 
    console.log("Total:", total.toFixed(2)); 
    console.log("Mais caro:", maisCaro.toFixed(2)); 
    console.log("Mais barato:", maisBarato.toFixed(2)); 
    console.log("Média:", (total / quantidade).toFixed(2)); 
} else { 
    console.log("Nenhum produto informado."); 
}
