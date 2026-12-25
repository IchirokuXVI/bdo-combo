// Finds the icon of Marni's Combat Analyzer in YouTube stills (research only).
//
// What it is for: saying which videos show the analyzer without looking at each one. The
// icon, a white scroll, is the same in the whole window and in the small widget, in every
// language. find_meter_videos.py puts this file in the page it writes; nothing else to run.
//
//   await findIcon([['lQA3Iw0xqiM', 2], ...], (done, all) => {})
//   -> { 'lQA3Iw0xqiM 2': { score, x, y, size }, ... }, null where there is no large still
//
// It slides two samples of the icon, 13 x 13 grey points, over each still at seven sizes and
// keeps the best correlation. Tried on 370 videos already looked at (2026-12-25): the third
// still of the 53 that show the analyzer in it gave 0.83 or more, everything else 0.78 or
// less. It says that the analyzer is open, not that it runs: look at the ones it finds.
const ICON_FOUND = 0.8

const iconWorker = () => {
  const N = 13
  const SIZES = [12, 13.5, 15, 17, 19, 21, 23.5] // of the icon, in a still of 1280 x 720
  const FLAT = 500 // variance under which a patch has nothing in it
  const SAMPLES = [
    // the widget, from QKjZS7wAlQk; the window, from WUxQ5Ofj3KQ
    '6a707175777777767575716c6d6c7aa4c5cacacacac2af9c736b698ee6eaebebebebefafa5896e679fe6dedcdedadddc9a6e6b6b659ddab2a9a8a79fc793676468619dd5a298949890c29278866e6598e1bdae9daad49f90d4ad626199e2d5cfcfa7b3a2c6b56b61619ce7f2ebc5a87dc4be7568647fafe0e6e498a5bbc192b99f6eb38b928d867490cc7d7ac8986395b6aeaca07ab1757f8a7aa481616b7377736c65605b5b5c5d5e',
    '7290a2a5a3a3a4a5a7a1785f5d84d7e9e4e7e7eaefea9c81705f85e2ecedf0eff0edea8762696088e4a1a0a1a49b89bb94525c5e84dbaaa6a197979bbb7c5e5c5e80dc72756764835ba38b6e946582d9938f7f74b39f817ab8bc6c7fd895928c7a7ce483bccb725583e5e5ece5cc8d7fbbd78c605a7fedeaeab98460bdda738e6f61a7d0d4d3a55ba6df7d6bd1a46c6e5a625f5873ae9f6976b2a575bcb6b8b49394837071746e8d7e',
  ].map((hex) => {
    const points = Float32Array.from(hex.match(/../g), (two) => parseInt(two, 16))
    const mean = points.reduce((sum, value) => sum + value) / points.length
    const centred = points.map((value) => value - mean)
    const length = Math.hypot(...centred)
    return centred.map((value) => value / length)
  })

  function grey(still, width, height) {
    const pen = new OffscreenCanvas(width, height).getContext('2d', { willReadFrequently: true })
    pen.imageSmoothingQuality = 'high'
    pen.drawImage(still, 0, 0, width, height)
    const { data } = pen.getImageData(0, 0, width, height)
    return Float32Array.from({ length: width * height }, (_, i) =>
      0.3 * data[4 * i] + 0.59 * data[4 * i + 1] + 0.11 * data[4 * i + 2])
  }

  function bestMatch(still) {
    let best = { score: 0, x: 0, y: 0, size: 0 }
    for (const size of SIZES) {
      const scale = N / size
      const width = Math.round(1280 * scale)
      const height = Math.round(720 * scale)
      const points = grey(still, width, height)
      // Running totals give the sum and the sum of squares of any patch at once.
      const W = width + 1
      const sums = new Float64Array(W * (height + 1))
      const squares = new Float64Array(W * (height + 1))
      for (let y = 0; y < height; y++) {
        let sum = 0
        let square = 0
        for (let x = 0; x < width; x++) {
          const value = points[y * width + x]
          sum += value
          square += value * value
          sums[(y + 1) * W + x + 1] = sums[y * W + x + 1] + sum
          squares[(y + 1) * W + x + 1] = squares[y * W + x + 1] + square
        }
      }
      for (let y = 0; y + N <= height; y++) {
        for (let x = 0; x + N <= width; x++) {
          const top = y * W + x
          const low = (y + N) * W + x
          const sum = sums[low + N] - sums[top + N] - sums[low] + sums[top]
          const square = squares[low + N] - squares[top + N] - squares[low] + squares[top]
          const spread = square - (sum * sum) / (N * N)
          if (spread < N * N * FLAT) continue
          for (const sample of SAMPLES) {
            let product = 0
            let k = 0
            for (let row = 0; row < N; row++) {
              let at = (y + row) * width + x
              for (let column = 0; column < N; column++) product += sample[k++] * points[at++]
            }
            const score = product / Math.sqrt(spread)
            if (score > best.score) {
              best = { score, x: Math.round(x / scale), y: Math.round(y / scale), size }
            }
          }
        }
      }
    }
    return best
  }

  onmessage = async ({ data: [id, number] }) => {
    let match = null
    try {
      const answer = await fetch(`https://i.ytimg.com/vi/${id}/maxres${number}.jpg`)
      const still = answer.ok && (await createImageBitmap(await answer.blob()))
      if (still && still.width >= 1000) match = bestMatch(still)
    } catch {
      // No still, or no answer: reported as null.
    }
    postMessage(match)
  }
}

// Half the processor's threads at most: the computer stays usable.
async function findIcon(stills, tell = () => {}) {
  const address = URL.createObjectURL(
    new Blob([`(${iconWorker})()`], { type: 'text/javascript' }))
  const queue = [...stills]
  const matches = {}
  let done = 0
  const count = Math.max(1, Math.min(12, Math.floor(navigator.hardwareConcurrency / 2)))
  await Promise.all(Array.from({ length: count }, () => new Promise((finish) => {
    const worker = new Worker(address)
    let current
    const next = () => {
      current = queue.shift()
      if (current) return worker.postMessage(current)
      worker.terminate()
      finish()
    }
    worker.onmessage = ({ data }) => {
      matches[current.join(' ')] = data
      tell(++done, stills.length)
      next()
    }
    next()
  })))
  URL.revokeObjectURL(address)
  return matches
}
