export const REGIONAL_FORMS = {
  northern: 'NORTHERN_GOOGLE_FORM_URL',
  'north-west': 'NORTH_WEST_GOOGLE_FORM_URL',
  eastern: 'EASTERN_GOOGLE_FORM_URL',
  southern: 'SOUTHERN_GOOGLE_FORM_URL',
  'western-area': 'WESTERN_AREA_GOOGLE_FORM_URL',
};

export function isConfiguredFormUrl(value) {
  return typeof value === 'string' && /^https:\/\/(docs\.google\.com\/forms\/|forms\.gle\/)/i.test(value);
}