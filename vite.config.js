import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // На GitHub Pages сайт лежит не в корне, а по адресу /kr5-react-shop/.
  // Для npm run dev оставляем корень '/'.
  base: command === 'build' ? '/kr5-react-shop/' : '/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
}))
