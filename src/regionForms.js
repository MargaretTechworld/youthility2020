export const REGIONAL_FORMS = {
  northern: 'https://forms.gle/qoeStQBmkDBja1Jg7',
  'north-west': 'https://forms.gle/4udNS6pAtZ4Qo54s7',
  eastern: 'https://forms.gle/2UbhoPhNDL4GbxpE8',
  southern: 'https://forms.gle/jRpAG2Waex8JMRUPA',
  'western-area': 'https://forms.gle/zNe2pfixMNXHt9o59',
};

export function isConfiguredFormUrl(value) {
  return typeof value === 'string' && /^https:\/\/(docs\.google\.com\/forms\/|forms\.gle\/)/i.test(value);
}