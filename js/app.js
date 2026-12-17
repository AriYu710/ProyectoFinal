import { EstadoApp } from  "./core/estadoApp.js";
import { GestorVistas } from "./core/GestorVistas.js";
import { VistaBase } from "./vistas/VistaBase.js";
import { VistaInicio } from "./vistas/VistaInicio.js";
import { CasaModas } from "./modelo/CasaModas.js";
import { VistaAtelier } from "./vistas/VistaAtelier.js";
import { VistaCitas } from "./vistas/VistaCitas.js";
import { VistaEditorial } from "./vistas/VistaEditorial.js";
import { VistaInnovacion } from "./vistas/VistaInnovacion.js";
import { VistaCM } from "./vistas/VistaCM.js";
import { VistaBackstage } from "./vistas/VistaBackstage.js";
import { VistaCatalogo } from "./vistas/VistaCatalogo.js";
import { AlmacenamientoLocal } from "./servicios/AlmacenamientoLocal.js";



const casa = new CasaModas();
const estado = new EstadoApp({ rutaInicial: "inicio", casa });

const crearVistaSimple =(ruta,titulo,etiquetaEstado, modoAdmin=false)=> class extends VistaBase{
    constructor(){
        super({
            ruta,
            titulo,
            etiquetaEstado,
            descripcion: `Seccion ${titulo} lista para desarrollar`,
            modoAdmin
        });
    }
};
const vistas = {
  inicio: VistaInicio,
  catalogo: VistaCatalogo,
  atelier: VistaAtelier,
  citas: VistaCitas,
  editorial: VistaEditorial,
  innovacion: VistaInnovacion,
  "mi-espacio": VistaCM,
  backstage: VistaBackstage
};
const contenedorPrincipal = document.getElementById("contenedor-principal");
const estadoVista = document.getElementById("estado-vista");
const estadoModo = document.getElementById("estado-modo");
const botonesNav = Array.from(document.querySelectorAll("[data-ruta]"));

const gestor = new GestorVistas(contenedorPrincipal, vistas, (vista) => {
  if (estadoVista) estadoVista.textContent = `Vista : ${vista.etiquetaEstado}`;
  if (estadoModo) {
    estadoModo.textContent = vista.modoAdmin ? "Modo : Administración" : "Modo : Publico";
  }
  for (const btn of botonesNav) {
    btn.setAttribute("aria-current", btn.dataset.ruta === vista.ruta ? "page" : "false");
  }
});

for (const btn of botonesNav) {
  btn.addEventListener("click", () => {
    estado.navegar(btn.dataset.ruta);
  });
}
function guardarSnapshot() {
  AlmacenamientoLocal.guardar({
    ...casa.exportarDatos(),
    editorial: estado.editorial || [],
    citas: estado.citas || [],
    cotizaciones: estado.cotizaciones || [],
    perfilActivo: estado.perfilActivo || "Valeria Mendoza"
  });
}

estado.suscribir((nuevoEstado) => {
  guardarSnapshot();
  gestor.mostrar(nuevoEstado.rutaActual, nuevoEstado);
});

async function iniciar() {
  const guardado = AlmacenamientoLocal.cargar();

  if (guardado && Array.isArray(guardado.prendas) && guardado.prendas.length > 0) {
    casa.cargarDatosIniciales(guardado);
    estado.editorial = guardado.editorial || [];
    estado.citas = guardado.citas || [];
    estado.cotizaciones = guardado.cotizaciones || [];
    estado.perfilActivo = guardado.perfilActivo || "Valeria Mendoza";
  } else {
    const resp = await fetch("./data/Semillas.json");
    if (!resp.ok) {
      throw new Error(`No se pudo cargar ./data/Semillas.json (HTTP ${resp.status})`);
    }
    const semillas = await resp.json();
    casa.cargarDatosIniciales(semillas);
    estado.editorial = semillas.editorial || [];
    estado.citas = semillas.citas || [];
    estado.cotizaciones = semillas.cotizaciones || [];
    guardarSnapshot();
  }

  gestor.mostrar(estado.rutaActual, estado);
}

iniciar().catch((err) => {
  console.error(err);
  gestor.mostrar(estado.rutaActual, estado);
});