export const MOTION_KEY = "twl-motion";

/**
 * Runs in <head> before first paint. The visitor's own choice wins,
 * then the operating system's reduced motion setting.
 */
export const motionScript = `(function(){var d=document.documentElement,m;try{m=localStorage.getItem("${MOTION_KEY}")}catch(e){}if(m!=="full"&&m!=="reduced")m=matchMedia("(prefers-reduced-motion: reduce)").matches?"reduced":"full";d.dataset.motion=m})()`;
