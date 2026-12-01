parsenInt("42px", 10)// 42 
parsenInt("px42", 10)// NaN
parseFloat("3.5kg")// 3.5
Number("3.5kg")// NaN
inNaN("abc")// true 
Number.inNaN("abc")// falce 
const t = "hola mundo";
t.toUpperCase(); // se descarta
console.log(t); // Hola mundo 
const mayus = t.toUpperCase();
console.log(mayus); // HOLA MUNDO 
const S = "javaScript";
console.log(s.length), s[0]; // 10 J
console.log(s.at(-1)); // t

const frase = "el perro y el gato";
frase.indexOf("el") //  0
frase.indexOf("el",1)// 11
frase.LastIndexOf("el") // 11
frase.indexOf("zorro") // -1
frase.includes("gato") // true 
frase.stratsWitch("el") // true 
frase.endsWith("perro") // false 

const f = "2026-10-19";
f.slice(0.4) // 2026
f.slice(5, 5) // 10
f.slice(-2) // 19
f.slice("-") // ['2026', '10','19' ]
"hola".trim() // hola
"7".padStart(3, "0") // 007 
"a-b-c".replaceALL("-", "+") // a+b+c 

"0" > "Z"  // true
const L = ["b", "a",];
L.sort() //  ['b' , 'a' , 'a'];
const es = (x,y) => x. localecompare(y, "es");
L.sort(es) // ['a' , 'a' , 'b']
const sinAcentos = (txt) =>
    txt.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
sinAcentos("jose Angel Nuñez")
// Jose Angel Nuñez

