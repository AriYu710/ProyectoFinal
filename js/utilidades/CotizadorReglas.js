export const COSTO_EXTRA = Object.freeze({
  Bordado: 3500,
  Cristales: 4200,
  Capa: 5000,
  Velo: 3800,
  Sobrefalda: 4600,
  Tiara: 2900
});

export class CotizadorReglas {
  static obtenerCostoExtra(extra) {
    return COSTO_EXTRA[extra] ?? 3000;
  }

  static calcularTotalMxn(prenda, extras = []) {
    if (!prenda) return 0;
    const base = Number(prenda.precioBase) || 0;
    const listaExtras = Array.isArray(extras) ? extras : Array.from(extras || []);
    const sumaExtras = listaExtras.reduce(
      (acum, extra) => acum + this.obtenerCostoExtra(extra),
      0
    );
    return base + sumaExtras;
  }
}