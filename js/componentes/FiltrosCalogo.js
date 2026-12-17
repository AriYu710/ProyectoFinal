import { Sanitizador } from "../utilidades/Sanitizador.js";

export class FiltrosCatalogo {
  constructor({
    divisiones = ["Todas", "Gala", "Novias", "XV"],
    divisionInicial = "Todas",
    busquedaInicial = "",
    onChange = null
  } = {}) {
    this.divisiones = divisiones;
    this.division = divisionInicial;
    this.busqueda = busquedaInicial;
    this.onChange = onChange;
  }

  render() {
    const barra = document.createElement("div");
    barra.className = "barra-acciones-vista filtros-catalogo";

    const cajaBotones = document.createElement("div");
    cajaBotones.className = "barra-acciones-vista";

    const botones = [];

    const emitirCambio = () => {
      if (typeof this.onChange === "function") {
        this.onChange({
          division: this.division,
          busqueda: this.busqueda
        });
      }
    };

    for (const div of this.divisiones) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = this.division === div ? "btn btn-acento" : "btn";
      btn.textContent = div;

      btn.addEventListener("click", () => {
        this.division = div;
        for (const item of botones) {
          item.btn.className = item.div === this.division ? "btn btn-acento" : "btn";
        }
        emitirCambio();
      });

      botones.push({ div, btn });
      cajaBotones.appendChild(btn);
    }

    const inputBuscar = document.createElement("input");
    inputBuscar.type = "search";
    inputBuscar.placeholder = "Buscar diseño, material o color...";
    inputBuscar.value = this.busqueda;

    inputBuscar.addEventListener("input", () => {
      this.busqueda = Sanitizador.limpiarTexto(inputBuscar.value);
      emitirCambio();
    });

    barra.append(cajaBotones, inputBuscar);
    return barra;
  }

  filtrar(prendas = []) {
    const termino = this.busqueda.toLowerCase();
    return prendas.filter((p) => {
      const coincideDivision =
        this.division === "Todas" ||
        String(p.division || "").toLowerCase() === this.division.toLowerCase();
      if (!coincideDivision) return false;

      if (!termino) return true;
      const texto = [p.nombre, p.division, p.material, p.color, p.silueta]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return texto.includes(termino);
    });
  }
}

export { FiltrosCatalogo as FiltrosCalogo };