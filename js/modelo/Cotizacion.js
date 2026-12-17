import { MonedaService } from "../servicios/MonedaService.js";

export class Cotizacion {
  constructor({
    id,
    cliente = "Clienta invitada",
    prendaId,
    prendaNombre,
    extras = [],
    pais = "México",
    moneda = "MXN",
    locale = "es-MX",
    totalConvertido,
    totalMxn = 0
  }) {
    this.id = id;
    this.cliente = cliente;
    this.prendaId = prendaId;
    this.prendaNombre = prendaNombre;
    this.extras = [...extras];
    this.pais = pais;
    this.moneda = moneda;
    this.locale = locale;
    this.totalMxn = Number(totalMxn) || 0;
    this.totalConvertido =
      totalConvertido !== undefined ? Number(totalConvertido) : this.totalMxn;
  }

  formatearTotal() {
    return MonedaService.formatear(this.totalConvertido, this.moneda, this.locale);
  }

  formatearBaseMxn() {
    return MonedaService.formatear(this.totalMxn, "MXN", "es-MX");
  }
}