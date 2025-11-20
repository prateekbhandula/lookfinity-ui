import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'lookfinity-ui',
      filename: 'remoteEntry.js',
      exposes: {
        './LookButton': './src/ui/LookButton.tsx',
        './LookCheckbox': './src/ui/LookCheckbox.tsx',
        './LookForm': './src/ui/LookForm.tsx',
        './LookIcon': './src/ui/LookIcon.tsx',
        './LookInput': './src/ui/LookInput.tsx',
        './LookModalFooter': './src/ui/LookModalFooter.tsx',
        './LookSelect': './src/ui/LookSelect.tsx',
        './SvgIcons': './src/ui/SvgIcons.tsx',
        './ui': './src/ui/index.tsx',
        './ThemeProvider': './src/theme/ThemeProvider.tsx',
        './theme': './src/theme/index.ts',
      },
      shared: ['react', 'react-dom', 'antd'],
    }),
  ],
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
})
