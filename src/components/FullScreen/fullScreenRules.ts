/** A phone, also held sideways: its full screen opens showing every slot (decision 0046, point 3). */
export const onPhone = () =>
  window.matchMedia('(max-width: 767px), (pointer: coarse) and (max-height: 767px)').matches

/** With "Show skill inputs" on, Rows is at least this, % (decision 0046, point 6). */
export const TEXT_ROWS = 25
