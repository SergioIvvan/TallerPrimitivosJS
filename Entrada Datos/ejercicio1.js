console.log("EJERCICIO 1: Cálculo de Edad");


let anoNacimiento = prompt("¿En qué año naciste?");

anoNacimiento = Number(anoNacimiento);

let anoActual = new Date().getFullYear();

let edad = anoActual - anoNacimiento;

console.log("Datos ingresados:");
console.log("Año de nacimiento:", anoNacimiento);
console.log("Año actual:", anoActual);

console.log("\nResultado:");
console.log("Tu edad es:", edad, "años");

if (anoNacimiento > anoActual) {
    console.log("Error: El año de nacimiento no puede ser mayor al año actual");
} else if (anoNacimiento < 1900) {
    console.log("Advertencia: El año parece muy antiguo, verifica el dato");
} else if (edad >= 0 && edad <= 120) {
    console.log("Edad calculada correctamente");
    
    if (edad < 18) {
        console.log("Eres menor de edad");
    } else if (edad >= 18 && edad < 65) {
        console.log("Eres adulto en edad laboral");
    } else {
        console.log("Eres adulto mayor");
    }
} else {
    console.log("La edad calculada parece incorrecta");
}

console.log(`\n💬 ¡Hola! Naciste en ${anoNacimiento} y tienes ${edad} años.`);