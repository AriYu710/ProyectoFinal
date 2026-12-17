import { VistaBase } from "./VistaBase.js";

const IMAGENES_CARRUSEL = [
  "./js/assets/img/Gala1.jpeg",
  "./js/assets/img/Gala3.jpeg",
  "./js/assets/img/Gala5.jpeg",
  "./js/assets/img/Gala7.jpeg",
  "./js/assets/img/Gala9.jpeg",
  "./js/assets/img/Gala11.jpeg",
  "./js/assets/img/Gala13.jpeg",
  "./js/assets/img/Gala15.jpeg",
  "./js/assets/img/Novias1.jpeg",
  "./js/assets/img/Novias2.jpeg",
  "./js/assets/img/Novias3.jpeg",
  "./js/assets/img/Novias4.jpeg",
  "./js/assets/img/Novias5.jpeg",
  "./js/assets/img/Novias6.jpeg",
  "./js/assets/img/Novias7.jpeg",
  "./js/assets/img/Novias8.jpeg",
  "./js/assets/img/XV1.jpeg",
  "./js/assets/img/XV2.jpeg",
  "./js/assets/img/XV3.jpeg",
  "./js/assets/img/XV4.jpeg",
  "./js/assets/img/XV5.jpeg",
  "./js/assets/img/XV6.jpeg",
  "./js/assets/img/XV7.jpeg",
  "./js/assets/img/XV8.jpeg",
  "./js/assets/img/XV9.jpeg",
  "./js/assets/img/XV10.jpeg",
  "./js/assets/img/XV11.jpeg",
  "./js/assets/img/XV12.jpeg"
];

const FOTOS_CARRUSEL = [
  { titulo: "Sastre de Maison", src: "./js/assets/img/video/1Sastre.jpeg" },
  { titulo: "Oficio y Costura", src: "./js/assets/img/video/8.Costura.jpeg" },
  { titulo: "Taller de Sastre", src: "./js/assets/img/video/9Sastre.jpeg" },
  { titulo: "Alta Costura Gala", src: "./js/assets/img/video/10Gala2V.jpeg" },
  { titulo: "Detalle de Gala", src: "./js/assets/img/video/13Gala.jpeg" },
  { titulo: "Colección Gala", src: "./js/assets/img/video/CoGala1.jpeg" },
  { titulo: "Silueta Gala", src: "./js/assets/img/video/Gala1.1.jpeg" },
  { titulo: "Acabados de Gala", src: "./js/assets/img/video/Gala6.jpeg" },
  { titulo: "Salón Nupcial", src: "./js/assets/img/video/novia.jpeg" },
  { titulo: "Tejidos de Seda", src: "./js/assets/img/video/seda.jpeg" }
];

export class VistaInicio extends VistaBase {
  constructor(estado) {
    super({
      ruta: "inicio",
      titulo: "Ayeyin Couture",
      etiquetaEstado: "Inicio",
      descripcion:
        "Piezas de alta costura sobre medida para gala, novias y XV años, creadas con oficio artesanal y asesoría íntima."
    });
    this.estado = estado;
    this.indiceActual = 0;
    this.indiceFoto = 0;
  }

  render() {
    const raiz = document.createElement("div");
    raiz.className = "fondo-inicio inicio-portada";

    const carrusel = document.createElement("div");
    carrusel.className = "inicio-carrusel";

    const slides = IMAGENES_CARRUSEL.map((ruta, i) => {
      const img = document.createElement("img");
      img.src = ruta;
      img.alt = `Diseño Ayeyin Couture ${i + 1}`;
      img.className = i === 0 ? "inicio-slide activo" : "inicio-slide";
      img.addEventListener(
        "error",
        () => {
          img.src = "./js/assets/img/Gala1.jpeg";
        },
        { once: true }
      );
      carrusel.appendChild(img);
      return img;
    });

    const intervaloFondo = setInterval(() => {
      slides[this.indiceActual].classList.remove("activo");
      this.indiceActual = (this.indiceActual + 1) % slides.length;
      slides[this.indiceActual].classList.add("activo");
    }, 4500);

    this.registrarLimpieza(() => clearInterval(intervaloFondo));

    const panelBlanco = document.createElement("div");
    panelBlanco.className = "inicio-panel-blanco";
    panelBlanco.appendChild(super.render());

   
    const wrapCarruselFoto = document.createElement("div");
    wrapCarruselFoto.className = "inicio-video-carrusel";

    const wrapFoto = document.createElement("div");
    wrapFoto.className = "inicio-video-contenedor";

    const imgCarrusel = document.createElement("img");
    imgCarrusel.className = "inicio-video-maison inicio-foto-carrusel";

    const alErrorFoto = () => {
      const respaldo = "./js/assets/img/Gala1.jpeg";
      if (imgCarrusel.getAttribute("data-respaldo-aplicado") !== "1" && imgCarrusel.src !== respaldo) {
        imgCarrusel.setAttribute("data-respaldo-aplicado", "1");
        imgCarrusel.src = respaldo;
      }
    };
    imgCarrusel.addEventListener("error", alErrorFoto);
    this.registrarLimpieza(() => imgCarrusel.removeEventListener("error", alErrorFoto));

    const aplicarFoto = (nuevoIdx) => {
      this.indiceFoto = (nuevoIdx + FOTOS_CARRUSEL.length) % FOTOS_CARRUSEL.length;
      const actual = FOTOS_CARRUSEL[this.indiceFoto];
      imgCarrusel.removeAttribute("data-respaldo-aplicado");
      imgCarrusel.src = actual.src;
      imgCarrusel.alt = actual.titulo;
    };

    aplicarFoto(this.indiceFoto);

    const intervaloCentral = setInterval(() => {
      aplicarFoto(this.indiceFoto + 1);
    }, 3800);
    this.registrarLimpieza(() => clearInterval(intervaloCentral));

    wrapFoto.appendChild(imgCarrusel);
    wrapCarruselFoto.appendChild(wrapFoto);

    const barra = document.createElement("div");
    barra.className = "barra-acciones-vista";

    for (const div of ["Gala", "Novia", "XV"]) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-acento";
      btn.textContent = `Ver ${div}`;
      const alClick = () => this.estado.navegar("catalogo", { division: div });
      btn.addEventListener("click", alClick);
      this.registrarLimpieza(() => btn.removeEventListener("click", alClick));
      barra.appendChild(btn);
    }

    panelBlanco.append(wrapCarruselFoto, barra);
    raiz.append(carrusel, panelBlanco);
    return raiz;
  }
}