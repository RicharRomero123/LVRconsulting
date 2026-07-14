/**
 * `next-env.d.ts` lo genera Next al ejecutar `next dev` o `next build`, y está en
 * .gitignore. En un clon limpio, `npm run typecheck` corre antes de que exista y falla
 * en `app/layout.tsx` con "Cannot find module './globals.css'". Esta declaración lo evita
 * sin depender de un archivo generado.
 */
declare module "*.css";
