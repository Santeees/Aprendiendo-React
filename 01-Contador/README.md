# Contador (React + TypeScript + Vite)

Aplicación mínima de contador: permite sumar, restar y reiniciar el valor a `0` mediante tres botones en la interfaz.

**Características**
- Incrementa el contador en 1.
- Decrementa el contador en 1.
- Reinicia el contador a `0`.
- Construido con `React`, `TypeScript` y `Vite`.

**Requisitos**
- Node.js 18 o superior.
- npm (o pnpm/yarn si lo prefieres).

**Instalación**
Ejecuta la instalación de dependencias:
```bash
npm install
```

**Desarrollo**
Levanta el servidor de desarrollo:
```bash
npm run dev
```
- Abre la URL que indique la consola.

**Uso**
- Verás el valor actual del contador en pantalla.
- Usa los botones:
  - “Sumar” para aumentar en 1.
  - “Restar” para disminuir en 1.
  - “Reiniciar” para volver a `0`.

**Estructura del proyecto**
- `index.html`: plantilla base.
- `src/main.tsx`: punto de entrada de React.
- `src/App.tsx`: componente principal del contador y UI.
- `src/App.css` / `src/index.css`: estilos.
- `vite.config.ts`: configuración de Vite.
- `eslint.config.js`: configuración de ESLint.
- `tsconfig*.json`: configuración de TypeScript.

**Notas**
- Este proyecto está pensado como ejercicio/ejemplo sencillo.