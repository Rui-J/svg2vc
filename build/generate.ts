import path from 'path'
import { readFile, writeFile, copyFile } from 'fs/promises'
import { emptyDir } from 'fs-extra'
import camelcase from 'camelcase'
import glob from 'fast-glob'
import { format } from 'prettier'
import chalk from 'chalk'
import { pathComp, pathSvgDone, pathSvgWait } from './paths'
import type { BuiltInParserName } from 'prettier'
import { svgo } from './svgo'

const getWaitSvgFiles = async () => {
  return glob('**.svg', { cwd: pathSvgWait, absolute: true })
}

const getName = (file: string) => {
  const filename = path.basename(file).split('.')[0]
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
  const { filename, componentName } = getName(file)
  const content = await svgo(
    await readFile(file, 'utf-8'),
    filename,
    file.includes('dynamicFill')
  )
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
  writeFile(path.resolve(pathComp, `${filename}.vue`), vue, 'utf-8')
}

const generateCompEntry = async () => {
  const files = await glob('**.vue', { cwd: pathComp, absolute: true })
  const code = formatCode(
    files
      .map((file) => {
        const { filename, componentName } = getName(file)
        return `export { default as ${componentName} } from './${filename}.vue'`
      })
      .join('\n')
  )
  await writeFile(path.resolve(pathComp, 'index.ts'), code, 'utf-8')
}

const cutSvg = async (files: string[]) => {
  await Promise.all(
    files.map((file) => {
      const name = path.basename(file)
      return copyFile(file, path.resolve(pathSvgDone, name))
    })
  )
  return Promise.all([
    emptyDir(path.resolve(pathSvgWait, 'dynamicFill')),
    emptyDir(path.resolve(pathSvgWait, 'other')),
  ])
}
const generateSvgEntry = async () => {
  const files = await glob('**.svg', { cwd: pathSvgDone, absolute: true })
  const code = formatCode(
    files
      .map((file) => {
        const { filename, componentName } = getName(file)
        return `export { default as ${componentName} } from './${filename}.svg'`
      })
      .join('\n')
  )
  await writeFile(path.resolve(pathSvgDone, 'index.ts'), code, 'utf-8')
}
;(async () => {
  console.info(chalk.blue('generating vue components'))
  const files = await getWaitSvgFiles()
  console.info(chalk.blue('generating vue files'))
  await Promise.all(files.map((file) => transformToVueComponent(file)))
  console.info(chalk.blue('generating vue entry file'))
  generateCompEntry()
  console.info(chalk.blue('cut svg files'))
  await cutSvg(files)
  console.info(chalk.blue('generating svg entry file'))
  generateSvgEntry()
})()
// 1.读取待转换svg文件夹
// 2.转换成.vue
// 3.将转换完成的文件剪切到转换完成文件夹
// 4.转换结束后根据结果文件夹中文件生成index文件
