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

    if (
      ast.attributes &&
      ast.attributes.stroke &&
      ast.attributes.stroke !== 'none'
    ) {
      ast.attributes[':stroke'] = "color||'currentColor'"
      delete ast.attributes.stroke
    }
  },
}
export const svgo = async (
  file: string,
  idPrefix: string,
  dynamicFill: boolean
) => {
  let _plugins = [...plugins]
  //简化id 添加前缀做隔离
  //单个icon多次使用 defs中的id无法隔离？
  const cleanupIDsPlugins: Plugin = {
    name: 'cleanupIDs',
    params: {
      prefix: `${idPrefix}-`,
    },
  }
  if (dynamicFill) {
    _plugins.push(
      // 修改Fill
      dynamicFillPlugin,
      // 清掉 未使用的defs
      cleanupIDsPlugins,
      'removeUselessDefs'
    )
  } else {
    _plugins.push(cleanupIDsPlugins)
  }
  const svg = await optimize(file, { plugins: _plugins })
  return (svg as OptimizedSvg).data || ''
}
