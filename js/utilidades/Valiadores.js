export class Validadores {
  static noVacio(valor) {
    return String(valor ?? "").trim().length > 0;
  }

  static esNumeroPositivo(valor) {
    const num = Number(valor);
    return Number.isFinite(num) && num > 0;
  }

  static esEmail(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(valor ?? "").trim());
  }

  static longitudMinima(valor, min = 3) {
    return String(valor ?? "").trim().length >= min;
  }
}