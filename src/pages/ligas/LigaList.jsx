import Card from "../../components/commons/Card";
import CardTitle from "../../components/commons/CardTitle";
import { useLigaContext } from "../../context/ligas/useLigaContext";

function LigaList() {
  const { listaLigas, seleccionarLiga } = useLigaContext();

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
              <td>{liga.name}</td>
              <td>{liga.amountOfTeams}</td>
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
