import type { PostSummary } from './api';

function formatDate(post: PostSummary): string {
  const date = post.publishedAt || post.createdAt;
  return new Date(date).toLocaleDateString('es');
}

export function createPostCard(post: PostSummary): HTMLElement {
  const href = `/post/?slug=${encodeURIComponent(post.slug)}`;

  const article = document.createElement('article');
  article.className = 'card animate-in';

  const imgLink = document.createElement('a');
  imgLink.href = href;
  imgLink.className = 'card-image-wrapper';

  const img = document.createElement('img');
  img.className = 'card-image';
  img.src = post.coverImage || '';
  img.alt = post.title;
  img.loading = 'lazy';
  imgLink.appendChild(img);

  const badge = document.createElement('span');
  badge.className = 'card-badge';
  badge.textContent = post.tags?.[0] || 'Reflexión';
  imgLink.appendChild(badge);

  article.appendChild(imgLink);

  const body = document.createElement('div');
  body.className = 'card-body';

  const h3 = document.createElement('h3');
  h3.className = 'card-title';
  const titleLink = document.createElement('a');
  titleLink.href = href;
  titleLink.textContent = post.title;
  h3.appendChild(titleLink);
  body.appendChild(h3);

  const excerpt = document.createElement('p');
  excerpt.className = 'card-excerpt';
  excerpt.textContent = post.excerpt || 'Una exploración a fondo sobre nuevos conceptos del ser, de la mente y de la psicología moderna.';
  body.appendChild(excerpt);

  const meta = document.createElement('div');
  meta.className = 'card-meta';

  const authorSpan = document.createElement('span');
  const authorIcon = document.createElement('span');
  authorIcon.className = 'material-symbols-outlined';
  authorIcon.style.cssText = 'font-size:14px;vertical-align:middle;';
  authorIcon.textContent = 'person';
  authorSpan.appendChild(authorIcon);
  authorSpan.appendChild(document.createTextNode(' ' + post.author.name));
  meta.appendChild(authorSpan);

  const dateSpan = document.createElement('span');
  dateSpan.textContent = formatDate(post);
  meta.appendChild(dateSpan);

  body.appendChild(meta);

  const readLink = document.createElement('a');
  readLink.href = href;
  readLink.className = 'btn btn-primary btn-sm';
  readLink.style.cssText = 'width:100%;margin-top:0.75rem;';
  readLink.textContent = 'Leer artículo completo';
  body.appendChild(readLink);

  article.appendChild(body);
  return article;
}
