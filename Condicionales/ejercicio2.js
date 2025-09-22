console.log("EJERCICIO 2: Clasificación de Números");

let numero = prompt("Ingresa un número:");

numero = Number(numero);

console.log("📋 Número ingresado:", numero);

if (isNaN(numero)) {
    console.log("Error: Por favor ingresa un número válido");
} else {
    if (numero > 0) {
        console.log("Es positivo");
        console.log("El número es mayor que cero");
        
        if (numero === Math.floor(numero)) {
            console.log("Es un número entero positivo");
        } else {
            console.log("Es un número decimal positivo");
        }
        
    } else if (numero < 0) {
        console.log("Es negativo");
        console.log("El número es menor que cero");
        
        if (numero === Math.floor(numero)) {
            console.log("Es un número entero negativo");
        } else {
            console.log("Es un número decimal negativo");
        }
        
        console.log("Su valor absoluto es:", Math.abs(numero));
        
    } else {
        console.log("Es cero");
        console.log("El número no es positivo ni negativo");
        console.log("Es el punto neutral en la recta numérica");
    }
}

console.log("\n Ejemplos con diferentes números:");

let ejemplos = [10, -5, 0, 3.14, -2.7, 0.0];

ejemplos.forEach(num => {
    let clasificacion;
    if (num > 0) {
        clasificacion = "positivo";
    } else if (num < 0) {
        clasificacion = "negativo";
    } else {
        clasificacion = "cero";
    }
    console.log(`${num} es ${clasificacion}`);
});

console.log("\n Usando operador ternario anidado:");
let clasificacionTernaria = (numero > 0) ? "positivo" : 
                           (numero < 0) ? "negativo" : "cero";
console.log(`Con operador ternario: ${numero} es ${clasificacionTernaria}`);