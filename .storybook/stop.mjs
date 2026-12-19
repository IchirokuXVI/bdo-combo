/**
 * Stops the Storybook dev servers an agent started from this folder.
 * Run with `npm run storybook:stop`. A server that is for the user (they
 * started it, or a review was created on it) is left running.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import path from 'node:path'

// Storybook keeps one file here for each running dev server.
const list = path.join(homedir(), '.storybook', 'instances')
const here = path.resolve(import.meta.dirname).toLowerCase()

let files = []
try {
  files = readdirSync(list).filter((file) => file.endsWith('.json'))
} catch {
  // No server has run on this computer yet.
}

let found = 0
for (const file of files) {
  let server
  let answer
  try {
    server = JSON.parse(readFileSync(path.join(list, file), 'utf8'))
    if (path.resolve(server.configDir).toLowerCase() !== here) continue
    answer = await fetch(server.url, { headers: { 'x-stop-storybook': '1' } })
  } catch {
    // Left behind by a server that was killed.
    continue
  }
  found++
  console.log(
    answer.status === 409
      ? `${server.url} is for the user: left running until ${await answer.text()}.`
      : `${server.url} stopped.`,
  )
}
if (found === 0) console.log('No Storybook server is running from this folder.')
