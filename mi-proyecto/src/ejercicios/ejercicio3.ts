// Ejercicio 3: Del siguiente arreglo devolver un nuevo arreglo con los
// valores divididos para 5. Se emplea la función map.

const arreglo = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];

export const divididos = arreglo.map((numero) => numero / 5);


console.log('Ejercicio 3 - Arreglo original:', arreglo);
console.log('Ejercicio 3 - Arreglo dividido entre 5:', divididos);