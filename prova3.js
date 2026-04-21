const listaNomes = []; // Nome original da sua lista

// --- 1. COLETA DE DADOS COM WHILE (TRUE) ---
while (true) {
    let entrada = prompt("Digite um nome para a lista (ou digite 'sair' para encerrar):");

    if (entrada === null || entrada.toLowerCase() === "sair") {
        break; 
    }

    if (entrada.trim() !== "") {
        // CORREÇÃO: Usar o nome correto da lista
        listaNomes.push(entrada); 
    } else {
        alert("Entrada inválida! Digite algo ou 'sair'.");
    }
}

// --- 2. PROCESSAMENTO COM FOR (EXIBIÇÃO COM ÍNDICES) ---
console.log("--- Exibição com Índices (Loop For) ---");
// CORREÇÃO: Usar listaNomes.length e listaNomes[i]
for (let i = 0; i < listaNomes.length; i++) {
    console.log(`${i + 1}: ${listaNomes[i]}`);
}

// --- 3. EXIBIÇÃO COM FOR...OF (MENSAGEM PERSONALIZADA) ---
console.log("\n--- Mensagens Personalizadas (Loop For...Of) ---");
// CORREÇÃO: nome (singular) of listaNomes (plural/lista)
for (const nome of listaNomes) {
    console.log(`Bem-vindo, ${nome}!`);
}

// Caso a lista esteja vazia ao final
// CORREÇÃO: Usar listaNomes.length
if (listaNomes.length === 0) {
    console.log("A lista está vazia.");
}

