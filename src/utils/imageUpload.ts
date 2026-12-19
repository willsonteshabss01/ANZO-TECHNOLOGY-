const MAX_DIMENSION = 480;
const MAX_DATA_URL_LENGTH = 160000;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read the selected image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image from gallery.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Unsupported or corrupted image file.'));
    img.src = src;
  });
}

/**
 * Compresses an uploaded gallery image (logo/icon/preview) client-side
 * so it stays sharp on mobile/desktop while fitting safely inside Firestore.
 */
export async function compressGalleryLogo(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (PNG, JPG, WebP, or SVG).');
  }

  const rawDataUrl = await readFileAsDataUrl(file);

  // Small SVG logos can stay vector if within bounds
  if (file.type === 'image/svg+xml' && rawDataUrl.length <= MAX_DATA_URL_LENGTH) {
    return rawDataUrl;
  }

  const img = await loadImage(rawDataUrl);
  const attempts: Array<{ maxDim: number; quality: number; mime: string }> = [
    { maxDim: MAX_DIMENSION, quality: 0.85, mime: 'image/webp' },
    { maxDim: 400, quality: 0.78, mime: 'image/webp' },
    { maxDim: 360, quality: 0.8, mime: 'image/png' },
    { maxDim: 360, quality: 0.78, mime: 'image/jpeg' },
    { maxDim: 280, quality: 0.72, mime: 'image/jpeg' },
    { maxDim: 220, quality: 0.65, mime: 'image/jpeg' },
  ];

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to process image in this browser.');
  }

  for (const attempt of attempts) {
    const scale = Math.min(1, attempt.maxDim / Math.max(img.width || 1, img.height || 1));
    const width = Math.max(1, Math.round((img.width || 1) * scale));
    const height = Math.max(1, Math.round((img.height || 1) * scale));

    canvas.width = width;
    canvas.height = height;
    ctx.clearRect(0, 0, width, height);

    // Fill white backdrop for JPEG so transparent PNG logos never turn black
    if (attempt.mime === 'image/jpeg') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);
    }

    ctx.drawImage(img, 0, 0, width, height);
    const output = canvas.toDataURL(attempt.mime, attempt.quality);
    if (output.length <= MAX_DATA_URL_LENGTH && output.startsWith('data:image/')) {
      return output;
    }
  }

  throw new Error('Image is too large even after compression. Please pick a simpler logo image.');
}
