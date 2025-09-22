console.log("EJERCICIO 1: Variables y Tipos de Datos");

let nombre = "David Davies"; 
let edad = 25; 

let esEstudiante = true; 

console.log("Información personal:");
console.log("Nombre:", nombre);
console.log("Edad:", edad);
console.log("Es estudiante:", esEstudiante);

// Mostrar el tipo de cada variable
console.log("\n Tipos de datos:");
console.log("Tipo de 'nombre':", typeof nombre);
console.log("Tipo de 'edad':", typeof edad);
console.log("Tipo de 'esEstudiante':", typeof esEstudiante);

// Ejemplo de concatenación de strings
console.log("\n personalizado:");
console.log("Hola, mi nombre es " + nombre + " y tengo " + edad + " años.");

// Usando template literals (más moderno)
console.log(`Hola, mi nombre es ${nombre} y tengo ${edad} años.`);

// Condicional simple para mostrar el estado de estudiante
if (esEstudiante) {
    console.log("Actualmente soy estudiante");
} else {
    console.log("No soy estudiante actualmente");
}