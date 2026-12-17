import { VistaBase } from "./VistaBase.js";

export class VistaBackstage extends VistaBase {
  constructor(estado) {
    super({
      ruta: "backstage",
      titulo: "Entre Bastidores · Gestión de Casa",
      etiquetaEstado: "Entre bastidores",
      descripcion:
        "Panel interno para revisar inventario por división y registrar nuevas piezas en el catálogo.",
      modoAdmin: true
    });
    this.estado = estado;
    this.mensaje = "";
  }

  render() {
    const raiz = document.createElement("div");
    raiz.className = "backstage-vista";
    raiz.appendChild(super.render());

    const formCard = document.createElement("article");
    formCard.className = "tarjeta backstage-card";

    const eyebrowForm = document.createElement("p");
    eyebrowForm.className = "marca-eyebrow";
    eyebrowForm.textContent = "CATÁLOGO · NUEVA PIEZA";

    const h3Form = document.createElement("h3");
    h3Form.className = "backstage-titulo";
    h3Form.textContent = "Alta rápida de prenda";

    const crearCampo = (etiqueta, control) => {
      const wrap = document.createElement("div");
      wrap.className = "backstage-campo";
      const lbl = document.createElement("label");
      lbl.className = "backstage-label";
      lbl.textContent = etiqueta;
      control.classList.add("backstage-control");
      wrap.append(lbl, control);
      return wrap;
    };

    const inputNombre = document.createElement("input");
    inputNombre.type = "text";
    inputNombre.placeholder = "Nombre del diseño";

    const selectDiv = document.createElement("select");
    for (const d of ["Gala", "Novia", "XV"]) {
      const opt = document.createElement("option");
      opt.value = d;
      opt.textContent = d;
      selectDiv.appendChild(opt);
    }

    const inputMaterial = document.createElement("input");
    inputMaterial.type = "text";
    inputMaterial.placeholder = "Material (ej. Seda, Encaje)";

    const inputColor = document.createElement("input");
    inputColor.type = "text";
    inputColor.placeholder = "Color (ej. Marfil, Negro)";

    const inputPrecio = document.createElement("input");
    inputPrecio.type = "number";
    inputPrecio.min = "1000";
    inputPrecio.step = "500";
    inputPrecio.placeholder = "Precio base MXN";

    const camposForm = document.createElement("div");
    camposForm.className = "backstage-campos";
    camposForm.append(
      crearCampo("Nombre del diseño", inputNombre),
      crearCampo("División", selectDiv),
      crearCampo("Material", inputMaterial),
      crearCampo("Color", inputColor),
      crearCampo("Precio base (MXN)", inputPrecio)
    );

    const barra = document.createElement("div");
    barra.className = "backstage-acciones";

    const btnCrear = document.createElement("button");
    btnCrear.type = "button";
    btnCrear.className = "btn btn-acento";
    btnCrear.textContent = "Agregar prenda";

    const aviso = document.createElement("p");
    aviso.className = "subtexto backstage-aviso";
    if (this.mensaje) aviso.textContent = this.mensaje;

    const onCrear = () => {
      const nombre = inputNombre.value.trim();
      const material = inputMaterial.value.trim() || "Seda";
      const color = inputColor.value.trim() || "Marfil";
      const precioBase = Number(inputPrecio.value) || 25000;
      const division = selectDiv.value;

      if (!nombre) {
        aviso.textContent = "Escribe un nombre para la prenda.";
        return;
      }

      const existentes = this.estado.casa?.obtenerPrendas() || [];
      const nuevoId = `HC-${String(existentes.length + 1).padStart(3, "0")}`;

      if (typeof this.estado.casa?.agregarPrenda === "function") {
        this.estado.casa.agregarPrenda({
          id: nuevoId,
          nombre,
          division,
          categoria: division,
          material,
          color,
          silueta: "Línea A",
          precioBase,
          activo: true
        });
      }

      this.mensaje = `Prenda "${nombre}" (${nuevoId}) agregada en ${division}.`;
      this.estado.navegar("backstage");
    };

    btnCrear.addEventListener("click", onCrear);
    this.registrarLimpieza(() => btnCrear.removeEventListener("click", onCrear));

    barra.appendChild(btnCrear);
    formCard.append(eyebrowForm, h3Form, camposForm, barra, aviso);
    raiz.appendChild(formCard);

    const respaldoCard = document.createElement("article");
    respaldoCard.className = "tarjeta backstage-card backstage-card--respaldo";

    const eyebrowResp = document.createElement("p");
    eyebrowResp.className = "marca-eyebrow";
    eyebrowResp.textContent = "PERSISTENCIA Y RECUPERACIÓN";

    const h3Respaldo = document.createElement("h3");
    h3Respaldo.className = "backstage-titulo";
    h3Respaldo.textContent = "Respaldos y restablecimiento";

    const barraRespaldo = document.createElement("div");
    barraRespaldo.className = "backstage-acciones";

    const btnExportar = document.createElement("button");
    btnExportar.type = "button";
    btnExportar.className = "btn";
    btnExportar.textContent = "Exportar JSON";

    const inputImportar = document.createElement("input");
    inputImportar.type = "file";
    inputImportar.accept = "application/json,.json";
    inputImportar.style.display = "none";

    const btnImportar = document.createElement("button");
    btnImportar.type = "button";
    btnImportar.className = "btn";
    btnImportar.textContent = "Importar JSON";

    const btnRestablecer = document.createElement("button");
    btnRestablecer.type = "button";
    btnRestablecer.className = "btn";
    btnRestablecer.textContent = "Restablecer semillas";

    const msgRespaldo = document.createElement("p");
    msgRespaldo.className = "subtexto backstage-aviso";

    const alExportar = () => {
      const snapshot = {
        version: 1,
        datos: {
          ...(this.estado.casa?.exportarDatos?.() || { colecciones: [], prendas: [] }),
          editorial: this.estado.editorial || [],
          citas: this.estado.citas || [],
          cotizaciones: this.estado.cotizaciones || [],
          encargos: this.estado.encargos || [],
          favoritos: this.estado.favoritos || [],
          perfilActivo: this.estado.perfilActivo || "Valeria Mendoza"
        }
      };
      const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
        type: "application/json"
      });
      const url = URL.createObjectURL(blob);
      const enlace = document.createElement("a");
      enlace.href = url;
      enlace.download = "respaldo-ayeyin-couture.json";
      enlace.click();
      URL.revokeObjectURL(url);
      msgRespaldo.textContent = "Respaldo JSON descargado.";
    };

    const alAbrirSelector = () => inputImportar.click();

    const alSeleccionarArchivo = async () => {
      const archivo = inputImportar.files?.[0];
      inputImportar.value = "";
      if (!archivo) return;

      try {
        const texto = await archivo.text();
        const parsed = JSON.parse(texto);
        const { validarRespaldo } = await import("./utilidades/validarRespaldo.js");
        const validacion = validarRespaldo(parsed);

        if (!validacion.valido) {
          msgRespaldo.textContent = `Importación rechazada: ${validacion.error}`;
          return;
        }

        const confirmar = window.confirm(
          "¿Reemplazar los datos actuales con el respaldo importado?"
        );
        if (!confirmar) {
          msgRespaldo.textContent = "Importación cancelada; se conservó el estado actual.";
          return;
        }

        this.estado.casa?.cargarDatosIniciales?.(validacion.datos);
        this.estado.editorial = validacion.datos.editorial;
        this.estado.citas = validacion.datos.citas;
        this.estado.cotizaciones = validacion.datos.cotizaciones;
        this.estado.encargos = validacion.datos.encargos;
        this.estado.favoritos = validacion.datos.favoritos;
        this.estado.perfilActivo = validacion.datos.perfilActivo;
        this.estado.navegar("backstage");
      } catch {
        msgRespaldo.textContent =
          "Importación rechazada: el archivo no contiene JSON válido.";
      }
    };

    const alRestablecer = async () => {
      const confirmar = window.confirm(
        "¿Restablecer los datos iniciales desde Semillas.json y borrar cambios locales?"
      );
      if (!confirmar) return;

      const resp = await fetch("./data/Semillas.json");
      if (!resp.ok) {
        msgRespaldo.textContent = `No se pudo restablecer (HTTP ${resp.status}).`;
        return;
      }
      const semillas = await resp.json();
      localStorage.removeItem("ayeyin_couture_estado_v1");
      this.estado.casa?.cargarDatosIniciales?.(semillas);
      this.estado.editorial = semillas.editorial || [];
      this.estado.citas = semillas.citas || [];
      this.estado.cotizaciones = semillas.cotizaciones || [];
      this.estado.encargos = semillas.encargos || [];
      this.estado.favoritos = [];
      this.estado.navegar("backstage");
    };

    btnExportar.addEventListener("click", alExportar);
    btnImportar.addEventListener("click", alAbrirSelector);
    inputImportar.addEventListener("change", alSeleccionarArchivo);
    btnRestablecer.addEventListener("click", alRestablecer);

    this.registrarLimpieza(() => {
      btnExportar.removeEventListener("click", alExportar);
      btnImportar.removeEventListener("click", alAbrirSelector);
      inputImportar.removeEventListener("change", alSeleccionarArchivo);
      btnRestablecer.removeEventListener("click", alRestablecer);
    });

    barraRespaldo.append(btnExportar, btnImportar, inputImportar, btnRestablecer);
    respaldoCard.append(eyebrowResp, h3Respaldo, barraRespaldo, msgRespaldo);
    raiz.appendChild(respaldoCard);

    return raiz;
  }
}