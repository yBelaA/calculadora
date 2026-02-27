let expressao = '';
let resultado = document.getElementById('resultado');
let expressaoEl = document.getElementById('expressao');

// Função para inserir valores
function inserir(valor) {
    expressao += valor;
    atualizarDisplay();
}

// Função para atualizar o display
function atualizarDisplay() {
    resultado.textContent = expressao || '0';
}

// Função para limpar tudo
function limpar() {
    expressao = '';
    expressaoEl.textContent = '';
    atualizarDisplay();
}

// Função para apagar o último caractere
function apagar() {
    expressao = expressao.slice(0, -1);
    atualizarDisplay();
}

// Função para calcular fatorial
function fatorial() {
    // Encontra o último número na expressão
    let numeros = expressao.match(/(\d+)$/);
    
    if (numeros) {
        let num = parseInt(numeros[1]);
        
        if (num >= 0) {
            let fat = 1;
            for (let i = 2; i <= num; i++) {
                fat *= i;
            }
            
            // Substitui o número pelo seu fatorial
            expressao = expressao.slice(0, -numeros[1].length) + fat;
            atualizarDisplay();
        } else {
            alert('Fatorial só para números positivos');
        }
    } else {
        alert('Digite um número primeiro');
    }
}

// Função principal de cálculo
function calcular() {
    if (!expressao) return;
    
    try {
        // Mostra a expressão no histórico
        expressaoEl.textContent = expressao + ' =';
        
        let calc = expressao;
        
        // Substitui símbolos visuais por operadores JavaScript
        calc = calc.replace(/×/g, '*');
        calc = calc.replace(/÷/g, '/');
        calc = calc.replace(/\^/g, '**');
        
        // Substitui constantes
        calc = calc.replace(/π/g, 'Math.PI');
        calc = calc.replace(/e/g, 'Math.E');
        
        // Substitui funções trigonométricas (convertendo graus para radianos)
        calc = calc.replace(/sin\(([^)]+)\)/g, function(match, angulo) {
            return 'Math.sin((' + angulo + ') * Math.PI / 180)';
        });
        
        calc = calc.replace(/cos\(([^)]+)\)/g, function(match, angulo) {
            return 'Math.cos((' + angulo + ') * Math.PI / 180)';
        });
        
        calc = calc.replace(/tan\(([^)]+)\)/g, function(match, angulo) {
            return 'Math.tan((' + angulo + ') * Math.PI / 180)';
        });
        
        // Substitui raiz quadrada
        calc = calc.replace(/√\(([^)]+)\)/g, 'Math.sqrt($1)');
        
        // Processa porcentagem (ex: 50+50%)
        calc = calc.replace(/(\d+\.?\d*)([+\-*\/])(\d+\.?\d*)%/g, function(match, n1, op, n2) {
            let percentual = (parseFloat(n2) / 100) * parseFloat(n1);
            return n1 + op + percentual;
        });
        
        // Avalia a expressão
        let resultadoCalc = eval(calc);
        
        // Verifica se o resultado é válido
        if (isNaN(resultadoCalc) || !isFinite(resultadoCalc)) {
            throw new Error('Resultado inválido');
        }
        
        // Arredonda para evitar números muito longos
        resultadoCalc = Math.round(resultadoCalc * 10000000000) / 10000000000;
        
        // Atualiza a expressão com o resultado
        expressao = resultadoCalc.toString();
        atualizarDisplay();
        
    } catch (erro) {
        console.log(erro);
        resultado.textContent = 'ERRO';
        setTimeout(() => {
            resultado.textContent = expressao || '0';
        }, 1500);
    }
}

// Suporte para teclado
document.addEventListener('keydown', function(event) {
    const tecla = event.key;
    
    // Números
    if (/[0-9]/.test(tecla)) {
        inserir(tecla);
    }
    
    // Operadores
    if (tecla === '+') inserir('+');
    if (tecla === '-') inserir('-');
    if (tecla === '*') inserir('*');
    if (tecla === '/') inserir('/');
    if (tecla === '%') inserir('%');
    if (tecla === '^') inserir('^');
    
    // Parênteses
    if (tecla === '(') inserir('(');
    if (tecla === ')') inserir(')');
    
    // Ponto decimal
    if (tecla === '.') inserir('.');
    
    // Enter ou = para calcular
    if (tecla === 'Enter' || tecla === '=') {
        event.preventDefault();
        calcular();
    }
    
    // Backspace para apagar
    if (tecla === 'Backspace') {
        apagar();
    }
    
    // Escape para limpar
    if (tecla === 'Escape') {
        limpar();
    }
});