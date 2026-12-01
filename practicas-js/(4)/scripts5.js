function pedirNumero(respuestas){
    let numero;
    let valido;

    do { numero = Number(respuestas.shift()), valido = Number.isInteger(numero) && numero >= 1 && numero <= 10} while (!valido && respuestas.length > 0)
    
    if (valido) {
        return numero;
    }
}

console.log(pedirNumero(["niggga", "67", "6", "7"]))



function adivinar(secreto) {
    let min = 1;
    let max = 100;
    let intentos = 0;
    
    while (min <= max) {
        intentos++;
        let intentoActual = Math.floor((min + max) / 2);
        if (intentoActual === secreto) {
            return intentos;
        } else if (intentoActual < secreto) {
            min = intentoActual + 1;
        } else {
            max = intentoActual - 1;
        }
    }
    return intentos;

}
 
console.log("Intentos:", adivinar(126));