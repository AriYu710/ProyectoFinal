export class Sanitizador {
  static limpiarTexto(texto = "") {
    return String(texto)
      .replace(/[<>]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  static soloAlfanumerico(texto = "") {
    return this.limpiarTexto(texto).replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ\s-]/g, "");
  }
}