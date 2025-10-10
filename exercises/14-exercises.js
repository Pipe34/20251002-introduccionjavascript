let nombres = ["ana", "luis", "pedro", "sol", "andres"];

let resultado = nombres.filter(nombre => nombre.length > 4 && nombre.includes("a"));

console.log(resultado);

//Se agregan los nombres en forma de texto, con .filter() recorre el arreglo y crea uno nuevo con los 
// elemntos que cumplan la condicion.
// Con nombre.length > 4 el nombre debe tener más de 4 letras y nombre.includes("a") el nombre debe contener la letra “a”.