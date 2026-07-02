import 'piccolore';
import { q as decodeKey } from './chunks/astro/server_CZxa_ltZ.mjs';
import 'clsx';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/astro-designed-error-pages_BFhrVcmh.mjs';
import 'es-module-lexer';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///home/code/Desktop/aware/landing/","cacheDir":"file:///home/code/Desktop/aware/landing/node_modules/.astro/","outDir":"file:///home/code/Desktop/aware/landing/dist/","srcDir":"file:///home/code/Desktop/aware/landing/src/","publicDir":"file:///home/code/Desktop/aware/landing/public/","buildClientDir":"file:///home/code/Desktop/aware/landing/dist/client/","buildServerDir":"file:///home/code/Desktop/aware/landing/dist/server/","adapterName":"@astrojs/vercel","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image\\/?$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.BPaNjRNh.css"}],"routeData":{"route":"/about","isIndex":false,"type":"page","pattern":"^\\/about\\/?$","segments":[[{"content":"about","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/about.astro","pathname":"/about","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.BPaNjRNh.css"}],"routeData":{"route":"/all","isIndex":false,"type":"page","pattern":"^\\/all\\/?$","segments":[[{"content":"all","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/all.astro","pathname":"/all","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.BPaNjRNh.css"},{"type":"inline","content":".article-content{font-family:var(--font-body);font-size:1rem;line-height:1.8;color:var(--on-surface)}@media(min-width:640px){.article-content{font-size:1.125rem}}.article-content p{margin-bottom:1.5rem;color:var(--on-surface)}.article-content h2,.article-content h3{font-family:var(--font-display);font-weight:700;color:var(--primary);margin-top:2.5rem;margin-bottom:1rem}.article-content blockquote{border-left:4px solid var(--secondary);padding-left:1.25rem;font-family:var(--font-display);font-style:italic;font-size:1.15rem;margin:1.5rem 0;color:var(--primary)}@media(min-width:640px){.article-content blockquote{padding-left:1.5rem;font-size:1.35rem;margin:2rem 0}}.article-content ul,.article-content ol{margin:1.5rem 0;padding-left:2rem}.article-content li{margin-bottom:.5rem;color:var(--on-surface)}.article-content img{max-width:100%;border-radius:var(--radius-md);margin:2rem 0;transition:transform .4s ease,box-shadow .4s ease,opacity .4s ease}.article-content img:hover{transform:scale(1.01);box-shadow:var(--shadow-hover)}\n"}],"routeData":{"route":"/posts/[slug]","isIndex":false,"type":"page","pattern":"^\\/posts\\/([^/]+?)\\/?$","segments":[[{"content":"posts","dynamic":false,"spread":false}],[{"content":"slug","dynamic":true,"spread":false}]],"params":["slug"],"component":"src/pages/posts/[slug].astro","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.BPaNjRNh.css"}],"routeData":{"route":"/subscribe","isIndex":false,"type":"page","pattern":"^\\/subscribe\\/?$","segments":[[{"content":"subscribe","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/subscribe.astro","pathname":"/subscribe","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.BPaNjRNh.css"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["/home/code/Desktop/aware/landing/src/pages/about.astro",{"propagation":"none","containsHead":true}],["/home/code/Desktop/aware/landing/src/pages/all.astro",{"propagation":"none","containsHead":true}],["/home/code/Desktop/aware/landing/src/pages/index.astro",{"propagation":"none","containsHead":true}],["/home/code/Desktop/aware/landing/src/pages/posts/[slug].astro",{"propagation":"none","containsHead":true}],["/home/code/Desktop/aware/landing/src/pages/subscribe.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astro-page:src/pages/about@_@astro":"pages/about.astro.mjs","\u0000@astro-page:src/pages/all@_@astro":"pages/all.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astro-page:src/pages/posts/[slug]@_@astro":"pages/posts/_slug_.astro.mjs","\u0000@astro-page:src/pages/subscribe@_@astro":"pages/subscribe.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"pages/_image.astro.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_uMO1hqgF.mjs","/home/code/Desktop/aware/landing/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_MXkcIfLQ.mjs","/home/code/Desktop/aware/landing/src/layouts/BaseLayout.astro?astro&type=script&index=0&lang.ts":"_astro/BaseLayout.astro_astro_type_script_index_0_lang.BfFFVTi4.js","/home/code/Desktop/aware/landing/src/pages/subscribe.astro?astro&type=script&index=0&lang.ts":"_astro/subscribe.astro_astro_type_script_index_0_lang.CLvyVPl5.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["/home/code/Desktop/aware/landing/src/layouts/BaseLayout.astro?astro&type=script&index=0&lang.ts","(function(){const l=document.documentElement,s=document.getElementById(\"theme-toggle\"),a=s?.querySelector(\".material-symbols-outlined\"),o=document.getElementById(\"mobile-toggle\"),n=document.getElementById(\"nav-links\"),c=document.getElementById(\"nav-overlay\");function t(e){l.classList.toggle(\"dark-mode\",e),a&&(a.textContent=e?\"light_mode\":\"dark_mode\"),s&&s.setAttribute(\"aria-label\",e?\"Activar modo claro\":\"Activar modo oscuro\");try{localStorage.setItem(\"theme\",e?\"dark\":\"light\")}catch{}}try{const e=localStorage.getItem(\"theme\");e===\"dark\"?t(!0):e===\"light\"?t(!1):window.matchMedia(\"(prefers-color-scheme: dark)\").matches&&t(!0)}catch{t(!1)}try{window.matchMedia(\"(prefers-color-scheme: dark)\").addEventListener(\"change\",function(e){localStorage.getItem(\"theme\")||t(e.matches)})}catch{}s?.addEventListener(\"click\",function(){t(!l.classList.contains(\"dark-mode\"))});function d(){n?.classList.add(\"is-open\"),c&&(c.style.display=\"block\"),document.body.classList.add(\"nav-open\"),o&&(o.querySelector(\".material-symbols-outlined\").textContent=\"close\")}function i(){n?.classList.remove(\"is-open\"),c&&(c.style.display=\"none\"),document.body.classList.remove(\"nav-open\"),o&&(o.querySelector(\".material-symbols-outlined\").textContent=\"menu\")}o?.addEventListener(\"click\",function(){n?.classList.contains(\"is-open\")?i():d()}),c?.addEventListener(\"click\",i),document.addEventListener(\"keydown\",function(e){e.key===\"Escape\"&&n?.classList.contains(\"is-open\")&&i()}),n?.querySelectorAll(\".nav-link\").forEach(function(e){e.addEventListener(\"click\",i)})})();"],["/home/code/Desktop/aware/landing/src/pages/subscribe.astro?astro&type=script&index=0&lang.ts","(function(){const n=document.getElementById(\"subscribe-form\"),c=document.getElementById(\"subscribe-success\"),l=document.getElementById(\"success-message\"),s=document.getElementById(\"form-error\"),r=document.getElementById(\"error-text\"),e=document.getElementById(\"submit-btn\"),m=document.getElementById(\"subscribe-name\"),d=document.getElementById(\"subscribe-email\");n?.addEventListener(\"submit\",async function(u){u.preventDefault(),s.style.display=\"none\";const o=m?.value.trim(),i=d?.value.trim();if(!(!o||!i)){e.disabled=!0,e.innerHTML='<span class=\"material-symbols-outlined\" style=\"font-size:20px;\">mail</span> Suscribiendo...';try{const a=await fetch(\"https://ejemplo94.duckdns.org/api/subscribers\",{method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify({name:o,email:i})}),t=await a.json();if(a.ok)n.style.display=\"none\",c.style.display=\"block\",l.textContent=t?.message||\"Gracias por suscribirte.\";else{const y=Array.isArray(t?.error)?t.error.join(\", \"):t?.error||\"Error al suscribir.\";r.textContent=y,s.style.display=\"flex\"}}catch{r.textContent=\"Error de conexión. Intenta de nuevo.\",s.style.display=\"flex\"}e.disabled=!1,e.innerHTML='<span class=\"material-symbols-outlined\" style=\"font-size:20px;\">mail</span> Suscribirse al boletín'}})})();"]],"assets":["/_astro/about.BPaNjRNh.css"],"buildFormat":"directory","checkOrigin":true,"allowedDomains":[],"actionBodySizeLimit":1048576,"serverIslandNameMap":[],"key":"YfC+ZpMQL2VA944mLslVhcp3L2o/yqrIY0/3WCZiV4U="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
