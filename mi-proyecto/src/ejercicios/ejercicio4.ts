// Ejercicio 4: Crear un arreglo con objetos "alumno" (nombre, edad y
// calificaciones) y una función que calcule el promedio de las calificaciones.

export interface Alumno {
  name: string;
  edad: number;
  calificacion: number;
}

export const alumnos: Alumno[] = [
  {
    name: 'Viviana',
    edad: 19,
    calificacion: 10,
  },
  {
    name: 'Wendy',
    edad: 20,
    calificacion: 8,
  },
  {
    name: 'Gerson',
    edad: 18,
    calificacion: 9,
  },
];

export function calcularPromedio(lista: Alumno[]): number {
  const suma = lista.reduce((total, alumno) => total + alumno.calificacion, 0);
  return suma / lista.length;
}

console.log('Ejercicio 4 - Alumnos:', alumnos);
console.log('Ejercicio 4 - Promedio de calificaciones:', calcularPromedio(alumnos));