import type { ContentBlock } from './api';
import { sanitizeContentHtml } from './sanitize';

function blockToHtml(block: ContentBlock): string {
  switch (block.type) {
    case 'paragraph':
      return `<p>${block.content}</p>`;
    case 'heading':
      return `<h${block.level}>${block.content}</h${block.level}>`;
    case 'image':
      return `<figure><img src="${block.imageUrl}" alt="Imagen del post" loading="lazy" /></figure>`;
    case 'quote':
      return `<blockquote>&ldquo;${block.content}&rdquo;</blockquote>`;
    case 'list':
      return `<ul>${block.items.map((item) => '<li>' + item + '</li>').join('')}</ul>`;
    default:
      return '';
  }
}

export function renderContentBlocks(blocks: ContentBlock[]): string {
  const raw = blocks.map(blockToHtml).join('\n');
  return sanitizeContentHtml(raw);
}
