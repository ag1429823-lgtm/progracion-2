
let libros = ["El Principito", "Don Quijote", "Cien años de soledad", "Harry Potter"];
let estado = ["Disponible", "Disponible", "Prestado", "Disponible"];

let opcion = "";

while (opcion != "4") {
    opcion = prompt(
        "--- MENÚ BIBLIOTECA ---\n" +
        "1. Prestar libro\n" +
        "2. Devolver libro\n" +
        "3. Buscar por título\n" +
        "4. Salir\n\n" +
        "Escribe el número de tu opción:"
    );

    
    switch (opcion) {
        case "1":
            prestarLibro();
            break;
        case "2":
            devolverLibro();
            break;
        case "3":
            buscarPorTitulo();
            break;
        case "4":
            alert("Gracias por usar la biblioteca. ¡Adiós!");
            break;
        default:
            alert("Opción no válida. Por favor elige del 1 al 4.");
            break;
    }
}
function prestarLibro() {
    
    let lista = "Libros en la biblioteca:\n";
    for (let i = 0; i < libros.length; i++) {
        lista += (i + 1) + ". " + libros[i] + " (" + estado[i] + ")\n";
    }
    let numero = prompt(lista + "\nEscribe el número del libro que quieres prestar:");
    let posicion = numero - 1; 

    if (posicion >= 0 && posicion < libros.length) {
        if (estado[posicion] == "Disponible") {
            estado[posicion] = "Prestado";
            alert("Listo, te has prestado el libro: " + libros[posicion]);
        } else {
            alert("Ese libro ya está prestado, elige otro.");
        }
    } else {
        alert("Ese número de libro no existe.");
    }
}

function devolverLibro() {
    let lista = "Libros en la biblioteca:\n";
    for (let i = 0; i < libros.length; i++) {
        lista += (i + 1) + ". " + libros[i] + " (" + estado[i] + ")\n";
    }

    let numero = prompt(lista + "\nEscribe el número del libro que vas a devolver:");
    let posicion = numero - 1;

    if (posicion >= 0 && posicion < libros.length) {
        if (estado[posicion] == "Prestado") {
            estado[posicion] = "Disponible";
            alert("¡Gracias! Has devuelto el libro: " + libros[posicion]);
        } else {
            alert("Ese libro ya estaba disponible en la biblioteca.");
        }
    } else {
        alert("Ese número de libro no existe.");
    }
}

function buscarPorTitulo() {
    let nombreBuscado = prompt("Escribe el título exacto del libro que buscas:");
    let encontrado = false;

    
    for (let i = 0; i < libros.length; i++) {
        if (libros[i].toLowerCase() == nombreBuscado.toLowerCase()) {
            alert("Libro encontrado:\nTítulo: " + libros[i] + "\nEstado: " + estado[i]);
            encontrado = true;
        }
    }

    if (encontrado == false) {
        alert("No tenemos ese libro en la biblioteca.");
    }
}