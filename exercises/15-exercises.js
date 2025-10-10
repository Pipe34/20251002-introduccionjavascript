let coche = {
  marca: "Toyota",
  modelo: "Corolla",
  año: 2020,

  info: function() {
    return this.marca + " " + this.modelo + " (" + this.año + ")";
  }
};

console.log(coche.info());

//Se define un objeto llamado coche que une las propiedades relacionadas y cada una guarda un dato sobre el coche
// con el this se accede a las propiedades de este y retorna una cadena con el formato