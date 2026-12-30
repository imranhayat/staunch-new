import { resolve } from 'node:path';

import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

const root = resolve(import.meta.dirname, '../..');

/**
 * The app serves pictures from absolute paths (`/images/x.webp`). Inside an artifact there is no site root, so every such
 * path in the source becomes `__sa + 'images/x.webp'`, where `__sa` is the folder the artifact keeps its pictures in.
 */
const assetBase: Plugin = {
  name: 'staunch-asset-base',
  enforce: 'pre',
  transform(code, id) {
    if (id.includes('node_modules') || !/\.tsx?$/.test(id)) return null;
    const out = code
      // React 19 renders `<XContext value>` as a provider; React 18 reads it as a consumer. `.Provider` works on both.
      .replace(
        /(<\/?)(TreeContext|ListRowContext|LenisContext|DsStageContext)(?=[\s>])/g,
        '$1$2.Provider',
      )
      // A srcSet lists several paths (`/images/a.webp 640w, /images/b.webp 1024w`): prefix every one of them.
      .replace(
        /([\w-]+)=(['"])(\/(?:images|logos|icons|videos)\/[^'"\n]*,\s*\/(?:images|logos|icons|videos)\/[^'"\n]*)\2/g,
        (_match, attr: string, _quote: string, value: string) =>
          `${attr}={\`${value.replace(/(^|,\s*)\/(images|logos|icons|videos)\//g, '$1${__sa}$2/')}\`}`,
      )
      .replace(
        /([\w-]+)=(['"])\/(images|logos|icons|videos)\/([^'"\n]*)\2/g,
        (_match, attr: string, quote: string, dir: string, rest: string) =>
          `${attr}={__sa+${quote}${dir}/${rest}${quote}}`,
      )
      .replace(
        /(['"])\/(images|logos|icons|videos)\/([^'"\n]*)\1/g,
        (_match, quote: string, dir: string, rest: string) =>
          `(__sa+${quote}${dir}/${rest}${quote})`,
      )
      .replace(/`\/(images|logos|icons|videos)\//g, '`${__sa}$1/');
    return out === code ? null : { code: out, map: null };
  },
};

// A few CommonJS dependencies (recharts' use-sync-external-store shim) call require('react') on the external React.
const REQUIRE_SHIM =
  "var require=function(n){if(n==='react')return window.React;if(n==='react-dom')return window.ReactDOM;throw new Error('require '+n);};";

// The design canvas runs React 18; React Router 8 and some libraries call React 19's `use` and `useOptimistic`.
const REACT19_SHIMS =
  '(function(R){if(!R)return;' +
  'if(!R.useOptimistic)R.useOptimistic=function(v){return[v,function(){}];};' +
  "if(!R.use)R.use=function(x){if(x&&typeof x.then==='function'){" +
  "if(x.status==='fulfilled')return x.value;if(x.status==='rejected')throw x.reason;" +
  "if(!x.status){x.status='pending';x.then(function(v){x.status='fulfilled';x.value=v;},function(e){x.status='rejected';x.reason=e;});}" +
  'throw x;}return R.useContext(x);};})(window.React);';

// `__sa` is the folder the artifact keeps its pictures in. It is read lazily (toString), so a preview or artboard may set
// window.__STAUNCH_ASSETS__ after the bundle has loaded; otherwise it is derived from the bundle's own URL.
const SA_BANNER =
  REQUIRE_SHIM +
  REACT19_SHIMS +
  'var __sa=(function(){var s=document.currentScript;' +
  "var base=s&&s.src?s.src.replace(/components\\/bundle\\.js.*$/,'site-assets/'):'/';" +
  'return{toString:function(){return window.__STAUNCH_ASSETS__||base;}};})();';

export default defineConfig({
  root,
  plugins: [assetBase, tailwindcss()],
  resolve: {
    tsconfigPaths: true,
    alias: [
      {
        find: /^react\/jsx(-dev)?-runtime$/,
        replacement: resolve(import.meta.dirname, 'jsx-runtime-shim.js'),
      },
    ],
  },
  oxc: { jsx: { runtime: 'classic' } },
  define: { 'process.env.NODE_ENV': '"production"' },
  publicDir: false,
  build: {
    outDir: 'design/.build',
    emptyOutDir: true,
    minify: true,
    cssCodeSplit: false,
    lib: {
      entry: resolve(import.meta.dirname, 'bundle-entry.tsx'),
      formats: ['iife'],
      name: '__StaunchBundle',
      fileName: () => 'bundle.js',
      cssFileName: 'bundle',
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: { banner: SA_BANNER, globals: { react: 'React', 'react-dom': 'ReactDOM' } },
    },
  },
});
