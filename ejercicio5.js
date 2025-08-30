/* Ejercicio 5:
Crea una función llamada rollDice() que reciba como parámetro el numero de caras que queramos que tenga el dado que deberá simular el código dentro de la función.
Que la función use el parámetro para simular una tirada de dado y retornar el resultado.
Si no se te ocurre como hacer un número aleatorio no te preocupes. Busca información sobre la función de JavaScript Math.random()
*/

function rollDice(faces) {
  return Math.floor(Math.random() * faces) + 1;
}

// Ejemplos
console.log(rollDice(6));  // número entre 1 y 6
console.log(rollDice(20)); // número entre 1 y 20