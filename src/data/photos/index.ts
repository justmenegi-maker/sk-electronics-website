import { applePhotosA } from './apple-a';
import { applePhotosB } from './apple-b';
import { applePhotosC } from './apple-c';
import { applePhotosD } from './apple-d';
import { vivoPhotosA } from './vivo-a';
import { vivoPhotosB } from './vivo-b';
import { oppoPhotosA } from './oppo-a';
import { oppoPhotosB } from './oppo-b';
import { redmiPhotosA } from './redmi-a';
import { redmiPhotosB } from './redmi-b';

/**
 * Base64 product images, keyed by item ID.
 * Each item shows a drawn product image in its own colour. No brand photos are used.
 */
export const itemPhotos: Record<string, string> = {
  ...applePhotosA,
  ...applePhotosB,
  ...applePhotosC,
  ...applePhotosD,
  ...vivoPhotosA,
  ...vivoPhotosB,
  ...oppoPhotosA,
  ...oppoPhotosB,
  ...redmiPhotosA,
  ...redmiPhotosB,
};
