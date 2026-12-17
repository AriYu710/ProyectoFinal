export class estadoApp {
  constructor(opciones = "inicio") {
    const esObjeto = typeof opciones === "object" && opciones !== null;
    this.rutaActual = esObjeto ? (opciones.rutaInicial || "inicio") : opciones;
    this.casa = esObjeto ? (opciones.casa || null) : null;
    this.contexto = {};
    this.suscriptores = [];
  }

  suscribir(fn) {
    this.suscriptores.push(fn);
  }

  navegar(ruta, contexto = {}) {
    if (!ruta) return;
    this.rutaActual = ruta;
    this.contexto = contexto;
    for (const fn of this.suscriptores) {
      fn(this);
    }
  }
}