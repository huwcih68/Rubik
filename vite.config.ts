import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
export default defineConfig({plugins:[react()],optimizeDeps:{include:['cubejs']},server:{watch:{ignored:['**/.taste-skill/**','**/test-results/**','**/tests/screenshots/**']}},test:{include:['src/tests/**/*.test.ts'],testTimeout:120000},worker:{format:'es'}});
