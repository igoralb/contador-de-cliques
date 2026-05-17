import { useState } from 'react';

function Contador() {
  const [count, setCount] = useState(0);

  const incrementarContador = () => {
    setCount((valorAtual) => valorAtual + 1);
  };

  return (
    <main className="contador-card">
      <h1>Contador: {count}</h1>
      <button type="button" onClick={incrementarContador}>
        Clique aqui
      </button>
    </main>
  );
}

export default Contador;
