/** Total frames in /public/frames (ezgif-frame-001 … ezgif-frame-240) */
export const FRAME_COUNT = 240;

export function frameSrc(index: number): string {
  const n = Math.min(FRAME_COUNT, Math.max(1, index + 1));
  return `/frames/ezgif-frame-${String(n).padStart(3, "0")}.jpg`;
}

export function preloadFrames(
  onProgress?: (loaded: number, total: number) => void,
): Promise<HTMLImageElement[]> {
  let loaded = 0;
  const bump = () => {
    loaded += 1;
    onProgress?.(loaded, FRAME_COUNT);
  };

  return Promise.all(
    Array.from({ length: FRAME_COUNT }, (_, i) => {
      return new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          bump();
          resolve(img);
        };
        img.onerror = () =>
          reject(new Error(`Failed to load ${frameSrc(i)}`));
        img.src = frameSrc(i);
      });
    }),
  );
}
