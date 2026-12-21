import { test } from 'node:test'
import assert from 'node:assert/strict'
import { OUTSIDE, fit } from '../src/data.js'

const job = id => OUTSIDE.find(j => j.id === id)

test('only a match on every signal scores 100', () => {
  assert.equal(fit(job('out-1')).score, 100)
  assert.ok(OUTSIDE.filter(j => fit(j).score === 100).length === 1)
})
test('a role asking for more seniority loses points', () => {
  const r = fit(job('out-5')).reasons.find(x => x.why.includes('seniority'))
  assert.ok(r.pts < 0)
})
test('pay under the target scores part of the pay weight and says by how much', () => {
  const r = fit({ title: 'Producer', summary: '', pay: '$95K to $120K', location: 'Remote' }).reasons.find(x => x.why.startsWith('pay'))
  assert.equal(r.why, 'pay about 17% under the target')
  assert.ok(r.pts > 0 && r.pts < 20)
})
test('every point in the score is explained', () => {
  for (const j of OUTSIDE) {
    const f = fit(j)
    assert.equal(Math.max(0, f.reasons.reduce((a, r) => a + r.pts, 0)), f.score)
  }
})
