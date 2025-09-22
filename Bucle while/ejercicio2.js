console.log(" EJERCICIO 2: Validación de Contraseña ");

const passwordCorrecta = "1234";
let intentos = 0;
const maxIntentos = 3;

console.log("Sistema de seguridad activado");
console.log("Debes ingresar la contraseña correcta");

let passwordIngresada;

while (passwordIngresada !== passwordCorrecta) {
    passwordIngresada = prompt(`Ingresa la contraseña (Intento ${intentos + 1}/${maxIntentos}):`);
    
    intentos++;
    
    if (passwordIngresada === passwordCorrecta) {
        console.log("¡Contraseña correcta!");
        console.log("¡Bienvenido al sistema!");
        console.log(`Lograste entrar en ${intentos} intento(s)`);
        break; 
        
    } else if (passwordIngresada === null) {
        console.log("Operación cancelada por el usuario");
        break;
        
    } else {
        console.log("Contraseña incorrecta");
        
        if (intentos >= maxIntentos) {
            console.log("Máximo número de intentos alcanzado");
            console.log("Acceso bloqueado por seguridad");
            break; 
            
        } else {
            let intentosRestantes = maxIntentos - intentos;
            console.log(` Te quedan ${intentosRestantes} intento(s)`);
            console.log(" Pista: La contraseña son 4 números");
        }
    }
}

console.log("\n Estadísticas de la sesión:");
console.log(` Intentos realizados: ${intentos}`);
console.log(` Contraseña correcta: ${passwordCorrecta}`);

if (passwordIngresada === passwordCorrecta) {
    console.log(" Estado: Acceso concedido");
} else {
    console.log(" Estado: Acceso denegado");
}

console.log("\n💡 Ejemplo de sistema más avanzado:");

function sistemaSeguridad() {
    const usuarios = {
        "admin": "1234",
        "user": "abcd", 
        "guest": "0000"
    };
    
    let usuario = prompt("Ingresa tu nombre de usuario:");
    
    if (usuarios[usuario]) {
        let intentos = 0;
        let password;
        
        while (intentos < 2) {
            password = prompt(`Hola ${usuario}, ingresa tu contraseña:`);
            
            if (password === usuarios[usuario]) {
                console.log(` ¡Bienvenido ${usuario}!`);
                return true;
            } else {
                intentos++;
                console.log(` Contraseña incorrecta para ${usuario}`);
            }
        }
        console.log(` Usuario ${usuario} bloqueado`);
        return false;
    } else {
        console.log(" Usuario no encontrado");
        return false;
    }
}

// Descomentar la siguiente línea para probar el sistema avanzado
// sistemaSeguridad();