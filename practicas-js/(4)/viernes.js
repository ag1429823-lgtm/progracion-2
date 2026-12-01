function pedirNumero(respuestas){
    let numero;
    let valido;

    do { numero = Number(respuestas.shift()), valido = Number.isInteger(numero) && numero >= 1 && numero <= 10} while (!valido && respuestas.length > 0)
    
    if (valido) {
        return numero;
    }
}

console.log(pedirNumero(["niggga", "67", "6", "7"]))