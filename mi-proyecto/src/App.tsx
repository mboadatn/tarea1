import { calcularAreaCuadrado } from './ejercicios/ejercicio1';
import { sumarArreglo } from './ejercicios/ejercicio2';
import { divididos } from './ejercicios/ejercicio3';
import { alumnos, calcularPromedio } from './ejercicios/ejercicio4';
import { Ejercicio5Contador } from './ejercicios/ejercicio5';
import './App.css';

function App() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '700px', margin: '0 auto' }}>
      <h1>Deber - Funciones y Hooks en TypeScript</h1>

      <section style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem', margin: '1rem 0' }}>
        <h2>Ejercicio 1 - Área de un cuadrado</h2>
        <p>Área de un cuadrado de lado 5: <strong>{calcularAreaCuadrado(5)}</strong></p>
      </section>

      <section style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem', margin: '1rem 0' }}>
        <h2>Ejercicio 2 - Suma de un arreglo</h2>
        <p>Suma de [1, 2, 3, 4, 5]: <strong>{sumarArreglo([1, 2, 3, 4, 5])}</strong></p>
      </section>

      <section style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem', margin: '1rem 0' }}>
        <h2>Ejercicio 3 - Arreglo dividido entre 5 (map)</h2>
        <p>Resultado: <strong>{divididos.join(', ')}</strong></p>
      </section>

      <section style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem', margin: '1rem 0' }}>
        <h2>Ejercicio 4 - Promedio de calificaciones</h2>
        <ul>
          {alumnos.map((alumno) => (
            <li key={alumno.name}>
              {alumno.name} ({alumno.edad} años) - Calificación: {alumno.calificacion}
            </li>
          ))}
        </ul>
        <p>Promedio del curso: <strong>{calcularPromedio(alumnos).toFixed(2)}</strong></p>
      </section>

      <section style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem', margin: '1rem 0' }}>
        <Ejercicio5Contador />
      </section>
    </div>
  );
}

export default App;