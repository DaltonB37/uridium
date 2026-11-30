import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Regras de segurança da página (só no site publicado; o modo de teste local precisa de scripts próprios).
// Dizem ao navegador de onde o site pode carregar coisas. Se alguém conseguir injetar um script de fora,
// o navegador recusa. Ao usar um serviço novo (ex.: um vídeo do YouTube embutido), libere o endereço aqui.
const SEGURANCA = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "media-src 'self'",
  "connect-src 'self'",
  "frame-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://wa.me",
  'upgrade-insecure-requests',
].join('; ')

const regrasDeSeguranca = {
  name: 'regras-de-seguranca',
  apply: 'build',
  // logo depois do <meta charset>, que precisa continuar sendo a primeira linha
  transformIndexHtml: (html) => html.replace(
    '<meta charset="UTF-8" />',
    `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${SEGURANCA}" />\n    <meta name="referrer" content="strict-origin-when-cross-origin" />`,
  ),
}

// base './' = caminhos relativos: o site funciona no GitHub Pages,
// em qualquer hospedagem e no seu domínio futuro sem mudar nada.
export default defineConfig({
  base: './',
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  plugins: [react(), tailwindcss(), regrasDeSeguranca],
  // duas páginas: o site atual (index.html) e a prévia da versão 2.0 (v2.html)
  build: { rollupOptions: { input: { main: "index.html", v4: "v4.html", finalA: "final-a.html", finalB: "final-b.html" } } },
})
