import { optimize, OptimizedSvg, Plugin } from 'svgo'

const plugins: Plugin[] = [
  {
    name: 'preset-default',
    params: {
      overrides: {
        removeViewBox: false,
      },
    },
  },
  'removeXMLNS',
  'convertStyleToAttrs',
  'removeDimensions',
  'sortAttrs',
  'convertShapeToPath',
  { name: 'removeAttrs', params: { attrs: ['class'] } },
]
const dynamicFillPlugin: Plugin = {
  name: 'dynamicFill',
  type: 'perItem', // 'perItem', 'perItemReverse' or 'full'
  fn: (ast) => {
    if (
      ast.attributes &&
      ast.attributes.fill &&
      ast.attributes.fill !== 'none'
    ) {
      ast.attributes[':fill'] = "color||'currentColor'"
      delete ast.attributes.fill
    }
  },
}
export const svgo = async (file: string, dynamicFill: boolean) => {
  let _plugins = plugins
  if (dynamicFill) {
    _plugins = [
      ...plugins,
      dynamicFillPlugin,
      // 清掉 未使用的defs
      'cleanupIDs',
      'removeUselessDefs',
    ]
  }
  const svg = await optimize(file, { plugins: _plugins })
  return (svg as OptimizedSvg).data || ''
}
