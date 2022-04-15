import path from 'path'

export const pathRoot = path.resolve(__dirname, '..')
export const pathComp = path.resolve(pathRoot, 'src/components')
export const pathSvg = path.resolve(pathRoot, 'svg')
export const pathSvgDone = path.resolve(pathSvg, 'done')
export const pathSvgWait = path.resolve(pathSvg, 'wait')
export const pathOutput = path.resolve(pathRoot, 'dist')
