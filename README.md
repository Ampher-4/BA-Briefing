# BA-Briefing

**English** · [简体中文](README.zh-CN.md)

Replay *Broken Arrow* matches in your browser. Follow a unit across the map, trace its shots, see who destroyed it and watch objectives change hands. You can switch camera projections and adjust the tilt-shift depth of field.

[Open the replay viewer in English](https://johnjinhm.github.io/BA-Briefing/?lang=en)

[Watch the Central Village showcase](https://johnjinhm.github.io/BA-Briefing/?showcase=10007718&lang=en) to explore a 39-minute, 48-second 5v5 match. It opens paused at 30:30 with the objectives in view. Both teams use anonymized names, from `alpha player 1` to `alpha player 5` and `bravo player 1` to `bravo player 5`.

Your replay files are processed locally in your browser and stay on your device.

Combat and movement sounds fade as the camera moves away. Adjust the timeline volume slider or set it to 0% to mute. The viewer remembers the setting. To hear how distance affects a sound, try the near, medium and far presets for bomb impacts, nuclear blasts, moving tracked vehicles and helicopter flybys. [Open the audio preview](https://johnjinhm.github.io/BA-Briefing/?audio-preview&lang=en)

Browser assistants that support WebMCP can inspect the current replay, preview camera positions and export video at 30 or 60 fps. [Production tools and examples](docs/webmcp.md)

## Using the replay viewer

Use the language selector in the top bar to switch between English and Simplified Chinese. The viewer starts in your browser's language and saves your choice locally. Other open tabs follow that choice unless their URL specifies a language. Add `?lang=en` or `?lang=zh-CN` to share a particular language. Switching languages keeps your match, playback position and camera view.

1. Download or watch a match replay in the game. Broken Arrow saves it to

   ```text
   %USERPROFILE%\AppData\LocalLow\SteelBalalaikaStudio\BrokenArrow\Downloads\Replays
   ```

   Look for a file named `ru_fight_<match ID>.replay.zip`.
2. Drag the file onto the viewer, or open **Import replay** in the right sidebar and click **Choose a replay file**.
3. Objectives use team colors. Units and trails use player colors. Hover over a colored dot in the legend to see the player's name. Under **Options**, adjust the projection and depth of field, toggle blips, trails and projectiles, or change whether the camera focuses on and follows the selected unit. **Show supplies** is on by default. Hover over a supply circle to see its stock, then click or scroll up to select it. **In-game unit labels** adds a supply icon at the center of the circle. An expanding orange ring marks a destroyed supply stockpile.

| Action | Controls |
|---|---|
| Rotate the camera | Drag with the left mouse button. On a touchscreen, twist with two fingers, or enable **One-finger orbit** and drag horizontally to rotate or vertically to tilt. |
| Pan | Drag with the middle or right mouse button, or hold Shift and drag with the left button. On a touchscreen, drag with one finger by default. |
| Zoom | Scroll to zoom around the pointer. Pinch to zoom around the midpoint between your fingers. |
| Reset the view | Click **Reset view** in the upper right to frame the match objectives as they appeared when the replay opened. If there are no objective outlines, the camera frames the whole map. |
| Follow a unit | By default, clicking a unit or scrolling up over it focuses the camera and starts following. Scroll down, pan, use a two-finger gesture or click × to stop. You can disable automatic following under **Options**. |
| Inspect a unit | Hover to see its name. Click to inspect it. |
| Play or pause | Press Space or click the button on the left of the timeline. |
| Inspect kills on the timeline | Hover over a bar to see who destroyed whom during that interval. Click the bar to jump to its first kill, or click a row in the list to jump to that event. |
| Export a trail map | Under **Match** in the right sidebar, click **Open trail map**. The preview starts at the replay camera position and lets you rotate, pan, zoom, adjust projection and depth of field, or choose **Top-down overview**. Trails use player colors by default. Switch to team colors to see where the two sides' paths overlap. Unit and munition trails start at 20% and 5% opacity respectively. Toggle objective outlines and names independently. Click **Save trail map PNG** to export the current view at 1920 pixels on its longest edge. If the base map fails to load, you can still save the terrain and trails. Click **Back to replay** at the bottom to return. |
| Step backward or forward | Press ← or → to move five seconds. |
| Change speed | Use the speed button on the timeline to choose from 0.5× to 32×. |
| Export video | Frame the shot and click **Export video** on the right of the timeline. Choose the start and end times, speed, resolution and frame rate (30 fps by default, or 60 fps). Click **Save MP4** when rendering finishes. Auto keeps the current aspect ratio, up to 1920 pixels on the longest edge. The 720p, 1080p, 1440p and 4K presets use 16:9 and add black bars if needed. Rendering runs locally and uses your current projection, depth of field, layers and unit-follow setting. |
| Hide or show the interface | Press F1. |
| Adjust the kill feed | Under **Options**, toggle **Kill feed** or adjust its size and opacity. The defaults are 50% size and 100% opacity. The viewer saves both sliders locally and applies them to the video preview and export. You can also toggle the feed for an individual export. |
| Browse unit models | Click **Unit models** in the top bar to see each model up close with its identifying features, parts and matching entries in the unit catalog. Switch between your own, allied and enemy colors. Choose a rotating, angled, side or top view, or drag an individual model. **Map scale** compares all models at the default replay distance and at whole-map distance. Add `?models` to the URL to open the gallery directly. Press Esc to return. |

The viewer supports replay format 1 from Broken Arrow 1.3.0. All 22 official maps include terrain, buildings and major landmarks. Roads, water, forests and built-up areas are drawn at the game's original resolution of 3 meters per pixel. Scenarios outside the map pack use flat terrain.

## Export vector maps

[Download all 22 layered SVG maps (ZIP)](https://johnjinhm.github.io/BA-Briefing/downloads/BA-Briefing-map-svg.zip)

To generate the SVGs yourself, run the commands below against the bundled map data. In a vector editor, you can select roads, runways, water, forests and built-up areas independently. The default outline simplification tolerance is 0.7 source pixels. Pass `--tolerance 0` to preserve the original pixel boundaries.

```powershell
python -m pip install rasterio shapely pillow
python scripts/export-map-svg.py --maps public/maps --out .local/map-svg
```

## Development

Use Node.js 22.12 or later.

```powershell
npm ci
npm run dev         # Start the local development server
npm test            # Run unit tests with Vitest
npm run typecheck   # Check TypeScript types
npm run build       # Build into dist/
npm run preview     # Serve the built site from dist/
```

The project guides cover the repository layout and data flow, deployment, and contribution workflow in Simplified Chinese. [Architecture](docs/architecture.md) · [Deployment](docs/deployment.md) · [Contributing](CONTRIBUTING.md)

Run `npm run sync` to bring in the shared renderer, map assets and unit tables from BAX. The browser touch controls are maintained in this repository and preserved during sync. [BAX on GitHub](https://github.com/JohnJinHM/BAX)

## License

The code uses the [MIT License](LICENSE). The base maps, terrain and unit data come from game files and remain the property of their respective rights holders. [Asset notices](NOTICE.md)

BA-Briefing is an unofficial fan project with no affiliation to Steel Balalaika or the game's publisher.
