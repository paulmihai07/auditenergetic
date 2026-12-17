// @ts-check
import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [pluginReact()],
  html: {
    template: './index.html',
    title: 'Certificat energetic Iași, Bacău, Vaslui | eAudit',
  },
});
