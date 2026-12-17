const CLAVE_STORAGE = "ayeyin_couture_estado_v1";

export class AlmacenamientoLocal {
  static guardar(datos) {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(datos));
    } catch (err) {
      console.warn("No se pudo guardar en localStorage:", err);
    }
  }

  static cargar() {
    try {
      const crudo = localStorage.getItem(CLAVE_STORAGE);
      return crudo ? JSON.parse(crudo) : null;
    } catch (err) {
      console.warn("No se pudo leer de localStorage:", err);
      return null;
    }
  }

  static limpiar() {
    localStorage.removeItem(CLAVE_STORAGE);
  }
}