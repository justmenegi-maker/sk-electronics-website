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
import { appleThumbsA } from './apple-a';
import { appleThumbsB } from './apple-b';
import { appleThumbsC } from './apple-c';
import { appleThumbsD } from './apple-d';
import { vivoThumbsA } from './vivo-a';
import { vivoThumbsB } from './vivo-b';
import { oppoThumbsA } from './oppo-a';
import { oppoThumbsB } from './oppo-b';
import { redmiThumbsA } from './redmi-a';
import { redmiThumbsB } from './redmi-b';

/**
 * Base64 product images, keyed by item ID.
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

/**
 * Small base64 thumbnails for the same items, used in lists and cards.
 */
export const itemThumbs: Record<string, string> = {
  ...appleThumbsA,
  ...appleThumbsB,
  ...appleThumbsC,
  ...appleThumbsD,
  ...vivoThumbsA,
  ...vivoThumbsB,
  ...oppoThumbsA,
  ...oppoThumbsB,
  ...redmiThumbsA,
  ...redmiThumbsB,
};
