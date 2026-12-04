# Expression: worlds and orbit concept

## Direction

Let the Expression page grow into a personal, explorable mind map: a small universe of connected worlds, built from real photos, writing, outfits, video and other fragments that feel like Davi.

## Structure

- **Central planets** represent the larger themes, such as expression, clothes and personal writing. They offer an overview and can bring together several kinds of content.
- **Moons** are smaller, focused pieces connected to a planet: perhaps one photo, a video, an outfit or a short thought. Each moon can have its own small presentation without losing its connection to the larger theme.
- **The map** gives a first glimpse of a few selected central worlds. Visitors can explore a planet and follow its connections to smaller pieces, then find their way back to the whole map.

## Interaction ideas to explore

- Planets and moons move slowly along distinct orbits and at different speeds around a shared centre.
- Hovering can brighten or gently draw a world toward the pointer; clicking, or possibly lingering, can focus it and open its content.
- Entering a planet could bring its moons into view while other worlds fade back. Keep a clear route back to the full map.
- Make the map usable with keyboard and touch, and respect reduced-motion preferences.

These are design directions to prototype, not final interaction requirements.

## Content and current prototype

The existing Expression page has an initial self portrait and three text fragments. The first text and the other two fragment texts are liked; preserve them while developing the idea. The second and third images are temporary solar-punk visuals and should eventually be replaced with personal material selected by Davi. The camera roll is also a local-photo sample, not a confirmed Instagram archive selection.

The current **“A map of becoming”** is an interaction prototype linking the three existing fragments. It is not yet the planet-and-moon content model. Wait for personal images, text, video or other content before assigning specific themes and building out the worlds.

## Current interaction prototype

- Selecting a point in the map updates the active fragment above.
- “Read this fragment” returns to the selected image and text.
- Map points and camera controls are buttons, so they work with touch and keyboard.
- Pointer tilt is disabled for touch and reduced-motion preferences.
- Keep the existing fragments and images until Davi chooses what to replace or expand.

## Where to continue

- Expression content and interactions: `src/App.jsx`
- Expression layout and animation: `src/App.css`
- Start by reviewing the `expressionPieces` data and `expression-orbit` section, then sketch the planet/moon relationships around the content Davi supplies.
