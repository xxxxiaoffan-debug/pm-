import { PhotoSize } from '../types';

// 300 DPI standard
// 1 inch (25mm x 35mm) -> ~295 x 413 px
// 2 inch (33mm x 48mm) -> ~390 x 567 px
const SIZES = {
  [PhotoSize.ONE_INCH]: { width: 295, height: 413, mm: '25x35mm' },
  [PhotoSize.TWO_INCH]: { width: 390, height: 567, mm: '33x48mm' },
};

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

export const cropAndResizeImage = (
  base64Image: string,
  size: PhotoSize
): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = base64Image;
    img.onload = () => {
      const target = SIZES[size];
      const canvas = document.createElement('canvas');
      canvas.width = target.width;
      canvas.height = target.height;
      const ctx = canvas.getContext('2d');

      if (!ctx) return resolve(base64Image);

      // Calculate "Cover" fit
      const scale = Math.max(
        canvas.width / img.width,
        canvas.height / img.height
      );
      const x = canvas.width / 2 - (img.width / 2) * scale;
      const y = canvas.height / 2 - (img.height / 2) * scale;

      // Fill background white just in case
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.drawImage(
        img,
        x,
        y,
        img.width * scale,
        img.height * scale
      );

      resolve(canvas.toDataURL('image/jpeg', 0.95));
    };
  });
};

export const downloadImage = (dataUrl: string, filename: string) => {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
