function ResultadoCalculos({ resultados }) {
  if (!resultados) {
    return <p>Ingresa los puntos y presiona "Calcular" para ver los resultados.</p>;
  }

  const { distancia, puntoMedio, pendiente } = resultados;

  return (
    <div className="resultados">
      <h2>Resultados</h2>
      <p><strong>Distancia entre A y B:</strong> {distancia.toFixed(2)}</p>
      <p><strong>Punto medio:</strong> ({puntoMedio.x.toFixed(2)}, {puntoMedio.y.toFixed(2)})</p>
      <p>
        <strong>Pendiente:</strong>{" "}
        {pendiente === null ? "Indefinida (recta vertical)" : pendiente.toFixed(2)}
      </p>
    </div>
  );
}

export default ResultadoCalculos;