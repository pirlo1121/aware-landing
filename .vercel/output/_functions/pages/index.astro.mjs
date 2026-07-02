import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute, l as Fragment } from '../chunks/astro/server_CZxa_ltZ.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_B9sJeut6.mjs';
import { g as getPosts } from '../chunks/api_CVIf9rB7.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const posts = await getPosts();
  const featured = posts.data[0] ?? null;
  const latest = posts.data.slice(1, 4);
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Reflections & Insights", "description": "Explorations of the human condition, psychology, and philosophy." }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container"> <div class="page-header"> <div> <h1 class="page-title">Reflections & Insights</h1> <p style="font-size:1rem;color:var(--on-surface-variant);margin-top:0.25rem;">
Explorations of the human condition, psychology, and philosophy.
</p> </div> </div> ${posts.data.length === 0 && renderTemplate`<div style="text-align:center;padding:6rem 0;background:var(--surface-container-lowest);border-radius:var(--radius-lg);box-shadow:var(--shadow-low);"> <span class="material-symbols-outlined" style="font-size:48px;color:var(--outline-variant);margin-bottom:1rem;display:block;">article</span> <h3 style="font-size:1.5rem;margin-bottom:0.5rem;">No hay posts publicados</h3> <p style="color:var(--on-surface-variant);">Vuelve más tarde para leer nuevos artículos.</p> </div>`} ${featured && renderTemplate`<section class="hero-section animate-in"> <a${addAttribute(`/posts/${featured.slug}`, "href")} class="hero-image-wrapper"> <img class="hero-image"${addAttribute(featured.coverImage || "", "src")}${addAttribute(featured.title, "alt")} fetchpriority="high"> <div class="hero-image-overlay"></div> </a> <div class="hero-content"> <div class="hero-badges"> <span class="badge badge-secondary">Destacado</span> </div> <h2 class="hero-title"> <a${addAttribute(`/posts/${featured.slug}`, "href")}>${featured.title}</a> </h2> <p class="hero-excerpt"> ${featured.excerpt || "Descubre esta profunda reflexi\xF3n del autor sobre la condici\xF3n humana y la mente."} </p> <div class="hero-meta"> <div class="hero-author-avatar"> ${featured.author.name.charAt(0).toUpperCase()} </div> <div class="hero-author-info"> <p class="hero-author-name">${featured.author.name}</p> <p class="hero-author-date">${featured.publishedAt ? new Date(featured.publishedAt).toLocaleDateString("es") : new Date(featured.createdAt).toLocaleDateString("es")}</p> </div> <a${addAttribute(`/posts/${featured.slug}`, "href")} class="btn btn-primary" style="margin-left:auto;">Leer</a> </div> </div> </section>`} ${latest.length > 0 && renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": async ($$result3) => renderTemplate` <div style="margin-bottom:2rem;border-bottom:1px solid rgba(197,198,206,0.2);padding-bottom:1rem;"> <h2 style="font-family:var(--font-display);font-size:1.75rem;color:var(--primary);">Últimos Artículos</h2> </div> <div class="grid-bento section-gap"> ${latest.map((post) => renderTemplate`<article class="card animate-in"> <a${addAttribute(`/posts/${post.slug}`, "href")} class="card-image-wrapper"> <img class="card-image"${addAttribute(post.coverImage || "", "src")}${addAttribute(post.title, "alt")} loading="lazy"> <span class="card-badge">${post.tags?.[0] || "Reflexi\xF3n"}</span> </a> <div class="card-body"> <h3 class="card-title"> <a${addAttribute(`/posts/${post.slug}`, "href")}>${post.title}</a> </h3> <p class="card-excerpt"> ${post.excerpt || "Una exploraci\xF3n a fondo sobre nuevos conceptos del ser, de la mente y de la psicolog\xEDa moderna."} </p> <div class="card-meta"> <span> <span class="material-symbols-outlined" style="font-size:14px;vertical-align:middle;">person</span> ${" "}${post.author.name} </span> <span>${post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("es") : new Date(post.createdAt).toLocaleDateString("es")}</span> </div> <a${addAttribute(`/posts/${post.slug}`, "href")} class="btn btn-primary btn-sm" style="width:100%;margin-top:0.75rem;">
Leer artículo completo
</a> </div> </article>`)} </div> ` })}`} ${posts.data.length > 4 && renderTemplate`<div style="text-align:center;margin:2.5rem;"> <a href="/all" class="btn btn-dark btn-lg"> <span class="material-symbols-outlined">grid_view</span> Ver todos los artículos
</a> </div>`} <section class="quote-section section-gap"> <span class="material-symbols-outlined" style="font-size:48px;color:var(--tertiary-fixed);margin-bottom:1.5rem;display:block;">format_quote</span> <blockquote>"La vida no examinada no vale la pena ser vivida. Conócete a ti mismo y descubrirás el universo y a los dioses."</blockquote> <cite>— Sócrates</cite> </section> <section class="newsletter-card section-gap"> <div class="newsletter-info"> <h2>Profundidad en tu bandeja de entrada.</h2> <p style="font-size:1rem;color:var(--on-secondary-fixed);opacity:0.85;">
Únete a nuestra comunidad de lectores y recibe semanalmente nuestras reflexiones sobre psicología y significado. Sin ruido, solo ideas puras.
</p> </div> <div class="newsletter-form-wrapper"> <a href="/subscribe" class="btn btn-dark btn-lg" style="width:100%;display:flex;align-items:center;justify-content:center;gap:0.5rem;"> <span class="material-symbols-outlined">mail</span> Suscribirse al boletín
</a> <p style="font-size:0.75rem;margin-top:1rem;opacity:0.8;text-align:center;color:var(--on-secondary-fixed);">
Respetamos tu privacidad. Puedes darte de baja en cualquier momento.
</p> </div> </section> </div> ` })}`;
}, "/home/code/Desktop/aware/landing/src/pages/index.astro", void 0);

const $$file = "/home/code/Desktop/aware/landing/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
