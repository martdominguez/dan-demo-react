import Card from "../../components/commons/Card";
import CardTitle from "../../components/commons/CardTitle";

function LigaForm({ligaData,actualizarData}) {
  const handleChange= evt => {
    evt.preventDefault();
    const nombreAtributo = evt.target.name;
    const valorAtributo = evt.target.type === 'checkbox' ? evt.target.checked : evt.target.value;
    actualizarData(nombreAtributo, valorAtributo);
  };

  return (
    <Card>
      <CardTitle titulo="Nueva Liga" subtitulo="Complete el formulario para crear una nueva liga" />  
      <div className="stack">
        <label>
          Nombre de la liga
          <input type="text" name="nombre" placeholder="Premier league" value={ligaData.nombre} onChange={handleChange} />
        </label>
        <label>
          Cantidad de equipos
          <input type="number" name="cantidadEquipos" placeholder="20" min={18} max={22} value={ligaData.cantidadEquipos} onChange={handleChange} />
        </label>
        <div className="actions">
          <button className="btn btn-primary">Guardar</button>
          <button className="btn btn-secondary">Cancelar</button>
        </div>
      </div>
    </Card>
  );
}

export default LigaForm;
