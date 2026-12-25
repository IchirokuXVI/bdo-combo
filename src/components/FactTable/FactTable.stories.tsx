import preview from '../../../.storybook/preview'
import { FactTable } from './FactTable.tsx'

const meta = preview.meta({ component: FactTable })

/** The hits of Absolute: Hourglass of Death (mock 88): a table on a phone too. */
export const Hits = meta.story({
  args: {
    label: 'Hits',
    phone: 'table',
    columns: [
      { id: 'no', label: 'Hit', width: 14, look: 'number' },
      { id: 'damage', label: 'Damage', width: 26, look: 'end' },
      { id: 'frame', label: 'Lands at frame', width: 30, look: 'end' },
      { id: 'gives', label: 'Gives', width: 30 },
    ],
    rows: [
      { id: '1', cells: { no: 1, damage: '6,955%', frame: 163, gives: 'Bound' } },
      { id: '2', cells: { no: 2, damage: '6,955%', frame: 166, gives: '' } },
    ],
  },
})

/** Mock 140: a row that is highlighted. */
export const MarkedRow = Hits.extend({
  name: 'Marked row',
  args: {
    rows: [
      { id: '1', marked: true, cells: { no: 1, damage: '6,955%', frame: 163, gives: 'Bound' } },
      { id: '2', cells: { no: 2, damage: '6,955%', frame: 166, gives: '' } },
    ],
  },
})

/** Mock 90: each row is a list of labels and values on a phone. */
export const Pieces = meta.story({
  args: {
    label: 'Pieces of start 3',
    phone: 'list',
    columns: [
      { id: 'no', label: 'Piece', width: 10, look: 'number' },
      { id: 'animation', label: 'Animation frames', width: 20, look: 'number' },
      { id: 'speed', label: 'Speed', width: 14, look: 'number' },
      { id: 'changes', label: 'Speed changes', width: 28 },
      { id: 'begins', label: 'Begins at', width: 14, look: 'end' },
      { id: 'lasts', label: 'Lasts', width: 14, look: 'end' },
    ],
    rows: [
      { id: '1', cells: { no: 1, animation: '0 to 27.3', speed: '1x', changes: 'None', begins: 0, lasts: 55 } },
      {
        id: '2',
        cells: { no: 2, animation: '0 to 91.9', speed: '2x', changes: '1.2x from 10, 1x from 15', begins: 55, lasts: 172 },
      },
    ],
  },
})

export const PiecesOnAPhone = Pieces.extend({
  name: 'Pieces on a phone',
  globals: { viewport: { value: 'phone' } },
})

export const HitsOnAPhone = Hits.extend({
  name: 'Hits on a phone',
  globals: { viewport: { value: 'phone' } },
})
