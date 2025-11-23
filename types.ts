export enum PhotoSize {
  ONE_INCH = '1寸',
  TWO_INCH = '2寸',
}

export enum BackgroundColor {
  WHITE = '#FFFFFF',
  BLUE = '#438EDB',
  RED = '#C41E3A',
  GREY = '#F2F2F2',
}

export interface ProcessedImage {
  original: string;
  processed: string | null;
  finalUrl: string | null;
}

export interface AppState {
  step: 'upload' | 'editor' | 'result';
  isLoading: boolean;
  error: string | null;
}
