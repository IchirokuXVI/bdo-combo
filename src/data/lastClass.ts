// The class and spec Browse and the Library show. Their address has it.
// Without one, such as from the navbar, the Library shows all classes, and
// Browse the class either of them showed last, kept in this browser only.
import { CLASS_SPECS, FIRST_CLASS, type ClassSpec } from './classes.ts'

/** Local storage: `{ class, spec }`. Not a record. */
const KEY = 'bdo-combo:class'

/** One of the game's classes; with no spec, or one it does not have, its first spec. */
function known(name: unknown, spec: unknown): ClassSpec | undefined {
  const specs = CLASS_SPECS.filter((one) => one.class === name)
  return specs.find((one) => one.spec === spec) ?? specs[0]
}

function lastClass(): ClassSpec | undefined {
  try {
    const kept = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<ClassSpec> | null
    return known(kept?.class, kept?.spec)
  } catch {
    return undefined
  }
}

/** The class of an address (`class=Ninja&spec=Succession`), if it has one. */
export function addressClass(params: URLSearchParams): ClassSpec | undefined {
  return known(params.get('class'), params.get('spec'))
}

/** The class of an address, else the last one, else the first. */
export function shownClass(params: URLSearchParams): ClassSpec {
  return addressClass(params) ?? lastClass() ?? FIRST_CLASS
}

export function keepClass(of: ClassSpec) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ class: of.class, spec: of.spec }))
  } catch {
    // Storage turned off: the address still keeps it.
  }
}
