// Ejercicio 5: Empleando el hook useState crear un acumulador que empieza
// en 5, con botones para incrementar y disminuir su valor.

import { useState } from 'react';

export const Ejercicio5Contador = () => {
  const [contador, setContador] = useState<number>(5);

  const incrementar = () => setContador(contador + 1);
  const disminuir = () => setContador(contador - 1);

  return (
    <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1.5rem', textAlign: 'center', maxWidth: '300px', margin: '1rem auto' }}>
      <h2>Ejercicio 5 - Contador</h2>
      <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{contador}</p>
      <button onClick={disminuir} style={{ marginRight: '10px', padding: '0.5rem 1rem' }}>
        Disminuir
      </button>
      <button onClick={incrementar} style={{ padding: '0.5rem 1rem' }}>
        Incrementar
      </button>
    </div>
  );
};