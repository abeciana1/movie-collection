import {
  chooseRegionContrast,
  FALLBACK,
  type ContrastChoice,
} from "@/lib/helpers/fg-bg";

type GradientStops = ReadonlyArray<
  readonly [number, number]
>;

const horizontal = [
  [0, 0.7],
  [0.35, 0.5],
  [0.65, 0.15],
  [1, 0],
] as const;

const vertical = [
  [0, 0.65],
  [0.5, 0.1],
  [1, 0],
] as const;

const stopsCss = (stops: GradientStops): string => {
  return stops
    .map(
      ([position, opacity]) =>
        `rgba(0, 0, 0, ${opacity}) ${position * 100}%`
    )
    .join(", ");
};

export const backdropGradient = [
  `linear-gradient(to right, ${stopsCss(horizontal)})`,
  `linear-gradient(to top, ${stopsCss(vertical)})`,
].join(", ");

const paintGradient = (
  ctx: CanvasRenderingContext2D,
  gradient: CanvasGradient,
  stops: GradientStops
): void => {
  for (const [position, opacity] of stops) {
    gradient.addColorStop(
      position,
      `rgba(0, 0, 0, ${opacity})`
    );
  }

  ctx.fillStyle = gradient;

  ctx.fillRect(
    0,
    0,
    ctx.canvas.width,
    ctx.canvas.height
  );
};

export const sampleBackdrop = (
  image: HTMLImageElement,
  textContainer: HTMLElement
): ContrastChoice => {
  const rect = image.getBoundingClientRect();
  const box = textContainer.getBoundingClientRect();

  if (
    !image.complete ||
    !image.naturalWidth ||
    !image.naturalHeight ||
    !rect.width ||
    !rect.height ||
    !box.width ||
    !box.height
  ) {
    return FALLBACK;
  }

  const canvas = document.createElement("canvas");

  const density = Math.min(
    window.devicePixelRatio || 1,
    2,
    1280 / box.width,
    600 / box.height
  );

  canvas.width = Math.ceil(box.width * density);
  canvas.height = Math.ceil(box.height * density);

  const ctx = canvas.getContext("2d", {
    alpha: false,
    willReadFrequently: true,
  });

  if (!ctx) return FALLBACK;

  const scaleX = canvas.width / box.width;
  const scaleY = canvas.height / box.height;

  const left = (rect.left - box.left) * scaleX;
  const top = (rect.top - box.top) * scaleY;

  const width = rect.width * scaleX;
  const height = rect.height * scaleY;

  // Reproduce object-cover
  const cover = Math.max(
    rect.width / image.naturalWidth,
    rect.height / image.naturalHeight
  );

  const imageWidth = image.naturalWidth * cover * scaleX;
  const imageHeight = image.naturalHeight * cover * scaleY;

  // Paint the background
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Reproduce object-center
  ctx.drawImage(
    image,
    left + (width - imageWidth) / 2,
    top + (height - imageHeight) / 2,
    imageWidth,
    imageHeight
  );

  // Apply vertical gradient
  paintGradient(
    ctx,
    ctx.createLinearGradient(
      0,
      top + height,
      0,
      top
    ),
    vertical
  );

  // Apply horizontal gradient
  paintGradient(
    ctx,
    ctx.createLinearGradient(
      left,
      0,
      left + width,
      0
    ),
    horizontal
  );

  // Retrieve the resulting pixel colors
  const pixels = ctx.getImageData(
    0,
    0,
    canvas.width,
    canvas.height
  );

  return chooseRegionContrast(pixels.data);
};

export const watchBackdrop = (
  textContainer: HTMLElement,
  update: (choice: ContrastChoice) => void
): (() => void) => {
  const root = textContainer.closest("[data-backdrop]");

  const image = root?.querySelector<HTMLImageElement>(
    "[data-backdrop-art] img"
  );

  if (!image) {
    update(FALLBACK);
    return () => {};
  }

  let frame = 0;
  let active = true;

  const schedule = () => {
    if (!active) return;

    cancelAnimationFrame(frame);

    frame = requestAnimationFrame(() => {
      if (!textContainer.getClientRects().length) {
        return;
      }

      try {
        const choice = sampleBackdrop(
          image,
          textContainer
        );

        update(choice);
      } catch {
        update(FALLBACK);
      }
    });
  };

  const observer = new ResizeObserver(schedule);

  observer.observe(image);
  observer.observe(textContainer);

  image.addEventListener("load", schedule);
  image.addEventListener("error", schedule);

  window.addEventListener("resize", schedule);

  document.fonts?.ready.then(schedule);

  schedule();

  return () => {
    active = false;

    cancelAnimationFrame(frame);

    observer.disconnect();

    image.removeEventListener("load", schedule);
    image.removeEventListener("error", schedule);

    window.removeEventListener("resize", schedule);
  };
};