let coche = {
  marca: "Toyota",
  modelo: "Corolla",
  año: 2020,
  info: function() {
    return this.marca + " " + this.modelo + " (" + this.año + ")";
  }
};

let { marca, año } = coche;

console.log("Marca:", marca);
console.log("Año:", año);

//Esta sintaxis lo que hace es extraer directamente las propiedades marca y año del coche.
// y se crea dos variables nuevas llamadas marca y año con los valores del objeto.