export function crearTarjetaPrenda(prenda, { onVerDetalle = null } = {}) {
  const card = document.createElement("article");
  card.className = "tarjeta tarjeta-prenda";

  const img = document.createElement("img");
  img.src = prenda.imagen || "./js/assets/img/Gala1.jpeg";
  img.alt = prenda.nombre || "Diseño Ayeyin Couture";
  img.loading = "lazy";
  img.addEventListener(
    "error",
    () => {
      img.src = "./js/assets/img/Gala1.jpeg";
    },
    { once: true }
  );

  const eyebrow = document.createElement("p");
  eyebrow.className = "marca-eyebrow";
  eyebrow.textContent = `${prenda.division || "Haute Couture"}`;

  const titulo = document.createElement("h3");
  titulo.textContent = prenda.nombre;

  const precio = document.createElement("p");
  precio.className = "subtexto";
  precio.textContent = `$${Number(prenda.precioBase || 0).toLocaleString("es-MX")} MXN`;

  card.append(img, eyebrow, titulo, precio);

  if (typeof onVerDetalle === "function") {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn";
    btn.textContent = "Ver detalle";
    btn.addEventListener("click", () => onVerDetalle(prenda));
    card.appendChild(btn);
  }

  return card;
}