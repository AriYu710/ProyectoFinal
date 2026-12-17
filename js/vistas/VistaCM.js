import { VistaBase } from "./VistaBase.js";
import { StorageService } from "../servicios/StorageService.js";

export class VistaCM extends VistaBase {
  constructor(estado) {
    super({
      ruta: "mi-espacio",
      titulo: "Mi Espacio",
      etiquetaEstado: "Mi espacio",
      descripcion:
        "Consulta tus cotizaciones guardadas, citas programadas y accesos rápidos de atelier."
    });
    this.estado = estado;
    this.perfilActivo = this.estado.perfilActivo || "Valeria Mendoza";
  }

  #obtenerCotizaciones() {
    if (Array.isArray(this.estado.cotizaciones) && this.estado.cotizaciones.length > 0) {
      return this.estado.cotizaciones;
    }
    try {
      const guardadas = StorageService.obtener("ayeyin_cotizaciones_v1", null);
      if (Array.isArray(guardadas) && guardadas.length > 0) {
        this.estado.cotizaciones = guardadas;
        return guardadas;
      }
    } catch (_) {
      
    }
    return Array.isArray(this.estado.cotizaciones) ? this.estado.cotizaciones : [];
  }

  #obtenerCitas() {
    if (Array.isArray(this.estado.citas) && this.estado.citas.length > 0) {
      return this.estado.citas;
    }
    try {
      const guardadas = StorageService.obtener("ayeyin_citas_v1", null);
      if (Array.isArray(guardadas) && guardadas.length > 0) {
        this.estado.citas = guardadas;
        return guardadas;
      }
    } catch (_) {
      
    }
    return Array.isArray(this.estado.citas) ? this.estado.citas : [];
  }

  render() {
    const raiz = document.createElement("div");
    raiz.className = "miespacio-vista";
    raiz.appendChild(super.render());

    const perfiles = ["Valeria Mendoza", "Camila Herrera", "Sofía Navarro"];
    const cotizaciones = this.#obtenerCotizaciones();
    const citas = this.#obtenerCitas();

    const panelTop = document.createElement("article");
    panelTop.className = "tarjeta miespacio-panel";

    const eyebrow = document.createElement("p");
    eyebrow.className = "marca-eyebrow";
    eyebrow.textContent = "SALÓN PERSONAL · CLIENTA Y SEGUIMIENTO";

    const barra = document.createElement("div");
    barra.className = "barra-acciones-vista miespacio-barra";

    const grupoPerfil = document.createElement("div");
    grupoPerfil.className = "miespacio-perfil-box";

    const lblPerfil = document.createElement("label");
    lblPerfil.className = "atelier-etiqueta";
    lblPerfil.textContent = "Perfil activo";

    const selectPerfil = document.createElement("select");
    selectPerfil.className = "atelier-control miespacio-select";
    for (const nombre of perfiles) {
      const opt = document.createElement("option");
      opt.value = nombre;
      opt.textContent = nombre;
      opt.selected = nombre === this.perfilActivo;
      selectPerfil.appendChild(opt);
    }
    grupoPerfil.append(lblPerfil, selectPerfil);

    const acciones = document.createElement("div");
    acciones.className = "miespacio-acciones";

    const btnIrAtelier = document.createElement("button");
    btnIrAtelier.type = "button";
    btnIrAtelier.className = "btn btn-acento";
    btnIrAtelier.textContent = "Nueva cotización en Atelier";
    const irAtelier = () => this.estado.navegar("atelier");
    btnIrAtelier.addEventListener("click", irAtelier);
    this.registrarLimpieza(() => btnIrAtelier.removeEventListener("click", irAtelier));

    const btnIrCitas = document.createElement("button");
    btnIrCitas.type = "button";
    btnIrCitas.className = "btn";
    btnIrCitas.textContent = "Agendar cita";
    const irCitas = () => this.estado.navegar("citas");
    btnIrCitas.addEventListener("click", irCitas);
    this.registrarLimpieza(() => btnIrCitas.removeEventListener("click", irCitas));

    acciones.append(btnIrAtelier, btnIrCitas);
    barra.append(grupoPerfil, acciones);
    panelTop.append(eyebrow, barra);

    const grid = document.createElement("div");
    grid.className = "miespacio-grid";

    const cardCot = document.createElement("article");
    cardCot.className = "tarjeta miespacio-card";

    const h3Cot = document.createElement("h3");
    h3Cot.className = "miespacio-card-titulo";

    const ulCot = document.createElement("ul");
    ulCot.className = "miespacio-lista";

    const cardCit = document.createElement("article");
    cardCit.className = "tarjeta miespacio-card miespacio-card--citas";

    const h3Cit = document.createElement("h3");
    h3Cit.className = "miespacio-card-titulo";

    const ulCit = document.createElement("ul");
    ulCit.className = "miespacio-lista";

    const pintarResumen = () => {
      const cotsPerfil = cotizaciones.filter((c) => {
        if (!c.cliente) return true;
        return String(c.cliente).toLowerCase() === this.perfilActivo.toLowerCase();
      });
      const listaCot = cotsPerfil.length > 0 ? cotsPerfil : cotizaciones;

      h3Cot.textContent = `Cotizaciones (${listaCot.length})`;
      ulCot.replaceChildren();

      if (listaCot.length === 0) {
        const li = document.createElement("li");
        li.className = "subtexto miespacio-vacio";
        li.textContent = "Aún no hay cotizaciones guardadas en esta sesión.";
        ulCot.appendChild(li);
      } else {
        for (const c of listaCot) {
          const li = document.createElement("li");
          li.className = "miespacio-item";
          const extrasTxt = c.extras?.length ? ` · Extras: ${c.extras.join(", ")}` : "";
          const monto = Number(c.totalMxn || 0).toLocaleString("es-MX");
          li.textContent = `${c.id} · ${c.prendaNombre || c.prendaId} — $${monto} MXN${extrasTxt}`;
          ulCot.appendChild(li);
        }
      }

      const citasPerfil = citas.filter(
        (ci) => String(ci.cliente || "").toLowerCase() === this.perfilActivo.toLowerCase()
      );
      const listaCit = citasPerfil.length > 0 ? citasPerfil : citas;

      h3Cit.textContent = `Citas (${listaCit.length})`;
      ulCit.replaceChildren();

      if (listaCit.length === 0) {
        const li = document.createElement("li");
        li.className = "subtexto miespacio-vacio";
        li.textContent = "No hay citas registradas todavía.";
        ulCit.appendChild(li);
      } else {
        for (const ci of listaCit) {
          const li = document.createElement("li");
          li.className = "miespacio-item";
          li.textContent = `${ci.id} · ${ci.cliente} — ${ci.division} (${ci.fecha} · ${ci.hora})`;
          ulCit.appendChild(li);
        }
      }
    };

    const onCambioPerfil = () => {
      this.perfilActivo = selectPerfil.value;
      this.estado.perfilActivo = this.perfilActivo;
      pintarResumen();
    };
    selectPerfil.addEventListener("change", onCambioPerfil);
    this.registrarLimpieza(() => selectPerfil.removeEventListener("change", onCambioPerfil));

    pintarResumen();
    cardCot.append(h3Cot, ulCot);
    cardCit.append(h3Cit, ulCit);
    grid.append(cardCot, cardCit);

    raiz.append(panelTop, grid);
    return raiz;
  }
}