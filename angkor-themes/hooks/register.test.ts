import { expect, test } from 'claude-code/testing'

const IDS = ['festival', 'dawn', 'bayon', 'monsoon', 'rubbing', 'midnight', 'night']
const PANE = {
  plugin: 'angkor-themes',
  component: 'Pane',
  requestId: 'angkor-themes',
  props: { title: 'Angkor themes', isFocused: false, bodyColumns: 60, placement: 'dock', scroll: { offset: 0, bodyRows: 40 }, view: {} },
} as const

type On = Parameters<Extract<Parameters<typeof test>[1], (...args: never[]) => unknown>>[1]
const engine = (on: On, saved?: string) => {
  const seen = { scenes: [] as string[], cleared: 0, choice: saved as unknown }
  on('command.register', () => ({ value: { command: 'angkor' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('store.get', () => ({ value: seen.choice }) as never)
  on('store.set', (_, e) => {
    seen.choice = (e as { value: unknown }).value

    return { value: undefined } as never
  })
  on('theme.set', (_, e) => {
    seen.scenes.push((e.backdrop as { scene: string }).scene)

    return { value: { isDrawn: true, requestId: 'backdrop' } }
  })
  on('theme.clear', () => {
    seen.cleared += 1

    return { value: { isDrawn: false, reason: 'cleared' } }
  })

  return seen
}
const start = { cwd: '/', surface: 'desktop', isInteractive: true } as const

test('a new install starts on Water Festival', async ($, on) => {
  const seen = engine(on)
  await $.session.start(start)
  expect(seen.scenes).toEqual(['festival'])
})

test('a saved choice comes back in a new session', async ($, on) => {
  const seen = engine(on, 'monsoon')
  await $.session.start(start)
  expect(seen.scenes).toEqual(['monsoon'])
})

test('off stays off in a new session', async ($, on) => {
  const seen = engine(on, 'off')
  await $.session.start(start)
  expect(seen.scenes).toEqual([])
})

test('every card switches the theme and saves it', async ($, on) => {
  const seen = engine(on)
  await $.session.start(start)
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })

  for (const id of IDS) {
    await ui.press({ key: id })
    expect(seen.scenes.at(-1)).toBe(id)
    expect(seen.choice).toBe(id)
  }
  await ui.press({ key: 'off' })
  expect(seen.cleared).toBe(1)
  expect(seen.choice).toBe('off')
  await ui.unmount()
})

test('the command takes a name', async ($, on) => {
  const seen = engine(on)
  await $.session.start(start)

  for (const [words, id] of [['dawn', 'dawn'], ['Water Festival', 'festival'], ['Angkor Night', 'night'], ['mid night', 'midnight']] as const) {
    await $.command.run({ command: 'angkor', args: words } as never)
    expect(seen.scenes.at(-1)).toBe(id)
  }
  const wrong = await $.command.run({ command: 'angkor', args: 'moon' } as never)
  expect(wrong.text?.includes('No Angkor theme')).toBe(true)
})

for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const) {
  test('the picker draws on ' + surface, async ($, on) => {
    engine(on)
    const ui = await $.ui.mount({ ...PANE, surface })
    expect(await ui.find({ key: 'dawn' })).toBeDefined()
    await ui.unmount()
  })
}

for (const surface of ['desktop', 'mobile'] as const) {
  test('every scene draws on ' + surface, async $ => {
    for (const scene of IDS) {
      const ui = await $.ui.mount({ plugin: 'angkor-themes', surface, component: 'Backdrop', props: { scene, plugin: 'angkor-themes', glass: false } })
      expect(await ui.find({ type: 'Svg' })).toBeDefined()
      await ui.unmount()
    }
  })
}
