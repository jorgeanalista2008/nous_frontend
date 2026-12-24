const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const Module = require('node:module')
const ts = require('typescript')
const file = require('node:path').resolve(__dirname, '../src/lib/navigation.ts')
const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
const loaded = new Module(file, module)
loaded.filename = file
loaded.paths = module.paths
loaded._compile(code, file)
const { visibleMenus, implementedRoute } = loaded.exports
const item = (id, overrides = {}) => ({ id, label: id, parent_id: null, icon: null, route: null, sort_order: 0, visible: true, children: [], ...overrides })

test('solo muestra menús visibles y conserva el orden y la jerarquía', () => {
  const menus = [item('segundo', { sort_order: 2 }), item('oculto', { visible: false }), item('primero', { sort_order: 1, children: [item('hijo oculto', { visible: false }), item('hijo visible')] })]
  const result = visibleMenus(menus)
  assert.deepEqual(result.map(menu => menu.id), ['primero', 'segundo'])
  assert.deepEqual(result[0].children.map(menu => menu.id), ['hijo visible'])
  assert.equal(menus[2].children.length, 2)
})

test('admite menús ausentes y evita enlaces a páginas desconocidas o externas', () => {
  assert.deepEqual(visibleMenus(undefined), [])
  assert.equal(implementedRoute('/'), '/')
  for (const route of [null, '/clientes', '//otro-sitio', 'https://otro-sitio']) assert.equal(implementedRoute(route), null)
})
