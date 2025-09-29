import { crearFormulario } from "./Componentes/formulario/formulario.js";
import { mostrarTareas } from "./Componentes/tareas/tareas.js";

const app = document.querySelector("#app");


const contenedorTareas = document.createElement("div");


app.appendChild(crearFormulario(contenedorTareas));
app.appendChild(contenedorTareas);


mostrarTareas(contenedorTareas);
