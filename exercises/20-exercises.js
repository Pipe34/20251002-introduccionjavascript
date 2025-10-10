let num1 = Number("123");   
let str1 = String(123);     
let bool1 = Boolean(0);     
let bool2 = Boolean("");    

console.log(num1, typeof num1); 
console.log(str1, typeof str1);  
console.log(bool1, typeof bool1); 
console.log(bool2, typeof bool2); 

// Con Number("123") Convierte una cadena numérica a tipo número.
// Con String(123) Convierte un número a cadena.
// Con Boolean(0) Devuelve false, porque 0 es un valor falsy.
// Con Boolean("") Devuelve false, porque una cadena vacía también es falsy.
// Al final con el operador typeof, verifica cada variable con su tipo.