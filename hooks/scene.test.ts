import { expect, test } from 'claude-code/testing'

for (const surface of ['desktop', 'mobile'] as const) {
  test('draws its scene on ' + surface, async $ => {
    const ui = await $.ui.mount({
      plugin: 'angkor-water-festival-theme',
      surface,
      component: 'Backdrop',
      props: { scene: 'angkor-water-festival', plugin: 'angkor-water-festival-theme', glass: false },
    })

    expect(await ui.find({ type: 'Svg' })).toBeDefined()
    await ui.unmount()
  })
}
