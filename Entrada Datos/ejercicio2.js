console.log("=== EJERCICIO 2: Suma de Dos Números ===");

let numero1 = prompt("Ingresa el primer número:");
let numero2 = prompt("Ingresa el segundo número:");

console.log("Datos ingresados como texto:");
console.log("Primer número (texto):", numero1, "- Tipo:", typeof numero1);
console.log("Segundo número (texto):", numero2, "- Tipo:", typeof numero2);

numero1 = Number(numero1);
numero2 = Number(numero2);

console.log("\n🔢 Datos convertidos a números:");
console.log("Primer número:", numero1, "- Tipo:", typeof numero1);
console.log("Segundo número:", numero2, "- Tipo:", typeof numero2);

if (isNaN(numero1) || isNaN(numero2)) {
    console.log("Error: Uno o ambos valores no son números válidos");
    console.log("Por favor, ingresa solo números");
} else {
    let suma = numero1 + numero2;
    
    console.log("\n Operación:");
    console.log(`${numero1} + ${numero2} = ${suma}`);
    
    console.log("\n Información adicional:");
    console.log("Suma:", suma);
    console.log("Resta:", numero1 - numero2);
    console.log("Multiplicación:", numero1 * numero2);
    
    if (numero2 !== 0) {
        console.log("División:", numero1 / numero2);
    } else {
        console.log("División: No se puede dividir por cero");
    }
}

console.log("\nEjemplo sin conversión:");
let textoA = "5";
let textoB = "3";
console.log(`"${textoA}" + "${textoB}" = "${textoA + textoB}" (concatenación de texto)`);
console.log(`${Number(textoA)} + ${Number(textoB)} = ${Number(textoA) + Number(textoB)} (suma numérica)`);
