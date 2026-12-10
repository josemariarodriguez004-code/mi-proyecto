// Modelo: cada entrada contiene el enunciado, las opciones, el índice correcto y su explicación.
const questions = [
  ["¿Qué guarda un commit?", ["La URL de producción", "Una versión de los cambios preparados", "Las credenciales del servidor"], 1, "El commit registra en Git los cambios que has preparado con git add."],
  ["¿Qué archivo abre el navegador al visitar la raíz del sitio?", ["index.html", "README.md", "style.css"], 0, "GitHub Pages sirve index.html como página de entrada."],
  ["Has hecho un commit local. ¿Qué paso lo lleva a GitHub?", ["Recargar el navegador", "Editar el título", "Ejecutar git push"], 2, "git push envía los commits locales al repositorio remoto."],
  ["Pages publica desde main. ¿Qué inicia una actualización?", ["Un cambio enviado a main", "Un cambio local sin guardar", "Cerrar el editor"], 0, "Al recibir el cambio en la rama configurada, Pages inicia un nuevo despliegue."],
  ["¿Cómo compruebas que la entrega es pública?", ["Abres el HTML local", "Abres la URL publicada en una ventana privada", "Compruebas el nombre del ZIP"], 1, "Una ventana sin sesión permite comprobar el acceso de la persona que evalúa."]
];
const byId = id => document.getElementById(id);
let index = 0;
let score = 0;
let answered = false;

// Vista: la misma sección muestra la pregunta actual y, al terminar, el resultado.
function render() {
  const finished = index === questions.length;
  byId("progress").textContent = finished ? "REPASO COMPLETADO" : 'PREGUNTA ' + (index + 1) + ' DE ' + questions.length;
  byId("question").textContent = finished ? 'Resultado: ' + score + ' de ' + questions.length : questions[index][0];
  byId("options").replaceChildren();
  byId("feedback").textContent = "";
  byId("next").hidden = !finished;
  byId("next").textContent = finished ? "Volver a practicar" : index === questions.length - 1 ? "Ver resultado" : "Continuar";
  if (finished) return;
  questions[index][1].forEach((label, choice) => {
    const button = document.createElement("button");
    button.textContent = label;
    button.onclick = () => answer(choice);
    byId("options").append(button);
  });
}

// Controlador: admite un intento por pregunta y coordina puntuación, avance y reinicio.
function answer(choice) {
  if (answered) return;
  answered = true;
  const correct = choice === questions[index][2];
  if (correct) score++;
  byId("feedback").textContent = (correct ? "Correcto. " : "Respuesta incorrecta. ") + questions[index][3];
  byId("options").querySelectorAll("button").forEach(button => button.disabled = true);
  byId("next").hidden = false;
  byId("next").focus();
}
byId("next").onclick = () => {
  if (index === questions.length) {
    index = 0;
    score = 0;
  } else index++;
  answered = false;
  render();
  byId("question").focus();
};
render();
