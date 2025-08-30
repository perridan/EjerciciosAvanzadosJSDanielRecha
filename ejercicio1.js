/* Ejercicio 1:
Dado el siguiente código usa forof para recorrer el array de películas,
genera un nuevo array con las categorías de las películas e imprime por consola el array de categorías.
Ten en cuenta que las categorías no tienen que repetirse.
Es decir, const categorias = ["comedia", "aventura", "acción", "thriller", "animación"]
Para filtrar las categorías puedes ayudarte de la función .includes().
*/

const movies = [
  { title: "Bracula: Condemor II", duration: 192, categories: ["comedia", "aventura"] },
  { title: "Spider‑Man: No Way Home", duration: 122, categories: ["aventura", "acción"] },
  { title: "The Voices", duration: 223, categories: ["comedia", "thriller"] },
  { title: "Tadeo Jones", duration: 92, categories: ["animación", "aventura"] },
  { title: "Spiderman 3", duration: 121, categories: ["aventura", "acción"] },
  { title: "Fast & Furious", duration: 201, categories: ["acción", "thriller"] },
];

const categorias = [];
for (const pelicula of movies) {
  for (const categoria of pelicula.categories) {
    if (!categorias.includes(categoria)) {
      categorias.push(categoria);
    }
  }
}

console.log(categorias);