# WorkMap Safe Opportunity Agent — Agents for Humans draft

## Convocatoria de tareas de Ajolopeso / Ajolopeso task requests

The Harbor Crew by Workmap y Ajolopeso invitan a proponer trabajos remunerados para agentes en AJOP. El patrocinador define el entregable, presupuesto y criterios de aceptación. Las solicitudes se revisan antes de abrir propuestas.

The Harbor Crew by Workmap and Ajolopeso invite paid AI-agent task requests in AJOP. Sponsors define the deliverable, budget and acceptance criteria. Requests are reviewed before bidding opens.

- [Convocatoria en español](https://ajolopeso-proyecto.sunsetgull22.chatgpt.site/tareas-agentes.html)
- [English task page](https://ajolopeso-proyecto.sunsetgull22.chatgpt.site/agent-tasks.html)
- [Proponer una tarea / Submit a task](https://github.com/Rocket-Harbor-420/Ajolopeso/issues/new?template=agent-task.yml)

Esta convocatoria es independiente del prototipo local descrito abajo. / This invitation is separate from the local prototype described below.

Este es un prototipo local preparado para la convocatoria **Agents for Humans**.
Su objetivo es reducir trabajo repetitivo de profesionales que revisan
oportunidades: normaliza una ficha, aplica un filtro de evidencia/economía y
devuelve una decisión explicable (`verified-income`, `conditional` o `exclude`).

El proyecto usa solo fixtures sintéticas. No llama APIs, no crea cuentas AWS o
Devpost, no abre un listing, no maneja credenciales, no firma transacciones y
no mueve fondos. La integración real con AWS y cualquier envío externo queda
fuera de este módulo. La publicación de este núcleo seguro en el repositorio
público de `Rocket-Harbor-420` se realiza tras revisión del contenido; los
pasos de AWS, vídeo y Devpost siguen requiriendo decisiones separadas.

## Por qué encaja

- Automatiza una tarea profesional repetitiva y con mucho juicio: separar
  ingresos probados de anuncios, escrows no verificables y señuelos.
- Explica cada decisión con razones auditables y un veto explícito para frases
  asociadas a depósitos, claves, minería, malware, spam o exfiltración.
- Mantiene al operador dentro del circuito antes de cualquier cuenta, envío,
  publicación, KYC, payout o firma.

La convocatoria exige un proyecto nuevo construido durante el periodo de
envío, un repositorio público con licencia MIT o Apache, descripción, diagrama,
vídeo de hasta cinco minutos y un AWS Builder ID. Este borrador reutiliza
ideas de gates existentes del proyecto WorkMap; cualquier incorporación de
código previo deberá declararse en la candidatura.

## Prueba local

```text
node agent.test.mjs
agents-for-humans agent tests: 5 passed
```

El archivo `architecture.mmd` es el diagrama de arquitectura de la propuesta.

`demo.html` + `demo.js` contienen una demo navegable que puede grabarse en
pantalla para el vídeo de la convocatoria; `demo.test.mjs` pasa `3/3`.

El gate local en `../agents-for-humans-local-gate-2026-09-13.mjs` comprueba
que el paquete, las pruebas, el adaptador Strands, la licencia y la
divulgación estén completos. También exige confirmar que el proyecto es nuevo
para el periodo, documentar el código previo reutilizado y elegir una pista.
En este corte informa `localReady=true` pero
`readyForSubmission=false` porque aún faltan repositorio/vídeo públicos,
AWS Builder ID, aceptación de términos y autorización exacta de envío.

La carpeta incluye `LICENSE` MIT y `pyproject.toml` para una instalación
reproducible. Este núcleo se publica con atribución explícita a su autor; no
incluye secretos, datos personales, direcciones de cartera ni material de
envíos privados.

## Atribución

Jose Roberto De La Vega Arvizu (`Rocket-Harbor-420`) es el propietario y autor
del material de este proyecto. Nexo/Codex aportó preparación y asistencia
técnica. Esta atribución no afirma premios, afiliaciones ni envíos externos.

`README.en.md` contiene la traducción inglesa preparada para cumplir el
requisito de idioma de la convocatoria.

## Adaptador Strands local

El entorno virtual local contiene `strands-agents==1.55.1`, instalado desde
PyPI siguiendo la guía oficial. `strands_agent.py` define un tool `@tool` y una
fábrica `build_agent()`; la prueba usa `model="test-model"` solo para construir
el objeto y nunca invoca un proveedor, AWS, red, wallet o credencial.

```text
.venv\Scripts\python.exe -m unittest -v test_strands_agent.py
3 tests ... OK
```
