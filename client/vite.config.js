import { defineConfig } from "vite"

import react from "@vitejs/plugin-react"

import tailwindcss from "@tailwindcss/vite"

// https://vite.dev/config/

export default defineConfig({

  plugins: [

    react(),

    tailwindcss()
  ],

  server: {

    host: true,

    port: 5173,

    open: true
  },

  preview: {

    port: 4173
  },

  build: {

    outDir: "dist",

    sourcemap: false,

    minify: "esbuild",

    cssCodeSplit: true,

    chunkSizeWarningLimit: 1000,

    rollupOptions: {

      output: {

        manualChunks(id) {
          if (id.includes("node_modules/react-router-dom")) return "router"
          if (id.includes("node_modules/lucide-react")) return "icons"
          if (id.includes("node_modules/react") || id.includes("node_modules/react-dom")) return "react"
        }
      }
    }
  },

  optimizeDeps: {

    include: [

      "react",

      "react-dom",

      "react-router-dom",

      "lucide-react"
    ]
  }
})  
