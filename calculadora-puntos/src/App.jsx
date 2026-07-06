import { useState } from "react";
import FormularioPuntos from "./components/FormularioPuntos";
import ResultadoCalculos from "./components/ResultadoCalculos";
import { calcularDistancia, calcularPuntoMedio, calcularPendiente } from "./utils/calculos";
import "./App.css";

function App() {
  const [puntos, setPuntos] = useState({ x1: "", y1: "", x2: "", y2: "" });
  const [resultados, setResultados] = useState(null);

  const handleCalcular = () => {
    const { x1, y1, x2, y2 } = puntos;

    if ([x1, y1, x2, y2].some((v) => v === "")) {
      alert("Por favor completa todos los campos.");
      return;
    }

    setResultados({
      distancia: calcularDistancia(x1, y1, x2, y2),
      puntoMedio: calcularPuntoMedio(x1, y1, x2, y2),
      pendiente: calcularPendiente(x1, y1, x2, y2),
    });
  };

  return (
    <div className="App">
      <h1>Calculadora de Puntos Cartesianos</h1>
      <FormularioPuntos puntos={puntos} setPuntos={setPuntos} onCalcular={handleCalcular} />
      <ResultadoCalculos resultados={resultados} />
    </div>
  );
}

export default App;