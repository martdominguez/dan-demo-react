import { useState } from "react";
import Titulo from "../../components/commons/Titulo";
import LigaForm from "./LigaForm";
import LigaList from "./LigaList";
import LigaSearch from "./LigaSearch";
import { useRef } from "react";

const ligaDefaultValue = { id: null, nombre: "", cantidadEquipos: 20 };
 function LigaPage() {
  const MAX_ID = useRef(1);
  const [liga, setLiga] = useState(ligaDefaultValue);
  const [modoEdicion, setModoEdicion] = useState(false);
  const actualizarLiga = (atributo, valor) => {
    const ligaNueva = { ...liga, [atributo]: valor };
    setLiga(ligaNueva);
  };
  const [listaLigas, setListaLigas] = useState([]);

  const doNuevo = (modoEdit) => {
    console.log("doNuevo");
    setLiga(ligaDefaultValue);
    setModoEdicion(modoEdit);
  };

  const seleccionarLiga = (ligaSeleccionada) => {
    setLiga(ligaSeleccionada);
    setModoEdicion(true);
  };

  const guardarLiga = () => {
    if (liga.id) {
      setListaLigas(
        listaLigas.map((l) => {
          if (l.id === liga.id) {
            l.nombre = liga.nombre;
            l.cantidadEquipos = liga.cantidadEquipos;
          }
          return l;
        })
      );
    } else {
      setListaLigas([...listaLigas, { ...liga, id: MAX_ID.current++ }]);
    }
    setLiga(ligaDefaultValue);
    setModoEdicion(false);
  };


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
