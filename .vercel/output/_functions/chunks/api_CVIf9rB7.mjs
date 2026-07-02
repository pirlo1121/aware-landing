const API_BASE_URL = "https://ejemplo94.duckdns.org/api";
async function fetchApi(path, options) {
  const url = `${API_BASE_URL}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers
    }
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const msg = Array.isArray(body?.error) ? body.error.join(", ") : body?.error ?? `Error ${res.status}`;
    throw new Error(msg);
  }
  return res.json();
}
function getPosts() {
  return fetchApi("/posts");
}
function getPostBySlug(slug) {
  return fetchApi(`/posts/${slug}`);
}

export { getPostBySlug as a, getPosts as g };
