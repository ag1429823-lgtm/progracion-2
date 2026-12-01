function crearCuentaBancaria(saldoInicial) {
    let saldo = saldoInicial; // El saldo es privado gracias a la clausura

    return {
        depositar: function(monto) {
            saldo += monto;
            return saldo;
        },
        retirar: function(monto) {
            if (monto > saldo) {
                console.log("fondos insuficientes");
                return;
            }
            saldo -= monto;
            return saldo;
        },
        consultar: function() {
            return saldo;
        }
    };
}


const c = crearCuentaBancaria(100);
c.depositar(50); // Devuelve o actualiza a 150
c.retirar(30);   // Devuelve o actualiza a 120
c.retirar(500);  // Imprime "fondos insuficientes"
console.log(c.consultar()); // Imprime 120
console.log(c.saldo);       // Imprime undefined (porque es privado)

function componer(f, g) {
    return function(x) {
        return f(g(x)); // Aplica primero g y luego f
    };
}

// Ejemplo de uso:
const h = componer((x) => x + 1, (x) => x * 2);
console.log(h(5));



function cambiar(x) {x = 99;}
let a = 5 ;
cambiar(a);
// a sigue siendeo 5 
function agregar(arr) {arr.push(99);}
agregar(lista);
// lista ahora es [1, 2, 99]
// Mejor: devolver una copia 




const global = "visible en todas partes"
function probar () {
console.log(global, local)
}
probar();
console.log(local);
// referenceError: local 




// sombrero 
const nombre = "global";
fun+tion f(); {
const nombre = "local";
console.log(nombre);
}
f(); console.log(nombre);
// local global 
// global accidental 
function g(){resultado = 42;}
g()var console.log(typeof resultado);
// number (con "use strict": reference Error)
















function crearContador() {
let cuenta = 0; 
return () => { cuenta++; return cuenta;};
}
const c1 = crearContador ();
const c2 = crearContador (); 
console.log(c1(), c1(), c1(), c2())


// con var 
const fa = [];



let k = 10;
do {
    console.log("k vale  " + k );
    // k vale 10
    k++;
} while (k < 5); // ya es falsa 
// en el navegador : pedrir hasta que sea valido 
let edad;
do {
    edad = numero (prompt("edad" ))

}







let a = 0, b = 0;
while (a > 5)a++; // el cuerpo corre 0 veses 
do { b++;} while (b < 5); // el cuerpo corre 5 veses se ejecuta al menos una vez 
do {
    
} while ("sumaDijital");
