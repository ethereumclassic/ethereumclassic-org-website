// iOS Safari loses the scroll on Back. The place goes in sessionStorage, as WebKit writes history
// state set in pagehide to the wrong entry. Restored at parse and again on pageshow, which may
// never fire.

export const keepPlaceScript = `(()=>{const w=window,l=location,s=sessionStorage,k=()=>"etc-place:"+l.pathname+l.search+l.hash;let y,on=!0;const look=()=>{on&&y!=null&&Math.abs(w.scrollY-y)>10&&w.scrollTo({top:y,behavior:"instant"})},back=()=>{try{const v=s.getItem(k());y=v==null?null:+v}catch{}};addEventListener("pagehide",()=>{try{s.setItem(k(),Math.round(w.scrollY))}catch{}});for(const e of["touchstart","wheel","keydown","pointerdown"])addEventListener(e,()=>{on=!1},{passive:!0});const n=performance.getEntriesByType("navigation")[0];if(n&&n.type=="back_forward"){back();addEventListener("DOMContentLoaded",()=>{look();setTimeout(look,300)})}addEventListener("pageshow",x=>{if(x.persisted){on=!0;back()}look();setTimeout(look,150);setTimeout(()=>{look();on=!1},700)})})()`;
