import { defineConfig } from 'wxt';

export default defineConfig({
  srcDir: 'src',
  modules: ['@wxt-dev/module-react'],
  manifest: ({ mode }) => ({
    name: 'Orbit — Private Writing',
    description: 'A quiet place to write what is on your mind. Send a thought to let it go.',
    ...(mode === 'production' && {
      content_security_policy: {
        extension_pages: "script-src 'self'; object-src 'none'; connect-src 'none'; form-action 'none'",
      },
    }),
  }),
});
