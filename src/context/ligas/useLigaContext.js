import { useContext } from "react";
import { LigaContext } from "./LigaContext";

export function useLigaContext() {
  const context = useContext(LigaContext);

  if (!context) {
    throw new Error("useLigaContext must be used within a LigaProvider");
  }

  return context;
}
