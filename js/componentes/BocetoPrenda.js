export class BocetoPrenda {
  constructor(prenda = null) {
    this.prenda = prenda;
  }

  render(prenda = this.prenda) {
    const contenedor = document.createElement("article");
    contenedor.className = "tarjeta boceto-prenda";

    if (!prenda) {
      const vacio = document.createElement("p");
      vacio.className = "subtexto";
      vacio.textContent = "Selecciona una prenda para visualizar su boceto.";
      contenedor.appendChild(vacio);
      return contenedor;
    }

    const img = document.createElement("img");
    img.src = prenda.imagen || "./js/assets/img/Gala1.jpeg";
    img.alt = prenda.nombre || "Boceto de prenda";
    img.addEventListener(
      "error",
      () => {
        img.src = "./js/assets/img/Gala1.jpeg";
      },
      { once: true }
    );

    const eyebrow = document.createElement("p");
    eyebrow.className = "marca-eyebrow";
    eyebrow.textContent =
      typeof prenda.obtenerEtiquetaEspecial === "function"
        ? prenda.obtenerEtiquetaEspecial()
        : prenda.division || "Alta Costura";

    const titulo = document.createElement("h3");
    titulo.textContent = prenda.nombre;

    const specs = document.createElement("p");
    specs.className = "subtexto";
    specs.textContent = `Material: ${prenda.material || "—"} · Color: ${prenda.color || "—"} · Silueta: ${prenda.silueta || "—"}`;

    const precio = document.createElement("p");
    precio.textContent = `Precio base: $${Number(prenda.precioBase || 0).toLocaleString("es-MX")} MXN`;

    contenedor.append(img, eyebrow, titulo, specs, precio);
    return contenedor;
  }
}