# Cuaderno de despliegue
Aplicación educativa del módulo 6. Responde cinco preguntas, consulta la explicación tras cada intento y revisa tu puntuación. Puedes repetir el recorrido. La puntuación se conserva durante el intento y se reinicia al recargar.

## Enlaces de entrega
Repositorio: https://github.com/josemariarodriguez004-code/mi-proyecto
Aplicación en GitHub Pages: https://josemariarodriguez004-code.github.io/mi-proyecto/

## Organización
- index.html contiene la estructura accesible.
- style.css adapta la interfaz a móvil y escritorio.
- app.js contiene las preguntas, la puntuación y los controladores de interacción.
- Los tres PDF contienen la presentación, el diagrama comparativo y la ficha con los enlaces.

## Ejecución local
Abre index.html en el navegador o ejecuta desde esta carpeta:
```bash
python -m http.server 8000
```
Visita http://localhost:8000. En Windows también puedes usar py -m http.server 8000.

## Primer despliegue en GitHub Pages
1. Crea un repositorio público vacío llamado mi-proyecto en la cuenta indicada.
2. Descomprime la entrega. Desde la carpeta que contiene index.html ejecuta:
```bash
git init -b main
git add .
git commit -m "Publica el cuaderno de despliegue"
git remote add origin https://github.com/josemariarodriguez004-code/mi-proyecto.git
git push -u origin main
```
3. En Settings → Pages selecciona Deploy from a branch, main y /(root). Guarda.
4. Espera al despliegue en Actions. Abre Visit site desde Pages en una ventana privada y completa el repaso.
5. Comprueba los enlaces antes de enviar la entrega al aula.

## Volver a desplegar
Edita una pregunta, guarda el archivo, ejecuta git add app.js, git commit -m "Actualiza el repaso" y git push. Revisa la ejecución en Actions y comprueba la pregunta en la URL pública. Para recuperar una versión anterior, revierte el commit correspondiente y envía el nuevo commit a main.
