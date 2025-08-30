/* Ejercicio 6:
Crea una función llamada swap que reciba un array y dos parámetros que sean índices del array.
La función deberá intercambiar la posición de los valores de los índices que hayamos enviado como parámetro.
Es decir, intercambiar el lugar de un elemento por otro dentro del array.
Retorna el array resultante.
*/

function swap(arr, index1, index2) {
  // Verificamos que los índices sean válidos
  if (index1 >= 0 && index1 < arr.length && index2 >= 0 && index2 < arr.length) {
    const temp = arr[index1];
    arr[index1] = arr[index2];
    arr[index2] = temp;
  }
  return arr;
}

// Ejemplo
const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

console.log(swap(fantasticFour, 0, 3));