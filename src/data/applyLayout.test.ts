// What a picked file is checked for, by hand. The file is made up.
import { expect, test } from 'vitest'
import { checkPicked } from './applyLayout.ts'

const layout = { id: 'x', name: 'x', class: 'Ninja', spec: 'Succession', cd: [], qs: [] }

test('a picked file that is not named as the game names it is refused', async () => {
  // The steps tell the user to give the download the picked file's name.
  const file = new File(['<UIData Version="2"/>\r\n'], 'gamevariable (1).xml')
  expect(
    await checkPicked('account', file, { layout, skills: {} }, { cooldown: false, quick: false }),
  ).toBe('Choose the file named gamevariable.xml. This one is named gamevariable (1).xml.')
})
