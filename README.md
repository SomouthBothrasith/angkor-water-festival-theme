# Angkor themes for Claude

Seven animated Angkor themes for the Claude desktop and mobile apps, in one plugin with a picker.

## Install

Run this in your normal terminal, without opening Claude first. It also sets up the Claude desktop app on the same computer:

```
claude plugin install angkor-themes --marketplace SomouthBothrasith/angkor-water-festival-theme
```

Then start a new session. If the command fails, run `claude update` and try again: it needs Claude Code 2.1.275 or later.

To install from the desktop app instead, click **+** next to the prompt box, then **Plugins**, then **Manage plugins**. Add the marketplace `SomouthBothrasith/angkor-water-festival-theme`, then add `angkor-themes`.

## Choose a theme

Type `/angkor` in the message box and send it, then click a theme in the panel. It changes right away and stays for new sessions.

You can also type a name, such as `/angkor dawn`. Each theme's name is listed under [Themes](#themes). `/angkor off` goes back to Claude's normal look.

## Themes

### Water Festival

![Angkor Wat lit gold under a full moon, with candle floats and a long racing boat](images/water-festival.jpg)

Angkor Wat lit gold under a full moon, with candle floats and a racing boat.

Dark mode. Choose it with `/angkor festival`.

### Dawn

![Sunrise behind Angkor Wat, with mist and pink lotuses](images/dawn.jpg)

The sun behind the central tower, mist, and pink lotuses on the pond.

Light mode. Choose it with `/angkor dawn`.

### Bayon

![Two giant smiling stone faces in a green jungle](images/bayon.jpg)

Smiling stone faces in the jungle, with sun shafts and candles.

Dark mode. Choose it with `/angkor bayon`.

### Monsoon

![Monks with orange umbrellas in the rain, with Angkor Wat behind](images/monsoon.jpg)

Monks with saffron umbrellas crossing the causeway in the rain.

Dark mode. Choose it with `/angkor monsoon`.

### Rubbing

![A temple carving in dark ink on rice paper](images/rubbing-light.jpg)

![The same carving in gold on black](images/rubbing-dark.jpg)

A temple carving: ink on rice paper by day, gold on black by night.

Light and dark mode. Choose it with `/angkor rubbing`.

### Midnight

![Moonlit Angkor Wat under the Milky Way, with glowing blue lotuses](images/midnight.jpg)

Dim moonlit Angkor Wat, with the Milky Way mirrored in still water and blue night lotuses.

Dark mode, the darkest of the seven. Choose it with `/angkor midnight`.

### Night

![Angkor Wat as a dark silhouette under a starry sky](images/night.jpg)

The original: a flat silhouette under the stars.

Dark mode. Choose it with `/angkor night`.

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
