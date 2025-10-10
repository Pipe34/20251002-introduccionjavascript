let rol = "guest"; 

if (rol === "admin") {
  console.log("Acceso total");
} else if (rol === "user") {
  console.log("Acceso limitado");
} else if (rol === "guest") {
  console.log("Inicia sesión para continuar");
} else {
  console.log("Rol no válido");
}

//Con la variable rol puede tomar los valores,
// Si el rol es "admin", se imprime “Acceso total”.
// Si el rol es "user", se imprime “Acceso limitado”.
// Si el rol es "guest", se imprime “Inicia sesión para continuar”.
// Si el valor no coincide con ninguno, se ejecuta el else y se muestra “Rol no válido”.