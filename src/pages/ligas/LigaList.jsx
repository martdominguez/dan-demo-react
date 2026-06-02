import Card from "../../components/commons/Card";
import CardTitle from "../../components/commons/CardTitle";

function LigaList({ listaLigas, seleccionarLiga }) {
  return (
    <Card>
      <CardTitle titulo="Lista Ligas" />
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Equipos</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {listaLigas.map((liga) => (
            <tr key={liga.id}>
              <td>{liga.id}</td>
              <td>{liga.nombre}</td>
              <td>{liga.cantidadEquipos}</td>
              <td>
                <button className="badge" onClick={() => seleccionarLiga(liga)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

export default LigaList;
