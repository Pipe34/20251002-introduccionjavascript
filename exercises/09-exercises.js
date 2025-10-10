let frutas = ["manzana", "pera", "uva"];

frutas.splice(1, 0, "naranja");

console.log(frutas);


//Cada fruta esta ubicada desde la posicion 0 hasta la posicion 2, con el metodo .splice.
// El primer número (1) indica la posición donde se insertará el nuevo elemento,
// El segundo número (0) indica cuántos elementos se eliminarán (en este caso, ninguno) y 
// el tercer valor ("naranja") es el elemento a insertar. Luego se muestra el nuevo arreglo con console.log.
