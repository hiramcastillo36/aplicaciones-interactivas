function showFunction(functionName, element) {
    document.querySelectorAll('.function-section').forEach(section => {
        section.style.display = 'none';
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    document.getElementById(functionName).style.display = 'block';
    element.classList.add('active');
}

function sumar(a, b) {
    return a + b;
}

function ejecutarSumar() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);

    if (isNaN(num1) || isNaN(num2)) {
        mostrarResultado('result-sumar', 'Por favor ingresa Numeros v�lidos');
        return;
    }

    const resultado = sumar(num1, num2);
    mostrarResultado('result-sumar', `Resultado: ${num1} + ${num2} = ${resultado}`);
}

function ordenarArray(arr) {
    return arr.sort((a, b) => a - b);
}

function ejecutarOrdenar() {
    const input = document.getElementById('array-input').value;
    const numeros = input.split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n));

    if (numeros.length === 0) {
        mostrarResultado('result-ordenar', 'Por favor ingresa Numeros v�lidos separados por comas');
        return;
    }

    const resultado = ordenarArray(numeros);
    mostrarResultado('result-ordenar', `Array original: [${input}]<br>Array ordenado: [${resultado.join(', ')}]`);
}

function encontrarPares(arr) {
    return arr.filter(num => num % 2 === 0);
}

function ejecutarPares() {
    const input = document.getElementById('pares-input').value;
    const numeros = input.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));

    if (numeros.length === 0) {
        mostrarResultado('result-pares', 'Por favor ingresa Numeros v�lidos separados por comas');
        return;
    }

    const pares = encontrarPares(numeros);
    mostrarResultado('result-pares', `Numeros originales: [${numeros.join(', ')}]<br>Numeros pares: [${pares.join(', ')}]`);
}

function esPalindromo(str) {
    const texto = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return texto === texto.split('').reverse().join('');
}

function ejecutarPalindromo() {
    const input = document.getElementById('palindromo-input').value;

    if (!input.trim()) {
        mostrarResultado('result-palindromo', 'Por favor ingresa una palabra o frase');
        return;
    }

    const resultado = esPalindromo(input);
    mostrarResultado('result-palindromo', `"${input}" ${resultado ? 'Si' : 'NO'} es un Palindromo`);
}

function calcularFactorial(n) {
    if (n < 0) return undefined;
    if (n === 0 || n === 1) return 1;
    return n * calcularFactorial(n - 1);
}

function ejecutarFactorial() {
    const input = parseInt(document.getElementById('factorial-input').value);

    if (isNaN(input) || input < 0) {
        mostrarResultado('result-factorial', 'Por favor ingresa un Numero entero no negativo');
        return;
    }

    if (input > 20) {
        mostrarResultado('result-factorial', 'Numero demasiado grande. Usa un Numero menor a 21');
        return;
    }

    const resultado = calcularFactorial(input);
    mostrarResultado('result-factorial', `${input}! = ${resultado}`);
}

function esPrimo(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;

    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
}

function ejecutarPrimo() {
    const input = parseInt(document.getElementById('primo-input').value);

    if (isNaN(input) || input < 1) {
        mostrarResultado('result-primo', 'Por favor ingresa un Numero entero positivo');
        return;
    }

    const resultado = esPrimo(input);
    mostrarResultado('result-primo', `${input} ${resultado ? 'Si' : 'NO'} es un Numero primo`);
}

function generarFibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const fib = [0, 1];
    for (let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib;
}

function ejecutarFibonacci() {
    const input = parseInt(document.getElementById('fibonacci-input').value);

    if (isNaN(input) || input <= 0) {
        mostrarResultado('result-fibonacci', 'Por favor ingresa un Numero entero positivo');
        return;
    }

    if (input > 30) {
        mostrarResultado('result-fibonacci', 'Numero demasiado grande. Usa un Numero menor a 31');
        return;
    }

    const resultado = generarFibonacci(input);
    mostrarResultado('result-fibonacci', `Serie Fibonacci (${input} Numeros): [${resultado.join(', ')}]`);
}

function invertirCadena(str) {
    return str.split('').reverse().join('');
}

function ejecutarReverse() {
    const input = document.getElementById('reverse-input').value;

    if (!input.trim()) {
        mostrarResultado('result-reverse', 'Por favor ingresa una cadena de texto');
        return;
    }

    const resultado = invertirCadena(input);
    mostrarResultado('result-reverse', `Cadena original: "${input}"<br>Cadena invertida: "${resultado}"`);
}

function encontrarMaximo(arr) {
    return Math.max(...arr);
}

function ejecutarMaximo() {
    const input = document.getElementById('maximo-input').value;
    const numeros = input.split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n));

    if (numeros.length === 0) {
        mostrarResultado('result-maximo', 'Por favor ingresa Numeros v�lidos separados por comas');
        return;
    }

    const resultado = encontrarMaximo(numeros);
    mostrarResultado('result-maximo', `Numeros: [${numeros.join(', ')}]<br>Numero Maximo: ${resultado}`);
}

function contarVocales(str) {
    const vocales = 'aeiou�����AEIOU�����';
    let contador = 0;

    for (let char of str) {
        if (vocales.includes(char)) {
            contador++;
        }
    }

    return contador;
}

function ejecutarVocales() {
    const input = document.getElementById('vocales-input').value;

    if (!input.trim()) {
        mostrarResultado('result-vocales', 'Por favor ingresa una cadena de texto');
        return;
    }

    const resultado = contarVocales(input);
    mostrarResultado('result-vocales', `Texto: "${input}"<br>Numero de vocales: ${resultado}`);
}

function mostrarResultado(elementId, mensaje) {
    const elemento = document.getElementById(elementId);
    elemento.innerHTML = mensaje;
    elemento.style.display = 'block';
}
