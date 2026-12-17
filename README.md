# Ayeyin Couture

Aplicación web de alta costura sobre medida para **Gala**, **Novia** y **XV años**, diseñada bajo una estética editorial de *lujo silencioso* (tonos marfil, lino, piedra y carbón suave, tipografía serena y espacios amplios).

## Estructura del proyecto

- `index.html`: Punto de entrada de la aplicación y contenedor principal.
- `css/`: Hojas de estilo globales y de componentes (`componentes.css`).
- `data/Semillas.json`: Datos iniciales de colecciones, prendas, editorial, citas, cotizaciones y encargos.
- `js/vistas/`:
  - `VistaInicio.js`: Portada con carrusel fotográfico de fondo, carrusel fotográfico central de transición automática y accesos rápidos a **Gala**, **Novia** y **XV**.
  - `VistaCatalogo.js`: Exploración de colecciones y prendas por división con asignación de imágenes sin repeticiones innecesarias.
  - `VistaAtelier.js`: Detalle de piezas, asesoría de medidas y cotización.
  - `VistaEditorial.js`: Lectura editorial con portada destacada, números de edición y notas desplegables.
  - `VistaCitas.js`: Agenda del salón privado con estados de cita y persistencia local.
  - `VistaCM.js` (*Mi espacio*): Salón personal de clienta con selector de perfil y resumen reactivo.
  - `VistaInnovacion.js` (*Asesor de estilo*): Guía de selección de siluetas, materiales y tonos.
  - `VistaBackstage.js` (*Entre Bastidores · Gestión de Casa*): Alta rápida de prenda y respaldos/restablecimiento (`Exportar JSON`, `Importar JSON` validado y `Restablecer semillas` desde `Semillas.json`).
- `js/utilidades/validarRespaldo.js`: Validación estructural de archivos JSON importados.
- `js/assets/`: Imágenes (`img/`, `img/video/`) y recursos multimedia de la casa.

## Ejecución local

1. Abre el proyecto en Visual Studio Code.
2. Inicia un servidor local (por ejemplo, con **Live Server** en `127.0.0.1:5500/index.html`).
3. Navega entre las secciones desde la barra superior y verifica que no existan errores en la consola del navegador (`F12`).