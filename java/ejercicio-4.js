// 1. Definimos la función que recibe el parámetro 'num'
function verificarParidad(num) {
    if (num % 2 === 0) {
        return "El número es par";
    } else {
        return "El número es impar";
    }
}

// 2. Pedimos el dato fuera de la función
let entrada = parseInt(prompt("Ingrese un número:"));

// 3. Llamamos a la función pasando el parámetro y guardamos el resultado
let resultado = verificarParidad(entrada);

// 4. Mostramos el resultado devuelto
console.log(resultado);
alert(resultado);