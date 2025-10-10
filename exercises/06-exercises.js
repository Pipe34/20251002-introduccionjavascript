for (let i = 15; i >= 0; i--) {

  if (i % 3 === 0) {
    console.log(i);
  }
}

//Empieza en 15, se ejecuta mientras i sea mayor o igual que 0,
// en cada vuelta, i disminuye en 1. El operador módulo 
// obtiene el resto de la división entre i y 3, osea que si el resto es 0, el numero es multiplo de 3