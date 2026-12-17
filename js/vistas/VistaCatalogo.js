import { VistaBase } from "./VistaBase.js";

export class VistaCatalogo extends VistaBase {
  constructor(estado) {
    super({
      ruta: "catalogo",
      titulo: "Catálogo de Alta Costura",
      etiquetaEstado: "Catálogo",
      descripcion: "Explora diseños de Gala, Novia y XV años y abre su ficha de detalle."
    });
    this.estado = estado;
    this.division = estado.contexto?.division || "";
    this.coleccionId = estado.contexto?.coleccionId || "";
    this.prendaId = estado.contexto?.prendaId || "";
    this.busqueda = "";
  }

  render() {
    const raiz = document.createElement("div");
    raiz.appendChild(super.render());

    if (this.prendaId) {
      const prenda = this.estado.casa.obtenerPrendaPorId(this.prendaId);
      if (prenda) {
        raiz.appendChild(this.#renderDetalle(prenda));
        return raiz;
      }
    }

    const barra = document.createElement("div");
    barra.className = "barra-acciones-vista";

    for (const op of [
      { texto: "Todos", valor: "" },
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
        this.estado.navegar("catalogo", { division: this.division });
      };
      btn.addEventListener("click", alClick);
      this.registrarLimpieza(() => btn.removeEventListener("click", alClick));
      barra.appendChild(btn);
    }

    const inputBuscar = document.createElement("input");
    inputBuscar.type = "search";
    inputBuscar.placeholder = "Buscar por nombre, material o color...";
    inputBuscar.value = this.busqueda;

    const lista = document.createElement("div");
    lista.className = "grid-tarjetas";

    const respaldo = "./js/assets/img/Gala1.jpeg";

    const pintarPrendas = () => {
      const termino = this.busqueda.trim().toLowerCase();
      const prendas = this.estado.casa
        .obtenerPrendas({
          soloActivas: true,
          division: this.division,
          coleccionId: this.coleccionId
        })
        .filter((p) => {
          if (!termino) return true;
          return (
            p.nombre.toLowerCase().includes(termino) ||
            p.material.toLowerCase().includes(termino) ||
            p.color.toLowerCase().includes(termino)
          );
        });

      if (prendas.length === 0) {
        const vacio = document.createElement("p");
        vacio.className = "subtexto";
        vacio.textContent = "No hay prendas que coincidan con el filtro actual.";
        lista.replaceChildren(vacio);
        return;
      }

      const tarjetas = prendas.map((p) => {
        const card = document.createElement("article");
        card.className = "tarjeta";

        const img = document.createElement("img");
        img.src = Array.isArray(p.imagenes) && p.imagenes[0] ? p.imagenes[0] : respaldo;
        img.alt = `${p.nombre} — ${p.division}`;
        img.className = "img-prenda";
        const alError = () => {
          img.src = respaldo;
        };
        img.addEventListener("error", alError, { once: true });
        this.registrarLimpieza(() => img.removeEventListener("error", alError));

        const badge = document.createElement("span");
        badge.className = "marca-eyebrow";
        badge.textContent = p.obtenerEtiquetaEspecial();

        const h3 = document.createElement("h3");
        h3.textContent = `${p.nombre} (${p.id})`;

        const info = document.createElement("p");
        info.className = "subtexto";
        info.textContent = `${p.material} · ${p.color} · $${p.precioBase.toLocaleString("es-MX")} MXN`;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn";
        btn.textContent = "Ver ficha";
        const abrir = () =>
          this.estado.navegar("catalogo", {
            division: this.division,
            coleccionId: this.coleccionId,
            prendaId: p.id
          });
        btn.addEventListener("click", abrir);
        this.registrarLimpieza(() => btn.removeEventListener("click", abrir));

        card.append(img, badge, h3, info, btn);
        return card;
      });

      lista.replaceChildren(...tarjetas);
    };

    const alBuscar = () => {
      this.busqueda = inputBuscar.value;
      pintarPrendas();
    };
    inputBuscar.addEventListener("input", alBuscar);
    this.registrarLimpieza(() => inputBuscar.removeEventListener("input", alBuscar));

    pintarPrendas();
    barra.appendChild(inputBuscar);
    raiz.append(barra, lista);
    return raiz;
  }

  #renderDetalle(prenda) {
    const card = document.createElement("article");
    card.className = "tarjeta ficha-prenda";

    const btnVolver = document.createElement("button");
    btnVolver.type = "button";
    btnVolver.className = "btn";
    btnVolver.textContent = "← Volver al catálogo";
    btnVolver.classList.add("btn-volver-fijo");
    const volver = () =>
      this.estado.navegar("catalogo", {
        division: this.division,
        coleccionId: this.coleccionId,
        prendaId: ""
      });
    btnVolver.addEventListener("click", volver);
    this.registrarLimpieza(() => btnVolver.removeEventListener("click", volver));

    const h3 = document.createElement("h3");
    h3.textContent = `${prenda.nombre} (${prenda.id})`;

    const etiq = document.createElement("p");
    etiq.className = "marca-eyebrow";
    etiq.textContent = prenda.obtenerEtiquetaEspecial();

    const respaldo = "./js/assets/img/Gala1.jpeg";
    const rutas =
      Array.isArray(prenda.imagenes) && prenda.imagenes.length > 0
        ? prenda.imagenes
        : [respaldo];

    let indiceActual = 0;
    const visor = document.createElement("div");
    visor.className = "ficha-visor";

    const imgPrincipal = document.createElement("img");
    imgPrincipal.src = rutas[0];
    imgPrincipal.alt = `${prenda.nombre} — vista 1`;
    imgPrincipal.className = "img-detalle-principal";
    const alErrorP = () => {
      imgPrincipal.src = respaldo;
    };
    imgPrincipal.addEventListener("error", alErrorP, { once: true });
    this.registrarLimpieza(() => imgPrincipal.removeEventListener("error", alErrorP));
    visor.appendChild(imgPrincipal);

    if (rutas.length > 1) {
      const tiras = document.createElement("div");
      tiras.className = "ficha-miniaturas";

      rutas.forEach((ruta, idx) => {
        const btnMini = document.createElement("button");
        btnMini.type = "button";
        btnMini.className = idx === 0 ? "ficha-miniatura activa" : "ficha-miniatura";

        const miniImg = document.createElement("img");
        miniImg.src = ruta;
        miniImg.alt = `${prenda.nombre} miniatura ${idx + 1}`;
        const alErrorM = () => {
          miniImg.src = respaldo;
        };
        miniImg.addEventListener("error", alErrorM, { once: true });
        this.registrarLimpieza(() => miniImg.removeEventListener("error", alErrorM));

        const seleccionar = () => {
          indiceActual = idx;
          imgPrincipal.src = rutas[indiceActual];
          [...tiras.children].forEach((b, i) => b.classList.toggle("activa", i === indiceActual));
        };
        btnMini.addEventListener("click", seleccionar);
        this.registrarLimpieza(() => btnMini.removeEventListener("click", seleccionar));

        btnMini.appendChild(miniImg);
        tiras.appendChild(btnMini);
      });

      visor.appendChild(tiras);
    }

    const desc = document.createElement("p");
    desc.textContent = prenda.descripcion;

    const specs = document.createElement("p");
    specs.className = "subtexto";
    specs.textContent = `División: ${prenda.division} · Silueta: ${prenda.silueta} · Material: ${prenda.material} · Color: ${prenda.color} · Precio base: $${prenda.precioBase.toLocaleString("es-MX")} MXN`;

    const extras = document.createElement("p");
    extras.className = "subtexto";
    extras.textContent = `Extras compatibles: ${prenda.obtenerExtrasPermitidos().join(", ")}`;

    const btnAtelier = document.createElement("button");
    btnAtelier.type = "button";
    btnAtelier.className = "btn btn-acento";
    btnAtelier.textContent = "Cotizar en Atelier";
    const irAtelier = () => this.estado.navegar("atelier", { prendaId: prenda.id });
    btnAtelier.addEventListener("click", irAtelier);
    this.registrarLimpieza(() => btnAtelier.removeEventListener("click", irAtelier));

    card.append(btnVolver, h3, etiq, visor, desc, specs, extras, btnAtelier);
    return card;
  }
}