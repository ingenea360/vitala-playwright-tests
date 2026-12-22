# Automatización - Reto Técnico Vitala (Playwright)

Dos escenarios automatizados con **Playwright y TypeScript** sobre una página HTML simulada que aplica las reglas de negocio de congelación de membresías.

> Nota: En el proyecto real de Vitala mantendría Karate y Selenium porque el equipo ya las usa; para esta entrega práctica elegí Playwright porque es la herramienta que más domino en el día a día y permite correr las pruebas de forma rápida y estable.

## Escenarios incluidos
- **CP-04:** Congelación normal en el límite exacto de 60 días (valida aprobación y nueva fecha de vencimiento).
- **CP-09:** Membresía inactiva o con pagos pendientes, el afiliado vencido o en mora intenta congelar desde la web y también directo contra el servicio, debe rechazarse en ambos lados.

## Requisitos
- Node.js 18 o superior

## Cómo ejecutar
1. Abrir una terminal en la carpeta del proyecto e instalar dependencias:
   ```bash
   npm install
   npx playwright install chromium

   Para los reportes

   npx playwright test --reporter=html
   npx playwright show-report

   para ver el formulario 
   npx playwright test --headed

   npx playwright show-report.

   ejecutar por test  npx playwright test -g "CP-04" --headed
   ejecutar por test  npx playwright test -g "CP-09" --headed

