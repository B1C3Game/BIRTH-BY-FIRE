# Tabula Rasa Is Not Available

You have opened a new project.

The scene is empty.

There is no terrain. No player. No enemy. No music. No goal. No save file containing the record of an earlier mistake.

The transform reads:

```text
Position: (0, 0, 0)
Rotation: (0, 0, 0)
Scale:    (1, 1, 1)
```

This is the singularity.

Do not claim it.

## The first warning

The scene is not yours because it is empty.

No one owns a tabula rasa. You did not create emptiness. You arrived at a coordinate where the next decision has not yet been made.

The engine was already built. The language existed before you used it. The machine has a history. The electricity came from somewhere. Someone named the coordinate system. Someone decided that `(0, 0, 0)` would be called the origin.

You are not standing outside the world. You are standing at the point where its existing rules become your problem.

> "Do not be afraid," said 0. "I cannot grasp it either."

This was not comforting.

## The first object

You add a cube.

The cube is not neutral.

It has a material, a collision shape, a scale, a location, a name, a cost to render, and an effect on every object you add afterward. You have created a reference point. Future decisions will now be described in relation to it.

What if I told you that adding a predefined physical and visual object at `(0, 0, 0)` is a good idea?

Move the camera far enough and the cube becomes a breadcrumb. You can return to it. You can tell whether you moved, whether the world moved, whether you lost your orientation, or whether you are simply looking at the same thing from another angle.

Zero may be unstable. The baseline may move as the project, camera, scale, and observer change. The cube still gives the current framework something to move with. It is not the final origin of reality. It is a local anchor: good enough to navigate from until the evidence says you need a better one.

An empty space is treacherous because there is nothing to compare against. Without an object, motion can become invisible. You may think the camera is still when it is moving, think the world is moving when the camera is moving, or lose all sense of distance because nothing gives scale to the frame.

Even with a visual anchor, vectors do not carry their own meaning forever. `(1, 0, 0)` is a short step beside a cube, a meaningless rounding error beside a planet, and an enormous displacement inside a circuit. Direction and magnitude only become useful inside a chosen scale, frame, and rate of movement.

You may call it `Cube`.

This is allowed.

You may call it `final`.

This is also allowed, in the same sense that walking onto thin ice is allowed.

The first folder is already a culture. The first naming convention is already a doctrine. The first rule is already a boundary. The first ignored warning is already a future bug report with an unusually personal tone.

## The ground is also a decision

The cube does not need a plane underneath it to exist. The engine can store its transform indefinitely.

But if the cube is a dynamic physics object and gravity is enabled, it will fall. With no ground collider, no terrain, and no other surface to meet, it will keep falling until the engine's numerical limits, cleanup rules, or your patience become the ground.

If it is fixed in place instead, it does not fall. It becomes a reference marker rather than a physical participant. Neither setting is morally superior. They answer different questions: are you testing motion, or are you trying not to get lost?

This is why many game worlds are metaphorically flat earth. Not because game engines are incapable of spheres, but because a default world often assumes one global down direction, a flat or locally flat ground plane, and coordinates that stay convenient across the useful play area. Gravity points down. The floor catches you. The camera has an obvious horizon. This is an excellent approximation until the game needs a planet.

Then "down" stops being a universal vector. On a sphere, down points toward the planet's center, and up changes as the player moves across the surface. A building, camera, character, conveyor, and grid have to agree on the local frame before any of them can behave normally. The old coordinate system did not become false. It became too small for the job.

Dyson Sphere Program makes this visible. Its planets are spherical construction surfaces rather than one infinite plane. The game uses latitude-banded grids whose cell counts change from poles to equator, and buildings snap to the nearest band at a seam. It is not pretending that a planet is flat. It accepts that the grid has to change shape to wrap a sphere.

That is the actual lesson: a framework is allowed to be simple, local, and useful. It becomes dangerous only when you keep treating it as universal after the scale has changed.

## No blank world is identical

Two new projects can display the same empty scene and still not be the same tabula rasa.

They exist in different engines, on different machines, under different versions, for different people, with different defaults, histories, skills, fears, and expectations. Even the same project is not the same when opened twice. Time has passed. You have changed. The baseline has moved.

This does not mean beginning is impossible.

It means beginning is a leap of judgment.

You look at an incomplete world. You choose a first object. You accept that it will shape the second. You do not know the whole path. You begin anyway.

## The actual warning

Do not wait for a perfect zero. It is not coming.

Do not confuse an empty scene with freedom from consequence. It is only a scene where consequences have not accumulated enough to become visible.

Do not be frightened by this either. A project has to begin somewhere. A game has to place its first object. A person has to make a claim, choose a direction, and learn what the world does in response.

You are at `(0, 0, 0)` in another related `(0, 0, 0)`

The next object is yours to place.