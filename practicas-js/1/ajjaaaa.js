function contarVocales(txt){
    const normalizado=txt.toLowerCase() 
    .normalize("NFD")
    .replace([u0300-u036f]/g, "");// quita'¨~

const vocales = normalizado.split('').filter(letra => 'aeiou'.includes(letra));

return vocales.length;
   
}
