// @ts-check
import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

const gtm = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TRQNKZ9H');`;

export default defineConfig({
  plugins: [pluginReact()],
  html: {
    title: 'Certificat energetic Iași, Bacău, Vaslui | eAudit',
    tags: [{ tag: 'script', children: gtm, head: true, append: false }],
  },
});
