const DIVISIONES_VALIDAS = new Set(["Gala", "Novia", "XV"]);

export function validarRespaldo(raw) {
  if (!raw || typeof raw !== "object") {
    return { valido: false, error: "El archivo o texto no es un objeto JSON válido." };
  }

  const fuente = raw.datos && typeof raw.datos === "object" ? raw.datos : raw;
  const colecciones = fuente.colecciones;
  const prendas = fuente.prendas;

  if (!Array.isArray(colecciones) || !Array.isArray(prendas)) {
    return {
      valido: false,
      error: "El respaldo debe incluir arreglos 'colecciones' y 'prendas'."
    };
  }

  const idsColecciones = new Set();
  for (const col of colecciones) {
    if (!col?.id || !col?.nombre || !DIVISIONES_VALIDAS.has(col?.division)) {
      return {
        valido: false,
        error: `Colección inválida (${col?.id || "sin ID"}): revisa id, nombre y división.`
      };
    }
    if (idsColecciones.has(col.id)) {
      return { valido: false, error: `ID de colección duplicado: ${col.id}.` };
    }
    idsColecciones.add(col.id);
  }

  const idsPrendas = new Set();
  for (const pr of prendas) {
    if (!pr?.id || !pr?.nombre || !DIVISIONES_VALIDAS.has(pr?.division)) {
      return {
        valido: false,
        error: `Prenda inválida (${pr?.id || "sin ID"}): revisa id, nombre y división.`
      };
    }
    if (idsPrendas.has(pr.id)) {
      return { valido: false, error: `ID de prenda duplicado: ${pr.id}.` };
    }
    if (pr.coleccionId && !idsColecciones.has(pr.coleccionId)) {
      return {
        valido: false,
        error: `La prenda ${pr.id} referencia una colección inexistente (${pr.coleccionId}).`
      };
    }
    idsPrendas.add(pr.id);
  }

  return {
    valido: true,
    datos: {
      colecciones,
      prendas,
      editorial: Array.isArray(fuente.editorial) ? fuente.editorial : [],
      citas: Array.isArray(fuente.citas) ? fuente.citas : [],
      cotizaciones: Array.isArray(fuente.cotizaciones) ? fuente.cotizaciones : [],
      encargos: Array.isArray(fuente.encargos) ? fuente.encargos : [],
      favoritos: Array.isArray(fuente.favoritos) ? fuente.favoritos : [],
      perfilActivo: fuente.perfilActivo || "Valeria Mendoza"
    }
  };
}