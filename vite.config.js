import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import postcss from 'postcss'

function flattenCssLayers() {
  return {
    name: 'flatten-css-layers-for-legacy-browsers',
    apply: 'build',
    generateBundle(_options, bundle) {
      for (const asset of Object.values(bundle)) {
        if (asset.type !== 'asset' || !asset.fileName.endsWith('.css')) continue
        if (typeof asset.source !== 'string') continue

        const root = postcss.parse(asset.source)
        root.walkDecls((declaration) => {
          const legacyGridProperty = {
            gap: 'grid-gap',
            'column-gap': 'grid-column-gap',
            'row-gap': 'grid-row-gap',
          }[declaration.prop]

          if (legacyGridProperty) {
            declaration.parent.insertBefore(
              declaration,
              declaration.clone({ prop: legacyGridProperty }),
            )
          }

          if (declaration.prop === 'gap') {
            declaration.parent.insertAfter(
              declaration,
              declaration.clone({ prop: '--legacy-flex-gap' }),
            )
          }
        })
        root.walkAtRules('layer', (layer) => {
          if (!layer.nodes) {
            layer.remove()
            return
          }

          layer.replaceWith(...layer.nodes)
        })
        asset.source = root.toString()
      }
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    flattenCssLayers(),
  ],
  // Keep the generated JavaScript compatible with older Android Chrome/WebView
  // versions while retaining support for the current React/Vite toolchain.
  build: {
    target: 'chrome64',
    cssTarget: 'chrome64',
  },
})
