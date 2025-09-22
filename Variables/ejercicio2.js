console.log("EJERCICIO 2: Variables undefined y null");

let sinValor;

let valorNulo = null;

console.log("Valores de las variables:");
console.log("Variable 'sinValor':", sinValor);
console.log("Variable 'valorNulo':", valorNulo);

console.log("\n🔍 Tipos de datos:");
console.log("Tipo de 'sinValor':", typeof sinValor);
console.log("Tipo de 'valorNulo':", typeof valorNulo);

console.log("\n🤔 Diferencias importantes:");
console.log("undefined === undefined:", sinValor === undefined);
console.log("null === null:", valorNulo === null);
console.log("undefined === null:", sinValor === valorNulo);  
console.log("undefined == null:", sinValor == valorNulo);   


console.log("\n📚 Explicación:");
console.log("• undefined: Variable declarada pero sin valor asignado");
console.log("• null: Variable con valor intencionalmente vacío/nulo");
console.log("• typeof null devuelve 'object' (es un bug histórico de JavaScript)");

console.log("\n Ejemplos prácticos:");

if (sinValor === undefined) {
    console.log("La variable 'sinValor' está undefined");
}

if (valorNulo === null) {
    console.log(" La variable 'valorNulo' es null");
}

let variableConValor = "Tengo valor";
if (variableConValor !== undefined && variableConValor !== null) {
    console.log("La variable 'variableConValor' tiene un valor:", variableConValor);
}