<<<<<<< HEAD
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
export default defineConfig({
  plugins: [
    tsConfigPaths(),
    tanstackStart({ server: { entry: "server" } }),
=======
import { defineConfig } from 'vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import netlify from '@netlify/vite-plugin-tanstack-start';
import viteReact from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import tsConfigPaths from 'vite-tsconfig-paths';
export default defineConfig({
  plugins: [
    tsConfigPaths(),
    tanstackStart({ server: { entry: 'server' } }),
    netlify(),
>>>>>>> 755618bcb15df41d53ef5d8a71f3499d34a60bb8
    viteReact(),
    tailwindcss(),
  ],
});
