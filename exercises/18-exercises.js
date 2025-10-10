let a = [1, 2, 3];
let b = [1, 2, 3];

console.log(a === b); 

//Las dos variables contienen los mismos valores pero son dos arreglos distintos.
// En javascript el operador === compara las referencias, esto si se trata de arreglos u objetos.
// Aunque a y b tienen los mismos valores no apuntan al mismo espacio de memoria, por lo tanto son objetos diferentes.
// Y el resultado es false.
