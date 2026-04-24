console.log("--- Sequência de Fibonacci (Até o 15º Termo) ---");

// 1. Inicialização dos Termos
let termo1 = 0;
let termo2 = 1;

// Exibimos os dois primeiros termos manualmente
console.log(`1º termo: ${termo1}`);
console.log(`2º termo: ${termo2}`);

// 2. Geração dos Termos
let i = 3; // Começamos do terceiro, pois os dois primeiros já foram definidos

while (i <= 15) {
    // O próximo termo é sempre a soma dos dois anteriores
    let proximoTermo = termo1 + termo2;
    
    // 3. Saída de Dados
    console.log(`${i}º termo: ${proximoTermo}`);
    
    // Atualização das variáveis (O "pulo do gato")
    termo1 = termo2;      // O antigo termo2 agora é o primeiro para a próxima soma
    termo2 = proximoTermo; // O termo que acabamos de calcular será o segundo para a próxima soma
    
    i++;
}

console.log("--- Fim da Sequência ---");