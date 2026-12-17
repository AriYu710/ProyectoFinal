export class Coleccion {
  #id;
  #nombre;
  #division;
  #temporada;
  #anio;
  #descripcion;
  #activo;

  constructor({
    id,
    nombre,
    division,
    temporada = "Anual",
    anio = 2026,
    descripcion = "",
    activo = true
  }) {
    if (!id || !nombre || !division) {
      throw new Error("La colección requiere id, nombre y división.");
    }
    this.#id = String(id).trim();
    this.#nombre = String(nombre).trim();
    this.#division = String(division).trim();
    this.#temporada = String(temporada).trim();
    this.#anio = Number(anio) || 2026;
    this.#descripcion = String(descripcion).trim();
    this.#activo = Boolean(activo);
  }

  get id() { return this.#id; }
  get nombre() { return this.#nombre; }
  get division() { return this.#division; }
  get temporada() { return this.#temporada; }
  get anio() { return this.#anio; }
  get descripcion() { return this.#descripcion; }
  get activo() { return this.#activo; }

  toJSON() {
    return {
      id: this.#id,
      nombre: this.#nombre,
      division: this.#division,
      temporada: this.#temporada,
      anio: this.#anio,
      descripcion: this.#descripcion,
      activo: this.#activo
    };
  }
}