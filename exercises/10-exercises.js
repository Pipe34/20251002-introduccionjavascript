function saludar(nombre = "Visitante") {
  console.log("Hola, " + nombre);
}

saludar();       
saludar("Ana");  

//Se crea una función llamada saludar, el parámetro nombre tiene un valor por defecto: "Visitante".
// osea que si no se pasa ningún argumento, la función usará ese valor automáticamente.
// Y al final imprime un saludo incluyendo el valor del parámetro.