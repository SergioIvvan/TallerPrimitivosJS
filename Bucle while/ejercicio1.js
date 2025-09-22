console.log("EJERCICIO 1: Contador con While ");

let limite = prompt("Ingresa un número para contar hasta él:");

limite = Number(limite);

console.log("Número límite:", limite);

if (isNaN(limite)) {
    console.log("Error: Por favor ingresa un número válido");
} else if (limite <= 0) {
    console.log("Error: Por favor ingresa un número positivo");
} else if (limite > 100) {
    console.log("Advertencia: Número muy grande, se limitará a 100");
    limite = 100;
} else {
    console.log(`\n Contando desde 1 hasta ${limite}:`);
    
    let contador = 1;
    
    while (contador <= limite) {
        console.log(`Número: ${contador}`);
        
        contador++;
    }
    
    console.log(`\n ¡Terminé de contar hasta ${limite}!`);
    console.log(`Total de números mostrados: ${limite}`);
}

console.log("\n Ejemplo adicional - Solo números pares:");
if (!isNaN(limite) && limite > 0) {
    let contadorPares = 2; 
    let cantidadPares = 0;
    
    while (contadorPares <= limite) {
        console.log(`Número par: ${contadorPares}`);
        contadorPares += 2; 
        cantidadPares++;
    }
    
    console.log(` Total de números pares: ${cantidadPares}`);
}

console.log("\n Ejemplo con suma acumulativa:");
if (!isNaN(limite) && limite > 0 && limite <= 10) {
    let suma = 0;
    let i = 1;
    
    while (i <= limite) {
        suma += i;
        console.log(`Sumando ${i}, total acumulado: ${suma}`);
        i++;
    }
    
    console.log(` La suma de todos los números de 1 a ${limite} es: ${suma}`);
}