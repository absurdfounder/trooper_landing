export const THEME_STORAGE_KEY = 'trooper-theme';
/** The system setting at the moment the visitor made their choice. */
export const THEME_SYSTEM_KEY = 'trooper-theme-sys';

/** Runs in <head> before the first paint, so the page never flashes the wrong theme. */
export const THEME_SCRIPT = `(function(){var t='light';try{var y=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';t=y;var k='${THEME_STORAGE_KEY}',q='${THEME_SYSTEM_KEY}',s=localStorage.getItem(k);if(s==='light'||s==='dark'){if(localStorage.getItem(q)===y){t=s}else{localStorage.removeItem(k);localStorage.removeItem(q)}}}catch(e){}document.documentElement.dataset.theme=t})();`;
