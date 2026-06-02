import Card from "../../components/commons/Card";
import CardTitle from "../../components/commons/CardTitle";

function LigaSearch() {
  return (
    <Card>
      <CardTitle titulo="Buscar Liga" />
      <div className="stack">
        <label>
          Nombre de la liga
          <input
            type="text"
            name="nombre"
            placeholder="Premier league"
          />
        </label>
        <label>
          Cantidad de equipos
          <input
            type="number"
            name="cantidadEquipos"
            placeholder="20"
            min={18}
            max={22}
          />
        </label>
        <div className="actions">
          <button className="btn btn-primary">Buscar</button>
        </div>
      </div>
    </Card>
  );
}
export default LigaSearch;
