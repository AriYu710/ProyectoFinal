# Matriz de Evidencias — Ayeyin Couture

| ID | Módulo / Vista | Requisito o Funcionalidad | Comportamiento Esperado | Estado |
| :--- | :--- | :--- | :--- | :--- |
| E01 | **Inicio** (`VistaInicio.js`) | Carrusel fotográfico de fondo | Rota automáticamente las imágenes de la casa y limpia el intervalo al salir de la vista. | Verificado |
| E02 | **Inicio** (`VistaInicio.js`) | Carrusel central de transición automática | Muestra fotografías de la maison en transición automática sin botones manuales ni errores en consola. | Verificado |
| E03 | **Inicio** (`VistaInicio.js`) | Accesos rápidos por división | Los botones `Ver Gala`, `Ver Novia` y `Ver XV` navegan al catálogo filtrado por división. | Verificado |
| E04 | **Catálogo & Atelier** | Presentación y detalle de prendas | Muestra piezas por división con estética *quiet luxury*, imágenes consistentes y flujo hacia cotización/citas. | Verificado |
| E05 | **Editorial** (`VistaEditorial.js`) | Lectura editorial | Presenta pieza destacada, números de edición y notas desplegables sin saturación visual. | Verificado |
| E06 | **Citas** (`VistaCitas.js`) | Agenda de salón privado | Organiza citas con estados visibles y persistencia en almacenamiento local. | Verificado |
| E07 | **Mi espacio** (`VistaCM.js`) | Salón personal por clienta | Permite cambiar perfil activo y reflejar cotizaciones, citas o encargos asociados. | Verificado |
| E08 | **Asesor de estilo** (`VistaInnovacion.js`) | Guía de estilo y recomendación | Filtra opciones de forma compacta y asigna imágenes evitando repeticiones consecutivas. | Verificado |
| E09 | **Backstage** (`VistaBackstage.js`) | Alta rápida de prenda | Valida el nombre, genera ID (`HC-xxx`), registra la prenda y notifica el alta sin bloque de métricas. | Verificado |
| E10 | **Backstage** (`VistaBackstage.js`) | Exportar, importar y restablecer | Descarga respaldo JSON, valida e importa respaldos con confirmación y restablece desde `Semillas.json`. | Verificado |