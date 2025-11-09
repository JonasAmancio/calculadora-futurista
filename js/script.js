// Captura o elemento HTML do display onde o resultado aparece
const display = document.querySelector('.display');

// Captura todos os botões com a classe 'btn'
const buttons = document.querySelectorAll('.btn');

// Variáveis de controle
let currentInput = ''; // Armazena o número atual que está sendo digitado
let previousInput = null; // Armazena o primeiro número (antes do operador)
let operator = null; // Armazena o operador (+, -, *, /)
let shouldResetDisplay = false; // Flag para saber se o display deve ser limpo após um cálculo
// Itera sobre todos os botões e adiciona um "ouvinte de evento" (event listener) de clique
buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Pega o valor definido no atributo data-value do botão clicado
        const value = e.target.dataset.value;

        // Chama a função principal de manipulação de cliques
        handleButtonClick(value);
    });
});
function handleButtonClick(value) {
    // Se for um número (0-9) ou ponto decimal
    if (value >= '0' && value <= '9' || value === '.') {
        handleNumber(value);
    }
    // Se for um operador (+, -, *, / ou %)
    else if (value === '+' || value === '-' || value === '*' || value === '/' || value === '%') {
        handleOperator(value);
    }
    // Ações especiais
    else if (value === '=') {
        calculate();
    }
    else if (value === 'clear') { // Botão 'C'
        clearAll();
    }
    else if (value === 'backspace') { // Botão '←'
        backspace();
    }

    // Atualiza o display após a manipulação
    updateDisplay();
}
// --- Lógica de Números e Display ---
function handleNumber(number) {
    if (shouldResetDisplay) {
        currentInput = number === '.' ? '0.' : number;
        shouldResetDisplay = false;
    } else {
        // Previne múltiplos pontos decimais
        if (number === '.' && currentInput.includes('.')) return;
        // Limita o tamanho do input para caber no display
        if (currentInput.length > 15) return; 
        
        // Remove zero inicial se for o caso
        if (currentInput === '0' && number !== '.') {
            currentInput = number;
        } else {
            currentInput += number;
        }
    }
}

function updateDisplay() {
    // Exibe o número atual no display
    display.textContent = currentInput || '0'; 
}


// --- Lógica de Operadores ---
function handleOperator(nextOperator) {
    const inputValue = parseFloat(currentInput);

    // Se já existe um valor anterior e um operador, calcula o resultado intermediário
    if (previousInput !== null && operator && !shouldResetDisplay) {
        calculate();
    }

    // Se o input atual não é um número válido, apenas ignora
    if (isNaN(inputValue)) return;

    // Armazena o valor atual como o primeiro operando
    previousInput = inputValue;
    
    // Define o novo operador
    operator = nextOperator;

    // Prepara o display para o próximo número
    shouldResetDisplay = true;
}


// --- Lógica do Cálculo ---
function calculate() {
    let result;
    const secondOperand = parseFloat(currentInput);

    // Verifica se os valores são válidos
    if (operator === null || previousInput === null || isNaN(secondOperand)) {
        return;
    }

    switch (operator) {
        case '+':
            result = previousInput + secondOperand;
            break;
        case '-':
            result = previousInput - secondOperand;
            break;
        case '*':
            result = previousInput * secondOperand;
            break;
        case '/':
            // Previne divisão por zero
            result = secondOperand === 0 ? 'Erro' : previousInput / secondOperand;
            break;
        case '%':
             // Cálculo de porcentagem: previousInput * (secondOperand / 100)
            result = previousInput * (secondOperand / 100);
            break;
        default:
            return;
    }
    
    // Armazena o resultado para continuar a operação (se necessário)
    currentInput = result.toString();
    operator = null; // Limpa o operador
    previousInput = null; // Limpa o operando anterior
    shouldResetDisplay = true; // Prepara para limpar o display se um número for digitado
}

// --- Funções de Ação Especiais ---

function clearAll() {
    currentInput = '';
    previousInput = null;
    operator = null;
    shouldResetDisplay = false;
    updateDisplay(); // Garante que o display mostre '0'
}

function backspace() {
    // Remove o último caractere do input atual
    currentInput = currentInput.slice(0, -1);
    // Se o input ficar vazio, define como '0'
    if (currentInput === '') {
        currentInput = '0';
    }
}

// --- Inicialização ---
updateDisplay();