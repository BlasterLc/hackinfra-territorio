// Descomprime el directorio de establecimientos de Mineduc (RAR5) a data/cache/colegios.csv.
import { createExtractorFromData } from 'node-unrar-js'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const URL_RAR = 'https://datosabiertos.mineduc.cl/wp-content/uploads/2026/12/Directorio-EE-oficial-2026.rar'
const archivo = 'data/cache/colegios.rar'
if (!existsSync(archivo)) writeFileSync(archivo, Buffer.from(await (await fetch(URL_RAR)).arrayBuffer()))
const extractor = await createExtractorFromData({ data: new Uint8Array(readFileSync(archivo)).buffer })
const { files } = extractor.extract({ files: f => f.name.toLowerCase().endsWith('.csv') })
const [csv] = [...files]
writeFileSync('data/cache/colegios.csv', Buffer.from(csv.extraction))
console.log('extraído', csv.fileHeader.name)
