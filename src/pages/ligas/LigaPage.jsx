import { useState } from "react";
import Titulo from "../../components/commons/Titulo";
import LigaForm from "./LigaForm";
import LigaList from "./LigaList";
import LigaSearch from "./LigaSearch";
import { useEffect } from "react";

const ligaDefaultValue = { id: null, name: "", amountOfTeams: 20, country:"Argentina" };
const API_URL = "http://localhost:8080/core-registry/api/leagues";

function LigaPage() {

  const [listaLigas, setListaLigas] = useState([]);
  const [liga, setLiga] = useState(ligaDefaultValue);
  const [loading, setLoading] = useState(true);
  const [modoEdicion, setModoEdicion] = useState(false);

  const actualizarLiga = (atributo, valor) => {
    const ligaNueva = { ...liga, [atributo]: valor };
    setLiga(ligaNueva);
  };

  const doNuevo = (modoEdit) => {
    setLiga(ligaDefaultValue);
    setModoEdicion(modoEdit);
  };

  const seleccionarLiga = (ligaSeleccionada) => {
    setLiga(ligaSeleccionada);
    setModoEdicion(true);
  };

  const guardarLiga = async () => {
    const API_URL_GUARDAR = liga.id ? `${API_URL}/${liga.id}` : API_URL;

    const response = await fetch(API_URL_GUARDAR, {
      method: liga.id ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(liga),
    });

    const newLiga = await response.json();
    setListaLigas(listaLigas.map((liga) => (liga.id === newLiga.id ? newLiga : liga)));
    setLiga(ligaDefaultValue);
    setModoEdicion(false);
    setLoading(true);
  };
  
  useEffect(() => {
    console.log("Cargando ligas...");
    const loadLigas = async () => {
      const response = await fetch(API_URL);
      const data = await response.json();
      setListaLigas(data);
      setLoading(false);
    };
    if(loading) loadLigas();
  }, [loading]);

  return (
    <main className="main">
      <Titulo
        titulo="Gestion de ligas "
        subtitulo={modoEdicion ? "Editar Datos" : "Nueva Liga"}
        marca="FUTBOL"
      />
      <section className="ligas-layout">
        <LigaList listaLigas={listaLigas} seleccionarLiga={seleccionarLiga} />
        <LigaForm
          ligaData={liga}
          actualizarData={actualizarLiga}
          guardarLiga={guardarLiga}
          doNuevo={doNuevo}
          modoEdicion={modoEdicion}
        />
        <LigaSearch />
      </section>
    </main>
  );
}

export default LigaPage;
