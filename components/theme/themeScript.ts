// Script exécuté avant le premier paint : lit le thème persisté et pose
// data-theme sur <html>, ce qui fixe --hs-bg/--hs-fg → aucun flash au chargement.
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('hs-theme');document.documentElement.dataset.theme=t==='dark'?'dark':'light';}catch(e){document.documentElement.dataset.theme='light';}})();`;
