import { e as createComponent, m as maybeRenderHead, u as unescapeHTML, r as renderTemplate, h as createAstro, k as renderComponent, g as addAttribute } from '../../chunks/astro/server_CZxa_ltZ.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_B9sJeut6.mjs';
import 'clsx';
/* empty css                                     */
import { a as getPostBySlug } from '../../chunks/api_CVIf9rB7.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro$1 = createAstro();
const $$ContentRenderer = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$ContentRenderer;
  const { blocks } = Astro2.props;
  function renderBlock(block) {
    switch (block.type) {
      case "paragraph":
        return `<p>${block.content}</p>`;
      case "heading":
        return `<h${block.level} style="margin-top:2.5rem;margin-bottom:1rem;">${block.content}</h${block.level}>`;
      case "image":
        return `<figure style="margin:2.5rem 0;text-align:center;">
        <img src="${block.imageUrl}" alt="Imagen del post" loading="lazy" style="max-width:100%;border-radius:var(--radius-md);box-shadow:var(--shadow-low);" />
      </figure>`;
      case "quote":
        return `<blockquote style="border-left:4px solid var(--secondary);padding-left:1.25rem;font-family:var(--font-display);font-style:italic;font-size:1.15rem;margin:1.5rem 0;color:var(--primary);">
        &ldquo;${block.content}&rdquo;
      </blockquote>`;
      case "list":
        return `<ul style="margin:1.5rem 0;padding-left:2rem;">
        ${block.items.map((item) => `<li style="margin-bottom:0.5rem;">${item}</li>`).join("")}
      </ul>`;
      default:
        return "";
    }
  }
  const html = blocks.map(renderBlock).join("\n");
  return renderTemplate`${maybeRenderHead()}<div class="article-content">${unescapeHTML(html)}</div> `;
}, "/home/code/Desktop/aware/landing/src/components/ContentRenderer.astro", void 0);

const $$Astro = createAstro();
const $$slug = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$slug;
  const { slug } = Astro2.params;
  const { data: post } = await getPostBySlug(slug);
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": post.title, "description": post.excerpt }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="article-container" style="padding-top:2rem;"> <a href="/all" class="back-link"> <span class="material-symbols-outlined">arrow_back</span> Volver a los artículos
</a> <article> <header class="article-header"> <h1 class="article-title">${post.title}</h1> ${post.excerpt && renderTemplate`<p style="font-family:var(--font-body);font-size:1.05rem;line-height:1.6;color:var(--on-surface-variant);max-width:600px;margin:0.75rem auto 1.5rem;"> ${post.excerpt} </p>`} </header> ${post.coverImage ? renderTemplate`<img class="article-cover-img"${addAttribute(post.coverImage, "src")}${addAttribute(post.title, "alt")} loading="lazy">` : renderTemplate`<div class="article-cover-placeholder"> <span class="material-symbols-outlined" style="font-size:64px;opacity:0.3;">auto_stories</span> </div>`} ${renderComponent($$result2, "ContentRenderer", $$ContentRenderer, { "blocks": post.content })} </article> </div> ` })}`;
}, "/home/code/Desktop/aware/landing/src/pages/posts/[slug].astro", void 0);

const $$file = "/home/code/Desktop/aware/landing/src/pages/posts/[slug].astro";
const $$url = "/posts/[slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$slug,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
