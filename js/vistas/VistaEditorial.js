import { VistaBase } from "./VistaBase.js";

const IMAGEN_POR_DIVISION = {
  Gala: "./js/assets/img/Gala1.jpeg",
  Novia: "./js/assets/img/Novias1.jpeg",
  XV: "./js/assets/img/XV1.jpeg"
};

const EDITORIAL_RESPALDO = [
  {
    id: "ED-01",
    edicion: "CUADERNO · 01",
    tipo: "Tecnica",
    titulo: "Patronaje y estructura interior",
    division: "Gala",
    resumen: "Equilibrio entre soporte en torso y caída fluida.",
    lectura:
      "En el atelier construimos la corsetería interna con entretelas ligeras y ballenas flexibles que sostienen sin rigidez, permitiendo que la seda o el crepé caigan con naturalidad en cada paso."
  },
  {
    id: "ED-02",
    edicion: "CRÓNICA · 02",
    tipo: "Pasarela",
    titulo: "Presentación de temporada 2026",
    division: "Novia",
    resumen: "Selección de piezas nupciales y prueba de movimiento.",
    lectura:
      "Cada silueta nupcial se prueba bajo luz natural y cálida para verificar la armonía entre encajes, caudas y costuras invisibles, priorizando la serenidad del diseño sobre el exceso ornamental."
  },
  {
    id: "ED-03",
    edicion: "ENSAYO · 03",
    tipo: "Revista",
    titulo: "Transición entre ceremonia y recepción",
    division: "XV",
    resumen: "Uso de sobrefaldas y complementos desmontables.",
    lectura:
      "Diseñamos piezas versátiles con sobrefaldas arquitectónicas y detalles removibles que acompañan el paso de una entrada solemne a una velada más libre y cómoda."
  }
];

export class VistaEditorial extends VistaBase {
  constructor(estado) {
    super({
      ruta: "editorial",
      titulo: "Editorial y Crónica de Casa",
      etiquetaEstado: "Editorial",
      descripcion:
        "Notas técnicas de patronaje, crónicas de pasarela y guías de estilo por división."
    });
    this.estado = estado;
    this.division = this.estado.contexto?.division || "";
    this.tipo = "";
    this.notaAbiertaId = null;
  }

  #obtenerImagenNota(nota) {
    if (typeof nota?.imagen === "string" && nota.imagen.trim()) {
      return nota.imagen.trim();
    }
    return IMAGEN_POR_DIVISION[nota?.division] || "./js/assets/img/Gala1.jpeg";
  }

  render() {
    const raiz = document.createElement("div");
    raiz.className = "editorial-vista";
    raiz.appendChild(super.render());

    const fuenteEstado =
      Array.isArray(this.estado.editorial) && this.estado.editorial.length > 0
        ? this.estado.editorial
        : Array.isArray(this.estado.casa?.editorial) && this.estado.casa.editorial.length > 0
          ? this.estado.casa.editorial
          : [];

    const notas =
      fuenteEstado.length > 0
        ? fuenteEstado.map((item, idx) => {
            const base = EDITORIAL_RESPALDO[idx % EDITORIAL_RESPALDO.length];
            return {
              ...base,
              ...item,
              edicion: item.edicion || base.edicion,
              lectura: item.lectura || item.contenido || base.lectura
            };
          })
        : EDITORIAL_RESPALDO;

    const barra = document.createElement("div");
    barra.className = "barra-acciones-vista editorial-filtros";

    for (const op of [
      { texto: "Todas las divisiones", valor: "" },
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
        this.estado.navegar("editorial", { division: this.division });
      };
      btn.addEventListener("click", alClick);
      this.registrarLimpieza(() => btn.removeEventListener("click", alClick));
      barra.appendChild(btn);
    }

    const selectTipo = document.createElement("select");
    selectTipo.className = "atelier-control editorial-select";
    for (const t of [
      { texto: "Todos los formatos", valor: "" },
      { texto: "Técnica", valor: "Tecnica" },
      { texto: "Pasarela", valor: "Pasarela" },
      { texto: "Revista", valor: "Revista" }
    ]) {
      const opt = document.createElement("option");
      opt.value = t.valor;
      opt.textContent = t.texto;
      opt.selected = t.valor === this.tipo;
      selectTipo.appendChild(opt);
    }

    const lista = document.createElement("div");
    lista.className = "editorial-grid";

    const pintarNotas = () => {
      const filtradas = notas.filter((n) => {
        if (this.division && n.division !== this.division) return false;
        if (this.tipo && n.tipo !== this.tipo) return false;
        return true;
      });

      if (filtradas.length === 0) {
        const vacioBox = document.createElement("div");
        vacioBox.className = "tarjeta editorial-vacio";

        const vacio = document.createElement("p");
        vacio.className = "subtexto";
        vacio.textContent = "No hay notas editoriales con ese filtro.";

        const btnLimpiar = document.createElement("button");
        btnLimpiar.type = "button";
        btnLimpiar.className = "btn btn-acento";
        btnLimpiar.textContent = "Mostrar todas las notas";
        const alLimpiar = () => {
          this.division = "";
          this.tipo = "";
          selectTipo.value = "";
          this.estado.navegar("editorial", { division: "" });
        };
        btnLimpiar.addEventListener("click", alLimpiar);
        this.registrarLimpieza(() => btnLimpiar.removeEventListener("click", alLimpiar));

        vacioBox.append(vacio, btnLimpiar);
        lista.replaceChildren(vacioBox);
        return;
      }

      const tarjetas = filtradas.map((nota, index) => {
        const esDestacada = index === 0 && filtradas.length >= 2;
        const card = document.createElement("article");
        card.className = esDestacada
          ? "tarjeta editorial-card editorial-card--destacada"
          : "tarjeta editorial-card";

        const media = document.createElement("div");
        media.className = "editorial-media";

        const img = document.createElement("img");
        img.src = this.#obtenerImagenNota(nota);
        img.alt = `${nota.titulo} — ${nota.division}`;
        img.addEventListener(
          "error",
          () => {
            img.src = "./js/assets/img/Gala1.jpeg";
          },
          { once: true }
        );
        media.appendChild(img);

        const cuerpo = document.createElement("div");
        cuerpo.className = "editorial-cuerpo";

        const metaFila = document.createElement("div");
        metaFila.className = "editorial-meta";

        const badge = document.createElement("span");
        badge.className = "marca-eyebrow";
        badge.textContent = `${nota.tipo} · ${nota.division}`;

        const numEdicion = document.createElement("span");
        numEdicion.className = "editorial-edicion";
        numEdicion.textContent =
          nota.edicion || `EDICIÓN · ${String(index + 1).padStart(2, "0")}`;

        metaFila.append(badge, numEdicion);

        const h3 = document.createElement("h3");
        h3.className = esDestacada
          ? "editorial-titulo editorial-titulo--destacado"
          : "editorial-titulo";
        h3.textContent = nota.titulo;

        const resumen = document.createElement("p");
        resumen.className = "subtexto editorial-resumen";
        resumen.textContent = nota.resumen;

        const estaAbierta = this.notaAbiertaId === nota.id;
        let lecturaEl = null;
        if (estaAbierta) {
          lecturaEl = document.createElement("p");
          lecturaEl.className = "editorial-lectura";
          lecturaEl.textContent = nota.lectura;
        }

        const acciones = document.createElement("div");
        acciones.className = "editorial-acciones";

        const btnLeer = document.createElement("button");
        btnLeer.type = "button";
        btnLeer.className = "btn btn-acento";
        btnLeer.textContent = estaAbierta ? "Ocultar crónica" : "Leer crónica";
        const alLeer = () => {
          this.notaAbiertaId = estaAbierta ? null : nota.id;
          pintarNotas();
        };
        btnLeer.addEventListener("click", alLeer);
        this.registrarLimpieza(() => btnLeer.removeEventListener("click", alLeer));

        const btnAtelier = document.createElement("button");
        btnAtelier.type = "button";
        btnAtelier.className = "btn";
        btnAtelier.textContent = `Explorar en Atelier · ${nota.division}`;
        const irAtelier = () =>
          this.estado.navegar("atelier", { division: nota.division });
        btnAtelier.addEventListener("click", irAtelier);
        this.registrarLimpieza(() => btnAtelier.removeEventListener("click", irAtelier));

        acciones.append(btnLeer, btnAtelier);
        cuerpo.append(metaFila, h3, resumen);
        if (lecturaEl) cuerpo.appendChild(lecturaEl);
        cuerpo.appendChild(acciones);

        card.append(media, cuerpo);
        return card;
      });

      lista.replaceChildren(...tarjetas);
    };

    const onCambioTipo = () => {
      this.tipo = selectTipo.value;
      pintarNotas();
    };
    selectTipo.addEventListener("change", onCambioTipo);
    this.registrarLimpieza(() => selectTipo.removeEventListener("change", onCambioTipo));

    pintarNotas();
    barra.appendChild(selectTipo);
    raiz.append(barra, lista);
    return raiz;
  }
}