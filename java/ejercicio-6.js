// 1. Definimos la función recibiendo dos parámetros (ladoA y ladoB)
function calcularPerimetro(ladoA, ladoB) {
    let perimetro = 2 * (ladoA + ladoB);
    return perimetro; // Devolvemos el resultado calculado
}

// 2. Solicitamos los datos al usuario
let a = parseFloat(prompt("Ingrese la altura del rectángulo:"));
let b = parseFloat(prompt("Ingrese el ancho del rectángulo:"));

// 3. Llamamos a la función pasando los valores de 'a' y 'b' como argumentos
let resultado = calcularPerimetro(a, b);

// 4. Mostramos el resultado
alert("El perímetro del rectángulo es: " + resultado);
console.log("El perímetro es:", resultado);