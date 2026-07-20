const ALLOWED_TAGS = new Set([
  'P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'FIGURE', 'IMG',
  'BLOCKQUOTE', 'UL', 'OL', 'LI', 'STRONG', 'EM', 'B', 'I', 'A', 'BR', 'CODE',
]);

const ALLOWED_ATTRS: Record<string, string[]> = {
  IMG: ['src', 'alt', 'loading'],
  A: ['href', 'target', 'rel'],
};

function sanitizeElement(el: Element): void {
  for (const child of Array.from(el.childNodes)) {
    if (child.nodeType === Node.ELEMENT_NODE) {
      const childEl = child as Element;
      if (!ALLOWED_TAGS.has(childEl.tagName)) {
        while (childEl.firstChild) el.insertBefore(childEl.firstChild, childEl);
        el.removeChild(childEl);
        continue;
      }

      const allowedAttrs = ALLOWED_ATTRS[childEl.tagName] ?? [];
      for (const attr of Array.from(childEl.attributes)) {
        if (!allowedAttrs.includes(attr.name.toLowerCase())) {
          childEl.removeAttribute(attr.name);
        }
      }

      if (childEl.tagName === 'A') {
        const href = childEl.getAttribute('href') ?? '';
        if (!/^https?:\/\//i.test(href) && !href.startsWith('/') && !href.startsWith('#')) {
          childEl.removeAttribute('href');
        } else {
          childEl.setAttribute('rel', 'noopener noreferrer');
        }
      }

      if (childEl.tagName === 'IMG') {
        const src = childEl.getAttribute('src') ?? '';
        if (!/^https?:\/\//i.test(src)) childEl.removeAttribute('src');
      }

      sanitizeElement(childEl);
    } else if (child.nodeType !== Node.TEXT_NODE) {
      el.removeChild(child);
    }
  }
}

export function sanitizeContentHtml(html: string): string {
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  const root = doc.body.firstElementChild as Element;
  sanitizeElement(root);
  return root.innerHTML;
}
