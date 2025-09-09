import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    const isDev = mode === 'development';
    
    // Get Replit domain from environment
    const replitDomain = process.env.REPLIT_DEV_DOMAIN || process.env.REPLIT_DOMAINS;
    
    return {
      server: {
        host: '0.0.0.0',
        port: 5000,
        strictPort: true,
        allowedHosts: isDev ? ['localhost', replitDomain].filter(Boolean) as string[] : true,
        headers: {
          'Cross-Origin-Embedder-Policy': 'unsafe-none',
          'Cross-Origin-Opener-Policy': 'unsafe-none',
        },
        hmr: {
          clientPort: isDev ? 443 : 5000,
          host: isDev ? replitDomain : 'localhost'
        },
        watch: {
          usePolling: true,
          interval: 1000
        }
      },
      preview: {
        host: '0.0.0.0',
        port: 5000,
        strictPort: true,
        headers: {
          'Cross-Origin-Embedder-Policy': 'unsafe-none',
          'Cross-Origin-Opener-Policy': 'unsafe-none',
        }
      },
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': fileURLToPath(new URL('.', import.meta.url)),
          '@assets': fileURLToPath(new URL('./assets', import.meta.url)),
        }
      },
      assetsInclude: ['**/*.jpg', '**/*.jpeg', '**/*.png', '**/*.gif', '**/*.svg'],
    };
});
