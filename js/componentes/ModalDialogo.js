export function abrirModalDialogo({
  titulo = "Aviso",
  mensaje = "",
  textoConfirmar = "Aceptar",
  textoCancelar = null,
  onConfirmar = null
} = {}) {
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");

  const caja = document.createElement("div");
  caja.className = "tarjeta modal-caja";

  const h3 = document.createElement("h3");
  h3.textContent = titulo;

  const p = document.createElement("p");
  p.className = "subtexto";
  p.textContent = mensaje;

  const acciones = document.createElement("div");
  acciones.className = "barra-acciones-vista";

  const cerrar = () => overlay.remove();

  if (textoCancelar) {
    const btnCancelar = document.createElement("button");
    btnCancelar.type = "button";
    btnCancelar.className = "btn";
    btnCancelar.textContent = textoCancelar;
    btnCancelar.addEventListener("click", cerrar, { once: true });
    acciones.appendChild(btnCancelar);
  }

  const btnConfirmar = document.createElement("button");
  btnConfirmar.type = "button";
  btnConfirmar.className = "btn btn-acento";
  btnConfirmar.textContent = textoConfirmar;
  btnConfirmar.addEventListener(
    "click",
    () => {
      if (typeof onConfirmar === "function") onConfirmar();
      cerrar();
    },
    { once: true }
  );

  acciones.appendChild(btnConfirmar);
  caja.append(h3, p, acciones);
  overlay.appendChild(caja);
  document.body.appendChild(overlay);

  return cerrar;
}