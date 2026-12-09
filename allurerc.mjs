import { defineConfig } from 'allure';

export default defineConfig({
  name: 'Playwright CI Demo',
  output: './allure-report',
  plugins: {
    awesome: { options: { singleFile: false, reportLanguage: 'en' } },
  },
});
