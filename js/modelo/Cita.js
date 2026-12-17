import { Sanitizador } from "../utilidades/Sanitizador.js";

export class Cita {
  constructor({
    id,
    cliente = "Clienta invitada",
    fecha = "",
    hora = "",
    motivo = "Prueba de ajuste",
    estado = "Programada"
  } = {}) {
    this.id = id;
    this.cliente = Sanitizador.limpiarTexto(cliente) || "Clienta invitada";
    this.fecha = fecha;
    this.hora = hora;
    this.motivo = Sanitizador.limpiarTexto(motivo) || "Prueba de ajuste";
    this.estado = estado;
  }

  etiquetaHorario() {
    return `${this.fecha || "Fecha por definir"} ${this.hora || ""}`.trim();
  }
}