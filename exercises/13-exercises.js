let numeros = [1, 2, 3, 4, 5, 6];

let resultado = numeros.map(num => num % 2 === 0 ? num * 2 : num);

console.log(resultado);


// Se agregan los numero del 1 hasta el 6 y con el metodo .map recorre recoore cada elemneto 
// del arreglo y luego crea otro con el resultado.
// El parametro num representa cada numero del arreglo.
// Si num % 2 === 0 (es par) devuelve num * 2 y si no (es impar) devuelve num sin cambios.