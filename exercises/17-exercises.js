let personas = [
  { nombre: "Camila", edad: 23 },
  { nombre: "Hector", edad: 28 },
  { nombre: "Felipe", edad: 32 },
  { nombre: "Luisa", edad: 19 }
];

let mayorDe30 = null;

for (let i = 0; i < personas.length; i++) {
  if (personas[i].edad > 30) {
    mayorDe30 = personas[i];
    break; 
  }
}

if (mayorDe30) {
  console.log("Primera persona mayor de 30 años:", mayorDe30.nombre, "-", mayorDe30.edad);
} else {
  console.log("No hay personas mayores de 30 años.");
}

//Cada persona esta registrada con su nombre y edad y se Se inicializa en null para luego guardar ahí el primer resultado encontrado.
// El for recorre cada elemento del arreglo, se verifica si el usuario es mayor de 30
// si este se encuentra, la condicion se cumple y el ciclo se detiene y luego se muestra el usuario.