let notas = [3.7, 4.8, 3.0, 5.0, 4.5];

let suma = 0;

for (let i = 0; i < notas.length; i++) {
  suma += notas[i]; 
}

let promedio = suma / notas.length;

console.log("El promedio es: " + promedio);

//Se crea un arreglo con cinco valores numéricos que representan notas y con la variable suma se guardan todas las notas
// Con el for recorre todas las posiciones del arreglo (0 a 4), con notas.length indica cuántos elementos tiene el arreglo.
// En cada vuelta, se suma la nota actual al total acumulado y divide la suma total entre la cantidad de notas.