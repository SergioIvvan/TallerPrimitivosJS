console.log("EJERCICIO 1: Números del 1 al 10 con FOR");

console.log(" Mostrando números del 1 al 10:");

for (let i = 1; i <= 10; i++) {
    console.log(`Número: ${i}`);
}

console.log("¡Terminé de mostrar todos los números!");

console.log("\n Ejemplo 2: Números pares del 2 al 20");
for (let i = 2; i <= 20; i += 2) {
    console.log(`Número par: ${i}`);
}

console.log("\n Ejemplo 3: Cuenta regresiva del 10 al 1");
for (let i = 10; i >= 1; i--) {
    console.log(`Cuenta regresiva: ${i}`);
}
console.log(" ¡Despegue!");

console.log("\n Ejemplo 4: Números impares del 1 al 19");
for (let i = 1; i <= 19; i += 2) {
    console.log(`Número impar: ${i}`);
}

console.log("\n Ejemplo 5: Potencias de 2");
for (let i = 1; i <= 10; i++) {
    let potencia = Math.pow(2, i);
    console.log(`2^${i} = ${potencia}`);
}

console.log("\n Ejemplo 6: Suma acumulativa");
let suma = 0;
for (let i = 1; i <= 10; i++) {
    suma += i;
    console.log(`Sumando ${i}, total acumulado: ${suma}`);
}
console.log(` La suma total de 1 a 10 es: ${suma}`);

console.log("\n Ejemplo 7: Factorial de 5");
let factorial = 1;
for (let i = 1; i <= 5; i++) {
    factorial *= i;
    console.log(`${i}! = ${factorial}`);
}

console.log("\n Ejemplo 8: Tabla de multiplicar del 5 (preview)");
for (let i = 1; i <= 5; i++) {
    let resultado = 5 * i;
    console.log(`5 × ${i} = ${resultado}`);
}

console.log("\n Comparación: FOR vs WHILE");
console.log("FOR es mejor cuando sabemos exactamente cuántas veces repetir");
console.log("WHILE es mejor cuando la condición depende de algo que puede cambiar");