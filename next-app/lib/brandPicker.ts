/**
 * Lets buttons outside the valuation form (the header's "Auto verkaufen")
 * open its brand list. On a page without the form, the request is stored
 * and the homepage form opens the list once it has loaded.
 */
export const OPEN_BRAND_PICKER_EVENT = 'mav:open-brand-picker';
const PENDING_KEY = 'mav_open_brand_picker';

export function requestBrandPicker(navigateHome: () => void) {
  if (document.getElementById('bewerten')) {
    window.dispatchEvent(new Event(OPEN_BRAND_PICKER_EVENT));
    return;
  }
  try {
    sessionStorage.setItem(PENDING_KEY, '1');
  } catch {
    // Storage blocked: the homepage still opens, just without the list.
  }
  navigateHome();
}

export function takePendingBrandPicker(): boolean {
  try {
    if (sessionStorage.getItem(PENDING_KEY) !== '1') return false;
    sessionStorage.removeItem(PENDING_KEY);
    return true;
  } catch {
    return false;
  }
}
