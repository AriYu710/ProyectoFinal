import { VistaBase } from "./VistaBase.js";

const GALERIA_POR_DIVISION = {
  Gala: [
    "./js/assets/img/Gala1.jpeg",
    "./js/assets/img/Gala2.jpeg",
    "./js/assets/img/Gala3.jpeg"
  ],
  Novia: [
    "./js/assets/img/Novias1.jpeg",
    "./js/assets/img/Novias2.jpeg",
    "./js/assets/img/Novias3.jpeg"
  ],
  XV: [
    "./js/assets/img/XV1.jpeg",
    "./js/assets/img/XV2.jpeg",
    "./js/assets/img/XV3.jpeg"
  ]
};

const TODAS_LAS_IMAGENES = [
  "./js/assets/img/Gala1.jpeg",
  "./js/assets/img/Novias1.jpeg",
  "./js/assets/img/XV1.jpeg",
  "./js/assets/img/Gala2.jpeg",
  "./js/assets/img/Novias2.jpeg",
  "./js/assets/img/XV2.jpeg"
];

export class VistaInnovacion extends VistaBase {
  constructor(estado) {
    super({
      ruta: "innovacion",
      titulo: "Asesor de Estilo",
      etiquetaEstado: "Asesor de estilo",
      descripcion:
        "Filtra propuestas de la casa por división y presupuesto base para encontrar opciones afines."
    });
    this.estado = estado;
    this.division = this.estado.contexto?.division || "";
    this.presupuestoMax = 45000;
  }

  #obtenerImagenUnica(prenda, index, usadas) {
    const candidatos = [];
    if (typeof prenda?.imagen === "string" && prenda.imagen.trim()) {
      candidatos.push(prenda.imagen.trim());
    }
    const deDivision = GALERIA_POR_DIVISION[prenda?.division] || [];
    for (let i = 0; i < deDivision.length; i++) {
      candidatos.push(deDivision[(index + i) % deDivision.length]);
    }
    for (let i = 0; i < TODAS_LAS_IMAGENES.length; i++) {
      candidatos.push(TODAS_LAS_IMAGENES[(index + i) % TODAS_LAS_IMAGENES.length]);
    }

    const noRepetida = candidatos.find((src) => !usadas.has(src));
    const elegida = noRepetida || candidatos[0] || "./js/assets/img/Gala1.jpeg";
    usadas.add(elegida);
    return elegida;
  }

  render() {
    const raiz = document.createElement("div");
    raiz.className = "asesor-vista";
    raiz.appendChild(super.render());

    const panel = document.createElement("article");
    panel.className = "tarjeta asesor-panel";

    const barra = document.createElement("div");
    barra.className = "asesor-barra";

    const grupoDiv = document.createElement("div");
    grupoDiv.className = "asesor-campo";
    const lblDiv = document.createElement("label");
    lblDiv.className = "asesor-label";
    lblDiv.textContent = "División";

    const selectDiv = document.createElement("select");
    selectDiv.className = "asesor-control";
    for (const op of [
      { texto: "Cualquier división", valor: "" },
      { texto: "Gala", valor: "Gala" },
      { texto: "Novia", valor: "Novia" },
      { texto: "XV", valor: "XV" }
    ]) {
      const opt = document.createElement("option");
      opt.value = op.valor;
      opt.textContent = op.texto;
      opt.selected = op.valor === this.division;
      selectDiv.appendChild(opt);
    }
    grupoDiv.append(lblDiv, selectDiv);

    const grupoMonto = document.createElement("div");
    grupoMonto.className = "asesor-campo";
    const labelMonto = document.createElement("label");
    labelMonto.className = "asesor-label";
    labelMonto.textContent = "Presupuesto base máx. (MXN)";

    const inputMonto = document.createElement("input");
    inputMonto.type = "number";
    inputMonto.min = "10000";
    inputMonto.step = "1000";
    inputMonto.className = "asesor-control";
    inputMonto.value = String(this.presupuestoMax);
    grupoMonto.append(labelMonto, inputMonto);

    const resultados = document.createElement("div");
    resultados.className = "asesor-grid";

    const actualizarSugerencias = () => {
      this.division = selectDiv.value;
      const tope = Number(inputMonto.value) || 100000;
      this.presupuestoMax = tope;

      const candidatas = (
        this.estado.casa?.obtenerPrendas({
          soloActivas: true,
          division: this.division
        }) || []
      ).filter((p) => p.precioBase <= tope);

      if (candidatas.length === 0) {
        const vacioBox = document.createElement("div");
        vacioBox.className = "asesor-vacio";

        const vacio = document.createElement("p");
        vacio.className = "subtexto";
        vacio.textContent =
          "No hay diseños dentro de ese presupuesto y división. Sube el monto o cambia la división.";

        const btnAjustar = document.createElement("button");
        btnAjustar.type = "button";
        btnAjustar.className = "btn btn-acento";
        btnAjustar.textContent = "Ampliar presupuesto a $100,000 MXN";
        const alAjustar = () => {
          inputMonto.value = "100000";
          actualizarSugerencias();
        };
        btnAjustar.addEventListener("click", alAjustar);
        this.registrarLimpieza(() => btnAjustar.removeEventListener("click", alAjustar));

        vacioBox.append(vacio, btnAjustar);
        resultados.replaceChildren(vacioBox);
        return;
      }

      const imagenesUsadas = new Set();
      const tarjetas = candidatas.slice(0, 6).map((prenda, idx) => {
        const card = document.createElement("article");
        card.className = "asesor-card";

        const cabecera = document.createElement("div");
        cabecera.className = "asesor-card-top";

        const badge = document.createElement("span");
        badge.className = "marca-eyebrow";
        badge.textContent = prenda.obtenerEtiquetaEspecial();

        const thumb = document.createElement("img");
        thumb.className = "asesor-thumb";
        thumb.src = this.#obtenerImagenUnica(prenda, idx, imagenesUsadas);
        thumb.alt = prenda.nombre;
        thumb.addEventListener(
          "error",
          () => {
            const respaldo = TODAS_LAS_IMAGENES.find((s) => !imagenesUsadas.has(s));
            thumb.src = respaldo || "./js/assets/img/Gala1.jpeg";
            imagenesUsadas.add(thumb.src);
          },
          { once: true }
        );

        cabecera.append(badge, thumb);

        const h3 = document.createElement("h3");
        h3.className = "asesor-titulo";
        h3.textContent = prenda.nombre;

        const det = document.createElement("p");
        det.className = "subtexto asesor-detalle";
        det.textContent = `${prenda.silueta} · ${prenda.material} · $${prenda.precioBase.toLocaleString("es-MX")} MXN`;

        const acciones = document.createElement("div");
        acciones.className = "asesor-acciones";

        const btnFicha = document.createElement("button");
        btnFicha.type = "button";
        btnFicha.className = "btn";
        btnFicha.textContent = "Ver ficha";
        const irFicha = () =>
          this.estado.navegar("catalogo", {
            division: prenda.division,
            prendaId: prenda.id
          });
        btnFicha.addEventListener("click", irFicha);
        this.registrarLimpieza(() => btnFicha.removeEventListener("click", irFicha));

        const btnAtelier = document.createElement("button");
        btnAtelier.type = "button";
        btnAtelier.className = "btn btn-acento";
        btnAtelier.textContent = "Cotizar";
        const irAtelier = () =>
          this.estado.navegar("atelier", { prendaId: prenda.id });
        btnAtelier.addEventListener("click", irAtelier);
        this.registrarLimpieza(() => btnAtelier.removeEventListener("click", irAtelier));

        acciones.append(btnFicha, btnAtelier);
        card.append(cabecera, h3, det, acciones);
        return card;
      });

      resultados.replaceChildren(...tarjetas);
    };

    selectDiv.addEventListener("change", actualizarSugerencias);
    inputMonto.addEventListener("input", actualizarSugerencias);
    this.registrarLimpieza(() => {
      selectDiv.removeEventListener("change", actualizarSugerencias);
      inputMonto.removeEventListener("input", actualizarSugerencias);
    });

    barra.append(grupoDiv, grupoMonto);
    panel.append(barra, resultados);
    actualizarSugerencias();
    raiz.appendChild(panel);
    return raiz;
  }
}