import {test} from 'node:test'
import assert from 'node:assert/strict'
import {percentUsed, remainingMinutes, status} from './progress.js'

test('El porcentaje de horas usadas se calcula sobre el presupuesto', () => {
  assert.equal(percentUsed(30, 10), 5)      // 30 min de 10 h
  assert.equal(percentUsed(300, 10), 50)    // 5 h de 10 h
  assert.equal(percentUsed(660, 10), 110)   // se pasa del presupuesto
  assert.equal(percentUsed(0, 10), 0)
  assert.equal(percentUsed(60, 0), 0)       // presupuesto inválido no rompe
})

test('Registrar una sesión aumenta el porcentaje', () => {
  const antes = percentUsed(120, 10)
  const despues = percentUsed(120 + 90, 10)
  assert.ok(despues > antes)
})

test('Las horas restantes nunca son negativas', () => {
  assert.equal(remainingMinutes(300, 10), 300)
  assert.equal(remainingMinutes(700, 10), 0)
})

test('El semáforo cambia en 70 % y 100 %', () => {
  assert.equal(status(69), 'ok')
  assert.equal(status(70), 'warn')
  assert.equal(status(99), 'warn')
  assert.equal(status(100), 'over')
})
