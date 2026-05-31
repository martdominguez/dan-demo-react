import Card from "../../components/commons/Card";

function JugadorForm({ titulo, subtitulo }) {
  return <Card titulo={titulo} subtitulo={subtitulo}>
    <div className="stack">
      <label>
        Team Name 2
        <input type="text" defaultValue="River Plate" />
      </label>
      </div>
  </Card>;
}

export default JugadorForm;
