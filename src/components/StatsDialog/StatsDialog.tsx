import type { ReactNode } from 'react'
import type { ScoredClass } from '../../data/comboFigures.ts'
import type { Parameters } from '../../data/parameters.ts'
import { ComboFigures, type Figures } from '../ComboFigures/ComboFigures.tsx'
import { WideDialog } from '../WideDialog/WideDialog.tsx'
import { StatsForm, type StatsCombo } from './StatsForm.tsx'
import styles from './StatsDialog.module.scss'

export type StatsDialogProps = {
  /** What the user set. */
  parameters: Parameters
  /** Called with the parameters as they are after each change. */
  onChange: (parameters: Parameters) => void
  /** The class and spec of the page: its class buff, passives and skills with add-ons. */
  of: ScoredClass
  /** The combo of the page, with its figures. None: the dialog shows no figure of a combo. */
  combo?: StatsCombo & {
    /** "Community combo"; "Your combo" for one with no name yet. */
    name: string
    figures: Figures
  }
  /** A `SkillIcon` for a skill that takes add-ons, by the planner's skill number. */
  icon?: (no: number) => ReactNode
  onClose: () => void
}

/**
 * Stats (mocks 191 and 200): what the user has in the game, one set that
 * every combo uses (decision 0094). Over a page with a combo it shows that
 * combo's figures, which follow each change, and what each tick adds to it.
 */
export function StatsDialog({ parameters, onChange, of, combo, icon, onClose }: StatsDialogProps) {
  return (
    <WideDialog title="Stats" tall onClose={onClose}>
      <p className={styles.text}>
        Every combo uses these stats. Changes are saved as you make them.
      </p>
      {combo && (
        <div className={styles.combo}>
          <ComboFigures figures={combo.figures} brief />
          <p className={styles.name}>{combo.name}, with these stats</p>
        </div>
      )}
      <div className={styles.form}>
        <StatsForm parameters={parameters} onChange={onChange} of={of} combo={combo} icon={icon} />
      </div>
    </WideDialog>
  )
}
