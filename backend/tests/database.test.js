const test = require('node:test')
const assert = require('node:assert/strict')
const path = require('node:path')
const { DatabaseSync } = require('node:sqlite')

test('banco SQLite mantém os registros e os IDs do catálogo enviado', () => {
  const caminho = path.join(__dirname, '..', 'data', 'cineshop.sqlite')
  const db = new DatabaseSync(caminho, { readOnly: true })
  try {
    assert.equal(db.prepare('SELECT COUNT(*) AS total FROM conteudo').get().total, 41)
    assert.equal(db.prepare('SELECT COUNT(*) AS total FROM produto').get().total, 12)
    assert.equal(db.prepare('SELECT id FROM conteudo WHERE id = 41').get().id, 41)
    assert.equal(db.prepare('SELECT id FROM produto WHERE id = 12').get().id, 12)
    assert.equal(db.prepare('SELECT COUNT(*) AS total FROM conteudo_categoria').get().total, 114)
    assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(), [])
  } finally {
    db.close()
  }
})