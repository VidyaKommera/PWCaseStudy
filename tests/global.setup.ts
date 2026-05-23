import {test as setup,expect} from '@playwright/test';
import { STORAGE_STATE } from '../playwright.config';

setup('Login', async({page})=> {
await page.goto('https://automationexercise.com/');
await page.getByRole('link', { name: 'Signup / Login' }).click();
await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill('vidyakommeraexternal@gmail.com');
await page.getByRole('textbox', { name: 'Password' }).fill('Reddy999#');
await page.getByRole('button', { name: 'Login' }).click();
await page.context().storageState({path: STORAGE_STATE})
})

