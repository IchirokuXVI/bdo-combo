// What it is for: reading the numbers of Marni's Combat Analyzer from a grind video without
// typing them, once a second for as long as the video is, and drawing the new lines of the
// loot log. The whole method is in docs/research/damage/reading-footage.md: read that first.
//
// How to run: in the page of the video, after footage_meter.js. It learns the digits of the
// video from about 20 values you read yourself, because the font and size differ in each.
//
//   auto.train(NUMBER, TIMER, `62 1,267,587.6 00:02; 65 ...`)   second of the video, DPS, timer
//   auto.scan(60, 900)           reads in the background; do not wait for it, look at auto.at
//   auto.scan(60, 900, LOG)      and keeps the loot log of each second, for auto.loot
//   auto.timers()                timers that disagree with those around them are put right.
//                                `ahead` lists by how many seconds the video is ahead: a value
//                                a multiple of 60 from another is a minute read wrong. Then
//                                auto.timers(42) sets every timer to the second less 42
//   auto.check()                 readings where the total goes down or jumps: look at them again
//   auto.packs()                 first and last second of each pack and its damage, in millions
//   auto.loot([53, 74, 99])      draws the lines of the loot log that are new in each span
//   auto.dump(['id1', 'id2'])    everything as text, for footage_save.py
//
// NUMBER and TIMER are tight parts around the two numbers: a part is [x, y, width, height] in
// a picture 1280 wide and 720 high. The digits must be in the middle of the part. The values
// to learn from must hold all ten digits, in the number and in the timer. `train` gives back
// the ones it reads wrong after learning: that list should be empty.
window.auto = (() => {
  const { video, wait, seek, canvas } = window.footage
  const WIDE = 12 // a digit is compared as a picture of 12 x 20
  const HIGH = 20
  const PIXELS = 6 // for one unit of a 1280 wide picture
  const NUMBERS = ['dd,ddd,ddd.d', 'd,ddd,ddd.d', 'ddd,ddd.d', 'dd,ddd.d', 'd,ddd.d', 'ddd.d', 'dd.d', 'd.d']
  const TIMERS = ['dd:dd']
  const isDigit = (sign) => /\d/.test(sign)
  const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0)

  const paper = document.createElement('canvas')
  const pen = paper.getContext('2d', { willReadFrequently: true })
  const kept = {} // the readings of each video, by its id
  const state = { at: null, busy: false, stop: false, readings: {}, kept }
  let parts
  let learnt

  function grab(part) {
    const crop = part.map((side) => (side * video().videoWidth) / 1280)
    paper.width = Math.round(part[2] * PIXELS)
    paper.height = Math.round(part[3] * PIXELS)
    pen.drawImage(video(), ...crop, 0, 0, paper.width, paper.height)
    const { data } = pen.getImageData(0, 0, paper.width, paper.height)
    const grey = new Float32Array(paper.width * paper.height)
    for (let i = 0; i < grey.length; i++) grey[i] = (data[4 * i] + data[4 * i + 1]) / 2
    return { grey, width: paper.width, height: paper.height }
  }

  // One sign as 12 x 20 values with the same average and size, so light and dark compare.
  function patch({ grey, width, height }, left, wide) {
    const cut = new Float32Array(WIDE * HIGH)
    let sum = 0
    for (let row = 0; row < HIGH; row++) {
      const y = Math.min(height - 1, ((row + 0.5) * height) / HIGH) | 0
      for (let column = 0; column < WIDE; column++) {
        const x = Math.min(width - 1.01, Math.max(0, left + ((column + 0.5) * wide) / WIDE))
        const part = x - (x | 0)
        const value = grey[y * width + (x | 0)] * (1 - part) + grey[y * width + (x | 0) + 1] * part
        cut[row * WIDE + column] = value
        sum += value
      }
    }
    const average = sum / cut.length
    for (let i = 0; i < cut.length; i++) cut[i] -= average
    const size = Math.sqrt(dot(cut, cut)) || 1
    return cut.map((value) => value / size)
  }

  function places(text, { widths, middle }) {
    let left = middle - [...text].reduce((sum, sign) => sum + widths[sign], 0) / 2
    return [...text].map((sign) => {
      const place = [sign, left, widths[sign]]
      left += widths[sign]
      return place
    })
  }

  // The average picture of each sign, and how well its examples agree: 1 is perfect.
  function pictures(samples, layout) {
    const signs = {}
    const count = {}
    for (const { image, text } of samples) {
      for (const [sign, left, wide] of places(text, layout)) {
        const cut = patch(image, left, wide)
        signs[sign] ??= new Float32Array(cut.length)
        count[sign] = (count[sign] ?? 0) + 1
        cut.forEach((value, i) => (signs[sign][i] += value))
      }
    }
    let score = 0
    let weight = 0
    for (const sign in signs) {
      const size = Math.sqrt(dot(signs[sign], signs[sign])) || 1
      score += size * layout.widths[sign]
      weight += count[sign] * layout.widths[sign]
      signs[sign] = signs[sign].map((value) => value / size)
    }
    return { signs, score: score / weight }
  }

  // Finds how wide each sign is: moves one width at a time and keeps what sharpens the pictures.
  function fit(samples, digit, point) {
    const middle = samples[0].image.width / 2
    let layout = { widths: {}, middle }
    for (const { text } of samples) for (const sign of text) layout.widths[sign] = isDigit(sign) ? digit : point
    let best = pictures(samples, layout).score
    for (const step of [4, 2, 1, 0.5]) {
      for (let turn = 0, moved = true; turn < 6 && moved; turn++) {
        moved = false
        const attempt = (change) => {
          const next = { widths: { ...layout.widths }, middle: layout.middle }
          change(next)
          if (Object.values(next.widths).some((wide) => wide < 4)) return
          const { score } = pictures(samples, next)
          if (score > best + 1e-5) [best, layout, moved] = [score, next, true]
        }
        for (const by of [-step, step]) {
          attempt(({ widths }) => Object.keys(widths).filter(isDigit).forEach((sign) => (widths[sign] += by)))
          attempt((next) => (next.middle += by))
          for (const sign in layout.widths) attempt(({ widths }) => (widths[sign] += by))
        }
      }
    }
    return { layout, ...pictures(samples, layout) }
  }

  // The best way to lay the signs of one of the forms over the picture, from left to right.
  // The longest form comes first. A shorter one must be clearly better: the end of a number
  // always looks like a short number, but a wide 9 read as 11 is a worse match by far.
  function read(image, { layout, signs }, forms) {
    const all = Object.keys(signs)
    const match = Object.fromEntries(all.map((sign) => [sign, []]))
    for (const sign of all) {
      for (let x = 0; x + layout.widths[sign] <= image.width + 2; x++) {
        match[sign][x] = dot(patch(image, x, layout.widths[sign]), signs[sign])
      }
    }
    let found = { text: '0.0', match: 0, margin: 0 }
    for (const form of forms) {
      let ends = new Map()
      for (let x = 0; x < image.width * 0.6; x++) ends.set(x, { sum: 0, wide: 0, text: '', from: x, margin: 9 })
      for (const place of form) {
        const next = new Map()
        const choices = place === 'd' ? all.filter(isDigit) : [place]
        for (const [x, one] of ends) {
          const values = choices.map((sign) => match[sign]?.[x] ?? -1)
          const [first, second = -9] = [...values].sort((a, b) => b - a)
          choices.forEach((sign, i) => {
            if (values[i] < 0.35) return
            const wide = layout.widths[sign]
            const end = Math.round(x + wide)
            const longer = {
              sum: one.sum + values[i] * wide,
              wide: one.wide + wide,
              text: one.text + sign,
              from: one.from,
              margin: place === 'd' ? Math.min(one.margin, first - second) : one.margin,
            }
            const other = next.get(end)
            if (!other || longer.sum / longer.wide > other.sum / other.wide) next.set(end, longer)
          })
        }
        ends = next
      }
      let best
      for (const [end, { sum, wide, text, from, margin }] of ends) {
        if (Math.abs((from + end) / 2 - layout.middle) > 5) continue
        if (!best || sum / wide > best.match) best = { text, match: sum / wide, margin }
      }
      if (best && best.match > found.match + 0.03) found = best
    }
    return found
  }

  async function train(number, timer, values) {
    parts = { number, timer }
    const samples = { number: [], timer: [] }
    for (const line of values.split(';')) {
      const [second, dps, time] = line.trim().split(/\s+/)
      await seek(Number(second))
      samples.number.push({ image: grab(number), text: dps })
      samples.timer.push({ image: grab(timer), text: time })
    }
    const best = (list, digits) =>
      digits
        .map((digit) => fit(list, digit * list[0].image.width, 0.045 * list[0].image.width))
        .sort((a, b) => b.score - a.score)[0]
    learnt = {
      number: best(samples.number, [0.08, 0.095, 0.105]),
      timer: best(samples.timer, [0.065, 0.08, 0.11, 0.14, 0.17]),
    }
    const wrong = (list, model, forms) =>
      list.filter(({ image, text }) => read(image, model, forms).text !== text).map(({ text }) => text)
    return {
      number: { score: learnt.number.score, wrong: wrong(samples.number, learnt.number, NUMBERS) },
      timer: { score: learnt.timer.score, wrong: wrong(samples.timer, learnt.timer, TIMERS) },
    }
  }

  const toSeconds = (time) => time.split(':').reduce((sum, part) => sum * 60 + Number(part), 0)
  const toValue = (dps) => Number(dps.replaceAll(',', ''))
  const seconds = () => Object.keys(state.readings).map(Number).sort((a, b) => a - b)

  async function scan(from, to, log) {
    state.stop = false
    state.busy = true
    const page = document.createElement('canvas')
    const lines = page.getContext('2d', { willReadFrequently: true })
    for (let second = from; second < to && !state.stop; second++) {
      await seek(second)
      const reading = {
        dps: read(grab(parts.number), learnt.number, NUMBERS),
        time: toSeconds(read(grab(parts.timer), learnt.timer, TIMERS).text),
      }
      if (log) {
        const crop = log.map((side) => (side * video().videoWidth) / 1280)
        page.width = Math.round(log[2] * 1.5)
        page.height = Math.round(log[3] * 1.5)
        lines.drawImage(video(), ...crop, 0, 0, page.width, page.height)
        reading.log = lines.getImageData(0, 0, page.width, page.height)
      }
      state.readings[second] = reading
      state.at = second
    }
    state.busy = false
  }

  // A second of the video is always the same number of seconds ahead of the analyzer, until
  // the player starts it again. So each timer is voted on by those within 15 seconds.
  function timers(known) {
    const { readings } = state
    const raw = Object.fromEntries(seconds().map((second) => [second, readings[second].time]))
    const ahead = {}
    let changed = 0
    for (const second of seconds()) {
      const votes = {}
      for (let near = second - 15; near <= second + 15; near++) {
        if (raw[near] >= 0) votes[near - raw[near]] = (votes[near - raw[near]] ?? 0) + 1
      }
      const most = known ?? Object.entries(votes).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 0
      ahead[most] = (ahead[most] ?? 0) + 1
      const time = second - most
      if (Math.abs(raw[second] - time) > 1 && time >= 0) {
        readings[second].time = time
        changed++
      }
    }
    return { changed, ahead }
  }

  // [second of the video, seconds on the analyzer, DPS, all damage so far in millions]
  const totals = () =>
    seconds().map((second) => {
      const { dps, time } = state.readings[second]
      return [second, time, toValue(dps.text), (time * toValue(dps.text)) / 1e6]
    })

  function check(show = 12) {
    const wrong = totals().filter(([, time, , total], i, all) => {
      if (!i) return false
      const [, before, , so] = all[i - 1]
      return time < before || time - before > 2 || total < so - 0.02 || total - so > 60
    })
    return { wrong: wrong.length, first: wrong.slice(0, show).map((row) => row.join(' ')) }
  }

  // A pack ends when the total stands still for `still` seconds. `least` is in millions a second.
  function packs(least = 0.4, still = 2) {
    const rows = totals().filter(([, , dps]) => dps > 100)
    const found = []
    let open
    let quiet = 0
    for (let i = 1; i < rows.length; i++) {
      if (rows[i][3] - rows[i - 1][3] > least) {
        open ??= { from: rows[i], before: rows[i - 1][3] }
        open.to = rows[i]
        quiet = 0
      } else if (open && ++quiet >= still) {
        const { from, to, before } = open
        found.push([from[0], to[0], from[1], to[1], (to[3] - before).toFixed(2)].join(' '))
        open = undefined
      }
    }
    return found
  }

  // How far the log moved up between two seconds: the shift where the two pictures agree
  // best. A bright background behind the text spoils it: do not trust a match under 0.9.
  function moved(before, after, [left, right]) {
    const light = (second) => {
      const { data, width, height } = state.readings[second].log
      const page = new Float32Array((right - left) * height)
      for (let y = 0; y < height; y++) {
        for (let x = left; x < right; x++) {
          const i = 4 * (y * width + x)
          page[y * (right - left) + x - left] = Math.max(0, Math.max(data[i], data[i + 1], data[i + 2]) - 110)
        }
      }
      return { page, height }
    }
    const [a, b, wide] = [light(before), light(after), right - left]
    let best = { shift: 0, match: -1 }
    for (let shift = 0; shift < a.height - 80; shift++) {
      let [both, one, other] = [0, 0, 0]
      for (let y = 8; y + shift < a.height - 8; y++) {
        for (let x = 0; x < wide; x += 2) {
          const [p, q] = [a.page[(y + shift) * wide + x], b.page[y * wide + x]]
          both += p * q
          one += p * p
          other += q * q
        }
      }
      const match = both / (Math.sqrt(one * other) || 1)
      if (match > best.match + (best.shift ? 0 : 0.01)) best = { shift, match }
    }
    return best
  }

  // `line` is the height of a line and `text` where the words are, both in pixels of the
  // kept log, which has 1.5 for each unit of the part. A span may hold about 17 new lines.
  function loot(bounds, { line = 24, text = [84, 262] } = {}) {
    const sheet = canvas()
    const page = document.createElement('canvas')
    return bounds.slice(1).map((to, i) => {
      const { shift, match } = moved(bounds[i], to, text)
      const count = Math.round(shift / line)
      const { log } = state.readings[to]
      page.width = log.width
      page.height = log.height
      page.getContext('2d').putImageData(log, 0, 0)
      const [x, y] = [(i % 6) * 320, Math.floor(i / 6) * 430]
      for (let row = 0; row < count; row++) {
        const top = log.height - 30 - (count - 1 - row) * line
        sheet.drawImage(page, text[0], top, 314, 22, x, y + 20 + row * 22, 314, 22)
      }
      sheet.fillStyle = '#0f0'
      sheet.fillText(`${bounds[i]}-${to} n=${count}`, x, y + 15)
      return `${bounds[i]}-${to}: ${count} new, match ${match.toFixed(2)}`
    })
  }

  // Puts the readings aside under the id of the video, and starts an empty list.
  function keep(id) {
    kept[id] = state.readings
    state.readings = {}
  }

  const dump = (ids = Object.keys(kept)) =>
    ids
      .map((id) => {
        const rows = Object.entries(kept[id]).map(
          ([second, { dps, time }]) =>
            `${time} ${toValue(dps.text)} ${second} match ${dps.match.toFixed(3)} margin ${dps.margin.toFixed(3)}`,
        )
        return [`== ${id}`, ...rows].join('\n')
      })
      .join('\n')

  return Object.assign(state, { train, scan, timers, totals, check, packs, loot, keep, dump, wait })
})()
Object.keys(window.auto)
