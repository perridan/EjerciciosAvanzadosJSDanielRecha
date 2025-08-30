/* Ejercicio 4 (Parte 1):
Crea una función llamada findArrayIndex que reciba como parámetros un array de textos y un texto
y devuelve la posición del array cuando el valor del array sea igual al valor del texto que enviaste como parámetro.
Haz varios ejemplos y compruébalos.
*/

/* Ejercicio 4 (Parte 2):
Usando la función anterior benefíciate de poder conocer el índice del array para crear una función llamada removeItem
que, pasándole un array y un texto como parámetros (los mismos parámetros que en el anterior ejercicio),
llame a la función anteriormente creada findArrayIndex y obtén el índice para posteriormente usar la función de javascript .splice()
para eliminar el elemento del array. Es decir, tienes que crear una función que elimine elementos del array y retorne el nuevo array sin el elemento, apoyándote en findArrayIndex.
Finalmente retorna el array.
*/

function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i;
    }
  }
  return -1;
}

function removeItem(array, text) {
  const index = findArrayIndex(array, text);
  if (index !== -1) {
    array.splice(index, 1);
  }
  return array;
}

// Ejemplos de uso
const characters = ["Luke", "Leia", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi‑Wan"];
console.log(findArrayIndex(characters, "Han Solo")); // 2
console.log(findArrayIndex(characters, "Yoda"));     // -1

const list = ["Luke","Leia","Han Solo","Chewbacca"];
console.log(removeItem(list, "Han Solo")); // ["Luke","Leia","Chewbacca"]