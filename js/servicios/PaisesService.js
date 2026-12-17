const RES_PAISES_MINIMO = [
  { codigo: "MX", nombre: "México", moneda: "MXN", locale: "es-MX", tasaRespaldoMXN: 1 },
  { codigo: "US", nombre: "Estados Unidos", moneda: "USD", locale: "en-US", tasaRespaldoMXN: 0.05 },
  { codigo: "ES", nombre: "España / Zona Euro", moneda: "EUR", locale: "es-ES", tasaRespaldoMXN: 0.046 }
];

export class PaisesService {
  static #cache = null;

  static async obtenerPaises() {
    if (this.#cache) return this.#cache;

    try {
      const resp = await fetch("./data/Paises-Respaldo.json");
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const datos = await resp.json();
      if (!Array.isArray(datos) || datos.length === 0) {
        throw new Error("Formato de países inválido");
      }
      this.#cache = datos;
      return datos;
    } catch (_) {
      this.#cache = RES_PAISES_MINIMO;
      return RES_PAISES_MINIMO;
    }
  }

  static async obtenerPorCodigo(codigo) {
    const lista = await this.obtenerPaises();
    return lista.find((p) => p.codigo === codigo) || lista[0];
  }
}