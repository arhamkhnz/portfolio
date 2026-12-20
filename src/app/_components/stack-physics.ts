import { Bodies, Body, Composite, Constraint, Engine, Events, Query, Runner, Sleeping, Vector } from "matter-js";

const ceilingCategory = Body.nextCategory();

function desktopScene(stage: HTMLElement, content: HTMLElement, world: Composite) {
  const { clientWidth: width, clientHeight: height } = stage;
  const contentRect = content.getBoundingClientRect();
  const wall = { isStatic: true };
  const column = Bodies.rectangle(width / 2, height / 2, contentRect.width + 16, height + 200, wall);
  const ceiling = Bodies.rectangle(width / 2, -50, width + 200, 100, wall);
  ceiling.collisionFilter.category = ceilingCategory;
  Composite.add(world, [ceiling, column]);

  function release(body: Body, index: number) {
    const halfWidth = (body.bounds.max.x - body.bounds.min.x) / 2;
    const halfHeight = (body.bounds.max.y - body.bounds.min.y) / 2;
    const left = halfWidth + Math.random() * (column.bounds.min.x - 2 * halfWidth);
    const right = width - left;
    const sides = index % 2 === 0 ? [left, right] : [right, left];
    for (const x of sides) {
      // Check for room inside the viewport, then start the fall just above it.
      Body.setPosition(body, { x, y: halfHeight + 1 });
      if (Query.collides(body, world.bodies).length) continue;

      Body.setPosition(body, { x, y: -halfHeight - 16 });
      body.collisionFilter.mask = ~ceilingCategory;
      return true;
    }
    return false;
  }

  function contain(body: Body) {
    // Keep dragged badges from passing through walls between frames.
    const { min, max } = body.bounds;
    const left = body.position.x < width / 2;
    const dx = left
      ? Math.max(0, -min.x) + Math.min(0, column.bounds.min.x - max.x)
      : Math.max(0, column.bounds.max.x - min.x) + Math.min(0, width - max.x);
    // The ceiling becomes solid for each badge once it has fully entered.
    if (min.y >= 0) body.collisionFilter.mask = 0xffffffff;
    const entering = body.collisionFilter.mask === ~ceilingCategory;
    const dy = (entering ? 0 : Math.max(0, -min.y)) + Math.min(0, height - max.y);
    if (dx || dy) Body.translate(body, { x: dx, y: dy });
  }

  return { release, contain };
}

export function dropStack(stage: HTMLElement, signal: AbortSignal) {
  const engine = Engine.create({ enableSleeping: true });
  const runner = Runner.create();
  const blocks = Array.from(stage.querySelectorAll<HTMLElement>("[data-block]"));
  const content = stage.closest<HTMLElement>("#top");
  const { world } = engine;
  let bodies: Body[] = [];
  let desktop: ReturnType<typeof desktopScene> | undefined;
  let released = 0;
  let nextDrop = 0;
  let running = false;
  let drag: Constraint | null = null;
  let dragTarget: Vector;

  function start() {
    if (running) return;
    running = true;
    Runner.run(runner, engine);
  }

  function point(event: PointerEvent) {
    const bounds = stage.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(bounds.width, event.clientX - bounds.left)),
      y: Math.max(0, Math.min(bounds.height, event.clientY - bounds.top)),
    };
  }

  blocks.forEach((block, index) => {
    let origin: Vector;
    let moved = false;

    block.addEventListener(
      "pointerdown",
      (event) => {
        const body = bodies[index];
        if (!body || index >= released || drag || event.button !== 0) return;
        block.setPointerCapture(event.pointerId);
        moved = false;
        origin = point(event);
        dragTarget = origin;
        drag = Constraint.create({
          bodyB: body,
          pointA: origin,
          pointB: Vector.sub(origin, body.position),
          length: 0,
          stiffness: 0.16,
          damping: 0.12,
        });
        Composite.add(world, drag);
        Sleeping.set(body, false);
        start();
      },
      { signal },
    );

    block.addEventListener(
      "pointermove",
      (event) => {
        if (!drag || !block.hasPointerCapture(event.pointerId)) return;
        const position = point(event);
        if (Vector.magnitude(Vector.sub(position, origin)) > 3) moved = true;
        dragTarget = position;
        if (!desktop) drag.pointA = position;
        Sleeping.set(bodies[index], false);
      },
      { signal },
    );

    block.addEventListener(
      "lostpointercapture",
      () => {
        if (!drag || drag.bodyB !== bodies[index]) return;
        Composite.remove(world, drag);
        drag = null;
      },
      { signal },
    );

    block.addEventListener(
      "click",
      (event) => {
        const body = bodies[index];
        if (!body || index >= released || (event.detail && moved)) return;
        Sleeping.set(body, false);
        Body.setVelocity(body, { x: (Math.random() - 0.5) * 8, y: -13 });
        Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.09);
        start();
      },
      { signal },
    );
  });

  function reset() {
    const { clientWidth: width, clientHeight: height } = stage;
    const wall = { isStatic: true };
    Composite.clear(world, false);
    Engine.clear(engine);
    drag = null;
    desktop = content && getComputedStyle(stage).position === "fixed" ? desktopScene(stage, content, world) : undefined;
    released = 0;
    nextDrop = 0;
    const columns = Math.min(blocks.length, Math.max(2, Math.floor(width / 150)));
    bodies = blocks.map((block, index) => {
      block.style.removeProperty("transform");
      const x = ((index % columns) + 0.5) * (width / columns);
      const body = Bodies.rectangle(x, -60 - index * 105, block.offsetWidth, block.offsetHeight, {
        chamfer: { radius: block.offsetHeight / 2, quality: 12 },
        restitution: 0.42,
        friction: 0.55,
        frictionAir: 0.008,
        sleepThreshold: 120,
      });
      Body.setAngle(body, (Math.random() - 0.5) * 0.32);
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.012);
      Body.setVelocity(body, { x: (Math.random() - 0.5) * 2, y: 0 });
      return body;
    });
    Composite.add(world, [
      Bodies.rectangle(width / 2, height + 50, width + 200, 100, wall),
      Bodies.rectangle(-50, 0, 100, height * 2 + 2000, wall),
      Bodies.rectangle(width + 50, 0, 100, height * 2 + 2000, wall),
    ]);
    if (!desktop) {
      Composite.add(world, bodies);
      released = bodies.length;
    }
    start();
  }

  Events.on(engine, "beforeUpdate", () => {
    if (!desktop) return;
    if (drag) {
      // Limit the spring's reach so a fast pointer can't pull a badge through an obstacle.
      const anchor = Constraint.pointBWorld(drag);
      const delta = Vector.sub(dragTarget, anchor);
      const distance = Vector.magnitude(delta);
      drag.pointA = distance > 32 ? Vector.add(anchor, Vector.mult(delta, 32 / distance)) : dragTarget;
    }
    const now = engine.timing.timestamp;
    if (released === bodies.length || now < nextDrop) return;
    const body = bodies[released];
    if (!desktop.release(body, released)) return;
    Composite.add(world, body);
    released++;
    nextDrop = now + 180;
  });

  Events.on(engine, "afterUpdate", () => {
    for (let index = 0; index < released; index++) {
      const body = bodies[index];
      desktop?.contain(body);
      const { position, angle } = body;
      blocks[index].style.transform =
        `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%) rotate(${angle}rad)`;
    }
    if (!drag && bodies.every((body) => body.isSleeping)) {
      Runner.stop(runner);
      running = false;
    }
  });

  const observer = new ResizeObserver(reset);
  observer.observe(stage);
  blocks.forEach((block) => observer.observe(block));
  signal.addEventListener("abort", () => {
    observer.disconnect();
    Runner.stop(runner);
    Events.off(engine, "beforeUpdate");
    Events.off(engine, "afterUpdate");
    Composite.clear(world, false);
    Engine.clear(engine);
    blocks.forEach((block) => block.style.removeProperty("transform"));
  });
}
