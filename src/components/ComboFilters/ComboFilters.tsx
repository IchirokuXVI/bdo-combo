import { ArrowDownIcon, ArrowUpIcon } from '@phosphor-icons/react'
import type { ComboDirection, ComboFilterValues, ComboOrder } from '../../data/comboOrder.ts'
import { SelectField } from '../SelectField/SelectField.tsx'
import { Toggle } from '../Toggle/Toggle.tsx'

export type ComboFiltersProps = {
  value: ComboFilterValues
  onChange: (value: ComboFilterValues) => void
}

const names: Record<ComboOrder, string> = { dps: 'DPS', duration: 'Duration' }

/** Read after an option's name, since the arrow is only drawn (owner, 2026-12-18). */
const hints: Record<ComboOrder, Record<ComboDirection, string>> = {
  dps: { down: 'highest first', up: 'lowest first' },
  duration: { down: 'longest first', up: 'shortest first' },
}

/**
 * Order by and Loops only, for a list of combos: on Browse and in Change
 * combo. They go in the page's own row of filters; `filteredCombos` applies
 * them.
 */
export function ComboFilters({ value, onChange }: ComboFiltersProps) {
  // Every option starts with the arrow of the order now; choosing the
  // chosen one again turns it round.
  const Arrow = value.direction === 'down' ? ArrowDownIcon : ArrowUpIcon
  return (
    <>
      <SelectField
        label="Order by"
        options={(Object.keys(names) as ComboOrder[]).map((order) => ({
          value: order,
          label: names[order],
          icon: <Arrow weight="bold" />,
          hint: hints[order][value.direction],
        }))}
        value={value.order}
        onChange={(order) =>
          onChange(
            order === value.order
              ? { ...value, direction: value.direction === 'down' ? 'up' : 'down' }
              : { ...value, order: order as ComboOrder },
          )
        }
      />
      <Toggle
        label="Loops only"
        checked={value.loopsOnly}
        onChange={(loopsOnly) => onChange({ ...value, loopsOnly })}
      />
    </>
  )
}
