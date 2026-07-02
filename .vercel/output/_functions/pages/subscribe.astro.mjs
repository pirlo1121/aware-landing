import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead, n as renderScript } from '../chunks/astro/server_CZxa_ltZ.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_B9sJeut6.mjs';
export { renderers } from '../renderers.mjs';

const $$Subscribe = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Suscribirse", "description": "\xDAnete a nuestra comunidad de lectores." }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="auth-container"> <div class="auth-header"> <span class="material-symbols-outlined" style="font-size:48px;color:var(--secondary);margin-bottom:1rem;display:block;">mark_email_unread</span> <h1>MindMirror Boletín</h1> <p style="color:var(--on-surface-variant);font-size:1rem;margin-top:0.5rem;">
Únete a la comunidad de lectores dedicados al desarrollo filosófico y personal.
</p> </div> <div id="subscribe-success" style="display:none;"> <div class="alert alert-success" role="status" style="text-align:center;justify-content:center;flex-direction:column;padding:2rem;"> <span class="material-symbols-outlined" style="font-size:48px;margin-bottom:0.5rem;">check_circle</span> <h3 style="margin-bottom:0.5rem;color:#0f5132;">¡Suscripción Completada!</h3> <p style="color:#0f5132;" id="success-message"></p> <a href="/" class="btn btn-primary" style="margin-top:1.5rem;">Volver al Inicio</a> </div> </div> <form id="subscribe-form" class="form-card"> <div id="form-error" style="display:none;" class="alert alert-error" role="alert"> <span class="material-symbols-outlined">error</span> <span id="error-text"></span> </div> <div class="form-group"> <label for="subscribe-name" class="form-label">Nombre Completo</label> <input id="subscribe-name" type="text" class="form-control" placeholder="Escribe tu nombre" required> </div> <div class="form-group"> <label for="subscribe-email" class="form-label">Correo Electrónico</label> <input id="subscribe-email" type="email" class="form-control" placeholder="ejemplo@correo.com" required> </div> <button type="submit" class="btn btn-primary btn-lg" style="width:100%;margin-top:1rem;" id="submit-btn"> <span class="material-symbols-outlined" style="font-size:20px;">mail</span>
Suscribirse al boletín
</button> <p style="font-size:0.75rem;text-align:center;color:var(--on-surface-variant);margin-top:1.5rem;line-height:1.4;">
Enviamos un correo por semana. No compartimos tus datos con terceros. Puedes darte de baja cuando quieras.
</p> </form> </div> ${renderScript($$result2, "/home/code/Desktop/aware/landing/src/pages/subscribe.astro?astro&type=script&index=0&lang.ts")} ` })}`;
}, "/home/code/Desktop/aware/landing/src/pages/subscribe.astro", void 0);

const $$file = "/home/code/Desktop/aware/landing/src/pages/subscribe.astro";
const $$url = "/subscribe";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Subscribe,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
