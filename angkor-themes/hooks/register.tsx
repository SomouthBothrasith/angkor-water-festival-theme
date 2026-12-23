import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import { makeColors } from './make-colors.js'
import { THEMES } from './themes'
import type { Theme } from './themes'
import type { Choice } from '../types'

const PANE = 'angkor-themes'
const OFF = 'off'
const FIRST: Choice = 'festival'
const active = atom({ plugin: 'angkor-themes', key: 'active' } as const, FIRST)

const find = (id: unknown) => THEMES.find(theme => theme.id === id)

/** "Water Festival", "water-festival" and "festival" all name one theme. */
const match = (words: string) => {
  const plain = (text: string) => text.toLowerCase().replace(/^angkor[\s-]*/, '').replace(/[^a-z]/g, '')

  return THEMES.find(theme => plain(theme.id) === plain(words) || plain(theme.name) === plain(words))
}

const paint = async ($: EngineInterface, theme: Theme) => {
  await $.theme.set({
    colors: makeColors(theme.colors).theme,
    backdrop: { scene: theme.id, glass: theme.glass },
  })
  await update($, active, () => theme.id)
}

/** Shows the choice now and keeps it for new sessions. */
const choose = async ($: EngineInterface, theme: Theme | undefined) => {
  if (theme === undefined) {
    await $.theme.clear()
    await update($, active, () => OFF)
  } else {
    await paint($, theme)
  }
  await $.store.set('choice', theme?.id ?? OFF)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'angkor',
      description: 'Choose an Angkor theme',
      argumentHint: `[${THEMES.map(theme => theme.id).join('|')}|off]`,
      immediate: true,
    })
    const choice = await $.store.get('choice').catch(() => undefined)

    if (choice === OFF) {
      await update($, active, () => OFF)
    } else {
      const theme = find(choice) ?? find(FIRST)

      if (theme !== undefined) {
        await paint($, theme)
      }
    }

    return next(e)
  })

  on('command.run', { command: 'angkor' }, async ($, e) => {
    const words = e.args.trim()

    if (words === '') {
      const { isPlaced } = await $.ui.open({ id: PANE, title: 'Angkor themes' })
      const names = THEMES.map(theme => `/angkor ${theme.id}`).join(', ')

      return {
        text: isPlaced ? 'Pick a theme in the Angkor themes panel.' : `Type one of these: ${names}, /angkor off`,
        isTextDisplayOnly: true,
      }
    }
    if (words.toLowerCase() === OFF) {
      await choose($, undefined)

      return { text: "Angkor theme off. Type /angkor to choose one again.", isTextDisplayOnly: true }
    }
    const theme = match(words)

    if (theme === undefined) {
      return {
        text: `No Angkor theme is called "${words}". Choose from: ${THEMES.map(one => one.id).join(', ')}, off.`,
        isTextDisplayOnly: true,
      }
    }
    await choose($, theme)

    return { text: `Angkor ${theme.name} is on.`, isTextDisplayOnly: true }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Button, Text } = $.ui.resolve(e)
    const now = await read($, active)
    const picture = (theme: Theme) => {
      if (e.surface !== 'desktop') {
        return null
      }
      const { Svg } = $.ui.resolve(e)

      return <Svg source={theme.picture} alt="" width={160} height={96} />
    }

    return (
      <Box flexDirection="column" gap={1}>
        <Text dimColor>Your choice shows right away and stays for new sessions.</Text>
        <Box flexWrap="wrap" gap={1}>
          {THEMES.map(theme => (
            <Button
              key={theme.id}
              label={theme.id === now ? `${theme.name} (on)` : theme.name}
              onPress={() => choose($, theme)}
            >
              <Box flexDirection="column">
                {picture(theme)}
                <Text bold>{theme.id === now ? `${theme.name} (on)` : theme.name}</Text>
                <Text dimColor>{theme.about}</Text>
              </Box>
            </Button>
          ))}
        </Box>
        <Button key="off" label={now === OFF ? 'No theme (on)' : 'Turn off'} onPress={() => choose($, undefined)} />
      </Box>
    )
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    const theme = e.props.plugin === 'angkor-themes' ? find(e.props.scene) : undefined

    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || theme === undefined) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={theme.scene} alt={theme.alt} isInteractive />
  })
}
