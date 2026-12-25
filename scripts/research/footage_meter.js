// What it is for: reading Marni's Combat Analyzer (the DPS meter), the loot log and the
// health bar from a grind video, to work out how much HP the monsters of a zone have.
// The whole method is in docs/research/damage/reading-footage.md: read that first.
//
// How to run: open the video in a browser, then run this whole file in the page (the
// browser tool's javascript action, or the console). It only draws frames of the video on
// a canvas over the page, to be read from a screenshot. Then call the helpers below, one
// call at a time. Each stops by itself before 38 s, because the tool gives up at 45 s.
//
//   await footage.start(90)                        pause, best quality, go to 1:30
//   await footage.sheet([10, 60, 300], footage.WHOLE, { cols: 3 })      find the parts
//   await footage.sheet(footage.every(62, 162), METER, { cols: 10 })    one meter a second
//   await footage.sheet([70, 74, 78], LOG, { cols: 5, height: 510 })    the loot log
//   await footage.captions(50, 90)                 what the captions say, as text
//   await footage.open('_BdXO7Ox6pQ', 90)          go to another video in the same page
//
// An advertisement can start in the middle of a reading. The helpers let it play, press its
// normal skip button when it shows, and then read the moment again.
//
// To read hundreds of values without typing them, add footage_auto.js.
//
// A part of the picture is [x, y, width, height] in a picture 1280 wide and 720 high,
// whatever the size of the video, so it can be read off a 1280 x 720 screenshot. The parts
// of the videos read so far are in the guide.
window.footage = (() => {
  const LIMIT = 38000
  const video = () =>
    document.querySelector('video.html5-main-video') ?? document.querySelector('video')
  const wait = (ms) => new Promise((done) => setTimeout(done, ms))

  const player = () => document.getElementById('movie_player')
  const adShows = () => Boolean(player()?.classList.contains('ad-showing'))

  async function endAd() {
    const from = Date.now()
    while (adShows() && Date.now() - from < 34000) {
      video().muted = true
      video().play().catch(() => {})
      document.querySelector('.ytp-skip-ad-button, .ytp-ad-skip-button-modern')?.click()
      await wait(500)
    }
    video().pause()
    return !adShows()
  }

  // Waits until the frame is there. A fixed wait gives black frames after a long jump.
  async function seek(second) {
    for (let turn = 0; turn < 4; turn++) {
      if (adShows()) await endAd()
      const at = video()
      const far = Math.abs(at.currentTime - second) > 30
      at.currentTime = second
      const from = Date.now()
      await wait(50)
      while ((at.seeking || at.readyState < 2) && Date.now() - from < 6000) await wait(30)
      await wait(far ? 900 : 110) // after a long jump the old frame stays for a while
      if (!adShows() && Math.abs(video().currentTime - second) < 0.6) return
    }
  }

  // The canvas is fixed over the page, 1920 x 1080: set the browser window to that size.
  function canvas() {
    let made = document.getElementById('footage-sheet')
    if (!made) {
      made = document.createElement('canvas')
      made.id = 'footage-sheet'
      made.style.cssText =
        'position:fixed;left:0;top:0;width:1920px;height:1080px;z-index:2147483647'
      document.documentElement.appendChild(made)
    }
    made.width = 1920
    made.height = 1080
    const pen = made.getContext('2d')
    pen.fillStyle = '#000'
    pen.fillRect(0, 0, 1920, 1080)
    pen.font = '16px monospace'
    return pen
  }

  // 'highres' is the best there is. 4K takes several times longer to read: ask for 'hd1440'.
  async function start(second = 0, quality = 'highres') {
    video().muted = true
    video().pause()
    try {
      player().setPlaybackQualityRange(quality, quality)
    } catch {
      // Not a YouTube page, or the player changed: the quality stays as it is.
    }
    await wait(2500)
    await seek(second)
    await wait(2500)
    video().pause()
    return { size: [video().videoWidth, video().videoHeight], length: video().duration }
  }

  return {
    WHOLE: [0, 0, 1280, 720],
    video,
    wait,
    seek,
    canvas,
    start,

    async open(id, second = 0, quality) {
      player().loadVideoById(id)
      await wait(4000)
      const found = await start(second, quality)
      const page = player().getPlayerResponse()
      return {
        ...found,
        title: page.videoDetails.title,
        published: page.microformat?.playerMicroformatRenderer?.publishDate,
        description: page.videoDetails.shortDescription,
      }
    },

    every(from, to, step = 1) {
      const seconds = []
      for (let at = from; at < to; at += step) seconds.push(at)
      return seconds
    },

    // One cell for each second, with the second above it in green. Says how many were
    // drawn and which second to go on from when the time or the room ran out.
    async sheet(seconds, part, { cols = 10, height } = {}) {
      const width = Math.floor(1920 / cols)
      const high = height ?? Math.round(((width - 6) * part[3]) / part[2])
      const rows = Math.floor(1080 / (high + 20))
      const pen = canvas()
      const from = Date.now()
      let drawn = 0
      for (const second of seconds.slice(0, cols * rows)) {
        if (Date.now() - from > LIMIT) break
        await seek(second)
        const crop = part.map((side) => (side * video().videoWidth) / 1280)
        const x = (drawn % cols) * width
        const y = Math.floor(drawn / cols) * (high + 20)
        pen.drawImage(video(), ...crop, x, y + 20, width - 6, high)
        pen.fillStyle = '#0f0'
        pen.fillText(String(+second.toFixed(1)), x + 4, y + 15)
        drawn++
      }
      return { drawn, next: seconds[drawn] }
    },

    // Seeks instead of playing: a video does not play while the browser pane is hidden.
    async captions(from, to, step = 2) {
      const button = document.querySelector('.ytp-subtitles-button')
      if (button?.getAttribute('aria-pressed') === 'false') button.click()
      const lines = []
      const began = Date.now()
      for (let at = from; at < to && Date.now() - began < LIMIT; at += step) {
        await seek(at)
        await wait(700)
        const line = [...document.querySelectorAll('.ytp-caption-segment')]
          .map((part) => part.textContent)
          .join(' ')
        if (line && lines.at(-1) !== line) lines.push(line)
      }
      return lines
    },
  }
})()
Object.keys(window.footage)
