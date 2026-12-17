export class StorageService {
  static guardar(clave, valor) {
    try {
      localStorage.setItem(clave, JSON.stringify(valor));
      return true;
    } catch (_) {
      return false;
    }
  }

  static obtener(clave, valorPorDefecto = null) {
    try {
      const dato = localStorage.getItem(clave);
      return dato ? JSON.parse(dato) : valorPorDefecto;
    } catch (_) {
      return valorPorDefecto;
    }
  }

  static eliminar(clave) {
    try {
      localStorage.removeItem(clave);
      return true;
    } catch (_) {
      return false;
    }
  }
}