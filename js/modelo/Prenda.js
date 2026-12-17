export class Prenda {
  #id;
  #nombre;
  #division;
  #categoria;
  #coleccionId;
  #descripcion;
  #material;
  #color;
  #silueta;
  #precioBase;
  #imagenes;
  #disponibilidad;
  #activo;

  constructor({
    id,
    nombre,
    division,
    categoria = "",
    coleccionId = "",
    descripcion = "",
    material = "",
    color = "",
    silueta = "",
    precioBase = 0,
    imagenes = [],
    disponibilidad = "Sobre pedido",
    activo = true
  }) {
    if (!id || !nombre || !division) {
      throw new Error("La prenda requiere id, nombre y división.");
    }
    this.#id = String(id).trim();
    this.#nombre = String(nombre).trim();
    this.#division = String(division).trim();
    this.#categoria = String(categoria).trim();
    this.#coleccionId = String(coleccionId).trim();
    this.#descripcion = String(descripcion).trim();
    this.#material = String(material).trim();
    this.#color = String(color).trim();
    this.#silueta = String(silueta).trim();
    this.#precioBase = Number(precioBase) || 0;
    this.#imagenes = Array.isArray(imagenes) ? [...imagenes] : [];
    this.#disponibilidad = String(disponibilidad).trim();
    this.#activo = Boolean(activo);
  }

  get id() { return this.#id; }
  get nombre() { return this.#nombre; }
  get division() { return this.#division; }
  get categoria() { return this.#categoria; }
  get coleccionId() { return this.#coleccionId; }
  get descripcion() { return this.#descripcion; }
  get material() { return this.#material; }
  get color() { return this.#color; }
  get silueta() { return this.#silueta; }
  get precioBase() { return this.#precioBase; }
  get imagenes() { return [...this.#imagenes]; }
  get disponibilidad() { return this.#disponibilidad; }
  get activo() { return this.#activo; }

  obtenerEtiquetaEspecial() {
    return `Alta Costura · ${this.#division}`;
  }

  obtenerExtrasPermitidos() {
    return ["Bordado", "Cristales"];
  }

  toJSON() {
    return {
      id: this.#id,
      nombre: this.#nombre,
      division: this.#division,
      categoria: this.#categoria,
      coleccionId: this.#coleccionId,
      descripcion: this.#descripcion,
      material: this.#material,
      color: this.#color,
      silueta: this.#silueta,
      precioBase: this.#precioBase,
      imagenes: [...this.#imagenes],
      disponibilidad: this.#disponibilidad,
      activo: this.#activo
    };
  }
}

export class PrendaGala extends Prenda {
  obtenerEtiquetaEspecial() {
    return "Haute Couture · Gala";
  }

  obtenerExtrasPermitidos() {
    return ["Bordado", "Cristales", "Capa"];
  }
}

export class PrendaNovia extends Prenda {
  #tipoCola;
  #escote;

  constructor(datos) {
    super(datos);
    this.#tipoCola = datos.tipoCola || "Capilla";
    this.#escote = datos.escote || "Corazón";
  }

  get tipoCola() { return this.#tipoCola; }
  get escote() { return this.#escote; }

  obtenerEtiquetaEspecial() {
    return `Bridal · Cola ${this.#tipoCola}`;
  }

  obtenerExtrasPermitidos() {
    return ["Bordado", "Cristales", "Velo", "Sobrefalda"];
  }

  toJSON() {
    return {
      ...super.toJSON(),
      tipoCola: this.#tipoCola,
      escote: this.#escote
    };
  }
}

export class PrendaXV extends Prenda {
  #lineaTematica;

  constructor(datos) {
    super(datos);
    this.#lineaTematica = datos.lineaTematica || "Clásica";
  }

  get lineaTematica() { return this.#lineaTematica; }

  obtenerEtiquetaEspecial() {
    return `XV Años · ${this.#lineaTematica}`;
  }

  obtenerExtrasPermitidos() {
    return ["Bordado", "Cristales", "Sobrefalda", "Tiara"];
  }

  toJSON() {
    return {
      ...super.toJSON(),
      lineaTematica: this.#lineaTematica
    };
  }
}