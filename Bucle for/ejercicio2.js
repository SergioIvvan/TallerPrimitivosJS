
console.log("EJERCICIO 2: Tabla de Multiplicar");

let numero = prompt("¿De qué número quieres ver la tabla de multiplicar?");

numero = Number(numero);

console.log(" Número seleccionado:", numero);

if (isNaN(numero)) {
    console.log(" Error: Por favor ingresa un número válido");
} else {
    console.log(`\n TABLA DE MULTIPLICAR DEL ${numero}:`);
    console.log("=" .repeat(35));
    
    for (let i = 1; i <= 10; i++) {
        let resultado = numero * i;
        console.log(`${numero} × ${i} = ${resultado}`);
    }
    
    console.log("=" .repeat(35));
    console.log(` ¡Tabla del ${numero} completada!`);
}

// Ejemplos adicionales
console.log("\n Ejemplo adicional: Múltiples tablas");
if (!isNaN(numero) && numero >= 1 && numero <= 5) {
    console.log("\n Tablas de multiplicar del 1 al 3:");
    
    for (let tabla = 1; tabla <= 3; tabla++) {
        console.log(`\n--- Tabla del ${tabla} ---`);
        for (let multiplicador = 1; multiplicador <= 5; multiplicador++) {
            let resultado = tabla * multiplicador;
            console.log(`${tabla} × ${multiplicador} = ${resultado}`);
        }
    }
}

console.log("\n💡 Ejemplo con formato mejorado:");
if (!isNaN(numero)) {
    console.log(`\n TABLA DEL ${numero} - FORMATO ESPECIAL:`);
    
    for (let i = 1; i <= 10; i++) {
        let resultado = numero * i;
        let emoji = i === 5 ? "🎯" : i === 10 ? "🏆" : "✨";
        console.log(`${emoji} ${numero} × ${i.toString().padStart(2, '0')} = ${resultado.toString().padStart(3, ' ')}`);
    }
}

console.log("\n Ejemplo con suma de resultados:");
if (!isNaN(numero) && numero > 0 && numero <= 10) {
    let sumaTotal = 0;
    console.log(`\n Tabla del ${numero} con suma acumulativa:`);
    
    for (let i = 1; i <= 10; i++) {
        let resultado = numero * i;
        sumaTotal += resultado;
        console.log(`${numero} × ${i} = ${resultado} | Suma acumulada: ${sumaTotal}`);
    }
    
    console.log(`\n Suma total de todos los resultados: ${sumaTotal}`);
}

console.log("\n💡 Tabla hasta límite personalizado:");
if (!isNaN(numero) && numero > 0) {
    let limite = 15; 
    console.log(`\n🔢 Tabla del ${numero} hasta ${limite}:`);
    for (let i = 1; i <= limite; i++) {
        let resultado = numero * i;
        
        let marca = "";
        if (resultado % 10 === 0) marca = " 🎯"; 
        if (resultado % 25 === 0) marca = " 🏆"; 
        if (resultado > 100) marca += " 💯"; 
        
        console.log(`${numero} × ${i} = ${resultado}${marca}`);
    }
}