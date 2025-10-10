const valores = [10, 20, 30, 40];

const sumaTotal = valores.reduce((acumulador, actual) => acumulador + actual, 0);

console.log("Suma total:", sumaTotal);

//El .reduce() acumula los valores del arreglo en una sola salida y (acumulador, actual) 
// guarda la suma, actual es el valor actual del ciclo y el 0 al final es el valor inicial del acumulador.