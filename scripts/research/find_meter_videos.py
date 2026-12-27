"""Find videos that may show Marni's Combat Analyzer (research only).

What it is for: finding footage to read monster HP and DPS from, as in
docs/research/damage/reading-footage.md. It asks YouTube's official API for videos
published since the analyzer came to the game, and writes a page with the three still
pictures YouTube makes of each one. The page looks for the analyzer's icon in them
(meter_icon.js) and shows the videos that have it; a person or an agent then looks at
those. No video is downloaded.

Run, from any folder (standard library only):
    python scripts/research/find_meter_videos.py search
    python scripts/research/find_meter_videos.py search --query "Black Desert Aphrodon Temple"
    python scripts/research/find_meter_videos.py channel @KSLPX @i_rune

search        the queries in QUERIES, or each --query instead (it can be repeated)
channel       every video of these creators since the date, by @handle or by channel id
              (UC...); costs no searches
--since DATE  default 2026-08-06, the day the analyzer came to NA/EU
--pages N     pages of 50 results for each query, default 1
--shortest S  leave out videos shorter than S seconds, default 120
--title WORDS keep only videos whose title matches this regular expression, in any case:
              "orzekea|sycraia". Searches bring back much that is not about the spot.
--all         also show videos in videos.md, in videos-without-meter.txt, or found by an
              earlier run
--key FILE    default .bdo-combo/youtube-api-key.txt in the user's own folder: a text
              file with only the key. It is never printed and never in an address.
--out DIR     default .cache/meter-videos in the repository (not committed)

A browser tool of an agent shows the page without pictures when it opens the file. Serve
it instead: python -m http.server 8767 --bind 127.0.0.1 --directory .cache/meter-videos

Limits of the free API: 100 searches a day (each page is one) and 10,000 other requests.
The script counts its own searches in usage.json and stops at 100 a day, the most the API gives.

Files written to --out:
    sheet.html    the stills. It checks all three of each video when it opens, some 18 a
                  second, then shows the one with the icon of each video that has it,
                  nine a page: #2 in the address or the arrow keys for the next page.
                  #all shows the third still of every video, #all2 its next page.
                  #ids=<id>,<id>,<id> shows all three stills of some.
                  In the console: found (ids with the icon), matches (every score).
    found.json    every video found so far, by id
    usage.json    searches made, by day
"""
import argparse
import concurrent.futures
import datetime
import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
VIDEOS = ROOT / "docs" / "research" / "videos.md"
ICON = Path(__file__).with_name("meter_icon.js")
WITHOUT = ROOT / "docs" / "research" / "damage" / "videos-without-meter.txt"
API = "https://www.googleapis.com/youtube/v3/"
SEARCHES_A_DAY = 100
SPOTS = ["Magaia Temple", "Aresion Temple", "Event Horizon", "Aphrodon Temple",
         "Scales of Judgment", "Hermesia"]
QUERIES = [
    "Black Desert Marni's Combat Analyzer",
    "Black Desert DPS meter grind",
    "검은사막 마르니의 전투 분석기",
    "黒い砂漠 マルニの戦闘分析器",
] + [f"Black Desert {spot}" for spot in SPOTS]


class Stop(Exception):
    """Something the user has to know; what was found so far is still written."""


def ask(key, what, **parameters):
    """One request to the API. The key goes in a header, so no address holds it."""
    address = f"{API}{what}?{urllib.parse.urlencode(parameters)}"
    request = urllib.request.Request(address, headers={"X-Goog-Api-Key": key})
    try:
        with urllib.request.urlopen(request, timeout=30) as answer:
            return json.load(answer)
    except urllib.error.HTTPError as error:
        try:
            told = json.load(error)["error"]["message"]
        except (ValueError, KeyError, TypeError):
            told = error.reason
        told = re.sub(r"<[^>]+>", "", str(told)).replace(key, "(key)")
        raise Stop(f"YouTube refused {what} ({error.code}): {told}") from None
    except urllib.error.URLError as error:
        raise Stop(f"No answer from YouTube: {error.reason}") from None


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}


def write_json(path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=1), encoding="utf-8")


def search(key, queries, since, pages, usage_file):
    """Yields the ids of each page of results, counting every search."""
    # The limit starts again at midnight Pacific Time. UTC-8 all year is close enough.
    pacific = datetime.timezone(datetime.timedelta(hours=-8))
    today = datetime.datetime.now(pacific).date().isoformat()
    for query in queries:
        page = None
        for _ in range(pages):
            usage = read_json(usage_file)
            if usage.get(today, 0) >= SEARCHES_A_DAY:
                raise Stop(f"{SEARCHES_A_DAY} searches made today: go on tomorrow.")
            write_json(usage_file, {today: usage.get(today, 0) + 1})
            more = {"pageToken": page} if page else {}
            answer = ask(key, "search", part="snippet", type="video", maxResults=50,
                         q=query, publishedAfter=f"{since}T00:00:00Z", **more)
            ids = [item["id"]["videoId"] for item in answer.get("items", [])]
            print(f"{len(ids):3} videos: {query}")
            yield ids
            page = answer.get("nextPageToken")
            if not page:
                break


def uploads(key, handles, since):
    """Yields the ids of a creator's videos since the date, a page at a time."""
    for handle in handles:
        by = "id" if re.fullmatch(r"UC[\w-]{22}", handle) else "forHandle"
        channels = ask(key, "channels", part="contentDetails", **{by: handle}).get("items")
        if not channels:
            print(f"  no channel called {handle}")
            continue
        playlist = channels[0]["contentDetails"]["relatedPlaylists"]["uploads"]
        page, count = None, 0
        while True:
            more = {"pageToken": page} if page else {}
            answer = ask(key, "playlistItems", part="contentDetails", maxResults=50,
                         playlistId=playlist, **more)
            dated = [(item["contentDetails"]["videoId"],
                      item["contentDetails"].get("videoPublishedAt", ""))
                     for item in answer.get("items", [])]
            ids = [video for video, date in dated if date[:10] >= since]
            count += len(ids)
            yield ids
            page = answer.get("nextPageToken")
            # The list is newest first: a page with nothing new enough is the end.
            if not page or not ids:
                break
        print(f"{count:3} videos: {handle}")


def seconds(length):
    """PT1H2M3S as seconds; a live video that has not ended has no length."""
    parts = re.fullmatch(r"P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", length or "")
    days, hours, minutes, rest = (int(part or 0) for part in parts.groups()) if parts else (0,) * 4
    return ((days * 24 + hours) * 60 + minutes) * 60 + rest


def details(key, ids):
    """Title, creator, date and length of each video, 50 a request."""
    videos = {}
    parts = [",".join(ids[start:start + 50]) for start in range(0, len(ids), 50)]
    with concurrent.futures.ThreadPoolExecutor(6) as pool:
        answers = list(pool.map(
            lambda part: ask(key, "videos", part="snippet,contentDetails", id=part), parts))
    for answer in answers:
        for item in answer.get("items", []):
            about = item["snippet"]
            videos[item["id"]] = {
                "title": about["title"],
                "creator": about["channelTitle"],
                "channel": f"https://www.youtube.com/channel/{about['channelId']}",
                "published": about["publishedAt"][:10],
                "seconds": seconds(item["contentDetails"].get("duration")),
                "description": about.get("description", ""),
            }
    return videos


SHEET = """<!doctype html>
<meta charset="utf-8">
<title>Stills to look at</title>
<style>
  body { margin: 0; background: #000; color: #ff0; font: 13px monospace }
  main { display: grid; grid-template-columns: repeat(3, 1fr) }
  figure { position: relative; height: 33.33vh; margin: 0; overflow: hidden }
  img { width: 100%; height: 100%; object-fit: contain }
  a { position: absolute; left: 0; top: 0; max-width: 100%; overflow: hidden;
    white-space: nowrap; background: #000; color: inherit }
</style>
<main></main>
<script>
ICON_HERE
const videos = VIDEOS_HERE
const PER_PAGE = 9
let matches = {}
let found = []
const chosen = () => location.hash.match(/^#ids=(.+)/)?.[1].split(',')
const everyVideo = () => location.hash.startsWith('#all')
const pageNow = () => Math.max(1, Number(location.hash.replace(/^#(all)?/, '')) || 1)
const score = (id, still) => matches[`${id} ${still}`]?.score ?? 0
const bestStill = (id) => [3, 2, 1].sort((a, b) => score(id, b) - score(id, a))[0]
function picture(video, still) {
  const image = new Image()
  // A video without large stills gets a grey picture 120 wide, not an error.
  const smaller = () => {
    if (!image.src.includes('/hq')) image.src = `https://i.ytimg.com/vi/${video.id}/hq${still}.jpg`
  }
  image.onload = () => image.naturalWidth <= 120 && smaller()
  image.onerror = smaller
  image.src = `https://i.ytimg.com/vi/${video.id}/maxres${still}.jpg`
  const cell = document.createElement('figure')
  const link = document.createElement('a')
  link.href = `https://www.youtube.com/watch?v=${video.id}`
  link.textContent = `${video.id} ${still} ${video.published} ${video.creator} | ${video.title}`
  cell.append(image, link)
  return cell
}
function show() {
  const page = pageNow()
  const ids = chosen()
  const list = everyVideo() ? videos : videos.filter((video) => found.includes(video.id))
  const cells = ids
    ? videos.filter((video) => ids.includes(video.id))
        .flatMap((video) => [1, 2, 3].map((still) => picture(video, still)))
    : list.slice((page - 1) * PER_PAGE, page * PER_PAGE)
        .map((video) => picture(video, everyVideo() ? 3 : bestStill(video.id)))
  document.querySelector('main').replaceChildren(...cells)
  document.title = ids ? 'Chosen videos'
    : `Page ${page} of ${Math.ceil(list.length / PER_PAGE)}, ${list.length} of ${videos.length} videos`
}
addEventListener('hashchange', show)
addEventListener('keydown', (event) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
  if (step && !chosen()) location.hash = (everyVideo() ? 'all' : '') + Math.max(1, pageNow() + step)
})
const stills = videos.flatMap((video) => [1, 2, 3].map((still) => [video.id, still]))
findIcon(stills, (done, all) => { document.title = `Checking ${done} of ${all} stills` })
  .then((result) => {
    matches = result
    found = videos.map((video) => video.id)
      .filter((id) => [1, 2, 3].some((still) => score(id, still) >= ICON_FOUND))
    show()
  })
</script>
"""


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("what", choices=["search", "channel"])
    parser.add_argument("handles", nargs="*")
    parser.add_argument("--query", action="append")
    parser.add_argument("--since", type=datetime.date.fromisoformat, default="2026-08-06")
    parser.add_argument("--pages", type=int, default=1)
    parser.add_argument("--shortest", type=int, default=120)
    parser.add_argument("--title", default="")
    parser.add_argument("--all", action="store_true")
    parser.add_argument("--key", type=Path,
                        default=Path.home() / ".bdo-combo" / "youtube-api-key.txt")
    parser.add_argument("--out", type=Path, default=ROOT / ".cache" / "meter-videos")
    options = parser.parse_args()
    if (options.what == "channel") != bool(options.handles):
        parser.error("name the creators after 'channel', and only there")
    since = options.since.isoformat()

    if not options.key.exists():
        sys.exit(f"No key: put it in {options.key}")
    # Notepad may save the file with a mark at its start, which utf-8-sig drops.
    key = options.key.read_text(encoding="utf-8-sig").strip()
    if not re.fullmatch(r"[\w-]+", key):
        sys.exit(f"{options.key} should hold only the key, on one line")

    options.out.mkdir(parents=True, exist_ok=True)
    found_file = options.out / "found.json"
    found = read_json(found_file)
    known = set() if options.all else set(found) | set(
        re.findall(r"watch\?v=([\w-]{11})", VIDEOS.read_text(encoding="utf-8"))) | set(
        re.findall(r"^[\w-]{11}$", WITHOUT.read_text(encoding="utf-8"), re.M))

    if options.what == "search":
        pages = search(key, options.query or QUERIES, since, options.pages,
                       options.out / "usage.json")
    else:
        pages = uploads(key, options.handles, since)
    ids, problem = {}, None
    try:
        for page in pages:
            ids.update(dict.fromkeys(page))
    except Stop as stop:
        problem = stop
    fresh = [video for video in ids if video not in known]
    try:
        videos = details(key, fresh)
    except Stop as stop:
        sys.exit(str(stop))

    # The date again: a search can return a video from before it.
    kept = {video: about for video, about in videos.items()
            if about["published"] >= since and about["seconds"] >= options.shortest
            and re.search(options.title, about["title"], re.I)}
    found.update(kept)
    write_json(found_file, found)
    print(f"{len(ids)} different videos, {len(fresh)} not known yet, {len(kept)} to look at")
    if kept:
        rows = sorted(({"id": video, **about} for video, about in kept.items()),
                      key=lambda row: (row["creator"], row["published"]))
        shown = [{name: row[name] for name in ("id", "published", "creator", "title")}
                 for row in rows]
        sheet = options.out / "sheet.html"
        text = json.dumps(shown, ensure_ascii=False).replace("<", "\\u003c")
        page = SHEET.replace("ICON_HERE", ICON.read_text(encoding="utf-8"))
        sheet.write_text(page.replace("VIDEOS_HERE", text), encoding="utf-8")
        print(f"Open {sheet}")
    if problem:
        sys.exit(str(problem))


if __name__ == "__main__":
    main()
