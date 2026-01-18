'use strict';

/**
 * Convierte metros a pulgadas.
 * @param {number} m - Valor en metros a convertir.
 * @returns {number} - Valor convertido a pulgadas.
 */
/*function metrosAPulgadas2(m) {
    return m * 39.3701;
}*/

/**
 * Convierte metros a pulgadas.
 * @param {number} m - Valor en metros a convertir.
 * @returns {number} - Valor convertido a pulgadas.
 */
const metrosAPulgadas2 = m => m * 39.3701;

/**
 * Funciones para explicar arrow
 * @param {number} numero 
 * @returns {number} el cuadrado del número
 */
const cuadrado = numero => numero * numero;
const cuadrado2 = numero => {
    numero * numero;
};
const cuadrado3 = (numero) => numero * numero;

const cuadrado4 = numero => {
    return numero * numero;
};

/**
 * Calcula  (a+b)^2 = a^2 + 2ab + b^2

 * @param {number} a 
 * @param {number} b 
 * @returns {number} - (a+b)^2
 */
const binomioSumaCuadrado = (a, b) => a * a + 2 * a * b + b * b;


/**
 * Genera un número aleatorio en un rango dado, min y max incluidos.
 * @param {int} min número mínimo, incluido
 * @param {int} max número máximo, incluido
 * @returns {int} número aleatorio en el rango [min, max]
 */
const getIntRandomInc = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;  // min y max incluido

/**
 * Genera colores aleatorios en formato rgb(r,g,b)
 * @returns {String} - Un color RGB en formato rgb(r,g,b)
 */
const generarRGB = () => `rgb(${getIntRandomInc(0, 255)},${getIntRandomInc(0, 255)},${getIntRandomInc(0, 255)})`;

/**
 * Genera colores aleatorios en formato hexadecimal #rrggbb
 * 16777215 es 0xFFFFFF
 * @returns {String} - Un color RGB en formato hexadecimal #rrggbb
 */
const generarRGBHex = () =>
        `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`;

/**
 * Suma dos dados aleatorios.
 * @returns {number} - la suma de dos dados aleatorios.
 */
const sumarDosDados = () => getIntRandomInc(1, 6) + getIntRandomInc(1, 6);

/**
 * Prueba 20 veces la función sumarDosDados.
 */
const testSumarDosDados = () => {
    for (let i = 1; i <= 20; i++)
        console.log(i + "ª -> ", sumarDosDados());
}



/**
 * Generar un texto con la tabla de multiplicar de un número dado.
 * 
 * @param {int} n - Número para generar la tabla de multiplicar. 
 * @returns {String} - Texto con la tabla de multiplicar de n.
 */
const tablaMultiplicar = (n) => {
    var result = "";
    for (let i = 0; i <= 10; i++) {
        result += `${n} x ${i} = ${n * i}\n`;
    }
    return result;
}

/**
 * Prueba la función tablaMultiplicar.
 */
const testTablaMultplicar = () => {
    console.log(tablaMultiplicar(2));
    for (let i = 0; i <= 10; i++) {
        console.log(tablaMultiplicar(i));
    }
}


/**
 * Generar una lista ul con la tabla de multiplicar de un número dado.
 * @param {int} n - Número para generar la tabla de multiplicar.
 * @returns {String} - Lista ul con la tabla de multiplicar de n.
 */
function tablaMultiplicarUL(n) {
    var result = "<ul>\n";
    for (let i = 0; i <= 10; i++) {
        result += `\t<li>${n} x ${i} = ${n * i}</li>\n`;
    }
    return result + "</ul>";
}


/**
 * Calcula la potencia de un número.
 * 
 * @param {int} x - base 
 * @param {int} n - exponente
 * @returns - x^n
 */
function potencia(x, n) {
    let result = 1;

    for (let i = 0; i < n; i++) {
        result *= x;
    }
    // return x**n;

    return result;
}


/**
 * Calcula el factorial de un número.
 * 
 * @param {int} n - Número para calcular el factorial 
 * @returns - n!
 */
const factorial = n => {
    let product = 1;
    for (let i = 2; i <= n; i++) {
        product *= i;
    }
    return product;
};


/**
 * Calcula el factorial de un número. Versión recursiva.
 * 
 * @param {int} n - Número para calcular el factorial 
 * @returns - n!
 */
const factorialRecursiva = n => n < 2 ? 1 : n * factorialRecursiva(n - 1);


/**
 * Calcula el menor de dos números
 * 
 * @param {int} a 
 * @param {int} b 
 * @returns - el menor de a y b
 */
const min = (a, b) => a < b ? a : b;

// Versión con if
// const min = (a,b) => {if (a<b) return a; return b;}; // no es necesario el else, return finaliza

/**
 * Comprueba si un número es par.
 * 
 * @param {int} n - Número a comprobar si es impar 
 * @returns {Boolean} - true si n es impar, false en caso contrario
 */
const esImpar = function (n) {
    return (Number.isInteger(n) && (n % 2 !== 0)); // Si preguntamos por 1 también habría que preguntar por -1 para los impares negativos, mejor solo por 0
}


/**
 * Crea una lista ol o ul de nElementos elementos
 * 
 * @param {number} nElementos número de elementos de la lista 
 * @param {boolean} ordenada por defecto true, si es false la lista será ul
 * @returns {string} HTML de la lista
 */
let crearListaHTML = (nElementos, ordenada = true) => {
    let lista = ordenada ? "<ol>" : "<ul>";
    for (let i = 1; i <= nElementos; i++) {
        lista += `<li>Elemento ${i}</li>`;
    }
    lista += ordenada ? "</ol>" : "</ul>";
    return lista;
}

/**
 * Comprueba si es un número entero.
 * 
 * @param {number} num 
 * @returns {boolean} true si es un entero, falso en caso contrario
 */
let esInt = (num) => Number.isInteger(Number(num));