// 1. Definimos la función que recibe el número base
function mostrarTabla(numero) {
    console.log("Tabla de multiplicar del " + numero + ":");
    
    // 2. Usamos un bucle para ir del 1 al 10
    for (let i = 1; i <= 10; i++) {
        let resultado = numero * i;
        console.log(numero + " x " + i + " = " + resultado);
    }
}

// 3. Solicitamos el número al usuario
let entrada = parseInt(prompt("Ingrese un número para ver su tabla de multiplicar:"));

// 4. Llamamos a la función
if (!isNaN(entrada)) {
    mostrarTabla(entrada);
} else {
    alert("Por favor, ingrese un número válido.");
}