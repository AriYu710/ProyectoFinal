import { VistaBase } from "./VistaBase.js";
import { StorageService } from "../servicios/StorageService.js";

const CITAS_INICIALES = [
  {
    id: "CIT-01",
    cliente: "Valeria Mendoza",
    division: "Novia",
    fecha: "2026-12-18",
    hora: "11:00",
    estado: "Confirmada"
  }
];

export class VistaCitas extends VistaBase {
  constructor(estado) {
    super({
      ruta: "citas",
      titulo: "Citas y Pruebas en Atelier",
      etiquetaEstado: "Citas",
      descripcion:
        "Agenda una sesión de asesoría o toma de medidas para Gala, Novia o XV años."
    });
    this.estado = estado;
    this.division = this.estado.contexto?.division || "Novia";
    this.fecha = "2026-12-18";
    this.hora = "11:00";
    this.nombre = "";
    this.mensaje = "";
  }

  #persistirCitas() {
    if (Array.isArray(this.estado.citas)) {
      try {
        StorageService.guardar("ayeyin_citas_v1", this.estado.citas);
      } catch (_) {
       
      }
    }
  }

  render() {
    const raiz = document.createElement("div");
    raiz.className = "citas-editorial";
    raiz.appendChild(super.render());

    if (!Array.isArray(this.estado.citas) || this.estado.citas.length === 0) {
      let recuperadas = null;
      try {
        recuperadas = StorageService.obtener("ayeyin_citas_v1", null);
      } catch (_) {
        recuperadas = null;
      }
      this.estado.citas =
        Array.isArray(recuperadas) && recuperadas.length > 0
          ? recuperadas
          : CITAS_INICIALES.map((item) => ({ ...item }));
    }

    const layout = document.createElement("div");
    layout.className = "citas-grid";

   
    const formCard = document.createElement("article");
    formCard.className = "tarjeta citas-form-card";

    const eyebrowForm = document.createElement("p");
    eyebrowForm.className = "marca-eyebrow";
    eyebrowForm.textContent = "AGENDA PRIVADA · SALÓN DE PRUEBAS";

    const camposGrid = document.createElement("div");
    camposGrid.className = "citas-campos";

    const crearCampo = (etiquetaTexto, controlEl) => {
      const wrap = document.createElement("div");
      wrap.className = "citas-campo";
      const lbl = document.createElement("label");
      lbl.className = "atelier-etiqueta";
      lbl.textContent = etiquetaTexto;
      controlEl.classList.add("atelier-control");
      wrap.append(lbl, controlEl);
      return wrap;
    };

    const selectDiv = document.createElement("select");
    for (const d of ["Gala", "Novia", "XV"]) {
      const opt = document.createElement("option");
      opt.value = d;
      opt.textContent = d;
      opt.selected = d === this.division;
      selectDiv.appendChild(opt);
    }

    const inputFecha = document.createElement("input");
    inputFecha.type = "date";
    inputFecha.value = this.fecha;

    const inputHora = document.createElement("input");
    inputHora.type = "time";
    inputHora.value = this.hora;

    const inputNombre = document.createElement("input");
    inputNombre.type = "text";
    inputNombre.placeholder = "Tu nombre completo";
    inputNombre.value = this.nombre;

    camposGrid.append(
      crearCampo("División", selectDiv),
      crearCampo("Fecha", inputFecha),
      crearCampo("Hora", inputHora),
      crearCampo("Solicitante", inputNombre)
    );

    const accionesForm = document.createElement("div");
    accionesForm.className = "citas-acciones-form";

    const btnAgendar = document.createElement("button");
    btnAgendar.type = "button";
    btnAgendar.className = "btn btn-acento";
    btnAgendar.textContent = "Confirmar cita";

    accionesForm.appendChild(btnAgendar);

    const msg = document.createElement("p");
    msg.className = "subtexto citas-aviso";
    if (this.mensaje) msg.textContent = this.mensaje;

    const listaCard = document.createElement("article");
    listaCard.className = "tarjeta citas-lista-card";

    const eyebrowLista = document.createElement("p");
    eyebrowLista.className = "marca-eyebrow";
    eyebrowLista.textContent = "BITÁCORA DEL ATELIER";

    const h3Lista = document.createElement("h3");
    h3Lista.className = "citas-titulo-lista";
    h3Lista.textContent = "Citas programadas";

    const listaContenedor = document.createElement("div");
    listaContenedor.className = "citas-items";

    const pintarCitas = () => {
      listaContenedor.replaceChildren();
      const citas = this.estado.citas || [];

      if (citas.length === 0) {
        const vacio = document.createElement("p");
        vacio.className = "subtexto";
        vacio.textContent = "No hay sesiones programadas por el momento.";
        listaContenedor.appendChild(vacio);
        return;
      }

      for (const c of citas) {
        const fila = document.createElement("div");
        fila.className = "citas-item";

        const info = document.createElement("div");
        info.className = "citas-item-info";

        const cabeceraItem = document.createElement("div");
        cabeceraItem.className = "citas-item-top";

        const codigo = document.createElement("span");
        codigo.className = "citas-codigo";
        codigo.textContent = `${c.id} · ${c.division}`;

        const badgeEstado = document.createElement("span");
        const esConfirmada = String(c.estado || "").toLowerCase() === "confirmada";
        badgeEstado.className = esConfirmada
          ? "citas-badge citas-badge--confirmada"
          : "citas-badge citas-badge--pendiente";
        badgeEstado.textContent = c.estado || "Pendiente";

        cabeceraItem.append(codigo, badgeEstado);

        const clienteEl = document.createElement("p");
        clienteEl.className = "citas-cliente";
        clienteEl.textContent = c.cliente;

        const horarioEl = document.createElement("p");
        horarioEl.className = "subtexto citas-horario";
        horarioEl.textContent = `${c.fecha} · ${c.hora} hrs`;

        info.append(cabeceraItem, clienteEl, horarioEl);

        const btnCancelar = document.createElement("button");
        btnCancelar.type = "button";
        btnCancelar.className = "btn";
        btnCancelar.textContent = "Cancelar";

        const onCancelar = () => {
          this.estado.citas = (this.estado.citas || []).filter(
            (item) => item.id !== c.id
          );
          this.#persistirCitas();
          msg.textContent = `Cita ${c.id} retirada de la agenda.`;
          pintarCitas();
        };
        btnCancelar.addEventListener("click", onCancelar);
        this.registrarLimpieza(() => btnCancelar.removeEventListener("click", onCancelar));

        fila.append(info, btnCancelar);
        listaContenedor.appendChild(fila);
      }
    };

    const onAgendar = () => {
      const nombreLimpio = inputNombre.value.trim();
      if (!nombreLimpio || !inputFecha.value) {
        msg.textContent = "Escribe un nombre y selecciona una fecha para agendar.";
        return;
      }
      this.division = selectDiv.value;
      this.fecha = inputFecha.value;
      this.hora = inputHora.value || "11:00";
      this.nombre = nombreLimpio;

      const nueva = {
        id: `CIT-${String((this.estado.citas?.length || 0) + 1).padStart(2, "0")}`,
        cliente: this.nombre,
        division: this.division,
        fecha: this.fecha,
        hora: this.hora,
        estado: "Pendiente"
      };
      this.estado.citas.push(nueva);
      this.#persistirCitas();

      this.mensaje = `Cita ${nueva.id} registrada para ${nueva.cliente} el ${nueva.fecha}.`;
      msg.textContent = this.mensaje;
      inputNombre.value = "";
      this.nombre = "";
      pintarCitas();
    };

    btnAgendar.addEventListener("click", onAgendar);
    this.registrarLimpieza(() => btnAgendar.removeEventListener("click", onAgendar));

    pintarCitas();
    formCard.append(eyebrowForm, camposGrid, accionesForm, msg);
    listaCard.append(eyebrowLista, h3Lista, listaContenedor);
    layout.append(formCard, listaCard);
    raiz.appendChild(layout);
    return raiz;
  }
}