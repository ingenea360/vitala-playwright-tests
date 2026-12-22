import { test, expect } from '@playwright/test';
import path from 'path';
import { pathToFileURL } from 'url';

const mockUrl = pathToFileURL(path.resolve(__dirname, '../mock/index.html')).href;

test('CP-04: Aceptar una congelación normal de exactamente 60 días', async ({ page }) => {
  await page.goto(mockUrl);

  await page.selectOption('#estadoMembresia', 'ACTIVA');
  await page.fill('#diasCongeladosAnio', '0');
  await page.fill('#diasSolicitados', '60');
  await page.fill('#fechaVencimientoActual', '2026-03-01');
  await page.click('#btnConfirmar');

  await expect(page.locator('#estadoRespuesta')).toHaveText('APROBADA');
  await expect(page.locator('#mensajeRespuesta')).toHaveText('Congelación programada');
  await expect(page.locator('#nuevaFecha')).toHaveText('2026-04-30');

  await page.pause();
});

test('CP-09: Rechazar congelación si el afiliado tiene pagos pendientes', async ({ page }) => {
  await page.goto(mockUrl);

  await page.selectOption('#estadoMembresia', 'ACTIVA');
  await page.check('#tienePagosPendientes');
  await page.fill('#diasSolicitados', '15');
  await page.click('#btnConfirmar');

  await expect(page.locator('#estadoRespuesta')).toHaveText('RECHAZADA');
  await expect(page.locator('#mensajeRespuesta')).toHaveText(
    'Solo pueden congelar afiliados activos y sin pagos pendientes'
  );

  await page.pause();
});