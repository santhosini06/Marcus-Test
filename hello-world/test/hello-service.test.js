import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import cds from '@sap/cds'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const { GET } = cds.test('.').in(path.join(__dirname, '..'))

describe('HelloService', () => {
  it('greet() returns a greeting string', async () => {
    const res = await GET('/hello/greet()')
    assert.equal(res.status, 200)
    assert.ok(typeof res.data.value === 'string', 'result should be a string')
    assert.ok(res.data.value.length > 0, 'greeting should not be empty')
  })
})
