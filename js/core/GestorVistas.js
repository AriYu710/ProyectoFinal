export class GestorVistas{

    constructor(contenedor, vistas, alCambiar=null){
        this.contenedor=contenedor;
        this.vistas=vistas;
        this.alCambiar=alCambiar;
        this.vistaActual=null;
    }
    mostrar(ruta,estado){
        const ClaseVista =this.vistas[ruta] || this.vistas.inicio;
        if(!this.contenedor || !ClaseVista) return;
        if(this.vistaActual && typeof this.vistaActual.limpiar === "function"){
            this.vistaActual.limpiar();
        }

        const vista =new ClaseVista(estado);
        this.vistaActual=vista;
        this.contenedor.replaceChildren(vista.render());

        if(typeof this.alCambiar === "function"){
            this.alCambiar(vista);
        }
    }
//nombre
}