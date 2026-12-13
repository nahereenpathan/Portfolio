import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // The content JSON lives in ../content so the FastAPI backend and this app share one copy.
  server: { fs: { allow: ['..'] } },
});
