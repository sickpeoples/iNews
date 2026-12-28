import { test, expect } from "@playwright/test";
import { induk } from '../../../Pages/idx/Mobile/induk.js';
import { Artikel } from "../../../Pages/idx/Mobile/artikel.js";
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

test('Detail Artikel', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    
});