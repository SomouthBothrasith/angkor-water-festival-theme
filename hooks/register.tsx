import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene.js'

const { theme, problems } = makeColors({
  label: 'Angkor Water Festival',
  only: 'dark',
  roles: {
    accent: '#ffab4a',
    danger: '#ff6f6a',
    success: '#8fce7a',
    warning: '#f7cf5a',
    pro: '#f08fc0'
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#170812',
        'surface-1': '#200d19',
        'surface-2': '#29121f',
        'surface-3': '#321826',
        'text-primary': '#fdf0e6',
        'text-secondary': '#e2c8bf',
        'text-muted': '#c09d98'
      }
    }
  }
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'angkor-water-festival', glass: { blur: 18, tint: '#16070f', opacity: 0.56 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'angkor-water-festival') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Angkor Wat lit gold under a full moon, with candle floats and a long racing boat on the moat" isInteractive />
  })
}
