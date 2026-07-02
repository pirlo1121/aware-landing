import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_CZxa_ltZ.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_B9sJeut6.mjs';
import { g as getPosts } from '../chunks/api_CVIf9rB7.mjs';
export { renderers } from '../renderers.mjs';

const $$All = createComponent(async ($$result, $$props, $$slots) => {
  const posts = await getPosts();
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Todos los Art\xEDculos", "description": "Explora todas las reflexiones, an\xE1lisis y escritos." }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container"> <div class="page-header"> <h1 class="page-title">Todos los Artículos</h1> </div> ${posts.data.length === 0 && renderTemplate`<div style="text-align:center;padding:6rem 0;"> <span class="material-symbols-outlined" style="font-size:48px;color:var(--outline-variant);margin-bottom:1rem;display:block;">article</span> <h3 style="font-size:1.5rem;margin-bottom:0.5rem;">No hay artículos publicados</h3> </div>`} <div class="grid-bento section-gap"> ${posts.data.map((post) => renderTemplate`<article class="card"> <a${addAttribute(`/posts/${post.slug}`, "href")} class="card-image-wrapper"> <img class="card-image"${addAttribute(post.coverImage || "", "src")}${addAttribute(post.title, "alt")} loading="lazy"> <span class="card-badge">${post.tags?.[0] || "Reflexi\xF3n"}</span> </a> <div class="card-body"> <h3 class="card-title"> <a${addAttribute(`/posts/${post.slug}`, "href")}>${post.title}</a> </h3> <p class="card-excerpt"> ${post.excerpt || "Una exploraci\xF3n a fondo sobre nuevos conceptos del ser, de la mente y de la psicolog\xEDa moderna."} </p> <div class="card-meta"> <span> <span class="material-symbols-outlined" style="font-size:14px;vertical-align:middle;">person</span> ${" "}${post.author.name} </span> <span>${post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("es") : new Date(post.createdAt).toLocaleDateString("es")}</span> </div> <a${addAttribute(`/posts/${post.slug}`, "href")} class="btn btn-primary btn-sm" style="width:100%;margin-top:0.75rem;">
Leer artículo completo
</a> </div> </article>`)} </div> </div> ` })}`;
}, "/home/code/Desktop/aware/landing/src/pages/all.astro", void 0);

const $$file = "/home/code/Desktop/aware/landing/src/pages/all.astro";
const $$url = "/all";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$All,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
