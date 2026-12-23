# Angkor themes for Claude

Seven animated Angkor themes for the Claude desktop and mobile apps, in one plugin with a picker.

| Theme | Look | Mode |
| --- | --- | --- |
| Water Festival | Angkor Wat lit gold under a full moon, candle floats, a racing boat | Dark |
| Dawn | The sun behind the central tower, mist, pink lotuses | Light |
| Bayon | Smiling stone faces in the jungle | Dark |
| Monsoon | Monks with saffron umbrellas in the rain | Dark |
| Rubbing | A temple carving, ink by day and gold by night | Light and dark |
| Midnight | Dim moonlit Angkor Wat, the Milky Way mirrored in still water, night lotuses | Dark, the darkest |
| Night | The original: a flat silhouette under the stars | Dark |

## Install

Run this in your normal terminal, without opening Claude first. It also sets up the Claude desktop app on the same computer:

```
claude plugin install angkor-themes --marketplace SomouthBothrasith/angkor-water-festival-theme
```

Then start a new session. If the command fails, run `claude update` and try again: it needs Claude Code 2.1.275 or later.

To install from the desktop app instead, click **+** next to the prompt box, then **Plugins**, then **Manage plugins**. Add the marketplace `SomouthBothrasith/angkor-water-festival-theme`, then add `angkor-themes`.

## Choose a theme

Type `/angkor` in the message box and send it, then click a theme in the panel. It changes right away and stays for new sessions.

You can also type a name:

- `/angkor festival`
- `/angkor dawn`
- `/angkor bayon`
- `/angkor monsoon`
- `/angkor rubbing`
- `/angkor midnight`
- `/angkor night`
- `/angkor off` for Claude's normal look

## Already have the Water Festival theme?

It still works on its own. To move to all seven, run these in a terminal, then start a new session:

```
claude plugin marketplace update angkor-themes
claude plugin install angkor-themes@angkor-themes
claude plugin disable angkor-water-festival-theme@angkor-themes
```

## Get new themes

When a theme is added here, run this in a terminal, then start a new session:

```
claude plugin marketplace update angkor-themes
claude plugin update angkor-themes@angkor-themes
```

## Good to know

- Only one theme plugin should be on at a time, so turn off any others.
- Animation stops when the system asks for reduced motion.
- The terminal keeps its own look.
