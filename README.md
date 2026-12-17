# ECLIPSE technical binder

Interactive technical binder for ECLIPSE, the offseason 2026 robot of FRC Team 6431 NoktaParantez.

**Live site:** https://ismailseivk.github.io/eclipse/

## Files

| File | What it holds |
| --- | --- |
| `robot.js` | All text, numbers, chapters and links. Edit this first. |
| `media/eclipse.glb` | 3D robot, simplified from the team CAD |
| `media/*.mp4` | Intake films |
| `img/` | CAD renders |
| `index.html`, `app.js`, `viewer.js` | Page layout and 3D viewer |

To reuse the binder for a new robot, replace the contents of `robot.js`, the model in `media/` and the pictures in `img/`.
The joint positions under `model.kin` in `robot.js` belong to ECLIPSE and need new values for a new robot.

## Run it locally

```
python3 -m http.server
```

Then open http://localhost:8000.

## Credits

The flow of the binder and its software chapter are adapted from Team 2910's 2025 tech brief for SPECTRE. 3D viewer built with [three.js](https://threejs.org).
