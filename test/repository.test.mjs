import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'

const root = new URL('../', import.meta.url)
const load = path => readFileSync(new URL(path, root), 'utf8')
const markdownIn = (directory, prefix = '') => readdirSync(new URL(directory, root), { withFileTypes: true })
  .filter(entry => entry.isFile() && entry.name.endsWith('.md'))
  .map(entry => prefix + entry.name)
const documents = [...markdownIn('./'), ...markdownIn('./docs/', 'docs/')]
const markdown = path => load(path).replace(/^\s*```[^\n]*\n[\s\S]*?^```\s*$/gm, '')
const githubAnchor = heading => heading.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-')
const visibleLinks = source => [
  ...Array.from(source.matchAll(/\]\(([^\s)]+)\)/g), m => m[1]),
  ...Array.from(source.matchAll(/\b(?:href|src)="([^"]+)"/g), m => m[1])
]

test('documentation points to existing local files and heading anchors', () => {
  for (const path of documents) {
    const source = markdown(path)
    for (const link of visibleLinks(source)) {
      if (/^(?:https?:|mailto:)/i.test(link)) continue
      const target = new URL(link, new URL(path, root))
      assert.ok(existsSync(target), `${path}: missing ${link}`)
      if (target.hash && target.pathname.endsWith('.md')) {
        const headings = Array.from(readFileSync(target, 'utf8').matchAll(/^#{1,6} (.+)$/gm), m => githubAnchor(m[1]))
        assert.ok(headings.includes(decodeURIComponent(target.hash.slice(1))), `${path}: missing heading ${link}`)
      }
    }
  }
})

test('documented public imports resolve to the expected exports', async () => {
  const field = await import('floramesh-js')
  const grass = await import('floramesh-js/grass')
  const crop = await import('floramesh-js/crops')
  const geometry = await import('floramesh-js/geometry')
  assert.equal(field.createGrass, grass.createGrass)
  assert.equal(field.createCrop, crop.createCrop)
  assert.equal(field.getPlantData, geometry.getPlantData)
  const plant = geometry.getPlantData('dandelion', { seed: 144, lod: 'near', maturity: 0.96 })
  assert.ok(plant.index.length > 0)
  assert.equal(plant.index.length % 3, 0)
})
