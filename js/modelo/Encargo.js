import { MonedaService } from "../servicios/MonedaService.js";

export class Encargo {
  constructor({
    id,
    cotizacionId = "",
    cliente = "Clienta invitada",
    prendaNombre = "",
    estadoEntrega = "En confección",
    totalMxn = 0,
    moneda = "MXN",
    locale = "es-MX",
    totalConvertido
  } = {}) {
    this.id = id;
    this.cotizacionId = cotizacionId;
    this.cliente = cliente;
    this.prendaNombre = prendaNombre;
    this.estadoEntrega = estadoEntrega;
    this.totalMxn = Number(totalMxn) || 0;
    this.moneda = moneda;
    this.locale = locale;
    this.totalConvertido =
      totalConvertido !== undefined ? Number(totalConvertido) : this.totalMxn;
  }

  formatearTotal() {
    return MonedaService.formatear(this.totalConvertido, this.moneda, this.locale);
  }
}