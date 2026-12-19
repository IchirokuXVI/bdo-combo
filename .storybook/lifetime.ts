/**
 * Stops a Storybook dev server that is no longer needed. The rules are in
 * specs/ui-workflow.md, "How long a Storybook server runs". They live in the
 * server itself, so they hold however it was started and whatever happened
 * to the agent that started it.
 */
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Channel } from 'storybook/internal/channels'
import { logger } from 'storybook/internal/node-logger'
import { detectAgent } from 'storybook/internal/telemetry'
import type { InlineConfig, Plugin } from 'vite'

const MINUTE = 60_000
/** For the user: from the start, the last review or the last design change. */
const REVIEW_TIME = 60 * MINUTE
/** For an agent's own checks: from the last time the server was used. */
const CHECK_TIME = 5 * MINUTE

/** Asks the server to stop; see stop.mjs. */
const STOP_HEADER = 'x-stop-storybook'

// Undefined until a dev server starts: builds and tests also load this file.
let clock: { forUser: boolean; end: number } | undefined

function renew() {
  if (clock) clock.end = Date.now() + (clock.forUser ? REVIEW_TIME : CHECK_TIME)
}

function stop(reason: string) {
  logger.info(`Stopping Storybook: ${reason}.`)
  // Storybook's own handlers close it and take it off its list of servers.
  process.emit('SIGTERM', 'SIGTERM')
  setTimeout(() => process.exit(0), 5000).unref()
}

function start() {
  const forUser = !detectAgent()
  clock = { forUser, end: 0 }
  renew()
  logger.info(
    forUser
      ? 'This server stops after 1 hour. A design change or a new review starts the hour again.'
      : 'Started by an agent: this server stops 5 minutes after its last use, or 1 hour after a review is created.',
  )
  // Compares times instead of using one long timer, which a sleeping computer
  // would hold back.
  const timer = setInterval(() => {
    if (!clock || Date.now() < clock.end) return
    clearInterval(timer)
    stop(clock.forUser ? 'its hour is over' : 'the agent no longer uses it')
  }, 10_000)
}

type Next = () => void
type DevServer = {
  use(
    handler: (req: IncomingMessage, res: ServerResponse, next: Next) => void,
  ): unknown
}

// The exports below are Storybook's own hooks, found by their names.

/** Called only for a dev server: starts the clock and notices requests. */
export function experimental_devServer<App extends DevServer>(app: App): App {
  start()
  app.use((req, res, next) => {
    if (req.headers[STOP_HEADER]) {
      if (clock?.forUser) {
        res.statusCode = 409
        res.end(new Date(clock.end).toLocaleTimeString())
      } else {
        res.end()
        stop('asked to')
      }
      return
    }
    // Looking at stories is use by an agent, but does not give the user more
    // time. An open tab that nobody touches sends no requests.
    if (!clock?.forUser) renew()
    next()
  })
  return app
}

/** Notices `storybook tools review create`. */
export function experimental_serverChannel(channel: Channel): Channel {
  channel.on(
    'services:command-invoke',
    (command: { serviceId: string; commandName: string }) => {
      if (
        !clock ||
        command.serviceId !== 'core/review' ||
        command.commandName !== 'setReview'
      )
        return
      clock.forUser = true
      renew()
    },
  )
  return channel
}

/** Notices a change to any file the stories are made of. */
export function viteFinal(config: InlineConfig): InlineConfig {
  const watchDesign: Plugin = {
    name: 'storybook-lifetime',
    enforce: 'pre',
    hotUpdate({ modules }) {
      if (modules.length > 0) renew()
    },
  }
  return { ...config, plugins: [...(config.plugins ?? []), watchDesign] }
}
