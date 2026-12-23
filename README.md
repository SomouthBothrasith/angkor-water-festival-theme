# Angkor Water Festival

A full moon, lit galleries, candle floats and a racing boat on the moat.

- Dark mode only. Shows in the Claude desktop and mobile apps; the terminal keeps its own look.
- Animation stops when the system asks for reduced motion.
- Only one theme applies at a time, so turn off any other theme plugin.

## Install

### Claude desktop app

1. Click **+** next to the prompt box, then **Plugins**, then **Add marketplace**.
2. Enter `SomouthBothrasith/angkor-water-festival-theme`.
3. Choose **Add plugin**, then start a new session.

### Terminal

Run this in your normal terminal, without opening Claude first:

```
claude plugin install angkor-water-festival-theme --marketplace SomouthBothrasith/angkor-water-festival-theme
```

Then start a new session. If the command fails, run `claude update` and try again: it needs Claude Code 2.1.275 or later.

### Inside Claude Code in a terminal

```
/plugin install angkor-water-festival-theme --marketplace SomouthBothrasith/angkor-water-festival-theme
```

Answer `y` to add the marketplace, then choose the user scope. `/plugin` does not work in the desktop app; use the desktop steps above.

## Switch themes

Each theme is a plugin, and only one applies at a time. To switch, turn off the theme you have on, turn on the one you want, then start a new session.

### Claude desktop app

1. Click **+** next to the prompt box, then **Plugins**.
2. Turn off the current theme and turn on the other one.
3. Start a new session. If the old theme still shows, quit the app completely and open it again.

### Terminal

Turn this theme off:

```
claude plugin disable angkor-water-festival-theme@angkor-themes
```

Turn it back on:

```
claude plugin enable angkor-water-festival-theme@angkor-themes
```

Use the same commands for any other theme plugin. `claude plugin list` shows each one's full name and whether it is on. To go back to Claude's normal look, turn off every theme plugin.
