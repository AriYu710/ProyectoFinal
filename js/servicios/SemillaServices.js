export class SemillaServices {
  static #cache = null;

  static async obtenerSemillas() {
    if (this.#cache) return this.#cache;

    try {
      const resp = await fetch("./data/Semillas.json");
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const datos = await resp.json();
      this.#cache = datos && typeof datos === "object" ? datos : {};
      return this.#cache;
    } catch (_) {
      this.#cache = { prendas: [], colecciones: [], editoriales: [], citas: [] };
      return this.#cache;
    }
  }

  static async obtenerPrendas() {
    const datos = await this.obtenerSemillas();
    return Array.isArray(datos.prendas) ? datos.prendas : [];
  }

  static async obtenerColecciones() {
    const datos = await this.obtenerSemillas();
    return Array.isArray(datos.colecciones) ? datos.colecciones : [];
  }
}