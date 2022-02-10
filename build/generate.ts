import path from 'path'
import { readFile, writeFile } from 'fs/promises'
import { emptyDir } from 'fs-extra'
import camelcase from 'camelcase'
import glob from 'fast-glob'
import { format } from 'prettier'
import chalk from 'chalk'
import { pathSrc, pathSvg } from './paths'
import type { BuiltInParserName } from 'prettier'
import { svgo } from './svgo'

const getSvgFiles = async () => {
  const rootPath = path.resolve(__dirname, '../svg')
  return glob('**.svg', { cwd: rootPath, absolute: true })
}

const getName = (file: string) => {
  const filename = path.basename(file).replace('.svg', '')
  const componentName = camelcase(filename, { pascalCase: true })
  return {
    filename,
    componentName,
  }
}

const formatCode = (code: string, parser: BuiltInParserName = 'typescript') =>
  format(code, {
    parser,
    semi: false,
    singleQuote: true,
  })

const transformToVueComponent = async (file: string) => {
  const content = await svgo(
    await readFile(file, 'utf-8'),
    file.includes('dynamicFill')
  )
  const { filename, componentName } = getName(file)
  const vue = formatCode(
    `
<template>
${content}
</template>
<script lang="ts">
  import { defineComponent } from 'vue'
  export default defineComponent({
    name: "${componentName}",
    props:['color']
  })
</script>`,
    'vue'
  )
  writeFile(path.resolve(pathSrc, `${filename}.vue`), vue, 'utf-8')
}
const generateSvgImgEntry = async (files: string[]) => {
  const code = formatCode(
    files
      .map((file) => {
        const { componentName } = getName(file)
        const pathname = file.split('/svg/')[1]
        return `export { default as ${componentName} } from './${pathname}'`
      })
      .join('\n')
  )
  console.log(path.resolve(pathSvg, './svgImg.ts'))
  await writeFile(path.resolve(pathSvg, './svgImg.ts'), code, 'utf-8')

}
const generateEntry = async (files: string[]) => {
  const code = formatCode(
    files
      .map((file) => {
        const { filename, componentName } = getName(file)
        return `export { default as ${componentName} } from './${filename}.vue'`
      })
      .join('\n')
  )
  await writeFile(path.resolve(pathSrc, 'index.ts'), code, 'utf-8')
}

;(async () => {
  console.info(chalk.blue('generating vue components'))
  await emptyDir(pathSrc)
  const files = await getSvgFiles()
  generateSvgImgEntry(files)
  console.info(chalk.blue('generating vue files'))
  await Promise.all(files.map((file) => transformToVueComponent(file)))
  console.info(chalk.blue('generating entry file'))
  await generateEntry(files)
})()
