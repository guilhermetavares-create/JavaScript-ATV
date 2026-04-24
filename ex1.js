// Importando o módulo para entrada de dados
const prompt = require('prompt-sync')();

console.log("--- Conversor de Celsius para Fahrenheit ---");

// 1. Entrada de Dados
// O prompt sempre lê TEXTO, por isso usamos Number() para converter para número
let celsius = Number(prompt("Digite a temperatura em graus Celsius: "));

// 2. Processamento
// Aplicando a fórmula: F = C * 9/5 + 32
let fahrenheit = (celsius * 9 / 5) + 32;

// 3. Saída de Dados
// Usando Template String (crases) para exibir o resultado formatado
console.log(`${celsius}°C equivalem a ${fahrenheit}°F`);