import { useEffect, useRef, useState } from "react";

const readingPause = 3000;
const mobileSlideSeconds = 1;
const desktopCardsPerSecond = 1 / 11.5;
const hoverCardsPerSecond = 0.0026;

// Recover the easing phase from the rail so a swipe or resize can interrupt it.
function advanceMobile(position, visible, dt) {
  const offset = (visible - 1) / 2;
  const center = position + offset;
  const start = Math.floor(center);
  const phase = Math.acos(1 - 2 * (center - start)) / Math.PI;
  const progress = Math.min(1, phase + dt / mobileSlideSeconds);
  return start - offset + (1 - Math.cos(progress * Math.PI)) / 2;
}

export default function useProjectLoop(size, expanded) {
  const track = useRef(null);
  const api = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const rail = track.current;
    const cards = Array.from(rail.children);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(hover: none)");
    let centeredCard, wakeTimer;
    let position = 0, step, visible, previous, frame, target, drag;
    let inView = false, hovering = false, reading = false;
    let lastIndex = -1, lastFloor = -1, speed = desktopCardsPerSecond, holdUntil = 0;
    const wrap = value => ((value % size) + size) % size;

    // Use the existing animation position, without measuring cards on every frame.
    function updateCenter() {
      if (!touch.matches || reduced.matches || !inView || drag || target != null) return;
      const center = position + (visible - 1) / 2;
      const nearest = Math.round(center);
      const card = cards[wrap(nearest)];
      if (card === centeredCard || center !== nearest) return;
      centeredCard?.classList.remove("centered");
      centeredCard = card;
      card.classList.add("centered");
      holdUntil = performance.now() + readingPause;
    }

    // Reposition only fully exited cards. Each project keeps a single focusable DOM node.
    function draw() {
      const offset = wrap(position);
      const floor = Math.floor(offset);
      if (floor !== lastFloor) {
        cards.forEach((card, index) => {
          card.style.translate = index < floor ? size * step + "px" : "";
        });
        lastFloor = floor;
      }
      rail.style.transform = "translate3d(" + (-offset * step) + "px,0,0)";
      updateCenter();
      const index = wrap(Math.round(position));
      if (index !== lastIndex) {
        setCurrent(index);
        lastIndex = index;
      }
    }

    function tick(now) {
      frame = null;
      const dt = Math.min((now - previous) / 1000, .05);
      previous = now;
      if (target != null) {
        position += (target - position) * (1 - Math.exp(-13 * dt));
        if (Math.abs(position - target) < .001 || reduced.matches) {
          position = target;
          target = null;
        }
        draw();
      } else if (!reading && !drag && !reduced.matches && now > holdUntil) {
        if (touch.matches) {
          position = advanceMobile(position, visible, dt);
        } else {
          const desiredSpeed = hovering ? hoverCardsPerSecond : desktopCardsPerSecond;
          speed += (desiredSpeed - speed) * (1 - Math.exp(-14 * dt));
          position += dt * speed;
        }
        draw();
      }
      schedule();
    }

    function schedule() {
      if (frame || !inView) return;
      clearTimeout(wakeTimer);
      if (target == null) {
        if (reading || drag || reduced.matches) return;
        const remaining = holdUntil - performance.now();
        if (remaining > 0) {
          previous = null;
          wakeTimer = setTimeout(schedule, remaining);
          return;
        }
      }
      if (!previous) previous = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function go(to) {
      target = to;
      holdUntil = touch.matches ? performance.now() + readingPause : 0;
      schedule();
    }

    function reveal(index) {
      const distance = wrap(index - Math.floor(position));
      const start = Math.floor(position) + distance;
      if (start < position || start > position + visible - 1) {
        const backwards = start > position ? start - size : start;
        const forwards = start - visible + 1;
        go(distance === 0 || position - backwards < forwards - position ? backwards : forwards);
      } else target = null;
    }

    function measure() {
      const styles = getComputedStyle(rail);
      visible = Number(styles.getPropertyValue("--count"));
      const width = (rail.getBoundingClientRect().width + parseFloat(styles.columnGap)) / visible;
      if (step === width) return;
      step = width;
      lastFloor = -1;
      draw();
      const active = cards.findIndex(card => card.contains(document.activeElement) || card.querySelector('[aria-expanded="true"]'));
      if (active >= 0) reveal(active);
    }

    api.current = {
      move(direction) {
        go(Math.round(target ?? position) + direction);
      },
      hover(value) { hovering = value; },
      focus(index) {
        reading = true;
        reveal(index);
      },
      resume() {
        reading = false;
        schedule();
      },
      start(x) {
        target = null;
        drag = { x, position };
      },
      swipe(x) {
        if (!drag) return;
        position = drag.position + (drag.x - x) / step;
        draw();
      },
      end() {
        if (!drag) return;
        const delta = position - drag.position;
        drag = null;
        if (Math.abs(delta) > .12) {
          go(delta > 0 ? Math.ceil(position) : Math.floor(position));
          return true;
        }
        go(Math.round(position));
        return false;
      },
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(rail);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateCenter();
      if (inView) schedule();
    });
    observer.observe(rail.parentElement);
    function motionChanged() {
      centeredCard?.classList.remove("centered");
      centeredCard = null;
      if (reduced.matches) go(Math.round(position));
      else {
        updateCenter();
        schedule();
      }
    }
    reduced.addEventListener("change", motionChanged);
    touch.addEventListener("change", motionChanged);
    return () => {
      centeredCard?.classList.remove("centered");
      clearTimeout(wakeTimer);
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      reduced.removeEventListener("change", motionChanged);
      touch.removeEventListener("change", motionChanged);
    };
  }, [size]);

  useEffect(() => {
    if (expanded != null) api.current.focus(expanded);
    else api.current.resume();
  }, [expanded]);

  return { track, current, api };
}
