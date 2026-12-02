// Test de référence, écrit à la main, pour vérifier que Playwright tourne.
// Pendant l'atelier, c'est l'agent generator qui écrit ce genre de test à partir du .feature.
import { test, expect } from '@playwright/test';

async function calculer(page, montant: string, livraison: 'Standard' | 'Express') {
  await page.goto('/');
  await page.getByLabel('Montant du panier (€)').fill(montant);
  await page.getByLabel('Livraison').selectOption({ label: livraison });
  await page.getByRole('button', { name: 'Calculer' }).click();
}

test('standard, 30 €, non Premium : 4,90 €', async ({ page }) => {
  await calculer(page, '30', 'Standard');
  await expect(page.getByRole('status')).toHaveText('Frais : 4,90 €');
});

test('express, 30 €, non Premium : 9,90 €', async ({ page }) => {
  await calculer(page, '30', 'Express');
  await expect(page.getByRole('status')).toHaveText('Frais : 9,90 €');
});
