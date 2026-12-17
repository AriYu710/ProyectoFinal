const CACHE_KEY = "ayeyin_tasas_mxn_v1";
const TTL_MS = 6 * 60 * 60 * 1000; 

export class MonedaService {
  static async obtenerTasasDesdeMXN(paises = []) {
    try {
      const guardado = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      if (guardado && Date.now() - guardado.timestamp < TTL_MS && guardado.rates) {
        return { rates: guardado.rates, origen: "caché" };
      }
    } catch (_) {

    }

    const monedasDestino = [...new Set(
      paises.map((p) => p.moneda).filter((m) => m && m !== "MXN")
    )];

    const tasasRespaldo = { MXN: 1 };
    for (const p of paises) {
      if (p.moneda && Number.isFinite(Number(p.tasaRespaldoMXN))) {
        tasasRespaldo[p.moneda] = Number(p.tasaRespaldoMXN);
      }
    }

    if (monedasDestino.length === 0) {
      return { rates: { MXN: 1 }, origen: "local" };
    }

    try {
      const url = `https://api.frankfurter.dev/v1/latest?base=MXN&symbols=${monedasDestino.join(",")}`;
      const resp = await fetch(url);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();

      const rates = { ...tasasRespaldo, MXN: 1, ...(data.rates || {}) };
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), rates }));
      } catch (_) {}

      return { rates, origen: "api" };
    } catch (_) {
      return { rates: tasasRespaldo, origen: "respaldo" };
    }
  }

  static convertirDesdeMXN(montoMXN, monedaDestino, rates) {
    const base = Number(montoMXN) || 0;
    if (monedaDestino === "MXN") {
      return { monto: base, moneda: "MXN", fallback: false };
    }
    const tasa = Number(rates?.[monedaDestino]);
    if (!Number.isFinite(tasa) || tasa <= 0) {
      return { monto: base, moneda: "MXN", fallback: true };
    }
    return { monto: base * tasa, moneda: monedaDestino, fallback: false };
  }

  static formatear(monto, moneda = "MXN", locale = "es-MX") {
    const sinDecimales = moneda === "COP" || moneda === "CLP" || moneda === "ARS";
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: moneda,
      maximumFractionDigits: sinDecimales ? 0 : 2
    }).format(monto);
  }
}