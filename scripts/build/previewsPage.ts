// The part of previews.mjs that runs in the browser: works out what each
// preview shows, and draws it with the code of the Share window.
import '../../src/styles/global.ts'
import { APP_SCREENSHOTS } from '../../src/data/appScreenshots.ts'
import { READY_MADE_CLASSES, READY_MADE_SPECS } from '../../src/data/browse.ts'
import { comboPageData, layoutPageData } from '../../src/data/comboPage.ts'
import { loadedGameSkills, loadGameSkills } from '../../src/data/gameSkills.ts'
import { pageShareImage, type SharedPage } from '../../src/data/pageShare.ts'
import { COMBO_SOURCES, LAYOUTS } from '../../src/data/researchData.ts'
import { drawShareImage, shareImageSize, type ShareImage } from '../../src/data/shareImage.ts'
import { readyMadePath } from '../../src/data/shareLink.ts'
import { loadedSkillInfo, loadSkillInfo } from '../../src/data/skillInfo.ts'

export type Preview = {
  /** `combo/ninja-succession/C1/`; empty for the site itself. */
  path: string
  title: string
  description: string
  width: number
  height: number
  /** A JPEG, in base64. */
  image: string
}

const SITE = {
  title: 'BDO Combo',
  description: 'Skill combos and UI layouts for Black Desert Online.',
}

/** The one that every computer can draw the same, whatever its screen. */
const SCREENSHOT = '1920x1080'
const QUALITY = 0.85

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`

/** "Ninja, Succession. Combo with 21 skills and its layout." */
function describe({ kind, class: className, spec, combo, layout }: SharedPage, loop: boolean) {
  const of = `${className}, ${spec}.`
  if (kind === 'combo') {
    const skills = plural(combo!.steps.length, 'skill')
    return `${of} ${loop ? 'Loop' : 'Combo'} with ${skills}${layout ? ' and its layout' : ''}.`
  }
  const used = (slots: readonly { skill?: unknown }[]) => slots.filter(({ skill }) => skill).length
  const cooldown = plural(used(layout!.cooldownSlots), 'cooldown slot')
  return `${of} Layout with ${cooldown} and ${plural(used(layout!.quickSlots), 'quick slot')}.`
}

async function toJpeg(image: ShareImage): Promise<string> {
  const picture = await createImageBitmap(await drawShareImage(image))
  const canvas = new OffscreenCanvas(picture.width, picture.height)
  canvas.getContext('2d')!.drawImage(picture, 0, 0)
  const jpeg = await canvas.convertToBlob({ type: 'image/jpeg', quality: QUALITY })
  let binary = ''
  for (const byte of new Uint8Array(await jpeg.arrayBuffer())) binary += String.fromCharCode(byte)
  return btoa(binary)
}

/** The preview of the site, then one of each ready-made combo and layout, with typical stats. */
export async function previews(): Promise<Preview[]> {
  await Promise.all([
    ...READY_MADE_CLASSES.map(loadSkillInfo),
    ...READY_MADE_SPECS.map((one) => {
      const [className, spec] = one.split('|')
      return loadGameSkills({ class: className, spec })
    }),
  ])
  // Both loaders keep quiet when a file does not arrive.
  const missing = [
    ...READY_MADE_CLASSES.filter((one) => !loadedSkillInfo(one)),
    ...COMBO_SOURCES.filter((one) => !loadedGameSkills(one)).map((one) => one.folder),
  ]
  if (missing.length > 0) throw new Error(`No skill data for ${missing.join(', ')}`)

  const screenshot = APP_SCREENSHOTS.find(({ id }) => id === SCREENSHOT)
  if (!screenshot) throw new Error(`No screenshot of ${SCREENSHOT}`)

  async function make(page: SharedPage, id: string, loop: boolean): Promise<Preview> {
    const image = pageShareImage(page, [], screenshot)
    return {
      path: readyMadePath(page.kind, id),
      title: page.title,
      description: describe(page, loop),
      ...shareImageSize(image),
      image: await toJpeg(image),
    }
  }
  const found = <Data>(id: string, data: Data | undefined): Data => {
    if (!data) throw new Error(`${id} has no page`)
    return data
  }

  const made: Preview[] = []
  for (const { folder, file } of COMBO_SOURCES) {
    for (const { id, kind } of file.combos) {
      // A string has no page of its own.
      if (kind !== 'combo' && kind !== 'loop') continue
      const page = found(`${folder}/${id}`, comboPageData(folder, id))
      made.push(await make({ ...page, kind: 'combo' }, `${folder}/${id}`, kind === 'loop'))
    }
  }
  for (const { id } of LAYOUTS.layouts) {
    made.push(await make({ ...found(id, layoutPageData(id)), kind: 'layout' }, id, false))
  }

  // Every other link has this one, with no layout: a shared link's own is not known here (0093, point 3).
  const example = comboPageData(COMBO_SOURCES[0].folder, 'C1')
  const site: ShareImage = {
    name: SITE.title,
    details: SITE.description,
    skills: found('C1', example).combo!.steps.map(({ skill, icon }) => ({ code: skill, icon })),
  }
  return [{ path: '', ...SITE, ...shareImageSize(site), image: await toJpeg(site) }, ...made]
}
