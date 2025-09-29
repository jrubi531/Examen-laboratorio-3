import { guardarTarea } from "../../Control/miLocalStorage.js";
import { mostrarTareas } from "../tareas/tareas.js";

export function crearFormulario(contenedorTareas) {
  const form = document.createElement("form");
  form.classList.add("formulario");

  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Escribe una tarea...";

  const boton = document.createElement("button");
  boton.textContent = "Agregar";

  form.appendChild(input);
  form.appendChild(boton);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (input.value.trim() === "") return;

    guardarTarea({ texto: input.value, completada: false });
    mostrarTareas(contenedorTareas);
    input.value = "";
  });

  return form;
}
