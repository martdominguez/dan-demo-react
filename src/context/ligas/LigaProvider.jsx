import { useCallback, useEffect, useState } from "react";
import { LigaContext } from "./LigaContext";

const ligaDefaultValue = { id: null, name: "", amountOfTeams: 20, country: "Argentina" };
const API_URL = "http://localhost:8080/core-registry/api/leagues";

function LigaProvider({ children }) {
  const [listaLigas, setListaLigas] = useState([]);
  const [liga, setLiga] = useState(ligaDefaultValue);
  const [loading, setLoading] = useState(true);
  const [modoEdicion, setModoEdicion] = useState(false);

  const actualizarLiga = useCallback((atributo, valor) => {
    setLiga((ligaActual) => ({ ...ligaActual, [atributo]: valor }));
  }, []);

  const doNuevo = useCallback((modoEdit) => {
    setLiga(ligaDefaultValue);
    setModoEdicion(modoEdit);
  }, []);

  const seleccionarLiga = useCallback((ligaSeleccionada) => {
    setLiga(ligaSeleccionada);
    setModoEdicion(true);
  }, []);

  const guardarLiga = useCallback(async () => {
    const API_URL_GUARDAR = liga.id ? `${API_URL}/${liga.id}` : API_URL;

    const response = await fetch(API_URL_GUARDAR, {
      method: liga.id ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(liga),
    });

    const newLiga = await response.json();
    setListaLigas((ligasActuales) =>
      ligasActuales.map((ligaActual) => (ligaActual.id === newLiga.id ? newLiga : ligaActual)),
    );
    setLiga(ligaDefaultValue);
    setModoEdicion(false);
    setLoading(true);
  }, [liga]);

  useEffect(() => {
    const loadLigas = async () => {
      const response = await fetch(API_URL);
      const data = await response.json();
      setListaLigas(data);
      setLoading(false);
    };

    if (loading) loadLigas();
  }, [loading]);

  // const valueMemo = useMemo(
  //   () => ({
  //     liga,
  //     listaLigas,
  //     loading,
  //     modoEdicion,
  //     actualizarLiga,
  //     doNuevo,
  //     seleccionarLiga,
  //     guardarLiga,
  //   }),
  //   [
  //     liga,
  //     listaLigas,
  //     loading,
  //     modoEdicion,
  //     actualizarLiga,
  //     doNuevo,
  //     seleccionarLiga,
  //     guardarLiga,
  //   ],
  // );

    const value = {
      liga,
      listaLigas,
      loading,
      modoEdicion,
      actualizarLiga,
      doNuevo,
      seleccionarLiga,
      guardarLiga,
    };

  return <LigaContext.Provider value={value}>{children}</LigaContext.Provider>;
}

export default LigaProvider;
