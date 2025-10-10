const contarVocales = (texto) => {
  let contador = 0;
  let vocales = "aeiouAEIOU";

  for (let i = 0; i < texto.length; i++) {
    if (vocales.includes(texto[i])) {
      contador++;
    }
  }

  return contador;
};

console.log(contarVocales("Hola Mundo"));

//El contador lleva la cuenta de las vocales que hay y la variable vocales contiene las vocales minusculas y mayusculas.
// Luego se recorre la cadena de texto, 
// si la letra actual está dentro de vocales, se incrementa el contador.
// La funcion devuelve cuantas funciones encontro.
