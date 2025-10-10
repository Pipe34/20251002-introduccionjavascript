const numeros = [3, 5, 7, 9, 11];

const encontrado = numeros.find(num => num === 7);

if (encontrado !== undefined) {
  console.log("Encontrado");
} else {
  console.log("No encontrado");
}

//El .find() se usa para encontrar un elemento especifico, devuelve el primer elemento que cumple la condicion o undefind si no existe.
// y se usa la condicion simple num === 7