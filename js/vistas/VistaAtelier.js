import { VistaBase } from "./VistaBase.js";
import { PaisesService } from "../servicios/PaisesService.js";
import { MonedaService } from "../servicios/MonedaService.js";
import { CotizadorReglas } from "../utilidades/CotizadorReglas.js";
import { Cotizacion } from "../modelo/Cotizacion.js";
import { StorageService } from "../servicios/StorageService.js";

/*const MAPA_IMAGENES_PRENDAS = {
  nocturne: "./js/assets/img/Gala1.jpeg",
  gala: "./js/assets/img/Gala1.jpeg",
  novia: "./js/assets/img/Novias1.jpeg",
  novias: "./js/assets/img/Novias1.jpeg",
  xv: "./js/assets/img/XV1.jpeg",
  quince: "./js/assets/img/XV1.jpeg"
};*/

const MAPA_IMAGENES_PRENDAS = {
 
  nocturne: "./js/assets/img/Gala1.jpeg",
  aurelia: "./js/assets/img/Gala3.jpeg",
  imperial: "./js/assets/img/Gala5.jpeg",
  brisa: "./js/assets/img/Gala7.jpeg",
  velada: "./js/assets/img/Gala9.jpeg",
  ambar: "./js/assets/img/Gala11.jpeg",
  monolito: "./js/assets/img/Gala13.jpeg",
  serena: "./js/assets/img/Gala15.jpeg",
  celeste: "./js/assets/img/Novias1.jpeg",
  alba: "./js/assets/img/Novias2.jpeg",
  lirio: "./js/assets/img/Novias3.jpeg",
  rocio: "./js/assets/img/Novias4.jpeg",
  bruma: "./js/assets/img/Novias5.jpeg",
  velo: "./js/assets/img/Novias6.jpeg",
  jazmin: "./js/assets/img/Novias7.jpeg",
  nube: "./js/assets/img/Novias8.jpeg",
  aurora: "./js/assets/img/XV1.jpeg",
  estrella: "./js/assets/img/XV2.jpeg",
  dalia: "./js/assets/img/XV3.jpeg",
  reina: "./js/assets/img/XV4.jpeg",
  constelacion: "./js/assets/img/XV5.jpeg",
  peonia: "./js/assets/img/XV6.jpeg",
  lucero: "./js/assets/img/XV7.jpeg",
  jardin: "./js/assets/img/XV8.jpeg",
  alborada: "./js/assets/img/XV9.jpeg",
  violeta: "./js/assets/img/XV10.jpeg",
  galaxia: "./js/assets/img/XV11.jpeg",
  magnolia: "./js/assets/img/XV12.jpeg",

/*  gala: "./js/assets/img/Gala1.jpeg",
  novia: "./js/assets/img/Novias1.jpeg",
  novias: "./js/assets/img/Novias1.jpeg",
  xv: "./js/assets/img/XV1.jpeg",
  quince: "./js/assets/img/XV1.jpeg"*/
};

export class VistaAtelier extends VistaBase {
  constructor(estado) {
    super({
      ruta: "atelier",
      titulo: "Atelier a Medida",
      etiquetaEstado: "Atelier",
      descripcion:
        "Configura detalles y extras compatibles con cada diseño para calcular tu presupuesto."
    });
    this.estado = estado;
    const prendas = this.estado.casa?.obtenerPrendas({ soloActivas: true }) || [];
    this.prendaId =
      this.estado.contexto?.prendaId || (prendas[0] ? prendas[0].id : "");
    this.extrasSeleccionados = new Set();
    this.nombreCliente = "";
    this.mensajeConfirmacion = "";
    this.codigoPais = this.estado.paisSeleccionado || "MX";
    this.estado.cotizaciones =
      this.estado.cotizaciones || StorageService.obtener("ayeyin_cotizaciones_v1", []);
  }

  #calcularTotal(prenda) {
    return CotizadorReglas.calcularTotalMxn(prenda, this.extrasSeleccionados);
  }

  #obtenerImagenPrenda(prenda) {
    const candidata = prenda?.imagen || prenda?.foto || prenda?.img;
    if (typeof candidata === "string" && candidata.trim()) {
      return candidata.trim();
    }

    const claveNombre = String(prenda?.nombre || "").toLowerCase();
    const claveId = String(prenda?.id || "").toLowerCase();
    const claveDivision = String(prenda?.division || "").toLowerCase();

    for (const [clave, ruta] of Object.entries(MAPA_IMAGENES_PRENDAS)) {
      if (
        claveNombre.includes(clave) ||
        claveId.includes(clave) ||
        claveDivision.includes(clave)
      ) {
        return ruta;
      }
    }

    return "./js/assets/img/Gala1.jpeg";
  }

  #asignarImagenSegura(imgEl, prenda) {
    imgEl.src = this.#obtenerImagenPrenda(prenda);
    imgEl.alt = `Vestido ${prenda?.nombre || "Ayeyin Couture"}`;
    imgEl.addEventListener(
      "error",
      () => {
        imgEl.src = "./js/assets/img/Gala1.jpeg";
      },
      { once: true }
    );
  }

  render() {
    const raiz = document.createElement("div");
    raiz.className = "atelier-editorial";
    raiz.appendChild(super.render());

    const prendas = this.estado.casa?.obtenerPrendas({ soloActivas: true }) || [];
    const prendaActual =
      prendas.find((p) => p.id === this.prendaId) || prendas[0] || null;

    if (!prendaActual) {
      const aviso = document.createElement("p");
      aviso.className = "subtexto";
      aviso.textContent = "No hay prendas activas disponibles para cotizar.";
      raiz.appendChild(aviso);
      return raiz;
    }

    const layout = document.createElement("div");
    layout.className = "atelier-grid";

    const panelConfig = document.createElement("article");
    panelConfig.className = "tarjeta atelier-panel";

    const bloqueSelects = document.createElement("div");
    bloqueSelects.className = "atelier-campos";

    const campoPrenda = document.createElement("div");
    campoPrenda.className = "atelier-campo";
    const labelPrenda = document.createElement("label");
    labelPrenda.className = "atelier-etiqueta";
    labelPrenda.textContent = "Diseño base";

    const selectPrenda = document.createElement("select");
    selectPrenda.className = "atelier-control";
    for (const p of prendas) {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = `${p.nombre} · ${p.division} ($${p.precioBase.toLocaleString("es-MX")} MXN)`;
      opt.selected = p.id === prendaActual.id;
      selectPrenda.appendChild(opt);
    }

    const onCambioPrenda = () => {
      this.prendaId = selectPrenda.value;
      this.extrasSeleccionados.clear();
      this.mensajeConfirmacion = "";
      this.estado.navegar("atelier", { prendaId: this.prendaId });
    };
    selectPrenda.addEventListener("change", onCambioPrenda);
    this.registrarLimpieza(() => selectPrenda.removeEventListener("change", onCambioPrenda));
    campoPrenda.append(labelPrenda, selectPrenda);

    const campoPais = document.createElement("div");
    campoPais.className = "atelier-campo";
    const labelPais = document.createElement("label");
    labelPais.className = "atelier-etiqueta";
    labelPais.textContent = "País y divisa";

    const selectPais = document.createElement("select");
    selectPais.className = "atelier-control";
    const optInicial = document.createElement("option");
    optInicial.value = this.codigoPais;
    optInicial.textContent = "México (MXN)";
    selectPais.appendChild(optInicial);

    const estadoTasa = document.createElement("span");
    estadoTasa.className = "subtexto atelier-tasa";
    campoPais.append(labelPais, selectPais, estadoTasa);

    bloqueSelects.append(campoPrenda, campoPais);

    const escaparatePrenda = document.createElement("div");
    escaparatePrenda.className = "atelier-escaparate";

    const marcoFoto = document.createElement("div");
    marcoFoto.className = "atelier-marco-foto";

    const imgPrenda = document.createElement("img");
    imgPrenda.className = "atelier-foto-vestido";
    this.#asignarImagenSegura(imgPrenda, prendaActual);
    marcoFoto.appendChild(imgPrenda);

    const fichaBox = document.createElement("div");
    fichaBox.className = "atelier-ficha";

    const etiq = document.createElement("p");
    etiq.className = "marca-eyebrow";
    etiq.textContent = prendaActual.obtenerEtiquetaEspecial();

    const nombrePrenda = document.createElement("h3");
    nombrePrenda.className = "atelier-nombre-prenda";
    nombrePrenda.textContent = prendaActual.nombre;

    const ficha = document.createElement("p");
    ficha.className = "subtexto";
    ficha.textContent = `Material: ${prendaActual.material} · Color: ${prendaActual.color} · Silueta: ${prendaActual.silueta}`;

    fichaBox.append(etiq, nombrePrenda, ficha);
    escaparatePrenda.append(marcoFoto, fichaBox);

    const bloqueExtras = document.createElement("div");
    bloqueExtras.className = "atelier-extras-bloque";

    const tituloExtras = document.createElement("p");
    tituloExtras.className = "atelier-etiqueta";
    tituloExtras.textContent = "Extras de atelier";

    const cajaExtras = document.createElement("div");
    cajaExtras.className = "barra-acciones-vista";

    const panelResumen = document.createElement("aside");
    panelResumen.className = "tarjeta atelier-resumen";

    const eyebrowResumen = document.createElement("p");
    eyebrowResumen.className = "marca-eyebrow";
    eyebrowResumen.textContent = "ESTIMACIÓN DE ALTA COSTURA";

    const resumenTotal = document.createElement("p");
    resumenTotal.className = "atelier-total";

    const detalleBase = document.createElement("p");
    detalleBase.className = "subtexto";

    let paisesLista = [
      { codigo: "MX", nombre: "México", moneda: "MXN", locale: "es-MX", tasaRespaldoMXN: 1 }
    ];
    let tasasActuales = { MXN: 1 };

    const obtenerPaisActual = () =>
      paisesLista.find((p) => p.codigo === selectPais.value) || paisesLista[0];

    const actualizarTotal = () => {
      const totalMxn = this.#calcularTotal(prendaActual);
      const pais = obtenerPaisActual();
      const { monto, moneda } = MonedaService.convertirDesdeMXN(
        totalMxn,
        pais.moneda,
        tasasActuales
      );
      const formatoBase = MonedaService.formatear(totalMxn, "MXN", "es-MX");

      if (moneda === "MXN") {
        resumenTotal.textContent = `${formatoBase} MXN`;
        detalleBase.textContent = `Presupuesto estimado en moneda local · ${pais.nombre}`;
      } else {
        const formatoConvertido = MonedaService.formatear(monto, moneda, pais.locale);
        resumenTotal.textContent = `${formatoConvertido} ${moneda}`;
        detalleBase.textContent = `Equivalente a ${formatoBase} MXN · ${pais.nombre}`;
      }
    };

    for (const extra of prendaActual.obtenerExtrasPermitidos()) {
      const btnExtra = document.createElement("button");
      btnExtra.type = "button";
      const activo = this.extrasSeleccionados.has(extra);
      btnExtra.className = activo ? "btn btn-acento" : "btn";
      const costo = CotizadorReglas.obtenerCostoExtra(extra);
      btnExtra.textContent = `${extra} (+$${costo.toLocaleString("es-MX")})`;

      const onToggleExtra = () => {
        if (this.extrasSeleccionados.has(extra)) {
          this.extrasSeleccionados.delete(extra);
          btnExtra.className = "btn";
        } else {
          this.extrasSeleccionados.add(extra);
          btnExtra.className = "btn btn-acento";
        }
        actualizarTotal();
      };
      btnExtra.addEventListener("click", onToggleExtra);
      this.registrarLimpieza(() => btnExtra.removeEventListener("click", onToggleExtra));
      cajaExtras.appendChild(btnExtra);
    }

    bloqueExtras.append(tituloExtras, cajaExtras);

    const onCambioPais = () => {
      this.codigoPais = selectPais.value;
      this.estado.paisSeleccionado = this.codigoPais;
      actualizarTotal();
    };
    selectPais.addEventListener("change", onCambioPais);
    this.registrarLimpieza(() => selectPais.removeEventListener("change", onCambioPais));

    actualizarTotal();

    let cancelado = false;
    this.registrarLimpieza(() => {
      cancelado = true;
    });

    (async () => {
      const lista = await PaisesService.obtenerPaises();
      if (cancelado) return;
      paisesLista = lista;

      selectPais.replaceChildren();
      for (const p of paisesLista) {
        const opt = document.createElement("option");
        opt.value = p.codigo;
        opt.textContent = `${p.nombre} (${p.moneda})`;
        opt.selected = p.codigo === this.codigoPais;
        selectPais.appendChild(opt);
      }

      const resultadoTasas = await MonedaService.obtenerTasasDesdeMXN(paisesLista);
      if (cancelado) return;
      tasasActuales = resultadoTasas.rates;
      estadoTasa.textContent =
        resultadoTasas.origen === "api"
          ? "Tipo de cambio actualizado"
          : `Referencia (${resultadoTasas.origen})`;
      actualizarTotal();
      pintarCotizaciones();
    })();

    const filaCliente = document.createElement("div");
    filaCliente.className = "atelier-cliente-fila";

    const inputCliente = document.createElement("input");
    inputCliente.type = "text";
    inputCliente.className = "atelier-control";
    inputCliente.placeholder = "Nombre de quien solicita (opcional)";
    inputCliente.value = this.nombreCliente;

    const onInputCliente = () => {
      this.nombreCliente = inputCliente.value.trim();
    };
    inputCliente.addEventListener("input", onInputCliente);
    this.registrarLimpieza(() => inputCliente.removeEventListener("input", onInputCliente));

    const btnGuardar = document.createElement("button");
    btnGuardar.type = "button";
    btnGuardar.className = "btn btn-acento";
    btnGuardar.textContent = "Guardar cotización";

    filaCliente.append(inputCliente, btnGuardar);

    const avisoEstado = document.createElement("p");
    avisoEstado.className = "subtexto atelier-aviso";
    if (this.mensajeConfirmacion) {
      avisoEstado.textContent = this.mensajeConfirmacion;
    }

    panelResumen.append(
      eyebrowResumen,
      resumenTotal,
      detalleBase,
      filaCliente,
      avisoEstado
    );

    const contenedorGuardadas = document.createElement("div");
    contenedorGuardadas.className = "tarjeta atelier-guardadas";

    const pintarCotizaciones = () => {
      contenedorGuardadas.replaceChildren();
      const listaCot = this.estado.cotizaciones || [];

      const subtitulo = document.createElement("p");
      subtitulo.className = "marca-eyebrow";
      subtitulo.textContent = `Cotizaciones guardadas (${listaCot.length})`;
      contenedorGuardadas.appendChild(subtitulo);

      if (listaCot.length === 0) {
        const vacio = document.createElement("p");
        vacio.className = "subtexto";
        vacio.textContent = "Aún no hay cotizaciones guardadas en esta sesión.";
        contenedorGuardadas.appendChild(vacio);
        return;
      }

      const listaFilas = document.createElement("div");
      listaFilas.className = "atelier-lista-cotizaciones";

      for (const cot of listaCot) {
        const fila = document.createElement("div");
        fila.className = "atelier-item-cotizacion";

        const prendaRelacionada = prendas.find((item) => item.id === cot.prendaId);
        const miniatura = document.createElement("img");
        miniatura.className = "atelier-miniatura";
        this.#asignarImagenSegura(
          miniatura,
          prendaRelacionada || { nombre: cot.prendaNombre, division: "Gala" }
        );

        const paisInfo = paisesLista.find((p) => p.moneda === cot.moneda);
        const locale = cot.locale || paisInfo?.locale || "es-MX";
        const montoFmt = MonedaService.formatear(
          cot.totalConvertido ?? cot.totalMxn,
          cot.moneda || "MXN",
          locale
        );
        const extrasTxt = cot.extras?.length ? cot.extras.join(", ") : "Sin extras";

        const detalle = document.createElement("span");
        detalle.className = "subtexto atelier-detalle-cot";
        detalle.textContent = `${cot.id} · ${cot.cliente} · ${cot.prendaNombre} [${extrasTxt}] — ${montoFmt} ${cot.moneda || "MXN"} (Base $${Number(cot.totalMxn).toLocaleString("es-MX")} MXN)`;

        const btnEliminar = document.createElement("button");
        btnEliminar.type = "button";
        btnEliminar.className = "btn";
        btnEliminar.textContent = "Eliminar";

        const onEliminar = () => {
          this.estado.cotizaciones = (this.estado.cotizaciones || []).filter(
            (item) => item.id !== cot.id
          );
          StorageService.guardar("ayeyin_cotizaciones_v1", this.estado.cotizaciones);
          pintarCotizaciones();
        };
        btnEliminar.addEventListener("click", onEliminar);
        this.registrarLimpieza(() => btnEliminar.removeEventListener("click", onEliminar));

        fila.append(miniatura, detalle, btnEliminar);
        listaFilas.appendChild(fila);
      }

      contenedorGuardadas.appendChild(listaFilas);
    };

    const onGuardar = () => {
      const totalMxn = this.#calcularTotal(prendaActual);
      const pais = obtenerPaisActual();
      const { monto, moneda } = MonedaService.convertirDesdeMXN(
        totalMxn,
        pais.moneda,
        tasasActuales
      );
      const montoRedondeado =
        moneda === "COP" || moneda === "CLP" || moneda === "ARS"
          ? Math.round(monto)
          : Number(monto.toFixed(2));

      this.estado.cotizaciones = this.estado.cotizaciones || [];
      const nuevaCot = new Cotizacion({
        id: `COT-${String(this.estado.cotizaciones.length + 1).padStart(2, "0")}`,
        cliente: this.nombreCliente || "Clienta invitada",
        prendaId: prendaActual.id,
        prendaNombre: prendaActual.nombre,
        extras: Array.from(this.extrasSeleccionados),
        pais: pais.nombre,
        moneda,
        locale: pais.locale,
        totalConvertido: montoRedondeado,
        totalMxn
      });
      this.estado.cotizaciones.push(nuevaCot);
      StorageService.guardar("ayeyin_cotizaciones_v1", this.estado.cotizaciones);

      const textoMonto = MonedaService.formatear(
        nuevaCot.totalConvertido,
        nuevaCot.moneda,
        pais.locale
      );
      this.mensajeConfirmacion = `Cotización ${nuevaCot.id} guardada para ${nuevaCot.prendaNombre} (${textoMonto} ${nuevaCot.moneda} · Base $${totalMxn.toLocaleString("es-MX")} MXN).`;
      avisoEstado.textContent = this.mensajeConfirmacion;
      pintarCotizaciones();
    };
    btnGuardar.addEventListener("click", onGuardar);
    this.registrarLimpieza(() => btnGuardar.removeEventListener("click", onGuardar));

    pintarCotizaciones();

    panelConfig.append(bloqueSelects, escaparatePrenda, bloqueExtras);
    layout.append(panelConfig, panelResumen);
    raiz.append(layout, contenedorGuardadas);
    return raiz;
  }
}