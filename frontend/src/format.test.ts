import assert from 'node:assert/strict'
import { test } from 'node:test'

import { AFFECTATIONS, CATEGORIES, type Ligne } from './api'
import { affectationApi, categorieApi, depuisGrille, ligneVide, versGrille } from './format'

test('the allocation shown in the grid is read back as its code', () => {
  for (const [code, label] of Object.entries(AFFECTATIONS)) {
    assert.equal(affectationApi(label), code)
    assert.equal(affectationApi(label.toUpperCase()), code)
    assert.equal(affectationApi(code), code)
  }
})

test('a new line is recoverable', () => {
  assert.equal(depuisGrille(ligneVide()).allocation, 'recoverable')
})

test('a stored line goes through the grid unchanged', () => {
  const line: Ligne = {
    category: 'consumption', label: 'consommation estimée', start: '2026-06-25', end: '2026-10-07', kwh: null,
    amount_excl_tax: null, vat_rate: null, amount_incl_tax: '394.42', allocation: 'owner', note: null,
  }
  assert.deepEqual(depuisGrille(versGrille(line)), line)
})

test('the category shown in the grid is read back as its code', () => {
  for (const [code, label] of Object.entries(CATEGORIES)) {
    assert.equal(categorieApi(label), code)
    assert.equal(categorieApi(code), code)
  }
  assert.equal(categorieApi('Penalite'), 'penalty')
})
