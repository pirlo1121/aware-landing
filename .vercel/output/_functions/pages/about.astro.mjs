import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_CZxa_ltZ.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_B9sJeut6.mjs';
export { renderers } from '../renderers.mjs';

const $$About = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Sobre Nosotros", "description": "Conoce m\xE1s sobre MindMirror y su prop\xF3sito." }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container" style="padding-top:2rem;"> <div class="page-header"> <h1 class="page-title" style="margin:auto;font-family:var(--font-display);font-weight:700;color:var(--primary);">
Sobre Nosotros
</h1> </div> <div style="max-width:680px;margin:0 auto;"> <section style="margin-bottom:3rem;"> <h2 style="font-family:var(--font-display);font-size:1.5rem;color:var(--primary);margin-bottom:1rem;">¿Qué es MindMirror?</h2> <p style="font-size:1rem;line-height:1.7;color:var(--on-surface-variant);margin-bottom:1rem;">
MindMirror es un espacio digital dedicado a la exploración de la mente humana, la psicología y la filosofía. 
          Nuestro objetivo es ofrecer reflexiones profundas que inviten a la introspección y al crecimiento personal.
</p> <p style="font-size:1rem;line-height:1.7;color:var(--on-surface-variant);margin-bottom:1rem;">
Creemos en el poder de las ideas para transformar vidas. Cada artículo es una ventana a nuevas perspectivas, 
          cuidadosamente escritas para inspirar, cuestionar y conectar.
</p> </section> <section style="margin-bottom:3rem;"> <h2 style="font-family:var(--font-display);font-size:1.5rem;color:var(--primary);margin-bottom:1rem;">Nuestra Misión</h2> <div style="display:grid;gap:1.25rem;"> <div style="display:flex;gap:1rem;align-items:flex-start;"> <span class="material-symbols-outlined" style="font-size:28px;color:var(--secondary);flex-shrink:0;">psychology</span> <div> <h3 style="font-family:var(--font-display);font-size:1.1rem;color:var(--primary);margin-bottom:0.35rem;">Divulgar Conocimiento</h3> <p style="font-size:0.9rem;line-height:1.6;color:var(--on-surface-variant);">Compartir ideas complejas de forma accesible para todos.</p> </div> </div> <div style="display:flex;gap:1rem;align-items:flex-start;"> <span class="material-symbols-outlined" style="font-size:28px;color:var(--secondary);flex-shrink:0;">groups</span> <div> <h3 style="font-family:var(--font-display);font-size:1.1rem;color:var(--primary);margin-bottom:0.35rem;">Construir Comunidad</h3> <p style="font-size:0.9rem;line-height:1.6;color:var(--on-surface-variant);">Crear un espacio donde los lectores puedan crecer juntos.</p> </div> </div> <div style="display:flex;gap:1rem;align-items:flex-start;"> <span class="material-symbols-outlined" style="font-size:28px;color:var(--secondary);flex-shrink:0;">lightbulb</span> <div> <h3 style="font-family:var(--font-display);font-size:1.1rem;color:var(--primary);margin-bottom:0.35rem;">Inspirar Reflexión</h3> <p style="font-size:0.9rem;line-height:1.6;color:var(--on-surface-variant);">Fomentar el pensamiento crítico y la introspección diaria.</p> </div> </div> </div> </section> </div> </div> ` })}`;
}, "/home/code/Desktop/aware/landing/src/pages/about.astro", void 0);

const $$file = "/home/code/Desktop/aware/landing/src/pages/about.astro";
const $$url = "/about";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$About,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
