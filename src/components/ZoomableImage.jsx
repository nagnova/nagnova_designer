import { useCallback, useEffect, useRef, useState } from "react";

const ZOOM_MIN = 1;
const ZOOM_MAX = 5;
const ZOOM_STEP = 1.6;
const ZOOM_TAP = 2.5;
const INITIAL_VIEW = { s: 1, x: 0, y: 0 };

// Keep the zoomed image inside the viewport: center it when it is smaller
// than the box, otherwise stop panning at its edges.
function clampView(scale, x, y, box, aspect) {
  const s = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, scale));
  const imageWidth = Math.min(box.width, box.height * aspect);
  const imageHeight = imageWidth / aspect;
  const offsetX = (box.width - imageWidth) / 2;
  const offsetY = (box.height - imageHeight) / 2;
  const fit = (value, size, boxSize, offset) =>
    size * s <= boxSize
      ? (boxSize - size * s) / 2 - s * offset
      : Math.min(-s * offset, Math.max(boxSize - s * (offset + size), value));
  return {
    s,
    x: fit(x, imageWidth, box.width, offsetX),
    y: fit(y, imageHeight, box.height, offsetY),
  };
}

export default function ZoomableImage({ src, hdSrc, alt, width, height, labels, onSwipe }) {
  const boxRef = useRef(null);
  const viewRef = useRef(INITIAL_VIEW);
  const pointers = useRef(new Map());
  const gesture = useRef(null);
  const [view, setView] = useState(INITIAL_VIEW);
  const [interacting, setInteracting] = useState(false);
  const [hdReady, setHdReady] = useState(false);
  const aspect = width / height;

  const commit = useCallback((next) => {
    viewRef.current = next;
    setView(next);
  }, []);

  const zoomAt = useCallback(
    (nextScale, pointX, pointY) => {
      const box = boxRef.current?.getBoundingClientRect();
      if (!box) return;
      const { s, x, y } = viewRef.current;
      const scale = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, nextScale));
      commit(
        clampView(
          scale,
          pointX - (scale * (pointX - x)) / s,
          pointY - (scale * (pointY - y)) / s,
          box,
          aspect,
        ),
      );
    },
    [aspect, commit],
  );

  const zoomBy = useCallback(
    (factor) => {
      const box = boxRef.current?.getBoundingClientRect();
      if (box) zoomAt(viewRef.current.s * factor, box.width / 2, box.height / 2);
    },
    [zoomAt],
  );

  const reset = useCallback(() => commit(INITIAL_VIEW), [commit]);

  useEffect(() => {
    const box = boxRef.current;
    const onWheel = (event) => {
      event.preventDefault();
      const rect = box.getBoundingClientRect();
      zoomAt(
        viewRef.current.s * Math.exp(-event.deltaY * 0.0022),
        event.clientX - rect.left,
        event.clientY - rect.top,
      );
    };
    const onKeyDown = (event) => {
      if (event.key === "+" || event.key === "=") zoomBy(ZOOM_STEP);
      if (event.key === "-" || event.key === "_") zoomBy(1 / ZOOM_STEP);
      if (event.key === "0") reset();
    };
    const onResize = () => {
      const { s, x, y } = viewRef.current;
      commit(clampView(s, x, y, box.getBoundingClientRect(), aspect));
    };
    // Safari (iOS) fires its own pinch events: stop them zooming the page.
    const preventGesture = (event) => event.preventDefault();
    box.addEventListener("gesturestart", preventGesture);
    box.addEventListener("gesturechange", preventGesture);
    box.addEventListener("wheel", onWheel, { passive: false });
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      box.removeEventListener("wheel", onWheel);
      box.removeEventListener("gesturestart", preventGesture);
      box.removeEventListener("gesturechange", preventGesture);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [zoomAt, zoomBy, reset, commit, aspect]);

  const localPoint = (event) => {
    const rect = boxRef.current.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  function handlePointerDown(event) {
    boxRef.current.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, localPoint(event));
    setInteracting(true);
    const points = [...pointers.current.values()];
    if (points.length === 1) {
      gesture.current = {
        type: "pan",
        start: points[0],
        last: points[0],
        moved: false,
      };
    } else if (points.length === 2) {
      const [a, b] = points;
      gesture.current = {
        type: "pinch",
        distance: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
        view: viewRef.current,
      };
    }
  }

  function handlePointerMove(event) {
    if (!pointers.current.has(event.pointerId)) return;
    const point = localPoint(event);
    pointers.current.set(event.pointerId, point);
    const current = gesture.current;
    const box = boxRef.current.getBoundingClientRect();

    if (current?.type === "pinch" && pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const { s, x, y } = current.view;
      const scale = Math.min(
        ZOOM_MAX,
        Math.max(ZOOM_MIN, (s * distance) / current.distance),
      );
      commit(
        clampView(
          scale,
          current.mid.x - (scale * (current.mid.x - x)) / s + (mid.x - current.mid.x),
          current.mid.y - (scale * (current.mid.y - y)) / s + (mid.y - current.mid.y),
          box,
          aspect,
        ),
      );
    } else if (current?.type === "pan") {
      if (Math.hypot(point.x - current.start.x, point.y - current.start.y) > 6) {
        current.moved = true;
      }
      const { s, x, y } = viewRef.current;
      if (s > 1) {
        commit(
          clampView(
            s,
            x + point.x - current.last.x,
            y + point.y - current.last.y,
            box,
            aspect,
          ),
        );
      }
      current.last = point;
    }
  }

  function handlePointerUp(event) {
    if (!pointers.current.has(event.pointerId)) return;
    const point = localPoint(event);
    pointers.current.delete(event.pointerId);
    const current = gesture.current;

    if (current?.type === "pan" && pointers.current.size === 0) {
      const dx = point.x - current.start.x;
      const dy = point.y - current.start.y;
      if (!current.moved) {
        if (viewRef.current.s > 1) reset();
        else zoomAt(ZOOM_TAP, point.x, point.y);
      } else if (
        viewRef.current.s === 1 &&
        Math.abs(dx) > 60 &&
        Math.abs(dx) > Math.abs(dy)
      ) {
        onSwipe(dx < 0 ? 1 : -1);
      }
    }

    if (pointers.current.size === 1) {
      const [remaining] = pointers.current.values();
      gesture.current = {
        type: "pan",
        start: remaining,
        last: remaining,
        moved: true,
      };
    } else if (pointers.current.size === 0) {
      gesture.current = null;
      setInteracting(false);
    }
  }

  const zoomed = view.s > 1.01;

  return (
    <>
      <div
        ref={boxRef}
        className={`zoom-area${zoomed ? " is-zoomed" : ""}${
          interacting ? " is-interacting" : ""
        }`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          className="zoom-content"
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})`,
          }}
        >
          <img
            className="zoom-image"
            src={src}
            alt={alt}
            width={width}
            height={height}
            draggable="false"
          />
          <img
            className={`zoom-image is-hd${hdReady ? " is-ready" : ""}`}
            src={hdSrc}
            alt=""
            aria-hidden="true"
            draggable="false"
            onLoad={() => setHdReady(true)}
          />
        </div>
      </div>
      <div className="zoom-controls">
        <button
          type="button"
          aria-label={labels.zoomOut}
          aria-disabled={!zoomed}
          onClick={() => zoomed && zoomBy(1 / ZOOM_STEP)}
        >
          <span aria-hidden="true">−</span>
        </button>
        <output className="zoom-level" aria-live="off">
          {Math.round(view.s * 100)}%
        </output>
        <button
          type="button"
          aria-label={labels.zoomIn}
          aria-disabled={view.s >= ZOOM_MAX}
          onClick={() => view.s < ZOOM_MAX && zoomBy(ZOOM_STEP)}
        >
          <span aria-hidden="true">+</span>
        </button>
        <button
          type="button"
          className="zoom-fit"
          aria-label={labels.zoomReset}
          aria-disabled={!zoomed}
          onClick={reset}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
          </svg>
        </button>
      </div>
    </>
  );
}
