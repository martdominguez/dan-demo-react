import Titulo from "../../components/commons/Titulo";
import LigaProvider from "../../context/ligas/LigaProvider";
import { useLigaContext } from "../../context/ligas/useLigaContext";
import LigaForm from "./LigaForm";
import LigaList from "./LigaList";
import LigaSearch from "./LigaSearch";

function LigaPage() {
  const { modoEdicion } = useLigaContext();

  return (
    <LigaProvider>
      <main className="main">
        <Titulo
          titulo="Gestion de ligas "
          subtitulo={modoEdicion ? "Editar Datos" : "Nueva Liga"}
          marca="FUTBOL"
        />
        <section className="ligas-layout">
          <LigaList />
          <LigaForm />
          <LigaSearch />
        </section>
      </main>
    </LigaProvider>
  );
}

export default LigaPage;
