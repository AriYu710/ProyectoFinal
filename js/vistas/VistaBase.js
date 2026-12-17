export class VistaBase {
      
    constructor({ ruta="inicio", titulo="",etiquetaEstado="", descripcion="",img ="", modoAdmin = false}={}){

        this.ruta=ruta;
        this.titulo=titulo;
        this.etiquetaEstado=etiquetaEstado || titulo ;
        this.descripcion=descripcion;
        this.modoAdmin=modoAdmin;
        this.limpiezas=[];
    }
    registrarLimpieza(fn){
        this.limpiezas.push(fn);
    }
    limpiar(){
        while(this.limpiezas.length>0){
            const fn=this.limpiezas.pop();
            if(typeof fn === "function") fn();
        }
    }
    render(){
        const seccion=document.createElement("section");
        seccion.className= "encabezado-vista";

        const h2 = document.createElement("h2");
        h2.textContent=this.titulo;

        const p = document.createElement("p");
        p.textContent = this.descripcion;

        seccion.append(h2,p);

        return seccion;
        
    }
}