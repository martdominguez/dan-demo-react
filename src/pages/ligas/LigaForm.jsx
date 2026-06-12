import Card from "../../components/commons/Card";
import CardTitle from "../../components/commons/CardTitle";
import { useLigaContext } from "../../context/ligas/useLigaContext";

function LigaForm() {
  const { liga, actualizarLiga, guardarLiga, doNuevo, modoEdicion } = useLigaContext();

  const editDisabledClass = !modoEdicion ? " btn-disabled" : "";
  const newDisabledClass = modoEdicion ? " btn-disabled" : "";

  const handleChange = (evt) => {
    evt.preventDefault();
    const nombreAtributo = evt.target.name;
    const valorAtributo = evt.target.type === "checkbox" ? evt.target.checked : evt.target.value;
    actualizarLiga(nombreAtributo, valorAtributo);
  };

  return (
    <Card>
      <CardTitle titulo={modoEdicion ? "Editar Liga" : "Nueva Liga"} subtitulo={modoEdicion ? "Complete el formulario para editar la liga" : "Complete el formulario para crear una nueva liga"} />  
      <div className="stack">
        <label>
          Nombre de la liga
          <input type="text" disabled={!modoEdicion} name="name" placeholder="Premier league" value={liga.name} onChange={handleChange} />
        </label>
        <label>
          Cantidad de equipos
          <input type="number" disabled={!modoEdicion} name="amountOfTeams" placeholder="20" min={18} max={22} value={liga.amountOfTeams} onChange={handleChange} />
        </label>
        <div className="actions">
          <button className={`btn btn-primary${editDisabledClass}`} disabled={!modoEdicion}  onClick={guardarLiga}>Guardar</button>
          <button className={`btn btn-secondary${editDisabledClass}`} disabled={!modoEdicion} onClick={() => doNuevo(false)}>Cancelar</button>
          <button className={`btn btn-secondary btn-align-right${newDisabledClass}`} disabled={modoEdicion}  onClick={() => doNuevo(true)}>Nuevo</button>
        </div>
      </div>
    </Card>
  );
}

export default LigaForm;
