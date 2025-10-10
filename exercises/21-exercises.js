const nombres = ["ana", "luis", "pedro"];

const mayusculas = nombres.map(nombre => nombre.toUpperCase());

console.log(mayusculas);

//El .map recorre cada elemento del arreglo y con el metodo toUpperCase(), convierte cada nombre en mayuscula.