/**
 * Safe DOM helpers. Text is only ever inserted as text nodes (never parsed as HTML),
 * which prevents injection of markup or scripts.
 */
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key.startsWith('on')) node.addEventListener(key.slice(2).toLowerCase(), value);
    else node.setAttribute(key, value === true ? '' : String(value));
  }
  node.append(...children.flat().filter((child) => child !== null && child !== undefined && child !== false));
  return node;
}

/** Lazy-loaded image with a visual fallback if the file cannot be loaded. */
export function image(name, alt) {
  const img = el('img', { src: `images/${name}.svg`, alt, loading: 'lazy', width: 640, height: 360 });
  img.addEventListener('error', () => img.classList.add('img-error'), { once: true });
  return img;
}

export const link = (href, text, className) => el('a', { href, class: className }, text);

export const button = (text, onClick, className = 'btn') =>
  el('button', { type: 'button', class: className, onClick }, text);

export const badge = (status) =>
  el('span', { class: `badge badge-${status}` }, status === 'fictional' ? 'Fictional scenario' : 'Historical fact');

export const pageHeader = (title, lead) =>
  el('header', { class: 'page-header' }, el('h1', {}, title), lead ? el('p', { class: 'lead' }, lead) : null);
