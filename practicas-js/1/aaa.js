function redondear(n, decimales) {
    let factor = Math.pow(10, decimales);
    return Math.round(n * factor) / factor;
}

function promedioTexto(texto) {

    let numeros = texto.split(",");

    let validos = numeros
        map(n => n.trim())
        filter(n => n !== "")
        map(Number)
        filter(n => !Number.isNaN(n));

    let suma = validos.reduce((total, n) => total + n, 0);

    let promedio = suma / validos.length;

    return Number(promedio.toFixed(2));
}

console.log("Redondear:", redondear(3.14159, 2));

console.log("Promedio:", promedioTexto("8, 9.5, x, 7, , 10"));