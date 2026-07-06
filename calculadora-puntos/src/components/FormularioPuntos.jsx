function FormularioPuntos({ puntos, setPuntos, onCalcular }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setPuntos({ ...puntos, [name]: value === "" ? "" : Number(value) });
  };

  return (
    <div className="formulario">
      <h2>Ingresar Puntos</h2>

      <fieldset>
        <legend>Punto A</legend>
        <label>
          x1:
          <input type="number" name="x1" value={puntos.x1} onChange={handleChange} />
        </label>
        <label>
          y1:
          <input type="number" name="y1" value={puntos.y1} onChange={handleChange} />
        </label>
      </fieldset>

      <fieldset>
        <legend>Punto B</legend>
        <label>
          x2:
          <input type="number" name="x2" value={puntos.x2} onChange={handleChange} />
        </label>
        <label>
          y2:
          <input type="number" name="y2" value={puntos.y2} onChange={handleChange} />
        </label>
      </fieldset>

      <button onClick={onCalcular}>Calcular</button>
    </div>
  );
}

export default FormularioPuntos;