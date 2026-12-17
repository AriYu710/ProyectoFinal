export function crearEstadoCarga(mensaje = "Cargando información...") {
  const cont = document.createElement("div");
  cont.className = "estado-carga";
  cont.setAttribute("role", "status");
  cont.setAttribute("aria-live", "polite");

  const texto = document.createElement("p");
  texto.className = "subtexto";
  texto.textContent = mensaje;

  cont.appendChild(texto);
  return cont;
}