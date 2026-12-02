const fs = require('node:fs')
const path = require('node:path')
const { DatabaseSync } = require('node:sqlite')

const arquivoConfigurado = process.env.DB_FILE || 'data/cineshop.sqlite'
const caminhoBanco = path.isAbsolute(arquivoConfigurado)
  ? arquivoConfigurado
  : path.resolve(__dirname, arquivoConfigurado)

if (!fs.existsSync(caminhoBanco)) {
  throw new Error(`Banco SQLite não encontrado: ${caminhoBanco}`)
}

const stat = fs.statSync(caminhoBanco)
if (!stat.isFile() || stat.size === 0) {
  throw new Error(`Arquivo SQLite inválido ou vazio: ${caminhoBanco}`)
}

const banco = new DatabaseSync(caminhoBanco)
banco.exec('PRAGMA foreign_keys = ON')
banco.exec('PRAGMA busy_timeout = 5000')

// Adaptador compatível com a interface mysql2 usada pelas rotas atuais.
// Mantém as rotas existentes sem exigir uma reescrita de todas elas.
function criarConexao(instanciaBanco = banco, fecharAoLiberar = false) {
  let transacaoAberta = false

  return {
    async query(sql, parametros = []) {
      const comando = String(sql).trim()
      const statement = instanciaBanco.prepare(comando)
      const leitura = /^(SELECT|PRAGMA|EXPLAIN|WITH)\b/i.test(comando)

      if (leitura) {
        return [statement.all(...parametros)]
      }

      const resultado = statement.run(...parametros)
      return [{
        insertId: Number(resultado.lastInsertRowid || 0),
        affectedRows: Number(resultado.changes || 0),
        changes: Number(resultado.changes || 0)
      }]
    },

    async beginTransaction() {
      if (!transacaoAberta) {
        instanciaBanco.exec('BEGIN')
        transacaoAberta = true
      }
    },

    async commit() {
      if (transacaoAberta) {
        instanciaBanco.exec('COMMIT')
        transacaoAberta = false
      }
    },

    async rollback() {
      if (transacaoAberta) {
        instanciaBanco.exec('ROLLBACK')
        transacaoAberta = false
      }
    },

    release() {
      if (fecharAoLiberar) instanciaBanco.close()
    }
  }
}

const conexao = criarConexao()
conexao.getConnection = async () => {
  const instancia = new DatabaseSync(caminhoBanco)
  instancia.exec('PRAGMA foreign_keys = ON')
  instancia.exec('PRAGMA busy_timeout = 5000')
  return criarConexao(instancia, true)
}

module.exports = conexao
