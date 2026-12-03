/** A tiny DOM stand-in, so views can be unit tested without an extra dependency. */
class FakeNode {
  constructor(tag) {
    this.tag = tag;
    this.children = [];
    this.attributes = {};
    this.listeners = {};
    this.dataset = {};
    this.className = '';
    this.value = '';
    this.classList = {
      add: (name) => { this.className = `${this.className} ${name}`.trim(); },
      toggle: (name, on) => {
        const set = new Set(this.className.split(' ').filter(Boolean));
        if (on) set.add(name); else set.delete(name);
        this.className = [...set].join(' ');
      },
    };
  }

  setAttribute(key, value) {
    this.attributes[key] = String(value);
    if (key.startsWith('data-')) this.dataset[key.slice(5)] = String(value);
  }

  getAttribute(key) { return this.attributes[key] ?? null; }

  removeAttribute(key) { delete this.attributes[key]; }

  append(...nodes) { this.children.push(...nodes); }

  replaceChildren(...nodes) { this.children = nodes; }

  addEventListener(type, handler) { this.listeners[type] = handler; }

  emit(type) { this.listeners[type]?.(); }

  focus() { this.focused = true; }

  get textContent() {
    return this.children.map((child) => (typeof child === 'string' ? child : child.textContent)).join(' ');
  }

  set textContent(value) { this.children = [String(value)]; }

  findAll(test) {
    return this.children.filter((child) => typeof child !== 'string')
      .flatMap((child) => [...(test(child) ? [child] : []), ...child.findAll(test)]);
  }

  querySelectorAll(tag) { return this.findAll((node) => node.tag === tag); }

  button(text) { return this.findAll((node) => node.tag === 'button' && node.textContent === text)[0]; }
}

export const createNode = (tag) => new FakeNode(tag);

export const installFakeDocument = () => {
  globalThis.document = { createElement: createNode };
};

export const memoryStorage = (initial = {}) => {
  const data = new Map(Object.entries(initial));
  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, String(v)) };
};

const fail = () => { throw new Error('storage unavailable'); };
export const brokenStorage = { getItem: fail, setItem: fail };
