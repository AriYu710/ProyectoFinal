import { Coleccion } from "./Coleccion.js";
import { Prenda, PrendaGala, PrendaNovia, PrendaXV } from "./Prenda.js";

function instanciarPrenda(datos) {
  switch (datos.division) {
    case "Gala":
      return new PrendaGala(datos);
    case "Novia":
      return new PrendaNovia(datos);
    case "XV":
      return new PrendaXV(datos);
    default:
      return new Prenda(datos);
  }
}

export class CasaModas {
  #nombre;
  #colecciones;
  #prendas;

  constructor(nombre = "Ayeyin Couture") {
    this.#nombre = nombre;
    this.#colecciones = [];
    this.#prendas = [];
  }

  get nombre() { return this.#nombre; }

  cargarDatosIniciales({ colecciones = [], prendas = [] } = {}) {
    this.#colecciones = colecciones.map((c) => new Coleccion(c));
    this.#prendas = prendas.map((p) => instanciarPrenda(p));
  }

  obtenerColecciones({ soloActivas = false, division = "" } = {}) {
    return this.#colecciones.filter((c) => {
      if (soloActivas && !c.activo) return false;
      if (division && c.division !== division) return false;
      return true;
    });
  }

  obtenerColeccionPorId(id) {
    return this.#colecciones.find((c) => c.id === id) || null;
  }

  obtenerPrendas({ soloActivas = false, division = "", coleccionId = "" } = {}) {
    return this.#prendas.filter((p) => {
      if (soloActivas && !p.activo) return false;
      if (division && p.division !== division) return false;
      if (coleccionId && p.coleccionId !== coleccionId) return false;
      return true;
    });
  }

  obtenerPrendaPorId(id) {
    return this.#prendas.find((p) => p.id === id) || null;
  }

  obtenerEstadisticas() {
    const prendasActivas = this.obtenerPrendas({ soloActivas: true });
    const coleccionesActivas = this.obtenerColecciones({ soloActivas: true });
    return {
      totalColeccionesActivas: coleccionesActivas.length,
      totalPrendasActivas: prendasActivas.length,
      porDivision: {
        Gala: prendasActivas.filter((p) => p.division === "Gala").length,
        Novia: prendasActivas.filter((p) => p.division === "Novia").length,
        XV: prendasActivas.filter((p) => p.division === "XV").length
      }
    };
  }

  agregarPrenda(datos) {
    const nueva = instanciarPrenda(datos);
    this.#prendas.push(nueva);
    return nueva;
  }

  exportarDatos() {
    return {
      colecciones: this.#colecciones.map((c) => c.toJSON()),
      prendas: this.#prendas.map((p) => p.toJSON())
    };
  }
}