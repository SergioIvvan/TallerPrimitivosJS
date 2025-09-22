console.log("EJERCICIO 1: Verificación de Mayoría de Edad");

let edad = prompt("¿Cuál es tu edad?");

edad = Number(edad);

console.log("📋 Edad ingresada:", edad);

if (isNaN(edad)) {
    console.log(" Error: Por favor ingresa un número válido");
} else if (edad < 0) {
    console.log(" Error: La edad no puede ser negativa");
} else if (edad > 120) {
    console.log(" Error: La edad ingresada parece incorrecta");
} else {
    if (edad >= 18) {
        console.log("Puedes entrar");
        console.log("Eres mayor de edad");
        
        if (edad >= 65) {
            console.log("Adulto mayor - Tienes derecho a descuentos especiales");
        } else if (edad >= 21) {
            console.log("Puedes acceder a todos los servicios");
        } else {
            console.log("Joven adulto - ¡Aprovecha esta etapa!");
        }
        
    } else {
        console.log("No puedes entrar");
        console.log("Eres menor de edad");
        
        let anosRestantes = 18 - edad;
        console.log(`Te faltan ${anosRestantes} años para ser mayor de edad`);
        
        if (edad >= 13) {
            console.log("Adolescente");
        } else if (edad >= 3) {
            console.log("Niño/a");
        } else {
            console.log("Bebé");
        }
    }
}

console.log("\n💡 Usando operador ternario:");
let mensaje = (edad >= 18) ? "Puede entrar" : "No puede entrar";
console.log("Resultado con operador ternario:", mensaje);