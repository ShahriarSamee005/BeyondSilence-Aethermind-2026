/**
 * Tiny inline script for pages rendered OUTSIDE the next-themes provider
 * (root `/` redirect and the global 404). It applies the saved theme class
 * before first paint so dark-mode users don't see a light flash.
 * Mirrors next-themes' storage key (`theme`) and values.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme')||'system';var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var c=document.documentElement.classList;c.add(d?'dark':'light');document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}})();`;
