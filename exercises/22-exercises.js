const palabras = ["uno", "siete", "dos", "cinco"];

const largas = palabras.filter(palabra => palabra.length > 4);

console.log(largas);

//Con .filter() recorre el arreglo y devuelve uno nuevo con los elementos que cumplen la condicion,
// y con el metodo palabra.length > 4 selecciona solo las palabras que tienen más de 4 letras.