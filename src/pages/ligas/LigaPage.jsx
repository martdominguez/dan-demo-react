import { useState } from "react";
import Titulo from "../../components/commons/Titulo";
import LigaForm from "./LigaForm";
import LigaList from "./LigaList";
import LigaSearch from "./LigaSearch";

const ligaDefaultValue = { id: null, nombre: "", cantidadEquipos: 20 };

function LigaPage() {
  const [liga, setLiga] = useState(ligaDefaultValue);
  const actualizarLiga = (atributo, valor) => {
    const ligaNueva = { ...liga, [atributo]: valor };
    setLiga(ligaNueva);
  };
  
  return (
    <main className="main">
      <Titulo
        titulo="Gestion de ligas"
        subtitulo="Editar Datos"
        marca="FUTBOL"
      />
      <section className="ligas-layout">
        <LigaForm ligaData={liga} actualizarData={actualizarLiga} />
        <LigaList />
        <LigaSearch />
      </section>
    </main>
  );
}

export default LigaPage;
