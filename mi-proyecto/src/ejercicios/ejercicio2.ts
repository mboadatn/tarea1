// Ejercicio 2: Desarrolle una función que reciba un arreglo como parámetro
// y como resultado retorne la suma de los elementos del arreglo.

export function sumarArreglo(numeros: number[]): number {
  let suma = 0;
  for (const numero of numeros) {
    suma += numero;
  }
  return suma;
}

console.log('Ejercicio 2 - Suma del arreglo [1,2,3,4,5]:', sumarArreglo([1, 2, 3, 4, 5]));