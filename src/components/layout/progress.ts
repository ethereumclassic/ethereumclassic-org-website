// A page with no same-origin referrer reads no storage, since the first sessionStorage read at
// first paint can block the main thread for up to a second.

const KEY = "etc-progress";

export const progressScript = `(()=>{const w=window,l=location,s=sessionStorage,e=document.currentScript.previousElementSibling,k="${KEY}";let n=0,v=0,t;const p=x=>e.dataset.p=x,run=()=>{e.dataset.p!="run"&&(p(""),e.offsetWidth,p("run"))},end=()=>{clearTimeout(t);v=0;e.dataset.p=="run"&&p("done")},forget=()=>{try{s.removeItem(k)}catch{}},go=()=>{v=1;run();try{s.setItem(k,Date.now())}catch{}clearTimeout(t);t=setTimeout(()=>{end();forget()},12e3)},own=u=>new URL(u,l.href).origin==l.origin;w.etcProgress={start(){n++;run()},done(){n&&n--;setTimeout(()=>{n||v||end()})}};if(w.navigation)navigation.addEventListener("navigate",x=>{x.destination.sameDocument||x.hashChange||x.downloadRequest!=null||!own(x.destination.url)||go()});else{addEventListener("click",x=>{const a=x.target.closest&&x.target.closest("a[href]");if(!a||x.defaultPrevented||x.button||x.metaKey||x.ctrlKey||x.shiftKey||x.altKey||a.hasAttribute("download")||a.target&&a.target!="_self"||!own(a.href))return;const u=new URL(a.href);u.hash&&u.pathname+u.search==l.pathname+l.search||go()});addEventListener("submit",x=>{const f=x.target;x.defaultPrevented||f.target&&f.target!="_self"||!own(x.submitter&&x.submitter.formAction||f.action)||go()})}const arrive=()=>{const r=document.referrer;if(!r||!own(r))return;let a;try{a=s.getItem(k)}catch{}forget();if(a&&Date.now()-a<3e4){e.style.transition="none";p("run");e.offsetWidth;e.style.transition="";p("done")}};"onpagereveal"in w?addEventListener("pagereveal",arrive,{once:!0}):arrive();addEventListener("pageshow",x=>{x.persisted&&(forget(),n=0,end())})})()`;

interface ProgressApi {
  start(): void;
  done(): void;
}

const api = () => (globalThis as { etcProgress?: ProgressApi }).etcProgress;

export const progress = {
  start: () => api()?.start(),
  done: () => api()?.done(),
};
