// Reading the characters, on the browser's private folder laid out as the
// game's (docs/research/ui-file/format.md, "Files").
import { expect, test } from 'vitest'
import { readCharacters } from './gameCharacters.ts'

test('characters come in the order the game lists them', async () => {
  const root = await navigator.storage.getDirectory()
  const game = await root.getDirectoryHandle('Black Desert', { create: true })
  const put = async (path: string[], name: string, text: string) => {
    let folder = game
    for (const part of path) folder = await folder.getDirectoryHandle(part, { create: true })
    const stream = await (await folder.getFileHandle(name, { create: true })).createWritable()
    await stream.write(text)
    await stream.close()
  }
  const line = (number: string, order: number) =>
    `\t<CharacterOrderList CharacterNo="${number}" Order="${order}"/>`
  await put(
    ['UserCache', '7654321'],
    'gamevariable.xml',
    [
      '<CharacterOrderList Version="1">',
      line('1000001', 10),
      line('1000002', 9),
      line('1000009', 0),
      '</CharacterOrderList>',
      '',
    ].join('\r\n'),
  )
  for (const number of ['1000001', '1000002', '1000003']) {
    await put(['UserCache', '7654321', '12', number], 'gameVariable.xml', '')
  }
  // 1000009 has no file of its own any more; 1000003 is in no list yet.
  expect((await readCharacters(game)).map(({ number }) => number)).toEqual([
    '1000002',
    '1000001',
    '1000003',
  ])
})
