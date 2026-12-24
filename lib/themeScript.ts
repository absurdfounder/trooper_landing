export const THEME_STORAGE_KEY = 'trooper-theme';

/**
 * Runs in <head> before the first paint, so the page never flashes the wrong theme.
 * Light is the default for everyone. Dark is a choice, kept until the visitor changes it.
 */
export const THEME_SCRIPT = `(function(){var t='light';try{if(localStorage.getItem('${THEME_STORAGE_KEY}')==='dark')t='dark'}catch(e){}document.documentElement.dataset.theme=t})();`;
