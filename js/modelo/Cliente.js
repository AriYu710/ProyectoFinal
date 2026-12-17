import { Sanitizador } from "../utilidades/Sanitizador.js";

export class Cliente {
  constructor({ id = "", nombre = "Clienta invitada", correo = "", telefono = "", pais = "México" } = {}) {
    this.id = id;
    this.nombre = Sanitizador.limpiarTexto(nombre) || "Clienta invitada";
    this.correo = Sanitizador.limpiarTexto(correo);
    this.telefono = Sanitizador.limpiarTexto(telefono);
    this.pais = Sanitizador.limpiarTexto(pais) || "México";
  }

  resumenContacto() {
    return [this.nombre, this.correo, this.telefono, this.pais].filter(Boolean).join(" · ");
  }
}