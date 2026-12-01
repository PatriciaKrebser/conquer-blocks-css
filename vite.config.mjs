import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  base: "./",

  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, "index.html"),
        login: resolve(__dirname, "login.html"),
        quienesSomos: resolve(__dirname, "quienes_somos.html"),
        cursos: resolve(__dirname, "cursos.html"),
        blog: resolve(__dirname, "blog.html"),
        registro: resolve(__dirname, "registro.html"),
        contacto: resolve(__dirname, "contacto.html"),
        avisoLegal: resolve(__dirname, "avisoLegal.html"),
      },
    },
  },
});
