
# QA Automatizador · Semana 3 (Sitio estático)

Replica del sitio de semanas anteriores con el contenido exigido para **Semana 3**: ejecución del plan de pruebas de la Semana 2, evidencias, conclusiones y un nuevo plan de pruebas para proyectos de compañeros.

## Estructura
```
semana3-sitio/
# QA Automatizador · Semana 3 (sitio estático)

Este repositorio contiene un sitio estático con el plan de pruebas, la ejecución y las evidencias relacionadas con los proyectos de Martín (Gateway / Candidatos) y Yohel (API Usuarios / Comentarios).

Contenido principal
- `index.html` — portada del proyecto.
- `ejecucion-plan.html` — página para ver la tabla de ejecución (Martin por defecto).
- `yohel.html` — vista que carga los casos de Yohel (usa `data/casos-prueba-yohel.csv`).
- `plan-pruebas-colegas.html` — resumen de resultados y conclusiones.
- `casos-prueba.html` — plan de pruebas front-end.
- `bibliografia.html` — referencias y enlaces.
- `assets/` — CSS, JS y carpeta `evidencias/` con capturas.
- `data/` — CSVs con casos (`casos-prueba.csv`, `casos-prueba-yohel.csv`, etc.).

Estructura (resumida)

```
semana3-sitio/
├── index.html
├── ejecucion-plan.html
├── yohel.html
├── plan-pruebas-colegas.html
├── casos-prueba.html
├── bibliografia.html
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── evidencias/  # capturas y evidencias (PNG/JPG)
└── data/
	├── casos-prueba.csv
	└── casos-prueba-yohel.csv
```

Rápido — cómo ver el sitio localmente

1. Abre una terminal en la carpeta del proyecto (`/Users/constanza.rojas/Desktop/semana3-sitio`).
2. Inicia un servidor HTTP simple (macOS / zsh):

```bash
python3 -m http.server 8001
```

3. Abre en el navegador:

- http://localhost:8001/ — página principal (usa la ruta necesaria, por ejemplo `yohel.html`, `casos-prueba.html`, etc.)

Nota: si el puerto 8000 ya está en uso, usa otro puerto (por ejemplo 8001 como aquí).

CSV y flujo de trabajo de evidencias

- CSV principal: `data/casos-prueba.csv` — usado por la vista genérica de ejecución.
- CSV por responsable: `data/casos-prueba-yohel.csv` — contiene únicamente los casos ejecutados por Yohel (evita mezclar responsables).
- Formato de CSV esperado (cabecera):

```
ID,Modulo,Endpoint,Metodo,Precondicion,Entrada,Esperado,Actual,Estado,Evidencia
```

- Evidencias: guarda capturas en `assets/evidencias/` y referencia la ruta relativa en la columna `Evidencia` (por ejemplo `assets/evidencias/crearusuarioYOHEL.png`).
- Siempre crea un backup antes de editar CSVs importantes. Ejemplos existentes: `data/casos-prueba.bak.csv`, `data/casos-prueba-yohel.bak.csv`.

Cómo añadir un caso nuevo (flujo seguro)

1. Relee el CSV objetivo para respetar ediciones manuales.
2. Verifica que el `ID` no exista (evitar duplicados).
3. Comprueba que el archivo de evidencia exista en `assets/evidencias/`.
4. Añade la fila (append) al CSV siguiendo el formato.

Automatización y pruebas

- El sitio incluye `assets/js/main.js` que parsea CSVs y renderiza la tabla en el cliente. El parser soporta campos entrecomillados y rutas de archivos.
- Para pruebas API recomendamos usar Postman y, si quieres integrarlo en CI, Newman para ejecuciones CLI.
- Para pruebas E2E del front-end proponemos Selenium (ver sección en `casos-prueba.html`): usar Java 21 + Maven + JUnit + Selenium 4 + WebDriverManager y patrón Page Object Model (POM).

Verificación y debug rápido

- Si la tabla no se muestra, abre la consola del navegador (DevTools) para ver errores de CORS o paths.
- Asegúrate de que el CSV está bien formado (comillas balanceadas, comas en campos entrecomillados).

Buenas prácticas y recomendaciones

- Mantén los archivos de evidencia con nombres descriptivos y en minúsculas/consistente con los CSV (evita espacios y mayúsculas sensibles a sistemas de archivos).
- Usa CSV separados por responsable cuando trabajen múltiples personas para evitar conflictos.
- Añade un backup (`.bak.csv`) antes de aplicar cambios masivos a cualquier CSV.

Publicación en GitHub Pages

- Sube el contenido del directorio al repo (root) y activa Pages desde `Settings > Pages` apuntando a la rama `main` y carpeta `/ (root)`.

Acceso público vía GitHub Pages

- Una vez desplegado, el sitio estará disponible públicamente en una URL con el formato:

	`https://<usuario>.github.io/<repo>/`


- Ejemplo público (ya configurado):

	`https://constanza.rojas.github.io/semana3-sitio/`

- Páginas internas (enlace directo):

	- `https://constanza.rojas.github.io/semana3-sitio/yohel.html`
	- `https://constanza.rojas.github.io/semana3-sitio/casos-prueba.html`

- Nota: GitHub Pages sirve archivos estáticos — si dependes de servicios backend (APIs), estas rutas deben apuntar a endpoints públicos o usar mocks para que las páginas muestren datos.

Posibles siguientes pasos (puedo hacerlos por ti)

- Generar automáticamente un CSV `data/casos-prueba-frontend.csv` con los casos listados en `casos-prueba.html`.
- Añadir enlaces clicables a las evidencias en las tablas HTML para abrir las imágenes directamente.
- Exportar un PDF con resultados consolidados en `assets/evidencias/`.

Contacto / autor

Constanza Rojas — Proyecto de QA Automatizador · Semana 3

Licencia

MIT
