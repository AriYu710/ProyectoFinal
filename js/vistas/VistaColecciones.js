import { VistaBase } from "./VistaBase.js";

export class VistaColecciones extends VistaBase {
  constructor(estado) {
    super({
      ruta: "colecciones",
      titulo: "Colecciones",
      etiquetaEstado: "Colecciones",
      descripcion: "Filtra por división y consulta las piezas asociadas a cada colección."
    });
    this.estado = estado;
    this.division = estado.contexto?.division || "";
    this.coleccionId = estado.contexto?.coleccionId || "";
  }

  render() {
    const raiz = document.createElement("div");
    raiz.appendChild(super.render());

    const barra = document.createElement("div");
    barra.className = "barra-acciones-vista";

    for (const op of [
      { texto: "Todas", valor: "" },
      { texto: "Gala", valor: "Gala" },
      { texto: "Novia", valor: "Novia" },
      { texto: "XV", valor: "XV" }
    ]) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = this.division === op.valor ? "btn btn-acento" : "btn";
      btn.textContent = op.texto;
      const alClick = () => {
        this.division = op.valor;
        this.coleccionId = "";
        this.estado.navegar("colecciones", { division: this.division, coleccionId: "" });
      };
      btn.addEventListener("click", alClick);
      this.registrarLimpieza(() => btn.removeEventListener("click", alClick));
      barra.appendChild(btn);
    }

    const colecciones = this.estado.casa.obtenerColecciones({
      soloActivas: true,
      division: this.division
    });

    const grid = document.createElement("div");
    grid.className = "grid-tarjetas";

    for (const col of colecciones) {
      const prendas = this.estado.casa.obtenerPrendas({
        soloActivas: true,
        coleccionId: col.id
      });

      const card = document.createElement("article");
      card.className = "tarjeta";

      const h3 = document.createElement("h3");
      h3.textContent = `${col.nombre} (${col.division})`;

      const meta = document.createElement("p");
      meta.className = "subtexto";
      meta.textContent = `${col.temporada} ${col.anio} · ${prendas.length} prenda(s)`;

      const desc = document.createElement("p");
      desc.textContent = col.descripcion;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn";
      btn.textContent = "Ver prendas en catálogo";
      const irCat = () =>
        this.estado.navegar("catalogo", { division: col.division, coleccionId: col.id });
      btn.addEventListener("click", irCat);
      this.registrarLimpieza(() => btn.removeEventListener("click", irCat));

      card.append(h3, meta, desc, btn);
      grid.appendChild(card);
    }

    raiz.append(barra, grid);
    return raiz;
  }
}
