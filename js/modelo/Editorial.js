import { Sanitizador } from "../utilidades/Sanitizador.js";

export class Editorial {
  constructor({ id = "", titulo = "", subtitulo = "", temporada = "", contenido = "" } = {}) {
    this.id = id;
    this.titulo = Sanitizador.limpiarTexto(titulo);
    this.subtitulo = Sanitizador.limpiarTexto(subtitulo);
    this.temporada = Sanitizador.limpiarTexto(temporada);
    this.contenido = Sanitizador.limpiarTexto(contenido);
  }
}