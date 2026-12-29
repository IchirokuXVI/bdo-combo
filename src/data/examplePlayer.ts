// The player of the worked examples in the specs and their tests: the totals
// every figure had before gear was ticked (decision 0084, "Before"). Tests of
// what a class or a skill does use it, so new defaults never change them.
import { countedPassives } from './classPassives.ts'
import { defaultParameters, type Parameters } from './parameters.ts'

/**
 * With the consumables and levels of the start: critical hit rate 63% and the
 * class's passives, critical hit damage 279.5%, back attack damage 27%, down
 * and air attack damage 19%. Only the attack speed add-on is always on.
 */
export function examplePlayer(folder: string): Parameters {
  const start = defaultParameters()
  const passive = countedPassives(folder).always.crit_rate ?? 0
  return {
    ...start,
    typed: {
      ...start.typed,
      critRate: String(45 + Math.round(passive * 100)),
      critDamage: '56.5',
      backDamage: '4',
      downDamage: '1',
      airDamage: '1',
    },
    alwaysOn: ['attack_speed'],
  }
}
